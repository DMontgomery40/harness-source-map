#!/usr/bin/env node
// Pin and inventory the locally installed Antigravity desktop app (from Antigravity.dmg)
// and optional standalone Antigravity CLI/ACP binary. Writes only to gitignored antigravity/work/.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { asarInventory } from "../../cursor/extract/binwalk-scan.mjs";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sha256File = file => {
  const hash = createHash("sha256");
  const fd = fs.openSync(file, "r");
  const buf = Buffer.allocUnsafe(1024 * 1024);
  try {
    let n;
    while ((n = fs.readSync(fd, buf, 0, buf.length, null)) > 0) hash.update(buf.subarray(0, n));
  } finally {
    fs.closeSync(fd);
  }
  return hash.digest("hex");
};

function parsePlist(plistPath) {
  const json = execFileSync("plutil", ["-convert", "json", "-o", "-", plistPath], { encoding: "utf8" });
  return JSON.parse(json);
}

function tryExec(cmd, args) {
  try {
    return execFileSync(cmd, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 15_000 }).trim();
  } catch (err) {
    return (err.stdout || err.stderr || "").toString().trim();
  }
}

function detectCliBinary(explicit) {
  if (explicit) return fs.existsSync(explicit) ? path.resolve(explicit) : null;
  const managedRoot = path.join(os.homedir(), ".t3/tools/antigravity-acp/darwin-arm64/versions");
  if (fs.existsSync(managedRoot)) {
    const dirs = fs.readdirSync(managedRoot, { withFileTypes: true })
      .filter(d => d.isDirectory())
      .map(d => path.join(managedRoot, d.name, "antigravity"))
      .filter(p => fs.existsSync(p))
      .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
    if (dirs.length) return dirs[0];
  }
  for (const name of ["antigravity", "agy"]) {
    const which = tryExec("which", [name]);
    if (which && fs.existsSync(which)) return which;
  }
  return null;
}

export function acquire({ desktopPath = "/Applications/Antigravity.app", cliPath = null, dmgPath = null } = {}) {
  const desktopRoot = path.resolve(desktopPath);
  if (!fs.existsSync(path.join(desktopRoot, "Contents/Info.plist"))) {
    throw new Error(`Antigravity desktop app not found at ${desktopRoot}`);
  }
  const plist = parsePlist(path.join(desktopRoot, "Contents/Info.plist"));
  const version = plist.CFBundleShortVersionString || plist.CFBundleVersion || "unknown";
  const lsBin = path.join(desktopRoot, "Contents/Resources/bin/language_server");
  const asarFile = path.join(desktopRoot, "Contents/Resources/app.asar");
  const stampText = tryExec(lsBin, ["--stamp"]);
  const clMatch = stampText.match(/Built at CL:\s*(\d+)/);
  const builtOnMatch = stampText.match(/Built on:\s*(.+)/);
  const branchMatch = stampText.match(/based on\s+(\S+)/);
  const goVersionLine = tryExec("go", ["version", "-m", lsBin]).split("\n")[0] || "";
  const goVersion = goVersionLine.includes(": ") ? goVersionLine.split(": ").slice(1).join(": ") : "";
  const lsSha256 = sha256File(lsBin);
  const asarSha256 = sha256File(asarFile);

  const detectedCli = detectCliBinary(cliPath);
  let cli = null;
  if (detectedCli) {
    const cliVersion = tryExec(detectedCli, ["--version"]).split("\n")[0] || "unknown";
    const cliSha = sha256File(detectedCli);
    const cliGoLine = tryExec("go", ["version", "-m", detectedCli]).split("\n")[0] || "";
    cli = {
      version: cliVersion,
      sha256: cliSha,
      size: fs.statSync(detectedCli).size,
      go_version: cliGoLine.includes(": ") ? cliGoLine.split(": ").slice(1).join(": ") : "",
      architecture: process.arch,
      local_path: detectedCli,
    };
  }

  let dmg = null;
  const candidateDmg = dmgPath || path.join(os.homedir(), "Downloads/Antigravity.dmg");
  if (fs.existsSync(candidateDmg)) {
    dmg = {
      filename: path.basename(candidateDmg),
      size: fs.statSync(candidateDmg).size,
      sha256: sha256File(candidateDmg),
    };
  }

  const cl = clMatch ? clMatch[1] : "unknown";
  const artifactSha = createHash("sha256")
    .update(JSON.stringify({ version, cl, lsSha256, asarSha256, cliSha: cli?.sha256 ?? null }))
    .digest("hex");
  const releaseId = `${version}-cl${cl}-${artifactSha.slice(0, 16)}`;
  const releaseDir = path.join(repo, "work/releases", releaseId);
  const asarExtractDir = path.join(releaseDir, "asar-extracted");
  fs.mkdirSync(releaseDir, { recursive: true });
  const asarInfo = asarInventory(asarFile, { extractDir: asarExtractDir });

  const acquisition = {
    schema: 1,
    product: "Antigravity",
    release: releaseId,
    acquired_at: new Date().toISOString(),
    artifact_identity: {
      algorithm: "sha256",
      sha256: artifactSha,
      components: {
        language_server_sha256: lsSha256,
        app_asar_sha256: asarSha256,
        ...(cli ? { cli_sha256: cli.sha256 } : {}),
      },
    },
    desktop: {
      version,
      bundle_id: plist.CFBundleIdentifier,
      changelist: cl,
      built_on: builtOnMatch ? builtOnMatch[1].trim() : null,
      branch: branchMatch ? branchMatch[1].trim() : null,
      go_version: goVersion,
      architecture: process.arch,
      language_server_size: fs.statSync(lsBin).size,
      language_server_sha256: lsSha256,
      app_asar_size: fs.statSync(asarFile).size,
      app_asar_sha256: asarSha256,
      asar_entries: asarInfo.entries,
      asar_unpacked_entries: asarInfo.unpacked_entries,
      local_root: desktopRoot,
    },
    cli,
    dmg,
    layout: {
      asar_extracted: "asar-extracted",
    },
  };

  fs.writeFileSync(path.join(releaseDir, "acquisition.json"), `${JSON.stringify(acquisition, null, 2)}\n`);
  fs.writeFileSync(path.join(repo, "work/current.json"), `${JSON.stringify({ release: releaseId }, null, 2)}\n`);
  return acquisition;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  let desktopPath = "/Applications/Antigravity.app";
  let cliPath = null;
  let dmgPath = null;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--desktop") desktopPath = args[++i];
    else if (args[i] === "--cli") cliPath = args[++i];
    else if (args[i] === "--dmg") dmgPath = args[++i];
    else throw new Error(`Unknown argument: ${args[i]}`);
  }
  const acq = acquire({ desktopPath, cliPath, dmgPath });
  console.log(JSON.stringify({
    release: acq.release,
    desktop_version: acq.desktop.version,
    changelist: acq.desktop.changelist,
    asar_entries: acq.desktop.asar_entries,
    cli_version: acq.cli?.version ?? null,
    dmg_sha256: acq.dmg?.sha256?.slice(0, 16) ?? null,
  }));
}
