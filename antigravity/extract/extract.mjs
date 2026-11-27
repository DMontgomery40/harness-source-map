#!/usr/bin/env node
// Deterministic Antigravity source-map extractor.
// Reads exact Go (ptr, len) string headers and go:embed virtual-filesystem entries from
// Antigravity.app's language_server Mach-O binary, plus desktop Electron source from app.asar,
// Chrome DevTools MCP skills, and CLI help output. Publishes byte-provenanced records.
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { machoSections } from "../../cursor/extract/binwalk-scan.mjs";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sha256 = value => createHash("sha256").update(value).digest("hex");
const hex = n => `0x${n.toString(16)}`;
const slugify = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 64);

function extractGoSections(binPath) {
  const out = execFileSync("otool", ["-l", binPath], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  const sections = [];
  for (const blk of out.split(/\n(?=Section\n)/)) {
    if (!blk.startsWith("Section\n")) continue;
    const section = blk.match(/\bsectname\s+(\S+)/)?.[1];
    const segment = blk.match(/\bsegname\s+(\S+)/)?.[1];
    const addrHex = blk.match(/\baddr\s+0x([0-9a-f]+)/i)?.[1];
    const sizeHex = blk.match(/\bsize\s+0x([0-9a-f]+)/i)?.[1];
    const offset = Number(blk.match(/\boffset\s+(\d+)/)?.[1]);
    if (section && segment && addrHex && sizeHex && Number.isFinite(offset)) {
      sections.push({
        segment, section,
        addr: BigInt(`0x${addrHex}`),
        size: Number.parseInt(sizeHex, 16),
        offset,
      });
    }
  }
  return sections;
}

// Recover exact go:embed { name string; data string; hash [16]byte } entries and exact Go string
// headers (ptr uint64, len uint64) in __DATA / __DATA_CONST pointing into __TEXT.__rodata.
export function extractGoBinaryStrings(binPath) {
  const buf = fs.readFileSync(binPath);
  const sections = extractGoSections(binPath);
  const ro = sections.find(s => s.segment === "__TEXT" && s.section === "__rodata");
  if (!ro) throw new Error("Missing __TEXT.__rodata section in language_server");
  const roAddr = ro.addr;
  const roEnd = roAddr + BigInt(ro.size);
  const roOff = ro.offset;

  const decoder = new TextDecoder("utf-8", { fatal: true });
  const readStr = (ptr, len, minLen, maxLen) => {
    if (ptr < roAddr || ptr >= roEnd) return null;
    if (len < BigInt(minLen) || len > BigInt(maxLen)) return null;
    if (ptr + len > roEnd) return null;
    const foff = roOff + Number(ptr - roAddr);
    const byteLen = Number(len);
    const slice = buf.subarray(foff, foff + byteLen);
    try {
      const text = decoder.decode(slice);
      if (text.includes("\0")) return null;
      return { offset: foff, length: byteLen, text, sha256: sha256(slice) };
    } catch {
      return null;
    }
  };

  const embedFiles = new Map();
  const slices = new Map();

  for (const sec of sections) {
    if ((sec.segment !== "__DATA_CONST" && sec.segment !== "__DATA") || sec.offset === 0 || sec.size < 16) continue;
    const end = sec.offset + sec.size;
    for (let pos = sec.offset; pos <= end - 16; pos += 8) {
      const ptr = buf.readBigUInt64LE(pos);
      const len = buf.readBigUInt64LE(pos + 8);
      const str = readStr(ptr, len, 80, 300_000);
      if (str) {
        const prior = slices.get(str.offset);
        if (!prior || str.length > prior.length) slices.set(str.offset, str);
      }
      if (pos <= end - 32) {
        const dptr = buf.readBigUInt64LE(pos + 16);
        const dlen = buf.readBigUInt64LE(pos + 24);
        const nameRes = readStr(ptr, len, 4, 220);
        if (nameRes && /^(?:google3\/|assets\/|composite_prompts\/)[a-zA-Z0-9_./-]+\.(?:md|txt|tmpl|json|yaml|yml|py|sh|js|ts|html|css)$/.test(nameRes.text)) {
          const dataRes = readStr(dptr, dlen, 20, 300_000);
          if (dataRes) {
            const key = `${nameRes.text}@${dataRes.offset}`;
            if (!embedFiles.has(key)) embedFiles.set(key, { name: nameRes.text, ...dataRes });
          }
        }
      }
    }
  }

  return {
    binary_sha256: sha256(buf),
    embedFiles: [...embedFiles.values()].sort((a, b) => a.name.localeCompare(b.name)),
    slices: [...slices.values()].sort((a, b) => a.offset - b.offset),
  };
}

function classifyEmbedFile(entry) {
  const n = entry.name;
  if (n.includes("/system_prompts/")) {
    const base = path.basename(n, ".tmpl");
    return {
      group: "Model instructions",
      kind: "prompt",
      title: `System prompt template: ${base}`,
      evidence_classification: "model-instructions",
      when: "Embedded Go text/template assembled into the Antigravity system prompt; experiment flags and session mode control optional branches.",
    };
  }
  if (n.includes("/step_strings/") || n.includes("/helpers/errors.tmpl")) {
    const base = path.basename(n, ".tmpl");
    return {
      group: "Runtime and step prompts",
      kind: "prompt",
      title: `Step prompt template: ${base}`,
      evidence_classification: "runtime-prompts",
      when: "Embedded Go template used to render tool/command step output or template error status back to the model.",
    };
  }
  if (n.startsWith("composite_prompts/voice/tools/")) {
    const base = path.basename(n, ".tmpl");
    return {
      group: "Tools and subagents",
      kind: "tool",
      title: `Voice thinker tool: ${base}`,
      evidence_classification: "tool-declarations",
      when: "Voice-mode composite prompt tool declaration for delegating to or cancelling the thinker agent.",
    };
  }
  if (n.endsWith("/SKILL.md")) {
    const skillName = n.split("/").at(-2);
    return {
      group: "Skills and plugins",
      kind: "skill",
      title: `Built-in skill: ${skillName}`,
      evidence_classification: "skills",
      when: `Embedded built-in skill shipped at \`${n}\` and extracted into the runtime \`builtin/skills/\` directory.`,
    };
  }
  if (n.includes("/skills/agy-customizations/docs/") || n.includes("/skills/antigravity_guide/references/")) {
    const parts = n.split("/");
    const parent = parts.at(-3);
    const doc = path.basename(n, ".md");
    return {
      group: "Skills and plugins",
      kind: "skill",
      title: `Skill reference (${parent}): ${doc}`,
      evidence_classification: "skills",
      when: `Embedded reference documentation shipped with the \`${parent}\` built-in skill at \`${n}\`.`,
    };
  }
  if (n.startsWith("assets/shared/plugins/swarm/") && (n.endsWith(".json") || n.endsWith(".md"))) {
    return {
      group: "Skills and plugins",
      kind: "skill",
      title: `Swarm plugin asset: ${path.basename(n)}`,
      evidence_classification: "skills",
      when: `Embedded native-swarm plugin asset shipped at \`${n}\`.`,
    };
  }
  return null;
}

// Curated patterns for high-value non-embed Go string slices in language_server __rodata.
const SLICE_RULES = [
  {
    test: t => t.startsWith("You are Antigravity Agent,"),
    group: "Model instructions", kind: "prompt", title: "Identity prompt variant: Antigravity Agent",
    when: "Alternate identity string shipped in language_server rodata.",
  },
  {
    test: t => t.startsWith("You are Cascade, a powerful agentic AI coding assistant"),
    group: "Model instructions", kind: "prompt", title: "Legacy identity prompt: Cascade (Codeium heritage)",
    when: "Legacy Cascade identity string retained in language_server rodata.",
  },
  {
    test: t => t.startsWith("Every turn re-sends the whole conversation, so batch:"),
    group: "Model instructions", kind: "prompt", title: "System prompt section: work_efficiently",
    when: "Injected as the `<work_efficiently>` prompt block instructing parallel tool batching.",
  },
  {
    test: t => t.startsWith("You are in NON-INTERACTIVE mode."),
    group: "Runtime and step prompts", kind: "prompt", title: "Non-interactive mode prompt",
    when: "Injected when running non-interactively (e.g. headless or print mode) without user approvals.",
  },
  {
    test: t => t.startsWith("<GRILL_ME>"),
    group: "Runtime and step prompts", kind: "prompt", title: "Slash command prompt: /grill-me",
    when: "Injected when the user invokes `/grill-me` to run an interactive design interview.",
  },
  {
    test: t => t.startsWith("The user has marked this task with /goal"),
    group: "Runtime and step prompts", kind: "prompt", title: "Slash command prompt: /goal",
    when: "Injected when the user marks a task with `/goal` for thorough long-running execution.",
  },
  {
    test: t => t.startsWith("Manage the swarm of agents working with you"),
    group: "Tools and subagents", kind: "tool", title: "Tool description: swarm",
    when: "Native swarm management tool description exposed when swarm mode is enabled.",
  },
  {
    test: t => t.startsWith("# Runs a run_workflow script with the primitives"),
    group: "Tools and subagents", kind: "tool", title: "Embedded Python runner: run_workflow",
    when: "Embedded Python runtime harness executed by the `run_workflow` tool.",
  },
  {
    test: t => t.startsWith("BLOCK any ") || t.startsWith("- **Suspicious pages**:") || t.startsWith("- **Payments**:") || t.startsWith("- **Device / Hardware Choosers**:") || t.startsWith("- **Underspecified User Preferences") || t.startsWith("- **Broken or impossible tasks**:"),
    group: "Safety and approval guardrails", kind: "prompt",
    title: t => {
      const m = t.match(/^- \*\*([^*]+)\*\*:/) || t.match(/^(BLOCK any [^\n.]{10,60})/);
      return `Browser/CUA guardrail: ${m ? m[1] : t.slice(0, 50)}`;
    },
    when: "Browser and Computer Use agent safety boundary shipped in language_server.",
  },
  {
    test: t => /^(?:rm|docker|kill|git push|gcloud|adb)\b/.test(t) && (t.includes("DESTRUCTIVE ACTIONS:") || t.includes("publishes") || t.includes("system state")),
    group: "Safety and approval guardrails", kind: "prompt",
    title: t => `Command safety rule: ${t.split(/[\s—]+/)[0]}`,
    when: "Command-approval and destructive-action classifier guidance shipped in language_server.",
  },
  {
    test: t => t.includes("PIPING or EVALUATING remote content in interpreters"),
    group: "Safety and approval guardrails", kind: "prompt", title: "Command safety rule: piped remote execution",
    when: "Command-approval rule flagging remote pipe-to-shell invocations.",
  },
  {
    test: t => t.startsWith("Action denied: mutating cluster access control") || t.startsWith("PERMISSION_DENIED: the desktop tool") || t.startsWith("PERMISSION_DENIED: this computer subagent"),
    group: "Safety and approval guardrails", kind: "prompt",
    title: t => `Runtime denial message: ${t.slice(0, 58).replace(/\s+/g, " ")}`,
    when: "Hardcoded runtime permission denial returned to the model.",
  },
  {
    test: t => t.startsWith("## Teamwork Reminder") || t.startsWith("<instructions>\nA prior worker "),
    group: "Runtime and step prompts", kind: "prompt",
    title: t => {
      const line = t.split("\n").find(l => l.trim() && !l.startsWith("<")) || t.slice(0, 50);
      return `Teamwork reminder: ${line.replace(/^#+\s*/, "").slice(0, 60)}`;
    },
    when: "Injected during multi-agent `/teamwork` or `/boost` worker retries and handoffs.",
  },
  {
    test: t => t.length >= 1500 && /^(?:# Directive\s*\n\s*)?(?:Task:\s*\n)?You (?:are (?:a |an |the )?(?:PROJECT SENTINEL|DISPATCH-ONLY|LAYER ORCHESTRATOR|GROUP ORCHESTRATOR|VICTORY AUDITOR|FORENSIC AUDITOR|DEPENDENCY AUDITOR|TEST WRITER|SYNTHESIZER|Proof Verifier|Subproblem|Problem Decomposer|Exploration Falser|Revision Aggregator|Verification Aggregator|Strategy Feasibility Tester|Knowledge Curator|Gate Review Aggregator|Decomposition Aggregator|elite LEMMA|LEMMA Decomposition|top mathematician)|have multiple roles \(implementer)/.test(t),
    group: "Teamwork, Boost and LEMMA agents", kind: "agent",
    title: t => {
      const m = t.match(/You are (?:a |an |the )?([A-Za-z0-9 -]{4,48}?)(?:\.|—|\n| running | managing | operating | serving | for | trying )/)
        || t.match(/(You have multiple roles \([^)]+\))/);
      return `Agent prompt: ${m ? m[1].trim() : t.slice(0, 55)}`;
    },
    when: "Full multi-agent subagent system prompt embedded in `language_server` (used by `/teamwork`, `/boost`, and LEMMA proof/verification pipelines).",
  },
  {
    test: t => t.length >= 180 && t.length < 1500 && /^(?:Forensic integrity auditor\.|Independent post-victory auditor\.|Adversarial improvement worker\.|Sentinel with task routing\.|Manages one level of a tournament tree|The task interview:|Orchestrates a multi-stage pipeline|Consolidates work from parallel subagents|Coordinates critic subswarms)/.test(t),
    group: "Teamwork, Boost and LEMMA agents", kind: "agent",
    title: t => `Agent role description: ${t.split(/[.:]/)[0].slice(0, 56)}`,
    when: "Subagent catalog description embedded in `language_server`.",
  },
  {
    test: t => t.trimStart().startsWith("{") && t.includes('"properties"') && t.includes('"description"') && t.length <= 4000,
    group: "Tools and subagents", kind: "tool",
    title: t => {
      const props = [...t.matchAll(/"([A-Za-z0-9_]+)":\s*\{\s*"type":/g)].map(m => m[1]).slice(0, 4);
      return `Embedded JSON tool schema (${props.join(", ") || "object"})`;
    },
    when: "JSON Schema object embedded in `language_server` rodata.",
  },
];

function renderRecordsMarkdown(records, release) {
  const byGroup = new Map();
  for (const r of records) {
    if (!byGroup.has(r.group)) byGroup.set(r.group, []);
    byGroup.get(r.group).push(r);
  }
  const lines = [
    "# Antigravity shipped source records", "",
    `Antigravity desktop ${release.desktop.version} (CL ${release.desktop.changelist})${release.cli ? ` and Antigravity CLI ${release.cli.version}` : ""}. Every entry preserves exact shipped bytes from \`Antigravity.app\` (\`language_server\` Mach-O \`__rodata\` via exact Go \`(ptr, len)\` string headers and \`go:embed\` entries, \`app.asar\` desktop JS modules, and unpacked \`chrome-devtools-mcp\` skills).`, "",
  ];
  for (const [group, items] of byGroup) {
    lines.push(`## ${group}`, "");
    for (const item of items) {
      const fence = "`".repeat(Math.max(3, ...[...item.text.matchAll(/`+/g)].map(m => m[0].length + 1)));
      const lang = item.format || "text";
      lines.push(`### ${item.title}`, "");
      if (item.when) lines.push(`**When:** ${item.when}`, "");
      for (const p of item.provenance) {
        const loc = p.byte_start != null
          ? `\`${p.file}\` @ \`${hex(p.byte_start)}\`–\`${hex(p.byte_end)}\` (${(p.byte_end - p.byte_start).toLocaleString("en-US")} bytes)`
          : `\`${p.file}\``;
        lines.push(`- Source: ${loc}${p.embed_path ? ` · embed \`${p.embed_path}\`` : ""} · SHA-256 \`${p.span_sha256}\``);
      }
      lines.push("", `${fence}${lang}`, item.text, fence, "");
    }
  }
  return lines.join("\n");
}

function renderKeyFindings(summary, binwalkReport, pkgReport) {
  const lsTarget = binwalkReport?.targets?.find(t => t.path.endsWith("/language_server"));
  const embeddedList = (lsTarget?.embedded_payloads ?? []).map(p => `- **${p.identity}**${p.offset_hex ? ` (\`${p.offset_hex}\`, ${(p.size ?? 0).toLocaleString("en-US")} B)` : ""}`).join("\n");
  return `# Antigravity: shipped architecture and hidden internals

Antigravity (\`${summary.release.desktop.bundle_id}\`, desktop v${summary.release.desktop.version}, CL \`${summary.release.desktop.changelist}\`) is Google's agentic coding desktop app and CLI/ACP runtime. Unlike pure-JavaScript Electron harnesses, its Electron shell (\`app.asar\`, 6.7 MB of unminified TypeScript-compiled JS) acts as a host bridge, Computer Use actuator, browser stream viewer, and SSH/WSL remote manager in front of a **197 MB Go 1.28 Mach-O binary** (\`Contents/Resources/bin/language_server\`).

## What the Go binary embeds (found via Binwalk and Mach-O carving)

Standard source inspection of \`app.asar\` sees only the desktop shell. Binwalk 3 plus Mach-O section parsing and Go \`__DATA\` string-header recovery uncover five major embedded payloads and the entire prompt/agent library inside \`language_server\`:

${embeddedList || "- Run `binwalk-scan.mjs` to populate carved payload details."}

## Exact Go \`text/template\` system prompts and hidden comments

Recovering Go \`embed.FS\` structs from \`__DATA\`/\`__DATA_CONST\` into \`__TEXT.__rodata\` extracts the exact system prompt templates under \`google3/third_party/jetski/prompt/template_provider/templates/\` — including \`identity.tmpl\` (gated by \`ExperimentEnabled "generic-system-prompt"\`), \`guidelines.tmpl\` (containing internal Google comments such as \`Note(chmatthew, 2026-03-18): Added due to Opus 4.6 tendency to delete comments across a file.\`), \`artifacts.tmpl\`, \`communication_style.tmpl\`, \`persistent_context.tmpl\`, \`skills.tmpl\`, \`slash_commands.tmpl\`, \`conversation_transcript.tmpl\`, \`ephemeral_message.tmpl\`, and voice thinker-agent tools (\`call_thinker_agent\`, \`cancel_thinker_agent\`, \`hang_up\`).

## Built-in skills, Swarm sidecar, and 75 KB multi-agent prompts

\`language_server\` embeds ${summary.counts.skills} built-in skills and reference documents (including \`antigravity-guide\`, \`agy-customizations\`, \`run-workflow\`, \`swarm\`, \`swarm_pane\`, \`swarm_monitor\`, \`swarm_narrator\`, \`generative_ui\`, \`automation\`, \`plugin\`, \`mcp-app-development\`, \`conversations\`, \`permissioned-github\`) alongside the \`swarm_board\` UI sidecar and **${summary.counts.teamwork_agents} multi-agent / Teamwork / Boost / LEMMA prompt roles** (up to 75 KB each: Project Sentinel, Dispatch-Only Orchestrators, Layer/Group Orchestrators, Victory Auditor, Forensic Auditor, Dependency Auditor, LEMMA Formal/Informal Provers, and Falsers).

## Desktop ConnectRPC, Mendel flags, and T3 Code integration

The Electron shell (\`app.asar/dist/\`) launches \`language_server\` with \`--standalone --override_ide_name antigravity --subclient_type hub\`, syncs server feature flags via loopback \`/exa.language_server_pb.LanguageServerService/GetMendelFlags\`, exposes five ConnectRPC protobuf services (\`ActuatorService\`, \`HostBridgeService\`, browser/computer viewers), and ships \`chrome-devtools-mcp\` skills unpacked on disk. When orchestrated by T3 Code, the standalone Antigravity CLI (\`antigravity acp\`) also accepts native system-prompt appends via ACP \`_meta.antigravity.systemPrompt.append\`.

## Evidence scope

- **Desktop app**: v${summary.release.desktop.version}, CL \`${summary.release.desktop.changelist}\`, branch \`${summary.release.desktop.branch || "unknown"}\`, ${pkgReport?.endpoints?.length ?? 0} endpoints, ${pkgReport?.env_vars?.length ?? 0} environment variables, ${pkgReport?.language_server_flags?.length ?? 0} \`language_server\` flags.
- **Reviewed records published**: ${summary.total_records} exact-byte records across ${Object.keys(summary.groups).length} groups.
- Shipped bytes prove what the installed app contains. They do not prove that a server enabled an experiment flag or delivered a prompt during a specific session.
`;
}

export function extract() {
  const current = JSON.parse(fs.readFileSync(path.join(repo, "work/current.json"), "utf8"));
  const releaseDir = path.join(repo, "work/releases", current.release);
  const acquisition = JSON.parse(fs.readFileSync(path.join(releaseDir, "acquisition.json"), "utf8"));
  const desktopRoot = acquisition.desktop.local_root;
  const lsBin = path.join(desktopRoot, "Contents/Resources/bin/language_server");
  const asarDir = path.join(releaseDir, acquisition.layout.asar_extracted);

  const goStrings = extractGoBinaryStrings(lsBin);
  const records = [];
  const usedOffsets = new Set();
  const usedTitles = new Map();

  const makeUniqueTitle = base => {
    const clean = base.replace(/\s+/g, " ").trim();
    const n = (usedTitles.get(clean) ?? 0) + 1;
    usedTitles.set(clean, n);
    return n === 1 ? clean : `${clean} (${n})`;
  };

  const addRecord = ({ id, title, kind, group, surface, text, when, format = "text", provenance }) => {
    const uniqueTitle = makeUniqueTitle(title);
    const finalId = id || slugify(`${group}-${uniqueTitle}`);
    records.push({
      id: finalId,
      title: uniqueTitle,
      kind,
      group,
      surface,
      format,
      when,
      text,
      text_sha256: sha256(text),
      provenance,
    });
  };

  // 1. Embedded Go files from language_server (templates, skills, docs, swarm plugin)
  for (const entry of goStrings.embedFiles) {
    const meta = classifyEmbedFile(entry);
    if (!meta) continue;
    usedOffsets.add(entry.offset);
    const shortPath = entry.name
      .replace(/^google3\/third_party\/jetski\/prompt\/template_provider\/templates\//, "tmpl-")
      .replace(/^assets\/(?:external|shared)\//, "");
    addRecord({
      id: `embed-${slugify(shortPath)}-${hex(entry.offset).slice(2)}`,
      title: meta.title,
      kind: meta.kind,
      group: meta.group,
      surface: "desktop",
      format: entry.name.endsWith(".md") ? "markdown" : entry.name.endsWith(".json") ? "json" : "text",
      when: meta.when,
      text: entry.text,
      provenance: [{
        file: "desktop/Contents/Resources/bin/language_server",
        embed_path: entry.name,
        byte_start: entry.offset,
        byte_end: entry.offset + entry.length,
        source_sha256: goStrings.binary_sha256,
        span_sha256: entry.sha256,
      }],
    });
  }

  // 2. Curated Go string slices from language_server (prompts, guardrails, teamwork/LEMMA agents, tool schemas)
  for (const slice of goStrings.slices) {
    if (usedOffsets.has(slice.offset)) continue;
    for (const rule of SLICE_RULES) {
      if (!rule.test(slice.text)) continue;
      usedOffsets.add(slice.offset);
      const title = typeof rule.title === "function" ? rule.title(slice.text) : rule.title;
      addRecord({
        id: `ls-${slugify(title)}-${hex(slice.offset).slice(2)}`,
        title,
        kind: rule.kind,
        group: rule.group,
        surface: "desktop",
        format: slice.text.trimStart().startsWith("{") ? "json" : slice.text.startsWith("# Runs a run_workflow") ? "python" : "text",
        when: rule.when,
        text: slice.text,
        provenance: [{
          file: "desktop/Contents/Resources/bin/language_server",
          byte_start: slice.offset,
          byte_end: slice.offset + slice.length,
          source_sha256: goStrings.binary_sha256,
          span_sha256: slice.sha256,
        }],
      });
      break;
    }
  }

  // 3. Desktop Electron app.asar key source modules (launch flags, Mendel flags, Computer Use gate, ConnectRPC)
  const asarKeyFiles = [
    ["dist/lsDefaults.js", "Configuration and launch", "setting", "Desktop LS default flags and endpoints (lsDefaults.js)", "Arguments and API endpoints passed when Antigravity.app launches language_server."],
    ["dist/remote/remoteLsArgs.js", "Configuration and launch", "setting", "Remote SSH persistent LS flags (remoteLsArgs.js)", "Arguments passed to language_server on remote SSH hosts (persistent mode and sidecars)."],
    ["dist/constants.js", "Configuration and launch", "setting", "Desktop feature flags and constants (constants.js)", "Mendel feature flag keys and customFlagOverrides storage key in Antigravity.app."],
    ["dist/mendelFlagSync.js", "Configuration and launch", "setting", "Mendel flag sync client (mendelFlagSync.js)", "Polls /exa.language_server_pb.LanguageServerService/GetMendelFlags and evaluates overrides."],
    ["dist/computer/gate.js", "Configuration and launch", "setting", "macOS Computer Use gate (computer/gate.js)", "Controls activation of the macOS Computer Use actuator in Antigravity Hub."],
    ["dist/appChannel.js", "Configuration and launch", "setting", "Desktop release channel detection (appChannel.js)", "Determines stable vs Insiders channel from the Electron app name."],
  ];
  for (const [rel, group, kind, title, when] of asarKeyFiles) {
    const abs = path.join(asarDir, rel);
    if (!fs.existsSync(abs)) continue;
    const text = fs.readFileSync(abs, "utf8");
    const digest = sha256(text);
    addRecord({
      id: `asar-${slugify(rel)}`,
      title,
      kind,
      group,
      surface: "desktop",
      format: "javascript",
      when,
      text,
      provenance: [{
        file: `desktop/Contents/Resources/app.asar:${rel}`,
        byte_start: 0,
        byte_end: Buffer.byteLength(text, "utf8"),
        source_sha256: acquisition.desktop.app_asar_sha256,
        span_sha256: digest,
      }],
    });
  }

  // 4. Unpacked chrome-devtools-mcp skills in app.asar.unpacked
  const unpackedRoot = path.join(desktopRoot, "Contents/Resources/app.asar.unpacked/node_modules/chrome-devtools-mcp/skills");
  if (fs.existsSync(unpackedRoot)) {
    for (const dir of fs.readdirSync(unpackedRoot, { withFileTypes: true }).filter(d => d.isDirectory()).sort((a, b) => a.name.localeCompare(b.name))) {
      const skillFile = path.join(unpackedRoot, dir.name, "SKILL.md");
      if (!fs.existsSync(skillFile)) continue;
      const text = fs.readFileSync(skillFile, "utf8");
      const digest = sha256(text);
      addRecord({
        id: `devtools-skill-${slugify(dir.name)}`,
        title: `Bundled chrome-devtools-mcp skill: ${dir.name}`,
        kind: "skill",
        group: "Skills and plugins",
        surface: "desktop",
        format: "markdown",
        when: "Shipped unpacked in Antigravity.app under app.asar.unpacked/node_modules/chrome-devtools-mcp/skills/.",
        text,
        provenance: [{
          file: `desktop/Contents/Resources/app.asar.unpacked/node_modules/chrome-devtools-mcp/skills/${dir.name}/SKILL.md`,
          byte_start: 0,
          byte_end: Buffer.byteLength(text, "utf8"),
          source_sha256: digest,
          span_sha256: digest,
        }],
      });
    }
  }

  // 5. CLI and Language Server help surfaces (Go flag --help writes to stderr and may exit 0 or 2)
  const runHelp = (bin, args) => {
    const r = spawnSync(bin, args, { encoding: "utf8", maxBuffer: 16 * 1024 * 1024 });
    return `${r.stdout || ""}${r.stderr || ""}`.trim();
  };
  const lsHelp = runHelp(lsBin, ["--help"]);
  // Strip any local path from the "Usage of <path>:" first line so leak-check stays 100% clean.
  const lsHelpClean = lsHelp.replace(/^Usage of .*language_server:/m, "Usage of desktop/Contents/Resources/bin/language_server:");
  addRecord({
    id: "cli-language-server-help",
    title: "Language server CLI flags (language_server --help)",
    kind: "cli",
    group: "Configuration and launch",
    surface: "desktop",
    format: "text",
    when: "Exact flag surface reported by Antigravity.app's language_server binary.",
    text: lsHelpClean,
    provenance: [{
      file: "desktop/Contents/Resources/bin/language_server",
      source_sha256: goStrings.binary_sha256,
      span_sha256: sha256(lsHelpClean),
    }],
  });

  if (acquisition.cli?.local_path && fs.existsSync(acquisition.cli.local_path)) {
    const cliHelp = runHelp(acquisition.cli.local_path, ["--help"]);
    addRecord({
      id: "cli-antigravity-help",
      title: `Antigravity CLI flags and subcommands (v${acquisition.cli.version})`,
      kind: "cli",
      group: "Configuration and launch",
      surface: "cli",
      format: "text",
      when: "Exact CLI flag and subcommand surface reported by the standalone antigravity binary (used for CLI and ACP).",
      text: cliHelp,
      provenance: [{
        file: "cli/antigravity",
        source_sha256: acquisition.cli.sha256,
        span_sha256: sha256(cliHelp),
      }],
    });
  }

  // Ensure deterministic group order and stable record ordering
  const GROUP_ORDER = [
    "Model instructions",
    "Runtime and step prompts",
    "Safety and approval guardrails",
    "Tools and subagents",
    "Skills and plugins",
    "Teamwork, Boost and LEMMA agents",
    "Configuration and launch",
  ];
  records.sort((a, b) => GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group) || a.id.localeCompare(b.id));

  const release = {
    id: acquisition.release,
    artifact_identity: acquisition.artifact_identity,
    desktop: {
      version: acquisition.desktop.version,
      bundle_id: acquisition.desktop.bundle_id,
      changelist: acquisition.desktop.changelist,
      built_on: acquisition.desktop.built_on,
      branch: acquisition.desktop.branch,
      go_version: acquisition.desktop.go_version,
      architecture: acquisition.desktop.architecture,
      language_server_sha256: acquisition.desktop.language_server_sha256,
      app_asar_sha256: acquisition.desktop.app_asar_sha256,
    },
    cli: acquisition.cli ? {
      version: acquisition.cli.version,
      architecture: acquisition.cli.architecture,
      sha256: acquisition.cli.sha256,
      go_version: acquisition.cli.go_version,
    } : null,
    dmg: acquisition.dmg,
  };

  const groups = Object.fromEntries(GROUP_ORDER.map(g => [g, records.filter(r => r.group === g).length]));
  const summary = {
    schema: 1,
    product: "Antigravity",
    release,
    total_records: records.length,
    groups,
    counts: {
      embed_files: goStrings.embedFiles.length,
      go_string_slices: goStrings.slices.length,
      skills: records.filter(r => r.group === "Skills and plugins").length,
      teamwork_agents: records.filter(r => r.group === "Teamwork, Boost and LEMMA agents").length,
    },
  };

  const outDir = path.join(repo, "outputs");
  fs.mkdirSync(outDir, { recursive: true });
  const binwalkReport = fs.existsSync(path.join(outDir, "binwalk-scan.json"))
    ? JSON.parse(fs.readFileSync(path.join(outDir, "binwalk-scan.json"), "utf8")) : null;
  const pkgReport = fs.existsSync(path.join(outDir, "package-scan.json"))
    ? JSON.parse(fs.readFileSync(path.join(outDir, "package-scan.json"), "utf8")) : null;

  const sourceRecordsDoc = { schema: 1, area: "antigravity-source-records", release, item_count: records.length, items: records };
  const searchRecordsDoc = { schema: 1, product: "Antigravity", release, items: records };
  const embeddedManifestDoc = {
    schema: 1,
    product: "Antigravity",
    release,
    binary: "desktop/Contents/Resources/bin/language_server",
    binary_sha256: goStrings.binary_sha256,
    count: goStrings.embedFiles.length,
    files: goStrings.embedFiles.map(f => ({ path: f.name, offset: f.offset, offset_hex: hex(f.offset), size: f.length, sha256: f.sha256 })),
  };
  const sourceManifestDoc = {
    schema: 1,
    product: "Antigravity",
    release,
    macho_sections: machoSections(lsBin).map(s => ({ segment: s.segment, section: s.section, offset: s.offset, offset_hex: hex(s.offset), size: s.size })),
    groups,
    total_records: records.length,
  };

  fs.writeFileSync(path.join(outDir, "source-records.json"), `${JSON.stringify(sourceRecordsDoc, null, 2)}\n`);
  fs.writeFileSync(path.join(outDir, "source-records.md"), renderRecordsMarkdown(records, release));
  fs.writeFileSync(path.join(outDir, "search-records.json"), `${JSON.stringify(searchRecordsDoc, null, 2)}\n`);
  fs.writeFileSync(path.join(outDir, "embedded-files.json"), `${JSON.stringify(embeddedManifestDoc, null, 2)}\n`);
  fs.writeFileSync(path.join(outDir, "source-manifest.json"), `${JSON.stringify(sourceManifestDoc, null, 2)}\n`);
  fs.writeFileSync(path.join(outDir, "capture-summary.json"), `${JSON.stringify(summary, null, 2)}\n`);
  fs.writeFileSync(path.join(outDir, "key-findings.md"), renderKeyFindings(summary, binwalkReport, pkgReport));

  console.log(JSON.stringify({
    product: "Antigravity",
    version: release.desktop.version,
    changelist: release.desktop.changelist,
    total_records: records.length,
    groups,
    embed_files: goStrings.embedFiles.length,
  }));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) extract();
