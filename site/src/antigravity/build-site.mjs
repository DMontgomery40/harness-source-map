// The Antigravity section: the shared reference pages (site/src/codex/render.mjs) with Antigravity's names,
// the pinned desktop DMG install and standalone CLI, and the Binwalk and package scans.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { buildSite as buildReference } from "../codex/build-site.mjs";
import { escapeHtml } from "../shared/html.mjs";

export async function profile(sourceRoot) {
  const read = async name => JSON.parse(await readFile(path.join(sourceRoot, "outputs", name), "utf8"));
  const summary = await read("capture-summary.json");
  const binwalk = await read("binwalk-scan.json");
  const scan = await read("package-scan.json");
  const records = (await read("source-records.json")).items;
  const spans = records.filter(record => Number.isInteger(record.provenance?.[0]?.byte_start)).length;
  const captured = records.length - spans;
  const n = value => Number(value).toLocaleString("en-US");
  const { desktop, cli } = summary.release;
  const payloads = binwalk.targets.reduce((sum, target) => sum + (target.payloads?.length ?? 0), 0);
  return {
    product: "antigravity",
    additionalStyles: "\n    .page-title,.markdown-body :is(h2,h3,h4,p,li,td){overflow-wrap:anywhere}\n    .markdown-body code{word-break:break-word}",
    siteName: "Antigravity Source Map",
    indexTitle: "Antigravity Source Map · Desktop and CLI",
    shareTitle: "Antigravity Source Map: Desktop and CLI",
    description: "Antigravity desktop and CLI system prompt templates, built-in skills, Teamwork, Boost and LEMMA multi-agent prompts, safety guardrails, configuration and Binwalk build intel, read from the pinned shipped artifacts with byte provenance.",
    shareDescription: "Antigravity system prompt templates, skills, multi-agent prompts, configuration and Binwalk build intel, read from the shipped desktop app and CLI.",
    dek: "What the shipped Antigravity desktop app and CLI contain for the model: Go text/template system prompt modules, built-in skills, Teamwork, Boost and LEMMA agent prompts, safety guardrails and launch configuration, each tied to the shipped file it came from.",
    socialCard: null,
    featured: ["key-findings", "model-instructions", "skills-and-plugins", "teamwork-and-lemma-agents", "configuration", "binwalk-scan", "package-scan"],
    intro: false,
    guide: null,
    front: () => `        <div class="markdown-body">
          <p class="date">Desktop ${escapeHtml(desktop.version)} · CL <code>${escapeHtml(desktop.changelist)}</code> · CLI ${escapeHtml(cli.version)}</p>
          <p>${n(records.length)} records from the desktop <code>language_server</code>, <code>app.asar</code> and the standalone CLI/ACP binary: ${n(spans)} exact shipped byte spans with offset and SHA-256 provenance${captured ? `, plus ${n(captured)} captured <code>--help</code> listing${captured === 1 ? "" : "s"} with file and SHA-256 provenance` : ""}. Binwalk carved ${n(payloads)} embedded payloads across ${n(binwalk.targets.length)} shipped binaries and archives. The package scan lists ${n(scan.endpoints.length)} endpoints, ${n(scan.env_vars.length)} environment variables, ${n(scan.language_server_flags.length)} language server flags and ${n(scan.cli_flags.length)} CLI flags. Start with <a href="key-findings/">what Antigravity ships and embeds</a>.</p>
          <p>Shipped bytes show what the client contains and how it can assemble a request; they do not show that a server selected a prompt or delivered it to a model. Trace does not read Antigravity sessions yet; <a href="/trace/">Trace</a> opens Claude Code, Codex/ChatGPT, OpenCode and Cursor sessions and T3 Code thread families.</p>
        </div>
`
  };
}

export async function buildSite({ sourceRoot, outFile, categories }) {
  return await buildReference({ sourceRoot, outFile, categories: categories.map(category => ({ ...category, files: category.files.map(file => ({ ...file, navKey: file.slug ?? file.path })) })), profile: await profile(sourceRoot) });
}
