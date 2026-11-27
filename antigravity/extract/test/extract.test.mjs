import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const outputsDir = path.join(root, "outputs");
const readJson = name => JSON.parse(fs.readFileSync(path.join(outputsDir, name), "utf8"));
const readText = name => fs.readFileSync(path.join(outputsDir, name), "utf8");

test("published Antigravity records are structured, uniquely identified, and provenance-backed", () => {
  const doc = readJson("source-records.json");
  const summary = readJson("capture-summary.json");
  const md = readText("source-records.md");
  assert.equal(doc.area, "antigravity-source-records");
  assert.equal(doc.item_count, doc.items.length);
  assert.equal(summary.total_records, doc.items.length);
  assert.ok(doc.items.length >= 100, `expected >= 100 records, got ${doc.items.length}`);

  const ids = new Set();
  const titles = new Set();
  for (const item of doc.items) {
    assert.ok(item.id && !ids.has(item.id), `duplicate or missing id: ${item.id}`);
    assert.ok(item.title && !titles.has(item.title), `duplicate or missing title: ${item.title}`);
    ids.add(item.id);
    titles.add(item.title);
    assert.ok(item.text.length > 0, `empty text for ${item.id}`);
    assert.ok(Array.isArray(item.provenance) && item.provenance.length > 0, `missing provenance for ${item.id}`);
    assert.ok(md.includes(`### ${item.title}\n`), `missing Markdown heading for ${item.title}`);
    for (const p of item.provenance) {
      assert.ok(p.file && !p.file.startsWith("/Users/"), `local home path leaked in ${item.id}: ${p.file}`);
      assert.match(p.span_sha256, /^[0-9a-f]{64}$/);
    }
  }
});

test("core Go embedded templates, built-in skills, and Teamwork/LEMMA prompts are present", () => {
  const doc = readJson("source-records.json");
  const embedded = readJson("embedded-files.json");
  const allText = doc.items.map(i => i.text).join("\n");
  assert.ok(embedded.count >= 40, `expected >= 40 go:embed files, got ${embedded.count}`);
  for (const needle of [
    "antigravity_identity",
    "generic-system-prompt",
    "# When to Use Artifacts",
    "Follow these behavioral guidelines",
    "Every turn re-sends the whole conversation",
    "Slash commands are user-facing",
    "name: antigravity-guide",
    "name: agy-customizations",
    "name: swarm",
    "PROJECT SENTINEL",
    "VICTORY AUDITOR",
    "FORENSIC AUDITOR",
    "GetMendelFlags",
    "LS_CLOUD_CODE_ENDPOINT",
  ]) {
    assert.ok(allText.includes(needle), `missing expected Antigravity evidence: ${needle}`);
  }
});

test("Binwalk scan records embedded archives, Python runtime, Jetbox Web UI, and carved ripgrep Mach-O", () => {
  const binwalk = readJson("binwalk-scan.json");
  const binwalkMd = readText("binwalk-scan.md");
  const ls = binwalk.targets.find(t => t.path === "desktop/Contents/Resources/bin/language_server");
  assert.ok(ls, "missing language_server binwalk target");
  assert.ok(ls.embedded_payloads.some(p => p.kind === "embedded-macho" && /ripgrep/i.test(p.identity)));
  assert.ok(ls.embedded_payloads.some(p => p.kind === "tar.gz" && /Python 3\.13/.test(p.identity)));
  assert.ok(ls.embedded_payloads.some(p => p.kind === "tar.gz" && /_tsserver\.js/.test(p.identity)));
  assert.ok(ls.embedded_payloads.some(p => p.kind === "zip" && /Web UI/.test(p.identity)));
  assert.ok(ls.embedded_payloads.some(p => p.kind === "gzip-proto-descriptors" && p.count >= 15));
  assert.match(binwalkMd, /Embedded ripgrep \(rg\) Mach-O arm64 executable/);
});

test("package scan captures endpoints, env vars, entitlements, ConnectRPC protos, and CLI flags", () => {
  const pkg = readJson("package-scan.json");
  assert.equal(pkg.bundle.bundle_id, "com.google.antigravity");
  assert.ok(pkg.endpoints.some(u => u.includes("daily-cloudcode-pa.googleapis.com")));
  assert.ok(pkg.endpoints.some(u => u.includes("generativelanguage.googleapis.com")));
  assert.ok(pkg.env_vars.includes("ANTIGRAVITY_CSRF_TOKEN"));
  assert.ok(pkg.language_server_flags.length >= 50);
  assert.ok(pkg.go_packages.length >= 300);
  assert.ok(pkg.asar.protos.some(p => p.exports.includes("ActuatorService")));
});
