# Antigravity source map

Maps what Google Antigravity (`com.google.antigravity`) puts in front of the model and embeds inside its shipped macOS desktop bundle (`Antigravity.app` from `Antigravity.dmg`) and standalone CLI/ACP runtime (`antigravity`).

## Architecture

- **Electron desktop shell (`Contents/Resources/app.asar`)**: unminified TypeScript-compiled JS (`dist/*.js`) handling window management, language-server launch (`dist/lsDefaults.js`, `dist/remote/remoteLsArgs.js`), Mendel feature-flag sync (`/exa.language_server_pb.LanguageServerService/GetMendelFlags`), macOS Computer Use (`dist/computer/`, `dist/computerActuator/`), browser stream viewing (`dist/browserStream/`), ConnectRPC protobuf services (`dist/proto/*_pb.js`), and unpacked `chrome-devtools-mcp` skills.
- **Go Language Server & agent runtime (`Contents/Resources/bin/language_server`)**: 197 MB arm64 Go 1.28 Mach-O binary containing:
  - Exact Go `embed.FS` virtual filesystem entries (`google3/third_party/jetski/prompt/template_provider/templates/...`, `assets/external/skills/...`, `assets/shared/skills/...`, `assets/shared/plugins/swarm/...`, `composite_prompts/voice/tools/...`).
  - Exact Go `(ptr, len)` string slices in `__DATA`/`__DATA_CONST` pointing into `__TEXT.__rodata` (system prompt sections, slash-command prompts, browser/CUA safety policies, destructive CLI guardrails, and 39 multi-agent Teamwork/Boost/LEMMA role prompts).
  - Embedded archives and executables uncovered via Binwalk 3 and Mach-O carving: IANA tzdata ZIP, TypeScript Language Server (`lib/_tsserver.js` tar.gz), Jetbox / Jetski Web UI ZIP (548 files including `main.js`, `page_agent_bundle.js`, `page_facade_bundle.js`, voice MP3s), an embedded 7.35 MB arm64 `ripgrep` (`rg`) Mach-O executable, a 59 MB embedded Python 3.13 runtime tar.gz, and 17 gzipped protobuf `FileDescriptorProto` entries.
- **Native helper binaries (`Contents/Resources/bin/`)**: `agy-desktop-rtc`, `agy-desktop-helper`, `agy-desktop-script`, and `cable_ble_scanner`.

## Reproduce

```sh
node antigravity/extract/acquire.mjs --desktop /Applications/Antigravity.app
BINWALK_BIN=/opt/homebrew/bin/binwalk node antigravity/extract/binwalk-scan.mjs
node antigravity/extract/package-scan.mjs
node antigravity/extract/extract.mjs
node --test antigravity/extract/test/*.test.mjs
```

Extraction pins local artifact SHA-256 digests in gitignored `antigravity/work/` and publishes only relative distribution paths (`desktop/...`, `cli/...`) with byte offsets and SHA-256 hashes. No local home paths, credentials, OAuth tokens, or private sessions are published.
