# Antigravity: shipped architecture and hidden internals

Antigravity (`com.google.antigravity`, desktop v2.35.2, CL `1029311855`) is Google's agentic coding desktop app and CLI/ACP runtime. Unlike pure-JavaScript Electron harnesses, its Electron shell (`app.asar`, 6.7 MB of unminified TypeScript-compiled JS) acts as a host bridge, Computer Use actuator, browser stream viewer, and SSH/WSL remote manager in front of a **197 MB Go 1.28 Mach-O binary** (`Contents/Resources/bin/language_server`).

## What the Go binary embeds (found via Binwalk and Mach-O carving)

Standard source inspection of `app.asar` sees only the desktop shell. Binwalk 3 plus Mach-O section parsing and Go `__DATA` string-header recovery uncover five major embedded payloads and the entire prompt/agent library inside `language_server`:

- **Embedded IANA timezone database (tzdata)** (`0x3EF68FA`, 408,467 B)
- **Embedded Jetbox / Jetski Web UI bundle (index.html, main.js, page_agent_bundle.js, page_facade_bundle.js, Shiki/PDF workers, voice MP3s)** (`0x97B895D`, 6,163,766 B)
- **Embedded TypeScript Language Server (lib/_tsserver.js)** (`0x959E13B`, 2,205,730 B)
- **Embedded Python 3.13 runtime** (`0xA49C4D3`, 22,034,834 B)
- **Embedded gzipped protobuf FileDescriptorProto entries (17)**
- **Embedded ripgrep (rg) Mach-O arm64 executable** (`0x9D99693`, 7,351,872 B)

## Exact Go `text/template` system prompts and hidden comments

Recovering Go `embed.FS` structs from `__DATA`/`__DATA_CONST` into `__TEXT.__rodata` extracts the exact system prompt templates under `google3/third_party/jetski/prompt/template_provider/templates/` — including `identity.tmpl` (gated by `ExperimentEnabled "generic-system-prompt"`), `guidelines.tmpl` (containing internal Google comments such as `Note(chmatthew, 2026-03-18): Added due to Opus 4.6 tendency to delete comments across a file.`), `artifacts.tmpl`, `communication_style.tmpl`, `persistent_context.tmpl`, `skills.tmpl`, `slash_commands.tmpl`, `conversation_transcript.tmpl`, `ephemeral_message.tmpl`, and voice thinker-agent tools (`call_thinker_agent`, `cancel_thinker_agent`, `hang_up`).

## Built-in skills, Swarm sidecar, and 75 KB multi-agent prompts

`language_server` embeds 37 built-in skills and reference documents (including `antigravity-guide`, `agy-customizations`, `run-workflow`, `swarm`, `swarm_pane`, `swarm_monitor`, `swarm_narrator`, `generative_ui`, `automation`, `plugin`, `mcp-app-development`, `conversations`, `permissioned-github`) alongside the `swarm_board` UI sidecar and **39 multi-agent / Teamwork / Boost / LEMMA prompt roles** (up to 75 KB each: Project Sentinel, Dispatch-Only Orchestrators, Layer/Group Orchestrators, Victory Auditor, Forensic Auditor, Dependency Auditor, LEMMA Formal/Informal Provers, and Falsers).

## Desktop ConnectRPC, Mendel flags, and T3 Code integration

The Electron shell (`app.asar/dist/`) launches `language_server` with `--standalone --override_ide_name antigravity --subclient_type hub`, syncs server feature flags via loopback `/exa.language_server_pb.LanguageServerService/GetMendelFlags`, exposes five ConnectRPC protobuf services (`ActuatorService`, `HostBridgeService`, browser/computer viewers), and ships `chrome-devtools-mcp` skills unpacked on disk. When orchestrated by T3 Code, the standalone Antigravity CLI (`antigravity acp`) also accepts native system-prompt appends via ACP `_meta.antigravity.systemPrompt.append`.

## Evidence scope

- **Desktop app**: v2.35.2, CL `1029311855`, branch `//depot/branches/antigravity_web_release_branch/1027784732.1/google3`, 80 endpoints, 227 environment variables, 64 `language_server` flags.
- **Reviewed records published**: 166 exact-byte records across 7 groups.
- Shipped bytes prove what the installed app contains. They do not prove that a server enabled an experiment flag or delivered a prompt during a specific session.
