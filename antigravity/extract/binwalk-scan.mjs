#!/usr/bin/env node
// Binwalk 3 signature scan + Mach-O section/ASAR/embedded-payload inspection for Antigravity.
// Carves and identifies hidden embedded archives (ZIP, GZIP->TAR, GZIP protobuf descriptors) and
// embedded Mach-O executables (such as the embedded ripgrep binary inside language_server).
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  BinwalkError, cachedScan, countBy, hex, scanFile, sha256, signatureTable
} from "../../codex/extract/codex/binwalk-scan.mjs";
import { asarInventory, machoSections } from "../../cursor/extract/binwalk-scan.mjs";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function findAllBuffers(buf, needle) {
  const out = [];
  let idx = 0;
  while ((idx = buf.indexOf(needle, idx)) !== -1) {
    out.push(idx);
    idx += 1;
  }
  return out;
}

function inspectTarHeader(buf) {
  if (buf.length < 512) return null;
  const magic = buf.subarray(257, 262).toString("latin1");
  if (magic !== "ustar") return null;
  const entries = [];
  let off = 0;
  while (off + 512 <= buf.length) {
    const hdr = buf.subarray(off, off + 512);
    if (hdr.every(b => b === 0)) break;
    const name = hdr.subarray(0, 100).toString("utf8").replace(/\0.*$/, "");
    const prefix = hdr.subarray(345, 500).toString("utf8").replace(/\0.*$/, "");
    const full = prefix ? `${prefix}/${name}` : name;
    const sizeOct = hdr.subarray(124, 136).toString("latin1").replace(/\0.*$/, "").trim();
    const size = Number.parseInt(sizeOct || "0", 8) || 0;
    if (full) entries.push({ path: full, size });
    off += 512 + Math.ceil(size / 512) * 512;
  }
  return entries;
}

function inspectZipEntries(buf) {
  // Parse Central Directory from End-Of-Central-Directory record.
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) return null;
  const totalEntries = buf.readUInt16LE(eocd + 10);
  const cdOffset = buf.readUInt32LE(eocd + 16);
  const entries = [];
  let p = cdOffset;
  for (let i = 0; i < totalEntries && p + 46 <= buf.length; i++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) break;
    const compSize = buf.readUInt32LE(p + 20);
    const uncompSize = buf.readUInt32LE(p + 24);
    const nameLen = buf.readUInt16LE(p + 28);
    const extraLen = buf.readUInt16LE(p + 30);
    const commentLen = buf.readUInt16LE(p + 32);
    const name = buf.subarray(p + 46, p + 46 + nameLen).toString("utf8");
    entries.push({ path: name, compressed_size: compSize, size: uncompSize });
    p += 46 + nameLen + extraLen + commentLen;
  }
  return entries;
}

function inspectEmbeddedMachO(buf, offset, maxEnd) {
  // Read Mach-O 64-bit load commands to compute exact embedded executable byte length.
  if (offset + 32 > buf.length || buf.readUInt32LE(offset) !== 0xfeedfacf) return null;
  const ncmds = buf.readUInt32LE(offset + 16);
  let cursor = offset + 32;
  let maxFileEnd = 0;
  for (let i = 0; i < ncmds && cursor + 8 <= buf.length; i++) {
    const cmd = buf.readUInt32LE(cursor);
    const cmdsize = buf.readUInt32LE(cursor + 4);
    if (cmdsize < 8 || cursor + cmdsize > buf.length) break;
    if (cmd === 0x19 && cursor + 56 <= buf.length) { // LC_SEGMENT_64
      const fileoff = Number(buf.readBigUInt64LE(cursor + 40));
      const filesize = Number(buf.readBigUInt64LE(cursor + 48));
      if (fileoff + filesize > maxFileEnd) maxFileEnd = fileoff + filesize;
    } else if ((cmd === 0x1d || cmd === 0x29 || cmd === 0x26 || cmd === 0x2b) && cursor + 16 <= buf.length) { // linkedit_data_command (code sig, etc.)
      const dataoff = buf.readUInt32LE(cursor + 8);
      const datasize = buf.readUInt32LE(cursor + 12);
      if (dataoff + datasize > maxFileEnd) maxFileEnd = dataoff + datasize;
    }
    cursor += cmdsize;
  }
  const length = maxFileEnd > 0 && offset + maxFileEnd <= maxEnd ? maxFileEnd : maxEnd - offset;
  const carved = buf.subarray(offset, offset + length);
  const tmpFile = path.join(os.tmpdir(), `ag-macho-${offset.toString(16)}-${process.pid}`);
  let libs = [];
  let identity = "Embedded arm64 Mach-O executable";
  try {
    fs.writeFileSync(tmpFile, carved);
    const r = spawnSync("otool", ["-L", tmpFile], { encoding: "utf8" });
    if (r.status === 0) libs = r.stdout.split("\n").slice(1).map(l => l.trim().split(" ")[0]).filter(Boolean);
    if (carved.includes(Buffer.from("ripgrep (rg) recursively searches"))) identity = "Embedded ripgrep (rg) Mach-O arm64 executable";
  } finally {
    fs.rmSync(tmpFile, { force: true });
  }
  return {
    kind: "embedded-macho",
    identity,
    offset,
    offset_hex: hex(offset),
    size: length,
    sha256: sha256(carved),
    linked_libraries: libs,
  };
}

export function carveGoBinaryPayloads(binaryFile, binwalkPayloads, { extractWebUiDir = null } = {}) {
  const buf = fs.readFileSync(binaryFile);
  const discovered = [];

  // 1. Identify ZIP archives found by binwalk (exact signature "zip", not "gzip")
  for (const p of binwalkPayloads) {
    if (p.signature !== "zip" || !p.size) continue;
    const slice = buf.subarray(p.offset, p.offset + p.size);
    const entries = inspectZipEntries(slice) || [];
    const names = entries.map(e => e.path);
    let identity = "ZIP archive";
    if (names.some(n => n.startsWith("America/")) && names.some(n => n.startsWith("Europe/"))) {
      identity = "Embedded IANA timezone database (tzdata)";
    } else if (names.includes("index.html") && names.includes("page_agent_bundle.js")) {
      identity = "Embedded Jetbox / Jetski Web UI bundle (index.html, main.js, page_agent_bundle.js, page_facade_bundle.js, Shiki/PDF workers, voice MP3s)";
      if (extractWebUiDir) {
        fs.rmSync(extractWebUiDir, { recursive: true, force: true });
        fs.mkdirSync(extractWebUiDir, { recursive: true });
        const tmpZip = path.join(os.tmpdir(), `ag-webui-${process.pid}.zip`);
        try {
          fs.writeFileSync(tmpZip, slice);
          spawnSync("unzip", ["-oq", tmpZip, "-d", extractWebUiDir]);
        } finally {
          fs.rmSync(tmpZip, { force: true });
        }
      }
    }
    const largest = [...entries].sort((a, b) => b.size - a.size).slice(0, 12);
    discovered.push({
      kind: "zip",
      identity,
      offset: p.offset,
      offset_hex: hex(p.offset),
      size: p.size,
      sha256: sha256(slice),
      entry_count: entries.length,
      total_uncompressed_bytes: entries.reduce((sum, e) => sum + e.size, 0),
      largest_entries: largest,
    });
  }

  // 2. Identify GZIP streams (including large GZIP->TAR bundles, non-tar blobs, and protobuf FileDescriptorProtos)
  const gzipProtos = [];
  for (const p of binwalkPayloads) {
    if (p.signature !== "gzip" || !p.size) continue;
    const slice = buf.subarray(p.offset, p.offset + p.size);
    let decoded;
    try {
      decoded = zlib.gunzipSync(slice);
    } catch {
      continue;
    }
    const tarEntries = inspectTarHeader(decoded);
    if (tarEntries) {
      const names = tarEntries.map(e => e.path);
      let identity = "Embedded tar.gz archive";
      if (names.some(n => n.includes("_tsserver.js"))) identity = "Embedded TypeScript Language Server (lib/_tsserver.js)";
      else if (names.some(n => n.startsWith("python/bin/python3"))) identity = "Embedded Python 3.13 runtime";
      discovered.push({
        kind: "tar.gz",
        identity,
        offset: p.offset,
        offset_hex: hex(p.offset),
        size: p.size,
        decoded_size: decoded.length,
        sha256: sha256(slice),
        decoded_sha256: sha256(decoded),
        entry_count: tarEntries.length,
        sample_entries: tarEntries.slice(0, 15).map(e => e.path),
      });
    } else {
      const protoMatch = decoded.subarray(0, 400).toString("latin1").match(/[a-zA-Z0-9_./-]+\.proto/);
      if (protoMatch) {
        gzipProtos.push({
          proto: protoMatch[0],
          offset: p.offset,
          offset_hex: hex(p.offset),
          compressed_size: p.size,
          decoded_size: decoded.length,
          sha256: sha256(decoded),
        });
      } else if (p.size >= 16_384) {
        const magic = decoded.subarray(0, 4).toString("hex");
        let kindLabel = "Embedded gzipped payload";
        if (magic === "0061736d") kindLabel = "Embedded gzipped WebAssembly module";
        else if (decoded.subarray(0, 4).toString("latin1") === "OTTO" || magic === "00010000") kindLabel = "Embedded gzipped TrueType/OpenType font";
        else if (decoded.subarray(0, 64).toString("utf8").trimStart().startsWith("{")) kindLabel = "Embedded gzipped JSON payload";
        discovered.push({
          kind: "gzip-blob",
          identity: kindLabel,
          offset: p.offset,
          offset_hex: hex(p.offset),
          size: p.size,
          decoded_size: decoded.length,
          sha256: sha256(slice),
          decoded_sha256: sha256(decoded),
          magic_hex: magic,
        });
      }
    }
  }
  if (gzipProtos.length) {
    discovered.push({
      kind: "gzip-proto-descriptors",
      identity: `Embedded gzipped protobuf FileDescriptorProto entries (${gzipProtos.length})`,
      count: gzipProtos.length,
      protos: gzipProtos,
    });
  }

  // 3. Carve embedded Mach-O arm64 binaries (magic 0xFEEDFACF after offset 0)
  const machoMagic = Buffer.from([0xcf, 0xfa, 0xed, 0xfe]);
  for (const off of findAllBuffers(buf, machoMagic)) {
    if (off === 0) continue;
    // Validate arm64 cputype (0x0100000c) and MH_EXECUTE (2)
    if (off + 16 <= buf.length && buf.readUInt32LE(off + 4) === 0x0100000c && buf.readUInt32LE(off + 12) === 2) {
      const info = inspectEmbeddedMachO(buf, off, buf.length);
      if (info) discovered.push(info);
    }
  }

  return discovered;
}

export function antigravityTargets({ desktopRoot, cliFile }) {
  const out = [];
  const add = (root, rel, role, extra = {}) => {
    const file = path.join(root, rel);
    out.push({ path: rel, file, role, present: fs.existsSync(file), distribution: "desktop", ...extra });
  };
  add(desktopRoot, "Contents/MacOS/Antigravity", "desktop Electron launcher", { kind: "native" });
  add(desktopRoot, "Contents/Resources/app.asar", "desktop Electron application archive", { kind: "archive", asar: true });
  add(desktopRoot, "Contents/Resources/default_app.asar", "Electron default fallback archive", { kind: "archive", asar: true });
  add(desktopRoot, "Contents/Resources/bin/language_server", "Antigravity Go Language Server & agent runtime", { kind: "native", go_runtime: true });
  add(desktopRoot, "Contents/Resources/bin/agy-desktop-rtc", "WebRTC desktop streaming helper", { kind: "native" });
  add(desktopRoot, "Contents/Resources/bin/agy-desktop-helper", "macOS Computer Use & accessibility helper", { kind: "native" });
  add(desktopRoot, "Contents/Resources/bin/agy-desktop-script", "Computer Use script execution helper", { kind: "native" });
  add(desktopRoot, "Contents/Resources/bin/cable_ble_scanner", "WebAuthn caBLE v2 BLE scanner", { kind: "native" });
  if (cliFile && fs.existsSync(cliFile)) {
    out.push({
      path: "antigravity",
      file: cliFile,
      role: "Standalone Antigravity CLI / ACP Go binary",
      present: true,
      distribution: "cli",
      kind: "native",
      go_runtime: true,
    });
  }
  return out;
}

const reportTarget = target => {
  const total = Object.values(target.signature_counts ?? {}).reduce((a, b) => a + b, 0);
  const nonNoise = (target.payloads ?? []).filter(p => p.identified || p.decoded).length;
  const embedded = (target.embedded_payloads ?? []).length;
  const extra = embedded ? `; ${embedded} carved payload groups` : "";
  const size = target.present ? `${target.size.toLocaleString("en-US")} bytes` : "absent";
  return `| \`${target.path}\` | ${target.role} | ${size} | ${total} signatures; ${nonNoise} structured${extra} |`;
};

export function renderPage(report) {
  const counts = countBy(report.targets.filter(t => t.present).flatMap(t => (t.payloads ?? []).map(p => p.signature)));
  const asars = report.targets.filter(t => t.asar);
  const goTargets = report.targets.filter(t => t.embedded_payloads?.length);
  const lines = [
    "# Antigravity Binwalk scan", "",
    "Binwalk 3 signature-scans every Antigravity-owned binary and archive in the pinned desktop DMG installation (`Antigravity.app`) and standalone CLI/ACP binary, supplemented by Mach-O section parsing, ASAR unpacking, and embedded payload carving for what standard signatures miss (such as the embedded arm64 `ripgrep` Mach-O executable inside `language_server`).", "",
    `Source: Antigravity desktop ${report.source.desktop.version} (CL ${report.source.desktop.changelist})${report.source.cli ? ` and Antigravity CLI ${report.source.cli.version}` : ""}; Binwalk ${report.binwalk}. Paths below are relative to their distribution roots.`, "",
    "Shipped client bytes prove local code and embedded payloads. They do not prove remote server prompts, model routing, retention or activation.", "",
    "## Target manifest", "",
    "| Relative path | Role | Size | Findings |",
    "| --- | --- | ---: | --- |",
    ...report.targets.map(reportTarget), "",
    `Signatures across scanned targets: ${signatureTable(counts)}. Complete offsets, carved and decoded SHA-256 values and Mach-O section tables are in \`binwalk-scan.json\`.`, "",
    "## Hidden embedded payloads carved from Go runtimes", "",
  ];
  for (const t of goTargets) {
    lines.push(`### \`${t.path}\``, "");
    for (const p of t.embedded_payloads) {
      if (p.kind === "zip") {
        lines.push(`- **${p.identity}** at \`${p.offset_hex}\` (${p.size.toLocaleString("en-US")} bytes compressed, ${p.total_uncompressed_bytes.toLocaleString("en-US")} bytes uncompressed, ${p.entry_count} entries, SHA-256 \`${p.sha256.slice(0, 16)}…\`). Largest entries: ${p.largest_entries.slice(0, 6).map(e => `\`${e.path}\` (${e.size.toLocaleString("en-US")} B)`).join(", ")}.`);
      } else if (p.kind === "tar.gz") {
        lines.push(`- **${p.identity}** at \`${p.offset_hex}\` (${p.size.toLocaleString("en-US")} bytes compressed → ${p.decoded_size.toLocaleString("en-US")} bytes tar, ${p.entry_count} entries, decoded SHA-256 \`${p.decoded_sha256.slice(0, 16)}…\`). Sample entries: ${p.sample_entries.slice(0, 6).map(e => `\`${e}\``).join(", ")}.`);
      } else if (p.kind === "embedded-macho") {
        lines.push(`- **${p.identity}** at \`${p.offset_hex}\` (${p.size.toLocaleString("en-US")} bytes, SHA-256 \`${p.sha256.slice(0, 16)}…\`; not flagged by default Binwalk signatures). Linked libraries: ${p.linked_libraries.map(l => `\`${l}\``).join(", ")}.`);
      } else if (p.kind === "gzip-blob") {
        lines.push(`- **${p.identity}** at \`${p.offset_hex}\` (${p.size.toLocaleString("en-US")} bytes compressed → ${p.decoded_size.toLocaleString("en-US")} bytes, magic \`${p.magic_hex}\`, decoded SHA-256 \`${p.decoded_sha256.slice(0, 16)}…\`).`);
      } else if (p.kind === "gzip-proto-descriptors") {
        lines.push(`- **${p.identity}**: ${p.protos.map(x => `\`${x.proto}\``).join(", ")}.`);
      }
    }
    if (t.macho_sections?.length) {
      const keySecs = t.macho_sections.filter(s => ["__text", "__rodata", "__lrodata_gopcln", "__cstring", "__data", "__noptrdata"].includes(s.section));
      lines.push("", `Key Mach-O sections: ${keySecs.map(s => `\`${s.segment}.${s.section}\` (${s.size.toLocaleString("en-US")} B @ ${hex(s.offset)})`).join(", ")}.`, "");
    }
  }
  lines.push("## ASAR boundaries", "");
  for (const t of asars) {
    lines.push(`- \`${t.path}\`: ${t.asar.entries} archived entries and ${t.asar.unpacked_entries} unpacked siblings; data begins at ${hex(t.asar.data_offset)}, archive SHA-256 \`${t.asar.sha256.slice(0, 16)}…\`.`);
  }
  lines.push("", "## Reproduce", "", "```sh", "node antigravity/extract/acquire.mjs --desktop /Applications/Antigravity.app", "BINWALK_BIN=/opt/homebrew/bin/binwalk node antigravity/extract/binwalk-scan.mjs", "```", "");
  return lines.join("\n");
}

export async function main() {
  const started = Date.now();
  const current = JSON.parse(fs.readFileSync(path.join(repo, "work/current.json"), "utf8"));
  const releaseDir = path.join(repo, "work/releases", current.release);
  const acquisition = JSON.parse(fs.readFileSync(path.join(releaseDir, "acquisition.json"), "utf8"));
  const cacheRoot = path.join(repo, "work/binwalk/cache");
  const targets = [];

  for (const target of antigravityTargets({ desktopRoot: acquisition.desktop.local_root, cliFile: acquisition.cli?.local_path })) {
    const base = { path: `${target.distribution}/${target.path}`, role: target.role, distribution: target.distribution, kind: target.kind, present: target.present };
    if (!target.present) { targets.push(base); continue; }
    let asar = null;
    if (target.asar) {
      const fullAsar = asarInventory(target.file);
      // Keep summary + non-node_modules files in JSON so binwalk-scan.json stays compact and fast.
      asar = {
        ...fullAsar,
        files: fullAsar.files.filter(f => !f.path.startsWith("node_modules/")),
        node_modules_entries: fullAsar.files.filter(f => f.path.startsWith("node_modules/")).length,
        unpacked: fullAsar.unpacked.slice(0, 200),
      };
    }
    const scanned = cachedScan(target.file, {
      workDir: cacheRoot,
      key: target.go_runtime ? "go-runtime" : target.asar ? "asar" : "",
      scan: () => scanFile(target.file, { workDir: cacheRoot }),
    });
    const { cached: _hit, ...scanEvidence } = scanned;
    const result = { ...base, ...scanEvidence };
    if (asar) result.asar = asar;
    if (target.kind === "native") result.macho_sections = machoSections(target.file);
    if (target.go_runtime) {
      const webUiDir = target.distribution === "desktop" ? path.join(releaseDir, "webui-extracted") : null;
      result.embedded_payloads = carveGoBinaryPayloads(target.file, scanEvidence.payloads ?? [], { extractWebUiDir: webUiDir });
    }
    targets.push(result);
  }

  const binwalkVer = spawnSync(process.env.BINWALK_BIN || "binwalk", ["--version"], { encoding: "utf8" }).stdout.trim().replace(/^binwalk\s+/i, "");
  const report = {
    schema: 1,
    product: "Antigravity",
    binwalk: binwalkVer,
    source: {
      desktop: {
        version: acquisition.desktop.version,
        bundle_id: acquisition.desktop.bundle_id,
        changelist: acquisition.desktop.changelist,
        built_on: acquisition.desktop.built_on,
        branch: acquisition.desktop.branch,
        go_version: acquisition.desktop.go_version,
        language_server_sha256: acquisition.desktop.language_server_sha256,
        app_asar_sha256: acquisition.desktop.app_asar_sha256,
      },
      cli: acquisition.cli ? {
        version: acquisition.cli.version,
        sha256: acquisition.cli.sha256,
        size: acquisition.cli.size,
        go_version: acquisition.cli.go_version,
      } : null,
      dmg: acquisition.dmg,
    },
    targets,
  };

  const outputDir = path.join(repo, "outputs");
  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, "binwalk-scan.json"), `${JSON.stringify(report, null, 1)}\n`);
  fs.writeFileSync(path.join(outputDir, "binwalk-scan.md"), renderPage(report));
  console.log(JSON.stringify({
    product: "Antigravity",
    desktop: acquisition.desktop.version,
    changelist: acquisition.desktop.changelist,
    targets: targets.length,
    signatures: targets.reduce((n, t) => n + (t.payloads?.length ?? 0), 0),
    embedded_groups: targets.reduce((n, t) => n + (t.embedded_payloads?.length ?? 0), 0),
    seconds: Math.round((Date.now() - started) / 100) / 10,
  }));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => {
    console.error(`Antigravity Binwalk scan: ${error.message}`);
    process.exit(error instanceof BinwalkError ? 3 : 1);
  });
}
