#!/usr/bin/env node
// Package scan for Antigravity desktop app (Antigravity.app) and optional standalone CLI/ACP binary:
// Info.plist, codesign entitlements, helper binaries, app.asar dist modules, ConnectRPC protobufs,
// Go packages, .proto descriptors, environment variables, endpoints, and CLI flags.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function tryExec(cmd, args) {
  const r = spawnSync(cmd, args, { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  return `${r.stdout || ""}${r.stderr || ""}`.trim();
}

function parseEntitlements(targetPath) {
  const xml = tryExec("codesign", ["-d", "--entitlements", ":-", targetPath]);
  if (!xml.includes("<plist")) return [];
  const keys = [...xml.matchAll(/<key>([^<]+)<\/key>/g)].map(m => m[1]);
  return [...new Set(keys)].sort();
}

function walkFiles(root) {
  const out = [];
  if (!fs.existsSync(root)) return out;
  (function visit(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const abs = path.join(dir, e.name);
      if (e.isDirectory()) visit(abs);
      else if (e.isFile()) out.push(abs);
    }
  })(root);
  return out;
}

function cleanUrl(raw) {
  // Trim Go concatenated rodata suffixes after known TLDs / path characters
  return raw.replace(/(?:failed|errors|could|set|permission_denied.*|GEMINI_ENTERPRISE.*|SearchCode|asURLEncoded|mcp|Brief)$/i, "").replace(/[),.;'"]+$/, "");
}

function scanGoBinaryMetadata(binPath) {
  const buf = fs.readFileSync(binPath);
  const latin = buf.toString("latin1");
  const envVars = [...new Set([...latin.matchAll(/\b(?:ANTIGRAVITY|AGY|JETSKI|CASCADE|CODEIUM|EXA)_[A-Z0-9_]{2,48}\b/g)].map(m => m[0]))]
    .filter(v => !/ANTIGRAVITY_EXECUTABLE_DATA_DIRANTIGRAVITY/.test(v) && v.length <= 56)
    .sort();
  const endpoints = [...new Set([...latin.matchAll(/https:\/\/[a-zA-Z0-9._-]*(?:antigravity|jetski|cloudcode|aicode|businessaicode|aiplatform|generativelanguage|googleapis|oauth2|iamcredentials|storage\.googleapis)[a-zA-Z0-9._/-]{0,90}/g)]
    .map(m => cleanUrl(m[0]))
    .filter(u => u.length >= 16 && u.length <= 120 && !/\s/.test(u)))]
    .sort();
  const protos = [...new Set([...latin.matchAll(/(?:third_party\/(?:jetski|gemini_coder|jetski_prod)|devtools\/jetski|google\/(?:gca\/aicode|cloud\/(?:aiplatform|businessaicode)|ai\/generativelanguage))[a-zA-Z0-9_/-]+\.proto/g)].map(m => m[0]))].sort();
  const goPackages = [...new Set([...latin.matchAll(/(?:google3\/)?(?:third_party\/(?:jetski|gemini_coder)|devtools\/jetski)\/[a-zA-Z0-9_/-]+(?=\/[a-zA-Z0-9_.-]+\.go)/g)].map(m => m[0].replace(/^google3\//, "")))].sort();
  const experiments = [...new Set([...latin.matchAll(/ExperimentEnabled\s+"([^"]+)"/g)].map(m => m[1]))].sort();
  return { envVars, endpoints, protos, goPackages, experiments };
}

function parseHelpFlags(helpText) {
  const flags = [];
  for (const line of helpText.split("\n")) {
    const goFlag = /^\s+(-{1,2}[a-zA-Z0-9_-]+)=([^\s:]+):\s*(.*)$/.exec(line);
    if (goFlag) { flags.push({ flag: goFlag[1], defaultValue: goFlag[2], description: goFlag[3].trim() }); continue; }
    const cliFlag = /^\s+(-{1,2}[a-zA-Z0-9_-]+)\s{2,}(.+)$/.exec(line);
    if (cliFlag) flags.push({ flag: cliFlag[1], defaultValue: null, description: cliFlag[2].trim() });
  }
  return flags;
}

export function renderMarkdown(report) {
  const lines = [
    "# Antigravity package scan", "",
    `Files, codesign entitlements, helpers, ConnectRPC protobufs, Go packages, protobuf descriptors, CLI flags, environment variables and endpoints from Antigravity desktop ${report.source.desktop.version} (CL ${report.source.desktop.changelist})${report.source.cli ? ` and Antigravity CLI ${report.source.cli.version}` : ""}.`, "",
    "Shipped package metadata shows what the installed bundle declares and links. It does not prove runtime activation, server behavior or network transmission.", "",
    "## Desktop bundle identity", "",
    `- **Bundle ID**: \`${report.bundle.bundle_id}\``,
    `- **Version**: \`${report.source.desktop.version}\` (CL \`${report.source.desktop.changelist}\`, built ${report.source.desktop.built_on || "unknown"})`,
    `- **Release branch**: \`${report.source.desktop.branch || "unknown"}\``,
    `- **Go toolchain**: \`${report.source.desktop.go_version || "unknown"}\``,
    `- **URL schemes**: ${report.bundle.url_schemes.map(s => `\`${s}://\``).join(", ") || "none"}`,
    `- **Auto-updater**: \`${report.bundle.auto_update_url || "none"}\``,
    `- **Desktop JS modules (\`app.asar/dist/\`)**: ${report.asar.dist_files.length} files`,
    `- **Unpacked skills (\`chrome-devtools-mcp\`)**: ${report.asar.unpacked_skills.length} skills`, "",
    "## Codesign entitlements and native helpers", "",
    "| Binary | Size | Entitlements |",
    "| --- | ---: | --- |",
    ...report.binaries.map(b => `| \`${b.path}\` | ${b.size.toLocaleString("en-US")} B | ${b.entitlements.length ? b.entitlements.map(e => `\`${e}\``).join(", ") : "none"} |`), "",
    "## ConnectRPC desktop protobufs (`app.asar/dist/proto/`)", "",
    ...report.asar.protos.map(p => `- \`${p.file}\`: ${p.exports.map(e => `\`${e}\``).join(", ")}`), "",
    `## Endpoints (${report.endpoints.length})`, "",
    ...report.endpoints.map(u => `- \`${u}\``), "",
    `## Environment variables (${report.env_vars.length})`, "",
    ...report.env_vars.map(v => `- \`${v}\``), "",
    `## Language server CLI flags (${report.language_server_flags.length})`, "",
    "| Flag | Default | Description |",
    "| --- | --- | --- |",
    ...report.language_server_flags.map(f => `| \`${f.flag}\` | ${f.defaultValue ? `\`${f.defaultValue}\`` : "—"} | ${f.description.replace(/\|/g, "\\|")} |`), "",
  ];
  if (report.cli_flags?.length) {
    lines.push(`## Antigravity CLI flags (${report.cli_flags.length})`, "", "| Flag | Description |", "| --- | --- |");
    for (const f of report.cli_flags) lines.push(`| \`${f.flag}\` | ${f.description.replace(/\|/g, "\\|")} |`);
    lines.push("");
  }
  lines.push(`## Go packages in \`language_server\` (${report.go_packages.length})`, "", ...report.go_packages.slice(0, 120).map(p => `- \`${p}\``));
  if (report.go_packages.length > 120) lines.push(`- … ${report.go_packages.length - 120} more in \`package-scan.json\`.`);
  lines.push("", `## Protobuf descriptors in \`language_server\` (${report.protos.length})`, "", ...report.protos.slice(0, 100).map(p => `- \`${p}\``));
  if (report.protos.length > 100) lines.push(`- … ${report.protos.length - 100} more in \`package-scan.json\`.`);
  lines.push("");
  return lines.join("\n");
}

export function main() {
  const current = JSON.parse(fs.readFileSync(path.join(repo, "work/current.json"), "utf8"));
  const releaseDir = path.join(repo, "work/releases", current.release);
  const acquisition = JSON.parse(fs.readFileSync(path.join(releaseDir, "acquisition.json"), "utf8"));
  const desktopRoot = acquisition.desktop.local_root;
  const asarDir = path.join(releaseDir, acquisition.layout.asar_extracted);

  const plist = JSON.parse(tryExec("plutil", ["-convert", "json", "-o", "-", path.join(desktopRoot, "Contents/Info.plist")]));
  const urlSchemes = (plist.CFBundleURLTypes ?? []).flatMap(t => t.CFBundleURLSchemes ?? []);
  const updateYml = fs.existsSync(path.join(desktopRoot, "Contents/Resources/app-update.yml"))
    ? fs.readFileSync(path.join(desktopRoot, "Contents/Resources/app-update.yml"), "utf8") : "";
  const updateUrl = updateYml.match(/^url:\s*(\S+)/m)?.[1] ?? null;

  const binaries = [
    "Contents/MacOS/Antigravity",
    "Contents/Resources/bin/language_server",
    "Contents/Resources/bin/agy-desktop-rtc",
    "Contents/Resources/bin/agy-desktop-helper",
    "Contents/Resources/bin/agy-desktop-script",
    "Contents/Resources/bin/cable_ble_scanner",
  ].map(rel => {
    const abs = path.join(desktopRoot, rel);
    return {
      path: `desktop/${rel}`,
      size: fs.existsSync(abs) ? fs.statSync(abs).size : 0,
      entitlements: fs.existsSync(abs) ? parseEntitlements(rel === "Contents/MacOS/Antigravity" ? desktopRoot : abs) : [],
    };
  });

  const distFiles = walkFiles(path.join(asarDir, "dist")).map(abs => ({
    path: path.relative(asarDir, abs).split(path.sep).join("/"),
    size: fs.statSync(abs).size,
  }));
  const asarProtos = distFiles.filter(f => f.path.startsWith("dist/proto/") && f.path.endsWith("_pb.js")).map(f => {
    const txt = fs.readFileSync(path.join(asarDir, f.path), "utf8");
    const exports = [...new Set([...txt.matchAll(/exports\.(\w+)\s*=/g)].map(m => m[1]))];
    return { file: f.path, exports };
  });
  const asarUrls = new Set();
  const asarEnvs = new Set();
  for (const f of distFiles) {
    if (!f.path.endsWith(".js")) continue;
    const txt = fs.readFileSync(path.join(asarDir, f.path), "utf8");
    for (const m of txt.matchAll(/https:\/\/[a-zA-Z0-9._/-]+/g)) {
      if (!/127\.0\.0\.1|localhost|w3\.org|example\.|chromium\.org|d-project|denso-wave|opensource\.org/.test(m[0])) asarUrls.add(m[0]);
    }
    for (const m of txt.matchAll(/process\.env\.([A-Z][A-Z0-9_]{2,})|process\.env\[['"]([A-Z][A-Z0-9_]{2,})['"]\]/g)) {
      asarEnvs.add(m[1] || m[2]);
    }
  }
  const unpackedSkillsRoot = path.join(desktopRoot, "Contents/Resources/app.asar.unpacked/node_modules/chrome-devtools-mcp/skills");
  const unpackedSkills = walkFiles(unpackedSkillsRoot)
    .filter(f => path.basename(f) === "SKILL.md")
    .map(f => path.relative(path.join(desktopRoot, "Contents/Resources"), f).split(path.sep).join("/"));

  const lsBin = path.join(desktopRoot, "Contents/Resources/bin/language_server");
  const goMeta = scanGoBinaryMetadata(lsBin);
  const lsHelp = tryExec(lsBin, ["--help"]);
  const lsFlags = parseHelpFlags(lsHelp);

  let cliFlags = [];
  let cliSubcommands = [];
  if (acquisition.cli?.local_path && fs.existsSync(acquisition.cli.local_path)) {
    const cliHelp = tryExec(acquisition.cli.local_path, ["--help"]);
    cliFlags = parseHelpFlags(cliHelp);
    const subSection = cliHelp.split("Available subcommands:")[1] || "";
    for (const line of subSection.split("\n")) {
      const m = /^\s+([a-z][a-z0-9-]+)\s{2,}(.+)$/.exec(line);
      if (m) cliSubcommands.push({ name: m[1], description: m[2].trim() });
    }
  }

  const allEndpoints = [...new Set([...goMeta.endpoints, ...asarUrls, ...(updateUrl ? [updateUrl] : [])])].sort();
  const allEnvVars = [...new Set([...goMeta.envVars, ...asarEnvs])].sort();

  const report = {
    schema: 1,
    product: "Antigravity",
    source: {
      desktop: {
        version: acquisition.desktop.version,
        changelist: acquisition.desktop.changelist,
        built_on: acquisition.desktop.built_on,
        branch: acquisition.desktop.branch,
        go_version: acquisition.desktop.go_version,
      },
      cli: acquisition.cli ? { version: acquisition.cli.version, sha256: acquisition.cli.sha256 } : null,
    },
    bundle: {
      bundle_id: plist.CFBundleIdentifier,
      url_schemes: urlSchemes,
      auto_update_url: updateUrl,
      asar_integrity: plist.ElectronAsarIntegrity ?? {},
    },
    binaries,
    asar: {
      dist_files: distFiles,
      protos: asarProtos,
      unpacked_skills: unpackedSkills,
    },
    experiments: goMeta.experiments,
    endpoints: allEndpoints,
    env_vars: allEnvVars,
    language_server_flags: lsFlags,
    cli_flags: cliFlags,
    cli_subcommands: cliSubcommands,
    go_packages: goMeta.goPackages,
    protos: goMeta.protos,
  };

  const outDir = path.join(repo, "outputs");
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "package-scan.json"), `${JSON.stringify(report, null, 2)}\n`);
  fs.writeFileSync(path.join(outDir, "package-scan.md"), renderMarkdown(report));
  console.log(JSON.stringify({
    product: "Antigravity",
    dist_files: distFiles.length,
    endpoints: allEndpoints.length,
    env_vars: allEnvVars.length,
    ls_flags: lsFlags.length,
    cli_flags: cliFlags.length,
    go_packages: goMeta.goPackages.length,
    protos: goMeta.protos.length,
  }));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
