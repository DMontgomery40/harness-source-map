// Antigravity's records, read from the pinned desktop DMG install (Antigravity.app) and
// standalone CLI/ACP binary (antigravity/outputs), mapped onto the seven shared sidebar sections.
import { Marked } from "marked";

const count = (n, one, many = `${one}s`) => `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;

// The shared records contract (site/src/shared/record-sections.mjs) is `## group` over `### record`.
// The extractor writes `# group` over `## record`, so shift every heading after the title down one
// level. The lexer keeps headings inside fenced prompt text untouched. A file already at the shared
// levels (no second top-level heading) passes through unchanged.
const lexer = new Marked();
export function shiftRecordHeadings(raw) {
  const tokens = lexer.lexer(raw);
  if (tokens.filter(t => t.type === "heading" && t.depth === 1).length < 2) return raw;
  let seenTitle = false;
  return tokens.map(t => {
    if (t.type !== "heading" || t.depth >= 6) return t.raw;
    if (t.depth === 1 && !seenTitle) { seenTitle = true; return t.raw; }
    return t.raw.replace(/^#{1,5}/, m => `${m}#`);
  }).join("");
}

// Byte-span records keep the exact shipped bytes and offset; captured --help listings keep the file and hashes.
const provenanceNote = records => {
  const captured = records.filter(r => !Number.isInteger(r.provenance?.[0]?.byte_start)).length;
  if (!captured) return "Each entry preserves the exact shipped bytes, offset, and SHA-256 provenance.";
  return `${count(records.length - captured, "entry", "entries")} preserve the exact shipped bytes, offset, and SHA-256 provenance; ${count(captured, "captured --help listing")} ${captured === 1 ? "keeps" : "keep"} its file and SHA-256 provenance.`;
};

const reviewed = (slug, title, groups, intro) => ({
  path: "outputs/source-records.md",
  anchor: slug,
  slug,
  format: "markdown",
  title,
  defaultOpen: true,
  records: { file: "outputs/source-records.json" },
  transform: shiftRecordHeadings,
  includeRecord: r => groups.includes(r.group),
  intro: records => `${count(records.length, "reviewed record")} from the shipped Antigravity artifacts: ${intro} ${provenanceNote(records)}`,
});

const page = (name, title, options = {}) => ({
  path: `outputs/${name}`,
  anchor: name.replace(/[^a-z0-9]+/g, "-"),
  slug: name.replace(/\.(md|json)$/, ""),
  format: name.endsWith(".md") ? "markdown" : "source",
  title,
  defaultOpen: false,
  records: false,
  ...options,
});

export const categories = [
  {
    label: "Overview",
    files: [page("key-findings.md", "What Antigravity ships and embeds", { defaultOpen: true })],
  },
  {
    label: "Model instructions",
    files: [
      reviewed(
        "model-instructions",
        "System prompt templates and identity",
        ["Model instructions"],
        "the Go text/template system prompt modules (identity, guidelines, artifacts, communication style, persistent context, skills, slash commands) recovered from language_server.",
      ),
    ],
  },
  {
    label: "Prompts",
    files: [
      reviewed(
        "runtime-prompts",
        "Step, slash-command and mode prompts",
        ["Runtime and step prompts"],
        "step-string templates, /grill-me, /goal, non-interactive mode, and teamwork handoff reminders.",
      ),
      reviewed(
        "safety-guardrails",
        "Browser, CUA and command safety guardrails",
        ["Safety and approval guardrails"],
        "Browser and Computer Use BLOCK policies, destructive CLI command rules, and runtime denial messages.",
      ),
    ],
  },
  {
    label: "Tools and features",
    files: [
      reviewed(
        "tools-and-subagents",
        "Tools, voice thinker and workflow runner",
        ["Tools and subagents"],
        "voice thinker-agent tool templates, native swarm tool instructions, embedded run_workflow Python runner, and JSON tool schemas.",
      ),
      reviewed(
        "skills-and-plugins",
        "Built-in skills and swarm plugin",
        ["Skills and plugins"],
        "the Go-embedded built-in SKILL.md files, customization and Antigravity reference docs, swarm_board sidecar manifests, and unpacked chrome-devtools-mcp skills.",
      ),
      reviewed(
        "teamwork-and-lemma-agents",
        "Teamwork, Boost and LEMMA multi-agent prompts",
        ["Teamwork, Boost and LEMMA agents"],
        "the full embedded multi-agent role prompts (Project Sentinel, Dispatch-Only/Layer/Group Orchestrators, Victory/Forensic/Dependency Auditors, LEMMA Provers, and Falsers).",
      ),
    ],
  },
  {
    label: "Configuration",
    files: [
      reviewed(
        "configuration",
        "Launch flags, Mendel flags and desktop host",
        ["Configuration and launch"],
        "desktop app.asar launch defaults, remote SSH persistent-mode flags, Mendel flag sync, Computer Use gating, and language_server/CLI flag surfaces.",
      ),
    ],
  },
  {
    label: "Build intel",
    files: [
      page("binwalk-scan.md", "Binwalk: embedded payloads and carved binaries"),
      page("package-scan.md", "Package scan: entitlements, endpoints, env vars and Go packages"),
    ],
  },
  {
    label: "Evidence and archive",
    files: [
      page("embedded-files.json", "Embedded Go virtual filesystem manifest"),
      page("source-manifest.json", "Pinned release, Mach-O sections and record counts"),
      page("capture-summary.json", "Release and extraction summary"),
    ],
  },
];

export const REVIEWED_GROUPS = [
  "Model instructions",
  "Runtime and step prompts",
  "Safety and approval guardrails",
  "Tools and subagents",
  "Skills and plugins",
  "Teamwork, Boost and LEMMA agents",
  "Configuration and launch",
];
const placed = categories.flatMap(c => c.files).filter(f => f.path === "outputs/source-records.md");
for (const group of REVIEWED_GROUPS) {
  if (placed.filter(f => f.includeRecord({ group })).length !== 1) {
    throw new Error(`Antigravity reviewed group ${group} must be on exactly one page`);
  }
}
