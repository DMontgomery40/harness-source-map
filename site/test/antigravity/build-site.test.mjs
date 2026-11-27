import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, symlink } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { buildSite } from "../../src/antigravity/build-site.mjs";
import { categories } from "../../src/antigravity/catalog.mjs";
import { buildTrace } from "../../src/shared/trace-build.mjs";
import { renderLanding } from "../../src/shared/landing.mjs";
import { indexItems, parseQuery, search } from "../../src/shared/search/query.js";
import { SITE, productOrigin } from "../../src/shared/site.mjs";
import { renderRootIndex, writeProductDocs } from "../../src/shared/llms.mjs";
import { productLabel } from "../../trace/products.js";

const sourceRoot = fileURLToPath(new URL("../../../antigravity/", import.meta.url));
const viewer = fileURLToPath(new URL("../../trace/", import.meta.url));

test("Antigravity is a site product with its own label, landing card and agent index entry", () => {
  assert.deepEqual(SITE.products.antigravity, { path: "antigravity", label: "Antigravity" });
  assert.equal(productLabel("antigravity"), "Antigravity");
  const landing = renderLanding();
  assert.match(landing, /href="antigravity\/"/);
  assert.match(landing, /<span class="kicker">Google<\/span>\s*<span class="choice-title">Antigravity<\/span>/);
  assert.match(landing, /<meta name="description" content="[^"]*Antigravity[^"]*T3 Code/);
  assert.doesNotMatch(landing, /\bCodex(?!\/ChatGPT| CLI)\b/);
  assert.ok(renderRootIndex().includes(`[Antigravity](${productOrigin("antigravity")}/llms.txt)`));
});

test("every shipped Antigravity record is published on exactly one reference page, with its byte provenance", async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), "antigravity-site-"));
  try {
    await symlink(viewer, path.join(dir, "trace"), "dir");
    const context = await buildSite({ sourceRoot, outFile: path.join(dir, "dist/antigravity/index.html"), categories });
    await writeProductDocs({ outDir: path.join(dir, "dist/antigravity"), product: "antigravity", categories, documents: context.documents });
    const records = JSON.parse(await readFile(path.join(sourceRoot, "outputs/source-records.json"), "utf8")).items;
    assert.equal(records.length, 166);
    const index = JSON.parse(await readFile(path.join(dir, "dist/antigravity/search-index.json"), "utf8"));
    const recordItems = index.items.filter(item => item.k !== "h");
    assert.equal(recordItems.length, records.length);
    assert.deepEqual(new Set(recordItems.map(item => item.t)), new Set(records.map(record => record.title)));
    // Shipped binaries and archives: every record names its file; every byte span keeps its offset
    // (captured --help output has a file and hashes but no span).
    assert.ok(recordItems.every(item => item.f !== undefined));
    const spans = records.filter(record => Number.isInteger(record.provenance?.[0]?.byte_start));
    assert.ok(spans.length > 150);
    assert.equal(recordItems.filter(item => Number.isInteger(item.o)).length, spans.length);

    const home = await readFile(path.join(dir, "dist/antigravity/index.html"), "utf8");
    assert.match(home, /Antigravity Source Map/);
    assert.match(home, /Desktop 2\.35\.2 · CL <code>1029311855<\/code> · CLI 1\.5\.13/);
    assert.match(home, /166 records from the desktop/);
    assert.match(home, /164 exact shipped byte spans[^<]*, plus 2 captured <code>--help<\/code> listings/);
    assert.match(home, /Binwalk carved [\d,]+ embedded payloads/);
    assert.match(home, /href="\/trace\/"/);
    assert.ok(!home.includes(os.homedir()), "no local home path in the built page");

    const instructions = await readFile(path.join(dir, "dist/antigravity/model-instructions/index.html"), "utf8");
    assert.match(instructions, /System prompt template: artifacts/);
    assert.ok(instructions.includes(`type="text/markdown" href="${productOrigin("antigravity")}/model-instructions.md"`));
    const markdown = await readFile(path.join(dir, "dist/antigravity/model-instructions.md"), "utf8");
    assert.ok(markdown.endsWith(context.documents.find(document => document.slug === "model-instructions").source));
    const llms = await readFile(path.join(dir, "dist/antigravity/llms.txt"), "utf8");
    assert.match(llms, /# .*: Antigravity/);
    assert.ok(llms.includes(`${productOrigin("antigravity")}/teamwork-and-lemma-agents.md`));

    for (const query of ["in:antigravity system prompt", "in:agy system prompt"]) {
      assert.deepEqual([...parseQuery(query).products], ["antigravity"]);
      assert.ok(search(indexItems(index), parseQuery(query)).total > 0, query);
    }

    const built = await buildTrace({ siteRoot: dir, sourceRoot, categories, siteId: "antigravity", origin: productOrigin("antigravity"), section: "antigravity", write: false });
    assert.ok(built.index.records.some(record => record.slug === "antigravity/model-instructions"));
    assert.ok(built.index.records.some(record => record.slug === "antigravity/teamwork-and-lemma-agents"));
    assert.equal(built.index.libVersion, "2.35.2 + CLI 1.5.13");
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
