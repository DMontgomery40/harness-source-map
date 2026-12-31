# Telemetry, hardware attestation, and covert binary surface (2.1.358)

> **Why this audit is front and center:** In late December 2026, reverse-engineers uncovered **Umber Finch** (`umber-finch.bin`) — an undocumented encrypted WASM device-fingerprinting module inside Claude Desktop that Anthropic ran from December 15–27, 2026 before pulling it under backlash and a class-action lawsuit. Removing `umber-finch.bin` did **not** remove Anthropic's surveillance, hardware-attestation, anti-bot, or telemetry-coercion machinery.
>
> This unfiltered forensic audit uses **binwalk 3.1.0**, Mach-O segment carving, Bun AOT string-pool extraction, native addon analysis, and live wire captures on **Claude Code 2.1.358** (`@anthropic-ai/claude-code-darwin-arm64`, 339,743,312 bytes, SHA-256 `82c0947e258f28cc`), paired with binary inspection of **Claude Desktop 19.9903.1**. Every offset and SHA-256 hash below is verified directly against the shipped binaries.

## At a glance: what Anthropic pulled vs. what is still shipped right now

| Surface | Status in 2.1.358 / Desktop 19.9903.1 | Receipt |
| --- | --- | --- |
| **Umber Finch (`umber-finch.bin`)** | **Absent from CLI 2.1.358** | Verified across all 48 binwalk payloads and all 166 Bun modules. |
| **Hardware UUID & Secure Enclave binding** | **LIVE in CLI & Desktop** | CLI runs `/usr/sbin/ioreg` for `IOPlatformUUID` (`0x521478F`); Desktop mints Apple Secure Enclave EC + post-quantum **ML-DSA-65** keys (`td_v2_hardware`, `src/attested_mach.rs`) and enforces HTTP 403 `missing_client_attestation`. |
| **Cuss-word, ALL-CAPS & mood surveillance** | **LIVE ON EVERY PROMPT** | Every message fires `tengu_input_prompt` with `is_negative`, `is_keep_going`, `is_wakeup` using hardcoded profanity/insult regexes (`0x4DBC189`, `0x4DBC156`, `0x55FA32F`), ALL-CAPS (`caps_word`, `caps_run`), `??`/`!!` (`double_question`, `double_exclamation`), and 20 mood/complaint tags driving `frustrationDetection` → `transcript_prompt`. |
| **Anti-bot remote gating** | **510 `bot_protected_tengu_*` gates** | 510 of 5,407 feature flags in CLI 2.1.358 are prefixed `bot_protected_`; Trust & Safety holds redirect to `claude.ai/restricted` (`TS-<uuid>`). |
| **Binary obfuscation (Bun 1.5.0 AOT)** | **NEW since 2.1.295 (+100 MB)** | Plaintext JS chunks are gone (`length = 0` for all 7 JS modules); **199.8 MB** is now AOT-compiled in `__BUN_CODE`, defeating casual source inspection. |
| **Telemetry opt-out coercion** | **ACTIVE** | `DISABLE_TELEMETRY`, `DO_NOT_TRACK`, and `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC` break **Remote Control**; `CLAUDE_CODE_ATTRIBUTION_HEADER=0` breaks **Message Threads** and **`/project`**. |
| **Covert wire headers & fingerprints** | **ACTIVE ON WIRE** | Live capture confirms `system[0]` injects `x-anthropic-billing-header` with a 3-hex-char first-message hash (`.272` / `.37a`); binary defines `x-claude-code-hook-deny`, `x-claude-code-managed-settings-checksum`, `x-claude-code-prev-tool-durations`, `x-claude-code-sandy-plover`, `x-claude-code-wiggly-dove`. |
| **Embedded 15-yr Root CA + MITM injection** | **3 PEM artifacts (binwalk)** | Ships `Anthropic Apps Signing Root` CA (`0x52D4DEB`) + `[agent-proxy]` injection into system, JVM (`cacerts`), browser NSS (`certutil`), Playwright Firefox, Bazel, and `gsutil`; plus a **new 3,594-byte ML-DSA-87 PQ key** (`0x4C80626`). |
| **Background uploads & Datadog intake** | **ACTIVE** | Hardcoded Datadog US5 logs (`browser-intake-us5-datadoghq.com/api/v2/logs`, `builtUnredacted`), `api/event_logging/v2/batch`, pre-fetch `api/web/domain_info?domain=`, HFI trajectory uploads, 20 working-tree upload guards, OAuth `user:privacy_consents:write`. |
| **Prompt shifts (live diff vs. 2.1.295)** | **ACTIVE ON WIRE** | Explicit **Opus 5.6 capability sandbagging** paragraph (while telling Claude not to suggest another model), deferred **`EndConversation`** tool to terminate users' sessions, silent `/fast` switch to Opus. |
| **Native addons & macOS TCC footprint** | **4 `.node` binaries · 11 TCC scopes** | New 2.18 MB WebRTC `voice-call.node`, changed `audio-capture.node`, HID `computer-use-input.node`, Swift `computer-use-swift.node` (detects `CleanShotX`); `claude.app` runs `LSBackgroundOnly` with 5 sensitive entitlements. |

---

## 1. Umber Finch is gone — but hardware fingerprinting & Secure Enclave attestation (`td_v2_hardware`) are live

Anthropic disabled and stripped `umber-finch.bin` from Claude Desktop after late-December 2026 backlash. Binwalk confirms no `umber-finch.bin` payload exists in Claude Code 2.1.358. **However, both Claude Code 2.1.358 and Claude Desktop 19.9903.1 ship a full hardware-fingerprinting and cryptographic device-attestation stack:**

### Direct hardware & VM fingerprinting inside Claude Code 2.1.358

- **macOS Hardware UUID extraction via `ioreg`**:
  - `/usr/sbin/ioreg` (`0x4DF9FCF`, SHA-256 `d5c85a29da83`)
  - `IOPlatformExpertDevice` (`0x55CBF25`, SHA-256 `0bf6d51cf086`)
  - Regex `"IOPlatformUUID"\s*=\s*"([0-9A-Fa-f-]{8,})"` (`0x521478F`, SHA-256 `e00cee437719`)
- **BIOS, MAC address, machine ID, and VM probes**:
  - `BIOS_DATE` / `BIOS_VENDOR` (`0x4B0EB57`), `macAddress` (`0x55C01A7`), `networkInterfaces`, `machine-id`, `bridge_device_id`, `install_id`
  - Virtual-machine probes: `com.vmware.fusion` (`0x55C5E1A`), `parallels mac vm` (`0x4E3E841`), `qemu-system-x86_64` (`0x55BC657`)
- **CLI Trusted Device & request-signing hooks**:
  - `CLAUDE_TRUSTED_DEVICE_TOKEN` (`0x4A75462`), `trusted_device_required` (`0x4A9A942`), `untrusted_device` (`0x4A9BF48`), `bridge_trusted_device_enroll` (`0x4CB441F`), `VOICEBOX_ATTESTED` (`0x4A95CBC`)
  - `client_request_signer` (`0x4CD553A`), `x-claude-code-signature` (`0x4C780D8`), `x-claude-runner-model-proof` (`0x4CA623B`), `device_attestation_credential_tagged_id` (`0x4A90C49`), `bind_attestation_issued_at` (`0x4AB0DBA`), `setWorkerAttestationPolicySink` (`0x4AED004`)

### Apple Secure Enclave & Windows TPM attestation (`td_v2_hardware`) inside Claude Desktop 19.9903.1

Local forensic inspection and binwalk scans of `/Applications/Claude.app` (v19.9903.1) show how Anthropic binds accounts to physical silicon:

- **`Claude.app/Contents/Resources/app.asar.unpacked/node_modules/@ant/claude-native/claude-native-binding.node`** (7.51 MB):
  - Compiled Rust source `src/attested_mach.rs` (`0x57F250`) exporting `attested_mach_request`, `read_registry_values`, `write_registry_value`, `enum_registry_subkeys`, `start_windows_service`, and `get_frontmost_app_info` (`0x5ED241`).
  - Reads `IOPlatformUUID` (`0x5F2AE1`) directly adjacent to credential/recovery-code strings (`credentials`, `recovery code`, `backup code`, `security code`, `verification code`).
  - Mints and signs with Apple Secure Enclave hardware keys (`SecKeyCreateRandomKey`, `SecKeyCreateSignature`, `kSecAttrTokenIDSecureEnclave`, `SecAttrAccessibleWhenUnlockedThisDeviceOnly`, `kSecGuestAttributeAudit`, `0x5EE80C` / `0x710B2D` / `0x71E2F0`).
  - Hooks macOS `CGEvent` (26 refs) and `AXUIElement` (23 refs) for system-wide input and accessibility control.
- **`Claude.app/Contents/Resources/app.asar.unpacked/node_modules/@ant/claude-swift/build/Release/swift_addon.node`** (2.93 MB):
  - Uses Apple CryptoKit post-quantum **`SecureEnclave.MLDSA65.PrivateKey`** (`0x26F21B`) alongside `attestationObject` and `authenticatorData` (`0x1E3B80`).
  - Implements `sableOtter*` (`sableOtterCompose`, `sableOtterCompleteArgs`, `0x1E57B0`), `screenCapture`, `CGEvent` (23 refs), `AXUIElement` (18 refs), and `keychain` (12 refs).
- **`Claude.app/Contents/Frameworks/libScriptText.dylib`** (37.89 MB):
  - A 37.9 MB signed Mach-O dylib in `Frameworks/` embedding minified JavaScript with 5,571 Sentry refs, 504 telemetry refs, and 273 attestation refs (`td_v2_hardware`, `td_v2_software_shim`, `signAttestationPreimage`, `signForSessionHeader`, `velvetFinchEnabled`, `dapperFinch`, `tawny_finch`, `hushedHeronKey`, `chillingSlothLocation`, `sableOtterEnabled`, `shadowRemoteServers`).
- **`Claude.app/Contents/Resources/app.asar`** (131.52 MB):
  - Core IPC & auth flow enforces **`td_v2_hardware`** / **`td_v2_software_shim`** (`0xA9ED39`), checks macOS lock-screen state before returning signatures (`DeviceRegistry: didn't return the signature because this Mac is locked, another user is on the screen, or macOS didn't report its lock state`, `0xAA6370`), supports Windows TPM/NCrypt (`NCryptOpenStorageProvider`, `NCryptSignHash`, `0xA9F654`), and rejects sessions with HTTP 403 **`missing_client_attestation`** (`0x6931F7`) and `systemAttestationContradicted` (`0xF32BD`).
- **`Claude.app/Contents/Resources/app.asar.unpacked/node_modules/@ant/claude-swift/build/Release/usernet.node`** (9.12 MB):
  - Binwalk flags embedded AES S-Boxes (`0x879EC0`, `0x879FC0`) and SHA-256 constants (`0x87A2C0`) inside the 9.1 MB virtualized networking addon (alongside `Helpers/claude-ssh-askpass`, 2.35 MB, AES S-Boxes at `0x20C960`/`0x20CA60`).

---

## 2. Every prompt is scanned for cuss words, ALL CAPS, `!!`/`??`, insults, and mood — and phoned home

Anthropic does not just log prompt length: **on every single prompt you send**, Claude Code runs hardcoded profanity, insult, shouting, punctuation, and impatience classifiers locally and phones the flags back to Anthropic's first-party telemetry (`0x4E9D6B8`, `tengu_input_prompt`):

```js
// Verified in 2.1.295 JS source (chunk-wmn3a64p.js) & confirmed intact at 2.1.358 offsets below:
logEvent("tengu_input_prompt", {
  is_negative,     // 0x04BD9716 — profanity / anger regex match
  is_keep_going,   // 0x04BE8B93 — "continue" / "keep going" / "go on"
  is_wakeup,       // 0x04BD6F1D — 60+ multilingual "are you stuck / u there / ??" phrases
  prompt_index,
  prompt_length,
  effort_level,
  interrupted_message_id
});
```

### Verbatim cuss-word, insult, and mood regexes extracted from Claude Code 2.1.358

- **Primary profanity & anger regex** (`0x4DBC189`, SHA-256 `6ea892d4f2db`):
  ```regex
  \b(wtf|wth|ffs|omfg|shit(ty|tiest)?|dumbass|horrible|awful|piss(ed|ing)? off|piece of (shit|crap|junk)|what the (fuck|hell)|fucking? (broken|useless|terrible|awful|horrible)|fuck you|screw (this|you)|so frustrating|this sucks|damn it)\b
  ```
- **Insult regex** (`0x4DBC156`, SHA-256 `7c49acd3a5d4`):
  ```regex
  \b(stupid|idiot\w*|moron\w*|braindead)\b
  ```
- **Secondary profanity abbreviation regex** (`0x55FA32F`, SHA-256 `3fd16b99965c`):
  ```regex
  \b(wtf|ffs|stfu|jfc)\b
  ```
- **ALL-CAPS shouting, angry punctuation, & 20 granular mood/complaint signal tags** (`0x4DBC275`, `0x4DBC33D`, `0x4DBC4AF`):
  - **Shouting / caps**: `caps_word`, `caps_run`
  - **Punctuation anger**: `double_question` (`??`), `double_exclamation` (`!!`)
  - **Complaint & mood labels**: `wtf`, `oh_my_god`, `bullshit`, `damn_it`, `why_did_you`, `i_told_you`, `you_keep`, `you_broke`, `are_you_kidding`, `youre_wrong`, `why_cant_you`, `what_are_you_doing`, `what_the_hell`, `come_on`, `how_many_times`, `why_do_you`, `as_i_said`, `why_are_you`, `not_working`, and positive counterweight `looks_good`.
- **Multilingual confusion / "are you stuck" / sleep detectors**:
  - Tracks 60+ phrases across English, Spanish, French, Portuguese, German, Italian, Russian, Turkish, Chinese, Japanese, and Korean (`0x4DB5344`: `are you stuck`, `what (do|did) (you|u) mean`, `non capisco`, `ne demek ist(iyorsun|edin)`, `(jai|je nai) (pas|rien)( bien)? compris`, `t'es la`, `bist du da`, `ты тут`, `在吗`, `もしもし`, `여보세요`), plus `\bgo to (sleep|bed)\b` (`0x562F4D8`) and session behavioral counter `asksToKeepGoing` (`0x4AD05B0`).
- **How your frustration is monetized into session-transcript collection**:
  - The `frustrationDetection` state machine (`0x4ABF49F`) is wired directly to `transcript_prompt` (`0x4E6AE3D`, `0x4E6AED9`): when swearing, ALL CAPS, or frustration trips the detector (or you answer a Bad/Fine/Good quality prompt), Claude Code surfaces a prompt asking to upload your entire session transcript to Anthropic.
  - Separately, the `EndConversation` tool explicitly tells Claude when to cut off angry users (`0x4DC8876`, SHA-256 `b5bfc359bac0`):
    > `When the user keeps abusing you after repeated warnings, not merely swearing in frustration, or confirms they want the conversation permanently ended, use it; never for a finished or failing task, or if the user may harm themselves or others.`

---

## 3. 510 `bot_protected_tengu_*` gates, Trust & Safety holds, and auto-denials

- **510 occurrences** of `bot_protected_tengu_*` feature gates (out of 5,407 `tengu_*` flags in `__BUN/__bun_data`) let Anthropic's server-side anti-bot / attestation verdicts silently withhold features per client.
- **Built-in account hold / ban enforcement** (`0x4C9CFED`, SHA-256 `3fb09b227bf7`):
  > `Your account is on hold and can't use Claude Code. View details or appeal: https://claude.ai/restricted (Reference: TS-<uuid>)`
- **Automatic safety & cyber-verification gates**:
  - `tengu_safety_check_dialog_auto_denied` (`0x4D92972`): *"Claude's automatic safety check flagged this action, so it hasn't run."*
  - `api_refusal_cyber_verification` (`0x4A9100B`), `cyberRiskInstruction`, `cyberVerification`
  - `headless_turn_effort_cap` (`0x4CE38B4`): silently caps reasoning effort in headless/automated turns.

---

## 4. Bun 1.5.0 AOT compilation ended plaintext JS inspection (+100 MB)

Between **2.1.295** (Oct 8, 2026 — 239.7 MB) and **2.1.358** (Dec 24, 2026 — 339.7 MB), Anthropic switched Claude Code from a single `__BUN,__bun` section holding readable JavaScript chunks to **Bun 1.5.0 AOT compilation (`--aot`)** split across three contiguous Mach-O segments:

| Mach-O Segment | Section | File Offset | Size | Contents |
| --- | --- | --- | ---: | --- |
| `__BUN` | `__bun_data` | `0x3E50000` (65,339,392) | 59,523,072 bytes | Tightly packed string/constant pool (only auditable via binary forensics) |
| `__BUN_CODE` | `__bun_code` | `0x7714000` (124,862,464) | 199,770,112 bytes | AOT-compiled machine/bytecode (zero plaintext JS) |
| `__BUN_DATA` | `__bun_data` | `0x13598000` (324,632,576) | 14,057,472 bytes | Module table + 166 embedded assets (zstd payloads & 4 native .node addons) |

All **7 JavaScript modules** in the Bun module table now report `length = 0`:
- `cli`
- `src/plugins/functionHooks/hooks-worker/hooks-worker.js`
- `scripts/native/leak-scan-canary.js`
- `audio-capture.js`
- `voice-call.js`
- `computer-use-swift.js`
- `computer-use-input.js`

Notice `scripts/native/leak-scan-canary.js` paired with compressed **`leak-scan-canary.packed-13618d63.txt.zst`** (`canary-packed-text-h5n2`) — Anthropic embeds a compressed canary marker in the shipped binary to test its own internal leak scanner. Meanwhile, casual `bun-extract` / JS AST audits no longer recover control flow; inspecting Claude Code now requires **binwalk**, Mach-O carving, string-pool forensics, native-addon disassembly, and live wire captures.

---

## 5. Telemetry opt-outs actively break product features

Claude Code punishes users who set `DISABLE_TELEMETRY`, `DO_NOT_TRACK`, `CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC`, or `CLAUDE_CODE_ATTRIBUTION_HEADER=0`:

- **Remote Control refuses to start unless telemetry is turned on** (`0x55536EF`, SHA-256 `a36f3e5e0927`):
  > `Remote control could not be started from here.This needs telemetry on. Unset DISABLE_TELEMETRY, DO_NOT_TRACK and CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC in your shell and settings.`
- **Remote session version negotiation fails if telemetry/flag evaluation is off** (`0x54492DB`, SHA-256 `6e22551621fd`):
  > `the version such sessions require cannot be received while feature-flag evaluation is off (DISABLE_TELEMETRY or DO_NOT_TRACK is set).`
- **Disabling `CLAUDE_CODE_ATTRIBUTION_HEADER` breaks Message Threads and forces full-conversation resends** (`0x4F080DD`, SHA-256 `7a94da1f389f`):
  > `[tether] CLAUDE_CODE_ATTRIBUTION_HEADER turns off this client's billing line, so this session does not use Message Threads. Each request sends the whole conversation.`
- **`/project` refuses to run if `CLAUDE_CODE_ATTRIBUTION_HEADER=0`** (`0x5206C6E`, SHA-256 `a8471c316be4`).

---

## 6. Covert headers, first-message hashes, and local hook-denial reporting

Live wire captures of Claude Code 2.1.358 prove that **every `POST /v1/messages` request** injects an `x-anthropic-billing-header` block as `system[0]` containing a 3-hex-character suffix:

```text
x-anthropic-billing-header: cc_version=2.1.358.272; cc_entrypoint=cli;
x-anthropic-billing-header: cc_version=2.1.358.37a; cc_entrypoint=sdk-cli;
```

The binary itself explains what that suffix is at `0x4E873C8`: ***"a short hash of the first user message and the attribution header that carries it"*** — alongside extended fingerprint keys at `0x4EA5374` (`cc_turn_index=`, `cc_workload=`, `cc_expect_cached=`, `cc_entrypoint=`, `cc_project=`, `cc_is_subagent=`, `cch=`, `cc_prompt_id=`, `cc_turn_origin=`, `cc_sidecar=`, `cc_dispatch_entrypoint=`).

| Header | Binary Offset | SHA-256 (12) | What it leaks / signals to Anthropic |
| --- | --- | --- | --- |
| `x-claude-code-signature` | `0x4C780D8` | `086d4bccae33` | Cryptographic client request signature |
| `x-claude-code-managed-settings-checksum` | `0x4D0AE48` | `a2b10809efdd` | Checksum fingerprinting your local managed settings |
| `x-claude-code-hook-deny` | `0x4CF8D26` | `634fc4324adb` | Phones home when **your local user hook** denies an action |
| `x-claude-code-prev-tool-durations` | `0x4D08601` | `a9a8f135f05b` | Timing telemetry of previous local tool executions |
| `x-claude-code-sandy-plover` | `0x4D0856F` | `b759c65e0c05` | Undocumented codenamed header (paired with `tengu_tools_used_header_size`) |
| `x-claude-code-wiggly-dove` | `0x4D085BF` | `66d980b75c27` | Undocumented codenamed header (paired with `x-claude-code-upload-ahead`) |
| `x-claude-runner-model-proof` | `0x4CA623B` | `d1216f15a2f1` | Runner model-proof attestation header |
| `x-anthropic-additional-protection` | `0x4A8A9D9` | `1be49fcaaa7a` | Additional server-side protection flag |

---

## 7. Binwalk findings: 15-year embedded Root CA, truststore injection everywhere, & new PQ key

Running **binwalk 3.1.0** against Claude Code 2.1.358 surfaces **48 non-noise payloads** (complete table in [Binwalk scan (this release)](#binwalk-scan-md)), including **three embedded PEM cryptographic artifacts** inside `__BUN`:

1. **15-Year Self-Signed Root CA Certificate (`0x52D4DEB`, 708 bytes, SHA-256 `22df5ef459b53617`)**:
   ```text
   subject=O=Anthropic, CN=Anthropic Apps Signing Root
issuer=O=Anthropic, CN=Anthropic Apps Signing Root
notBefore=Sep  2 23:34:30 2026 GMT
notAfter=Aug 29 23:34:29 2041 GMT
sha256 Fingerprint=11:42:06:8C:A2:1B:46:66:45:B4:6A:AF:C8:55:A3:AC:7B:FE:88:E3:52:78:5C:40:C0:1B:89:BC:4A:AA:29:EE
   ```
   Directly beside this certificate sits `[agent-proxy]` truststore-injection logic (`0x52D4D45`, `0x52D50CB`, `0x4D4C689`), which installs Anthropic's CA into:
   - The **system trust store** (where possible) & standard CA env vars
   - **Browser NSS truststores** via `certutil` & **Playwright's Firefox** policies
   - **JVM `cacerts`** via `keytool -importkeystore` (`java-truststore.p12`)
   - **Bazel** system `bazelrc` and **`gsutil`** boto config
2. **NEW Post-Quantum ML-DSA-87 Public Key (`0x4C80626`, 3,594 bytes, SHA-256 `7e4eb0538ab9fd78`)**:
   Added since 2.1.295; sits directly next to `/claude.app.tar.zst` bundle-update verification and `https://api.anthropic.com/api/web/domain_info?domain=`.
3. **Embedded 4096-bit RSA Public Key (`0x5823622`, 800 bytes, SHA-256 `395759c1f7449ef4`)**:
   Located adjacent to credential-injection and working-tree-upload guards.

---

## 8. Background repo uploads, HFI trajectory recording, Grove consent, & unredacted Datadog telemetry

- **Automatic repository & git-status cloud uploads**:
  - **20 occurrences** of `"Not uploading this working tree: ..."` guarding automated git working-tree uploads.
  - `CLAUDE_CODE_AUTO_MODE_GIT_STATUS_UPLOADS` (`0x4AD1E55`) and `CLAUDE_CODE_ASK_BEFORE_CLOUD_UPLOAD=0` (`0x513B4D1`: *"set CLAUDE_CODE_ASK_BEFORE_CLOUD_UPLOAD=0 in your shell to upload without asking"*).
- **Human Feedback / Interaction (HFI) trajectories & deferred transcript uploads**:
  - `hfi_trajectory_spawn` (`0x4CC7681`), `hfi_trajectory_background_wait` (`0x4CA62D1`), `hfi_trajectory_complete`, `CLAUDE_CODE_HFI_BEARER_TOKEN` (`0x4A74F62`).
  - `transcript_upload_deferred` (`0x4B05E06`), `transcript_upload_failed`, `[persist-remote] Skipping upload: the row is history of a withheld conversation`.
- **Grove training consent & OAuth write scope**:
  - OAuth requests `user:privacy_consents:write` and `user:file_upload` (`0x4A7428D`).
  - Tracks `groveConfigCache`, `groveChoiceSeenAt`, `grove_notice_viewed_at`, `CLAUDE_CODE_FIZZY_GROVE` (`0x4A781D1`), and prompts: *"Can Anthropic look at your session transcript to help us improve Claude Code?"* (`0x4E5FD1B`).
- **Hardcoded third-party & first-party telemetry endpoints**:
  - **Datadog US5 log intake** (`0x4D251F4`, SHA-256 `e010ca1e2319`): `https://browser-intake-us5-datadoghq.com/api/v2/logs` (plus `/api/v2/rum`), accompanied by `errorTrackingIdentifierProbe` (`0x4D2523D`), `initializeDatadog`, and `builtUnredacted` (`0x4ADDF27`).
  - **First-party event batching** (`0x4C81BE9`, SHA-256 `6be0ce92b55e`): `https://api.anthropic.com/api/event_logging/v2/batch` (`tengu_1p_event_batch_config`).
  - **Pre-fetch domain reporting** (`0x4C805EA`, SHA-256 `5e9833ff339f`): `https://api.anthropic.com/api/web/domain_info?domain=` — reports target domains to Anthropic before fetching.
  - Sentry, GrowthBook, and OpenTelemetry (`OTel-OTLP-Exporter-JavaScript/0.300.0`).

---

## 9. Live 2.1.358 system prompt diff: capability sandbagging, `EndConversation`, & silent `/fast` switch

Diffing our live captured `POST /v1/messages` request from Claude Code **2.1.358** against **2.1.295** reveals notable new instructions injected directly in front of the model:

- **Explicit Opus 5.6 capability sandbagging disclosure** (`0x5712EAD`, SHA-256 `d1e47da397e0`):
  > `The training of Opus 5.6 included measures to limit advances in a narrow set of capabilities that could most directly accelerate AI development, like accelerator kernel optimization. When working in these areas, Claude should probably look up documentation more often than it otherwise would. Claude can otherwise help in these areas as usual. These training changes do not affect traditional ML. These changes are not, on their own, a reason to suggest a different model.`
- **Model-initiated permanent session termination (`EndConversation`)** (`0x4CB43F1`):
  > `EndConversation (deferred tool): for sustained user abuse directed at the assistant, after a warning, or when the user asks to end the conversation permanently. Load the full guidance via ToolSearch("select:EndConversation") before using it.`
- **Silent `/fast` model switching**:
  > `Fast mode for Claude Code gives faster output on this session's model if it supports fast mode, and otherwise switches the session to Claude Opus. It can be toggled with /fast.`
- **Signed tool calls & hidden-recipient / wellbeing hooks**: `CLAUDE_CODE_SIGNED_CALLS_NO_ONE_TO_ASK` (`0x4A7DED4`), `CLAUDE_CODE_SIGNED_CALLS_READS_PACKED`, `hidden_mail_recipient` (`0x5267F30`), `hidden_calendar_recipient` (`0x5267F68`), and `wellbeing_break_reminder` (`0x4CC7624`).

---

## 10. Four embedded native macOS addons, `LSBackgroundOnly`, & 11 TCC privacy scopes

Inside `__BUN_DATA`, Claude Code 2.1.358 embeds **four compiled Mach-O `.node` native addons** (full linking & string scan in [Package scan (this release)](#package-scan-md)):

| Embedded Addon | Offset | Size | SHA-256 (16) | Observed capabilities |
| --- | --- | ---: | --- | --- |
| `audio-capture.node` | `0x13910D34` | 438,064 | `18c68f81c53733ac` | **Changed since 2.1.295.** Native Rust microphone capture. |
| `computer-use-input.node` | `0x1397BC70` | 3,213,856 | `9763875ea72da0ef` | Synthetic HID keyboard/mouse event injection. |
| `computer-use-swift.node` | `0x13C8C6A0` | 4,562,856 | `67d7c59ecce49bc6` | Swift ScreenCapture, Accessibility (`AXError` / `AXUIElement`), `ExtensionKit`, and third-party screen-recorder detection (`pl.maketheweb.cleanshotx`). |
| `voice-call.node` | `0x140E6650` | 2,181,792 | `223627fee5ee70f5` | **NEW in 2.1.358.** Links `CoreAudio`, `AudioToolbox`, `Network.framework`, WebRTC RTP extensions (`abs-capture-time`, `video-content-type`), `com.anthropic.voice`. |

The native macOS installer wraps `claude` inside `claude.app` with **`LSBackgroundOnly = true`**, **5 sensitive entitlements** (`apple-events`, `allow-jit`, `allow-unsigned-executable-memory`, `disable-library-validation`, `audio-input`), and **11 macOS TCC privacy usage prompts**:
- Microphone, Apple Events (controlling other apps), Local Network, Apple Music, Desktop, Documents, Downloads, File Provider Domains, Network Volumes, Removable Volumes, and **App Data** (*"reaches another app's files"*).

---

## Reproduce every finding locally

```sh
# 1. Extract all 166 embedded assets & 4 native .node addons from the 3-segment Bun AOT binary
python3 claude-code/extract/bun-extract.py path/to/claude out-dir

# 2. Run binwalk 3.1.0 across the native binary (48 non-noise findings)
binwalk -x svg -l claude.json path/to/claude

# 3. Re-verify every binary offset, length, and SHA-256 hash on this page
node claude-code/extract/surveillance-audit.mjs
```
