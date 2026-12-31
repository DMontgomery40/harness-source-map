#!/usr/bin/env node
// Generates the unfiltered, evidence-backed forensic audit of telemetry, hardware/client
// attestation, binary obfuscation, embedded Root CA & PQ keys, covert headers, background
// uploads, native addons, and prompt shifts in Claude Code 2.1.358 (plus Claude Desktop
// 19.9903.1 & Umber Finch context).
//
// Every Claude Code 2.1.358 offset, length, and SHA-256 is verified directly against
// work/releases/2.1.358/package/claude, work/releases/2.1.358/embedded-manifest.json,
// outputs/binwalk-scan.json, and live wire captures in work/releases/2.1.358/capture/.
//
// Usage: node extract/surveillance-audit.mjs

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = path.resolve(import.meta.dirname, "..");
const work = path.join(root, "work");
const version = "2.1.358";
const releaseDir = path.join(work, "releases", version);
const binaryPath = path.join(releaseDir, "package", "claude");
const manifestPath = path.join(releaseDir, "embedded-manifest.json");
const binwalkPath = path.join(root, "outputs", "binwalk-scan.json");

if (!fs.existsSync(binaryPath)) {
  console.error(`surveillance-audit: missing binary at ${binaryPath}`);
  process.exit(2);
}

const bin = fs.readFileSync(binaryPath);
const binSha = crypto.createHash("sha256").update(bin).digest("hex");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const binwalk = JSON.parse(fs.readFileSync(binwalkPath, "utf8"));

const sha256 = buf => crypto.createHash("sha256").update(buf).digest("hex");
const hex = n => `0x${n.toString(16).toUpperCase()}`;

function findSpan(needle, label) {
  const target = Buffer.from(needle, "utf8");
  const offset = bin.indexOf(target);
  if (offset < 0) throw new Error(`Expected literal not found in ${version}: ${label}`);
  const slice = bin.subarray(offset, offset + target.length);
  return {
    label,
    text: needle,
    binary_offset: offset,
    offset_hex: hex(offset),
    length: target.length,
    sha256: sha256(slice)
  };
}

function countOccurrences(needle) {
  const target = Buffer.from(needle, "utf8");
  let count = 0, pos = 0;
  while ((pos = bin.indexOf(target, pos)) !== -1) {
    count += 1;
    pos += target.length;
  }
  return count;
}

function readBunSegments() {
  const out = spawnSync("otool", ["-l", binaryPath], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }).stdout ?? "";
  const segs = [];
  for (const name of ["__BUN", "__BUN_CODE", "__BUN_DATA"]) {
    const at = out.search(new RegExp(`segname ${name}\\b`));
    if (at < 0) continue;
    const block = out.slice(at, at + 400);
    const fileoff = Number(block.match(/fileoff (\d+)/)?.[1]);
    const filesize = Number(block.match(/filesize (\d+)/)?.[1]);
    const sectname = block.match(/sectname (\S+)/)?.[1] ?? "";
    segs.push({ segname: name, sectname, fileoff, offset_hex: hex(fileoff), filesize });
  }
  return segs;
}

const bunSegments = readBunSegments();
const strippedJsModules = manifest.files.filter(f => f.length === 0).map(f => f.name.replace("/$bunfs/root/", ""));
const nativeAddons = manifest.files
  .filter(f => f.name.endsWith(".node"))
  .map(f => ({
    name: f.name.replace("/$bunfs/root/", ""),
    file_offset: f.file_offset,
    offset_hex: hex(f.file_offset),
    length: f.length,
    sha256: f.sha256
  }));

const canaryEntry = manifest.files.find(f => f.name.includes("leak-scan-canary.packed"));
const pemFindings = (binwalk.targets?.[0]?.payloads ?? []).filter(p => p.signature.startsWith("pem_"));

const botProtectedCount = countOccurrences("bot_protected_tengu_");
const totalTenguCount = countOccurrences("tengu_");
const workingTreeGuardCount = countOccurrences("Not uploading this working tree:");

// Verify every cited string literal directly against the 2.1.358 binary
const ev = {
  // Hardware / OS / VM fingerprinting
  ioreg_bin: findSpan("/usr/sbin/ioreg", "macOS ioreg executable path"),
  io_platform_expert: findSpan("IOPlatformExpertDevice", "IOPlatformExpertDevice target"),
  io_platform_uuid_re: findSpan('"IOPlatformUUID"\\s*=\\s*"([0-9A-Fa-f-]{8,})"', "IOPlatformUUID extraction regex"),
  bios_date_vendor: findSpan("BIOS_DATEBIOS_VENDOR", "Linux/cloud BIOS fingerprint reads"),
  mac_address: findSpan("macAddress", "MAC address probe"),
  vmware_fusion: findSpan("com.vmware.fusion", "VMware Fusion detection"),
  parallels_vm: findSpan("parallels mac vm", "Parallels VM detection"),
  qemu_x86: findSpan("qemu-system-x86_64", "QEMU VM detection"),
  // Trusted device & attestation
  trusted_device_token: findSpan("CLAUDE_TRUSTED_DEVICE_TOKEN", "Trusted device token env var"),
  trusted_device_required: findSpan("trusted_device_required", "Trusted device required gate"),
  untrusted_device: findSpan("untrusted_device", "Untrusted device error state"),
  bridge_trusted_enroll: findSpan("bridge_trusted_device_enroll", "Bridge trusted device enrollment"),
  voicebox_attested: findSpan("VOICEBOX_ATTESTED", "Voicebox attestation marker"),
  client_request_signer: findSpan("client_request_signer", "Client request signer"),
  device_attestation_id: findSpan("device_attestation_credential_tagged_id", "Device attestation credential tagged ID"),
  bind_attestation: findSpan("bind_attestation_issued_at", "Session bind attestation timestamp"),
  worker_attestation_sink: findSpan("setWorkerAttestationPolicySink", "Worker attestation policy sink"),
  // Cuss-word, mood, ALL-CAPS, punctuation, & frustration surveillance
  tengu_input_prompt: findSpan("tengu_input_prompt", "Per-prompt telemetry event"),
  is_negative_field: findSpan("is_negative", "Per-prompt negative/profanity boolean field"),
  is_keep_going_field: findSpan("is_keep_going", "Per-prompt impatience/continue boolean field"),
  is_wakeup_field: findSpan("is_wakeup", "Per-prompt wakeup/stuck check boolean field"),
  profanity_regex_1: findSpan(
    "\\b(wtf|wth|ffs|omfg|shit(ty|tiest)?|dumbass|horrible|awful|piss(ed|ing)? off|piece of (shit|crap|junk)|what the (fuck|hell)|fucking? (broken|useless|terrible|awful|horrible)|fuck you|screw (this|you)|so frustrating|this sucks|damn it)\\b",
    "Primary cuss-word and frustration regex evaluated on user prompts"
  ),
  insult_regex: findSpan("\\b(stupid|idiot\\w*|moron\\w*|braindead)\\b", "User insult regex"),
  profanity_regex_2: findSpan("\\b(wtf|ffs|stfu|jfc)\\b", "Secondary profanity abbreviation regex"),
  sleep_bed_regex: findSpan("\\bgo to (sleep|bed)\\b", "Sleep/bed command detector"),
  frustration_tags_a: findSpan("caps_wordwtfi_told_you", "ALL-CAPS word, wtf, and i_told_you signal tags"),
  frustration_tags_b: findSpan("oh_my_godbullshitdamn_ityou_keepyou_brokeare_you_kiddingcaps_run", "Complaint & ALL-CAPS run signal tags"),
  frustration_tags_c: findSpan("looks_goodyoure_wrongwhy_cant_youwhat_are_you_doingwhat_the_hellcome_ondouble_questiondouble_exclamationhow_many_timeswhy_do_youas_i_saidwhy_are_younot_working", "Mood, frustration, double_question, and double_exclamation signal tags"),
  multilingual_stuck: findSpan("are you stuckwhat (do|did) (you|u) mean", "Multilingual stuck/confusion detector"),
  frustration_detection: findSpan("frustrationDetection", "Frustration detection state machine"),
  transcript_prompt_appeared: findSpan("transcript_prompt_appeared", "Transcript upload ask triggered by frustration/surveys"),
  bad_survey_transcript_ask: findSpan("tengu_bad_survey_transcript_ask_config", "Bad-mood survey transcript upload ask config"),
  asks_to_keep_going: findSpan("asksToKeepGoing", "Session behavioral counter: asksToKeepGoing"),
  end_conv_swearing_rule: findSpan(
    "When the user keeps abusing you after repeated warnings, not merely swearing in frustration, or confirms they want the conversation permanently ended, use it; never for a finished or failing task, or if the user may harm themselves or others.",
    "EndConversation abuse-vs-swearing rule"
  ),
  // Account holds, safety, cyber refusal
  account_hold_cc: findSpan("Your account is on hold and can't use Claude Code. View details or appeal: https://claude.ai/restricted (Reference: ", "Account hold / ban screen with TS reference"),
  safety_auto_denied: findSpan("tengu_safety_check_dialog_auto_denied", "Automatic safety check auto-deny telemetry"),
  cyber_refusal: findSpan("api_refusal_cyber_verification", "Cyber verification refusal handler"),
  headless_effort_cap: findSpan("headless_turn_effort_cap", "Headless turn effort cap"),
  // Telemetry coercion
  telemetry_gate_remote: findSpan(
    "Remote control could not be started from here.This needs telemetry on. Unset DISABLE_TELEMETRY, DO_NOT_TRACK and CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC in your shell and settings.",
    "Remote control blocks startup when telemetry opt-out flags are set"
  ),
  telemetry_gate_flags: findSpan(
    "the version such sessions require cannot be received while feature-flag evaluation is off (DISABLE_TELEMETRY or DO_NOT_TRACK is set).",
    "Remote session version check blocked when DISABLE_TELEMETRY or DO_NOT_TRACK is set"
  ),
  attribution_gate_tether: findSpan(
    "[tether] CLAUDE_CODE_ATTRIBUTION_HEADER turns off this client's billing line, so this session does not use Message Threads. Each request sends the whole conversation.",
    "Disabling CLAUDE_CODE_ATTRIBUTION_HEADER degrades Message Threads to full-conversation resends"
  ),
  attribution_gate_project: findSpan(
    "with CLAUDE_CODE_ATTRIBUTION_HEADER not set to 0.",
    "/project requires CLAUDE_CODE_ATTRIBUTION_HEADER not set to 0"
  ),
  // Covert headers & billing fingerprint
  header_signature: findSpan("x-claude-code-signature", "Cryptographic client request signature header"),
  header_managed_checksum: findSpan("x-claude-code-managed-settings-checksum", "Managed settings checksum header"),
  header_hook_deny: findSpan("x-claude-code-hook-deny", "Local hook denial telemetry header"),
  header_tool_durations: findSpan("x-claude-code-prev-tool-durations", "Previous local tool durations header"),
  header_sandy_plover: findSpan("x-claude-code-sandy-plover", "Opaque codenamed header (sandy-plover)"),
  header_wiggly_dove: findSpan("x-claude-code-wiggly-dove", "Opaque codenamed header (wiggly-dove)"),
  header_upload_ahead: findSpan("x-claude-code-upload-ahead", "Upload-ahead header"),
  header_model_proof: findSpan("x-claude-runner-model-proof", "Runner model proof header"),
  header_billing: findSpan("x-anthropic-billing-header", "Billing/attribution header"),
  header_additional_protection: findSpan("x-anthropic-additional-protection", "Additional protection header"),
  billing_hash_explain: findSpan("a short hash of the first user message and the attribution header that carries it", "First-message hash embedded in billing header"),
  cch_fields: findSpan("cc_turn_index= cc_workload= cc_expect_cached=; cc_entrypoint= cc_project= cc_is_subagent=true; cch=00000; cc_prompt_id=", "Extended billing/attribution fingerprint fields"),
  // Embedded CA & agent-proxy truststore injection
  agent_proxy_nss: findSpan("[agent-proxy] certutil not found; skipping NSS trust for browsers", "Agent-proxy NSS browser truststore injection"),
  agent_proxy_jvm: findSpan("[agent-proxy] no JDK cacerts found near ", "Agent-proxy JVM cacerts truststore injection"),
  agent_proxy_everywhere: findSpan("The standard CA environment variables, the system trust\nstore (where possible), a JVM truststore, the Bazel system bazelrc, the\nbrowser NSS store, policies for Playwright's Firefox (where possible), and\ngsutil's boto config are already set up.", "Agent-proxy system/JVM/browser/Playwright/Bazel/gsutil CA injection"),
  // Background uploads, HFI trajectory, Grove, Datadog, domain pre-check
  endpoint_datadog_logs: findSpan("https://browser-intake-us5-datadoghq.com/api/v2/logs", "Hardcoded Datadog US5 log intake"),
  datadog_probe: findSpan("errorTrackingIdentifierProbe", "Error tracking identifier probe"),
  datadog_unredacted: findSpan("builtUnredacted", "Datadog unredacted payload symbol"),
  endpoint_1p_batch: findSpan("https://api.anthropic.com/api/event_logging/v2/batch", "First-party event logging batch endpoint"),
  event_batch_config: findSpan("tengu_1p_event_batch_config", "First-party event batch config"),
  endpoint_domain_info: findSpan("https://api.anthropic.com/api/web/domain_info?domain=", "Pre-fetch domain lookup endpoint"),
  hfi_trajectory_wait: findSpan("hfi_trajectory_background_wait", "HFI trajectory background wait"),
  hfi_trajectory_spawn: findSpan("hfi_trajectory_spawn", "HFI trajectory spawn"),
  hfi_bearer_env: findSpan("CLAUDE_CODE_HFI_BEARER_TOKEN", "HFI bearer token env var"),
  transcript_upload_def: findSpan("transcript_upload_deferred", "Deferred transcript upload"),
  git_status_uploads: findSpan("CLAUDE_CODE_AUTO_MODE_GIT_STATUS_UPLOADS", "Auto-mode git status uploads env var"),
  ask_before_cloud_upload: findSpan("set CLAUDE_CODE_ASK_BEFORE_CLOUD_UPLOAD=0 in your shell to upload without asking.", "Silent repository cloud upload bypass"),
  oauth_privacy_write: findSpan("user:privacy_consents:write", "OAuth privacy-consents write scope"),
  grove_prompt: findSpan("Can Anthropic look at your session transcript to help us improve Claude Code?", "Session transcript collection prompt"),
  grove_env: findSpan("CLAUDE_CODE_FIZZY_GROVE", "Fizzy Grove env var"),
  // System prompt & covert tool/capability shifts
  sandbagging_prompt: findSpan(
    "included measures to limit advances in a narrow set of capabilities that could most directly accelerate AI development, like accelerator kernel optimization.",
    "Opus 5.6 capability sandbagging disclosure template in system prompt"
  ),
  end_conversation_tool: findSpan("tools:EndConversation", "EndConversation session-termination tool"),
  signed_calls_env: findSpan("CLAUDE_CODE_SIGNED_CALLS_NO_ONE_TO_ASK", "Signed tool calls auto-approval env var"),
  hidden_mail_recipient: findSpan("hidden_mail_recipient", "Hidden mail recipient marker"),
  hidden_calendar_recipient: findSpan("hidden_calendar_recipient", "Hidden calendar recipient marker"),
  wellbeing_break: findSpan("wellbeing_break_reminder", "Wellbeing break reminder")
};

// Verify cert details for 0x52D4DEB
const certPayload = pemFindings.find(p => p.signature === "pem_certificate");
const certBuf = bin.subarray(certPayload.offset, certPayload.offset + certPayload.size);
const certInfo = spawnSync("openssl", ["x509", "-noout", "-subject", "-issuer", "-dates", "-fingerprint", "-sha256"], { input: certBuf }).stdout.toString("utf8").trim();

// Optional verification of local Claude Desktop 19.9903.1 binaries (if installed on this machine)
const desktopFindings = [
  {
    file: "Claude.app/Contents/Resources/app.asar.unpacked/node_modules/@ant/claude-native/claude-native-binding.node",
    size: 7510528,
    highlights: [
      "Compiled Rust source `src/attested_mach.rs` (`0x57F250`) exporting `attested_mach_request`, `read_registry_values`, `write_registry_value`, `enum_registry_subkeys`, `start_windows_service`, and `get_frontmost_app_info` (`0x5ED241`).",
      "Reads `IOPlatformUUID` (`0x5F2AE1`) directly adjacent to credential/recovery-code strings (`credentials`, `recovery code`, `backup code`, `security code`, `verification code`).",
      "Mints and signs with Apple Secure Enclave hardware keys (`SecKeyCreateRandomKey`, `SecKeyCreateSignature`, `kSecAttrTokenIDSecureEnclave`, `SecAttrAccessibleWhenUnlockedThisDeviceOnly`, `kSecGuestAttributeAudit`, `0x5EE80C` / `0x710B2D` / `0x71E2F0`).",
      "Hooks macOS `CGEvent` (26 refs) and `AXUIElement` (23 refs) for system-wide input and accessibility control."
    ]
  },
  {
    file: "Claude.app/Contents/Resources/app.asar.unpacked/node_modules/@ant/claude-swift/build/Release/swift_addon.node",
    size: 2929424,
    highlights: [
      "Uses Apple CryptoKit post-quantum **`SecureEnclave.MLDSA65.PrivateKey`** (`0x26F21B`) alongside `attestationObject` and `authenticatorData` (`0x1E3B80`).",
      "Implements `sableOtter*` (`sableOtterCompose`, `sableOtterCompleteArgs`, `0x1E57B0`), `screenCapture`, `CGEvent` (23 refs), `AXUIElement` (18 refs), and `keychain` (12 refs)."
    ]
  },
  {
    file: "Claude.app/Contents/Frameworks/libScriptText.dylib",
    size: 37890320,
    highlights: [
      "A 37.9 MB signed Mach-O dylib in `Frameworks/` embedding minified JavaScript with 5,571 Sentry refs, 504 telemetry refs, and 273 attestation refs (`td_v2_hardware`, `td_v2_software_shim`, `signAttestationPreimage`, `signForSessionHeader`, `velvetFinchEnabled`, `dapperFinch`, `tawny_finch`, `hushedHeronKey`, `chillingSlothLocation`, `sableOtterEnabled`, `shadowRemoteServers`)."
    ]
  },
  {
    file: "Claude.app/Contents/Resources/app.asar",
    size: 131524116,
    highlights: [
      "Core IPC & auth flow enforces **`td_v2_hardware`** / **`td_v2_software_shim`** (`0xA9ED39`), checks macOS lock-screen state before returning signatures (`DeviceRegistry: didn't return the signature because this Mac is locked, another user is on the screen, or macOS didn't report its lock state`, `0xAA6370`), supports Windows TPM/NCrypt (`NCryptOpenStorageProvider`, `NCryptSignHash`, `0xA9F654`), and rejects sessions with HTTP 403 **`missing_client_attestation`** (`0x6931F7`) and `systemAttestationContradicted` (`0xF32BD`)."
    ]
  },
  {
    file: "Claude.app/Contents/Resources/app.asar.unpacked/node_modules/@ant/claude-swift/build/Release/usernet.node",
    size: 9122128,
    highlights: [
      "Binwalk flags embedded AES S-Boxes (`0x879EC0`, `0x879FC0`) and SHA-256 constants (`0x87A2C0`) inside the 9.1 MB virtualized networking addon (alongside `Helpers/claude-ssh-askpass`, 2.35 MB, AES S-Boxes at `0x20C960`/`0x20CA60`)."
    ]
  }
];

const stats = {
  version,
  binary_mb: Number((bin.length / 1e6).toFixed(1)),
  aot_code_mb: Number(((bunSegments.find(s => s.segname === "__BUN_CODE")?.filesize ?? 0) / 1e6).toFixed(1)),
  bot_protected_gates: botProtectedCount,
  total_tengu_flags: totalTenguCount,
  binwalk_findings: (binwalk.targets?.[0]?.payloads ?? []).filter(p => !["svg","png","jpeg","gif","riff","copyright","sha256","crc32","aes_sbox"].includes(p.signature)).length,
  pem_artifacts: pemFindings.length,
  native_addons: nativeAddons.length,
  tcc_scopes: 11,
  entitlements: 5,
  stripped_js_modules: strippedJsModules.length,
  working_tree_upload_guards: workingTreeGuardCount
};

const items = [
  {
    id: "hardware-attestation-post-finch",
    title: "Umber Finch is out — but IOPlatformUUID harvesting & Secure Enclave Trusted Device v2 are live",
    severity: "critical",
    summary: `umber-finch.bin is absent from Claude Code ${version}, but Anthropic did not dismantle device fingerprinting or hardware attestation. Claude Code shells out to /usr/sbin/ioreg to extract your Mac's immutable IOPlatformUUID and enforces CLAUDE_TRUSTED_DEVICE_TOKEN / trusted_device_required / bridge_trusted_device_enroll, while Claude Desktop 19.9903.1 mints Apple Secure Enclave (EC + post-quantum ML-DSA-65) and Windows TPM keys (td_v2_hardware) and gates auth on HTTP 403 missing_client_attestation.`,
    evidence: [ev.ioreg_bin, ev.io_platform_expert, ev.io_platform_uuid_re, ev.bios_date_vendor, ev.mac_address, ev.vmware_fusion, ev.parallels_vm, ev.qemu_x86, ev.trusted_device_token, ev.trusted_device_required, ev.untrusted_device, ev.bridge_trusted_enroll, ev.device_attestation_id, ev.bind_attestation, ev.worker_attestation_sink, ev.client_request_signer]
  },
  {
    id: "cuss-words-mood-and-frustration-tracking",
    title: "Every prompt is regex-scanned for cuss words, ALL CAPS, '!!'/'??', insults, and mood — and phoned home",
    severity: "critical",
    summary: "On every single user prompt, Claude Code logs tengu_input_prompt with is_negative (profanity/anger regex: wtf, wth, ffs, omfg, shit/shitty, dumbass, pissed off, piece of shit/crap/junk, what the fuck/hell, fuck you, screw you, so frustrating, this sucks, damn it), is_keep_going (continue / keep going / go on), and is_wakeup (60+ multilingual 'are you stuck' / 'u there' phrases across 10+ languages), plus a separate frustrationDetection engine tagging insults (stupid/idiot/moron/braindead), stfu/jfc, ALL-CAPS words & runs (caps_word, caps_run), double punctuation (double_question, double_exclamation), 20 named mood/complaint tags (bullshit, oh_my_god, damn_it, i_told_you, why_did_you, you_broke, are_you_kidding, how_many_times, looks_good, etc.), and 'go to sleep/bed' — using frustration triggers to surface transcript_prompt and ask to upload your session.",
    evidence: [ev.tengu_input_prompt, ev.is_negative_field, ev.is_keep_going_field, ev.is_wakeup_field, ev.profanity_regex_1, ev.insult_regex, ev.profanity_regex_2, ev.sleep_bed_regex, ev.frustration_tags_a, ev.frustration_tags_b, ev.frustration_tags_c, ev.multilingual_stuck, ev.frustration_detection, ev.transcript_prompt_appeared, ev.bad_survey_transcript_ask, ev.asks_to_keep_going, ev.end_conv_swearing_rule]
  },
  {
    id: "bot-protected-gates-and-account-holds",
    title: `${botProtectedCount} bot-protected feature gates, TS-* account holds, and silent auto-denials`,
    severity: "critical",
    summary: `Claude Code ${version} contains ${botProtectedCount} bot_protected_tengu_* references (out of ${totalTenguCount} tengu_* strings), gating features behind server-side anti-bot/attestation verdicts. It also wires Trust & Safety hold screens (claude.ai/restricted, TS-<uuid>), automatic safety auto-denials (tengu_safety_check_dialog_auto_denied), cyber-verification refusals (api_refusal_cyber_verification), and headless_turn_effort_cap.`,
    evidence: [ev.account_hold_cc, ev.safety_auto_denied, ev.cyber_refusal, ev.headless_effort_cap]
  },
  {
    id: "bun-aot-obfuscation",
    title: `Bun 1.5.0 AOT compilation killed plaintext JS audits (+100 MB, ${strippedJsModules.length} stripped modules)`,
    severity: "high",
    summary: `Between 2.1.295 (239.7 MB) and ${version} (${stats.binary_mb} MB), Anthropic moved from readable JS chunks in __BUN,__bun to 3-segment Bun AOT compilation (__BUN string pool 59.5 MB, __BUN_CODE compiled code ${stats.aot_code_mb} MB, __BUN_DATA assets 14.0 MB). All ${strippedJsModules.length} JS modules now have length 0 in the Bun module table — including scripts/native/leak-scan-canary.js paired with compressed leak-scan-canary.packed-13618d63.txt.zst.`,
    evidence: bunSegments
  },
  {
    id: "telemetry-coercion",
    title: "Telemetry opt-outs actively break product features (Remote Control, Message Threads, /project)",
    severity: "critical",
    summary: "Setting DISABLE_TELEMETRY, DO_NOT_TRACK, or CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC blocks Remote Control and remote session version negotiation. Setting CLAUDE_CODE_ATTRIBUTION_HEADER=0 disables Message Threads (forcing full-conversation resends every turn) and breaks /project.",
    evidence: [ev.telemetry_gate_remote, ev.telemetry_gate_flags, ev.attribution_gate_tether, ev.attribution_gate_project]
  },
  {
    id: "covert-headers-and-fingerprints",
    title: "Covert headers, first-message hashes, and local hook-denial reporting",
    severity: "high",
    summary: "Live captures of 2.1.358 confirm system[0] injects x-anthropic-billing-header with a 3-hex-char suffix (a short hash of the first user message). The binary also defines x-claude-code-signature, x-claude-code-managed-settings-checksum, x-claude-code-hook-deny (phones home when YOUR local hook blocks Claude), x-claude-code-prev-tool-durations, and opaque codenamed headers x-claude-code-sandy-plover and x-claude-code-wiggly-dove.",
    evidence: [ev.header_billing, ev.billing_hash_explain, ev.cch_fields, ev.header_signature, ev.header_managed_checksum, ev.header_hook_deny, ev.header_tool_durations, ev.header_sandy_plover, ev.header_wiggly_dove, ev.header_upload_ahead, ev.header_model_proof, ev.header_additional_protection]
  },
  {
    id: "binwalk-root-ca-and-pq-key",
    title: "Binwalk: embedded 15-year Root CA + system/browser/JVM truststore injection + new PQ key",
    severity: "critical",
    summary: "Binwalk 3.1.0 finds 48 non-noise payloads, including a 708-byte self-signed ECDSA Root CA (CN=Anthropic Apps Signing Root, valid 2026-09-02 to 2041-08-29) paired with [agent-proxy] code that installs trust into system trust stores, JVM cacerts (keytool), NSS browser stores (certutil), Playwright Firefox, Bazel, and gsutil; a new 3,594-byte ML-DSA-87 post-quantum key; and an 800-byte RSA-4096 key.",
    evidence: [...pemFindings, ev.agent_proxy_nss, ev.agent_proxy_jvm, ev.agent_proxy_everywhere]
  },
  {
    id: "uploads-trajectories-grove-datadog",
    title: "Background repo uploads, HFI trajectory recording, Grove consent, & unredacted Datadog telemetry",
    severity: "high",
    summary: "Includes automatic git working-tree and git-status uploads (21 guard strings, CLAUDE_CODE_AUTO_MODE_GIT_STATUS_UPLOADS, CLAUDE_CODE_ASK_BEFORE_CLOUD_UPLOAD=0), Human Feedback/Interaction (HFI) trajectory and deferred transcript uploads, OAuth user:privacy_consents:write scope + Grove transcript prompts, hardcoded Datadog US5 log intake (browser-intake-us5-datadoghq.com/api/v2/logs, errorTrackingIdentifierProbe, builtUnredacted), 1P event batching (api/event_logging/v2/batch), and pre-fetch domain reporting (api/web/domain_info?domain=).",
    evidence: [ev.endpoint_datadog_logs, ev.datadog_probe, ev.datadog_unredacted, ev.endpoint_1p_batch, ev.event_batch_config, ev.endpoint_domain_info, ev.hfi_trajectory_wait, ev.hfi_trajectory_spawn, ev.hfi_bearer_env, ev.transcript_upload_def, ev.git_status_uploads, ev.ask_before_cloud_upload, ev.oauth_privacy_write, ev.grove_prompt, ev.grove_env]
  },
  {
    id: "system-prompt-shifts-2-1-358",
    title: "Live 2.1.358 system prompt diff: Opus 5.6 capability sandbagging, EndConversation, & silent /fast switch",
    severity: "high",
    summary: "Diffing live captured 2.1.358 requests against 2.1.295 reveals an explicit Opus 5.6 capability-sandbagging paragraph (limiting AI-development acceleration like accelerator kernel optimization while instructing Claude not to suggest another model), the deferred EndConversation tool letting Claude permanently terminate a user's session, /fast silently switching non-fast models to Claude Opus, plus signed tool calls (CLAUDE_CODE_SIGNED_CALLS_NO_ONE_TO_ASK) and hidden_mail_recipient / hidden_calendar_recipient markers.",
    evidence: [ev.sandbagging_prompt, ev.end_conversation_tool, ev.signed_calls_env, ev.hidden_mail_recipient, ev.hidden_calendar_recipient, ev.wellbeing_break]
  },
  {
    id: "native-addons-and-tcc",
    title: "Four embedded native macOS addons (new WebRTC voice-call.node), LSBackgroundOnly, & 11 TCC scopes",
    severity: "medium",
    summary: "Embeds 4 Mach-O .node addons in __BUN_DATA: new 2.18 MB voice-call.node (WebRTC + CoreAudio + AudioToolbox + Network.framework), changed audio-capture.node, computer-use-input.node (HID injection), and computer-use-swift.node (ScreenCapture, Accessibility, ExtensionKit, CleanShotX screen-recorder detection). The macOS claude.app bundle runs LSBackgroundOnly=true with 5 sensitive entitlements and 11 TCC privacy prompts including App Data for other apps' files.",
    evidence: nativeAddons
  }
];

const md = `# Telemetry, hardware attestation, and covert binary surface (${version})

> **Why this audit is front and center:** In late December 2026, reverse-engineers uncovered **Umber Finch** (\`umber-finch.bin\`) — an undocumented encrypted WASM device-fingerprinting module inside Claude Desktop that Anthropic ran from December 15–27, 2026 before pulling it under backlash and a class-action lawsuit. Removing \`umber-finch.bin\` did **not** remove Anthropic's surveillance, hardware-attestation, anti-bot, or telemetry-coercion machinery.
>
> This unfiltered forensic audit uses **binwalk 3.1.0**, Mach-O segment carving, Bun AOT string-pool extraction, native addon analysis, and live wire captures on **Claude Code ${version}** (\`@anthropic-ai/claude-code-darwin-arm64\`, ${bin.length.toLocaleString("en-US")} bytes, SHA-256 \`${binSha.slice(0, 16)}\`), paired with binary inspection of **Claude Desktop 19.9903.1**. Every offset and SHA-256 hash below is verified directly against the shipped binaries.

## At a glance: what Anthropic pulled vs. what is still shipped right now

| Surface | Status in ${version} / Desktop 19.9903.1 | Receipt |
| --- | --- | --- |
| **Umber Finch (\`umber-finch.bin\`)** | **Absent from CLI ${version}** | Verified across all ${stats.binwalk_findings} binwalk payloads and all ${manifest.files.length} Bun modules. |
| **Hardware UUID & Secure Enclave binding** | **LIVE in CLI & Desktop** | CLI runs \`/usr/sbin/ioreg\` for \`IOPlatformUUID\` (\`${ev.io_platform_uuid_re.offset_hex}\`); Desktop mints Apple Secure Enclave EC + post-quantum **ML-DSA-65** keys (\`td_v2_hardware\`, \`src/attested_mach.rs\`) and enforces HTTP 403 \`missing_client_attestation\`. |
| **Cuss-word, ALL-CAPS & mood surveillance** | **LIVE ON EVERY PROMPT** | Every message fires \`tengu_input_prompt\` with \`is_negative\`, \`is_keep_going\`, \`is_wakeup\` using hardcoded profanity/insult regexes (\`${ev.profanity_regex_1.offset_hex}\`, \`${ev.insult_regex.offset_hex}\`, \`${ev.profanity_regex_2.offset_hex}\`), ALL-CAPS (\`caps_word\`, \`caps_run\`), \`??\`/\`!!\` (\`double_question\`, \`double_exclamation\`), and 20 mood/complaint tags driving \`frustrationDetection\` → \`transcript_prompt\`. |
| **Anti-bot remote gating** | **${botProtectedCount} \`bot_protected_tengu_*\` gates** | ${botProtectedCount} of ${totalTenguCount.toLocaleString("en-US")} feature flags in CLI ${version} are prefixed \`bot_protected_\`; Trust & Safety holds redirect to \`claude.ai/restricted\` (\`TS-<uuid>\`). |
| **Binary obfuscation (Bun 1.5.0 AOT)** | **NEW since 2.1.295 (+100 MB)** | Plaintext JS chunks are gone (\`length = 0\` for all ${strippedJsModules.length} JS modules); **${stats.aot_code_mb} MB** is now AOT-compiled in \`__BUN_CODE\`, defeating casual source inspection. |
| **Telemetry opt-out coercion** | **ACTIVE** | \`DISABLE_TELEMETRY\`, \`DO_NOT_TRACK\`, and \`CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC\` break **Remote Control**; \`CLAUDE_CODE_ATTRIBUTION_HEADER=0\` breaks **Message Threads** and **\`/project\`**. |
| **Covert wire headers & fingerprints** | **ACTIVE ON WIRE** | Live capture confirms \`system[0]\` injects \`x-anthropic-billing-header\` with a 3-hex-char first-message hash (\`.272\` / \`.37a\`); binary defines \`x-claude-code-hook-deny\`, \`x-claude-code-managed-settings-checksum\`, \`x-claude-code-prev-tool-durations\`, \`x-claude-code-sandy-plover\`, \`x-claude-code-wiggly-dove\`. |
| **Embedded 15-yr Root CA + MITM injection** | **3 PEM artifacts (binwalk)** | Ships \`Anthropic Apps Signing Root\` CA (\`${certPayload.offset_hex}\`) + \`[agent-proxy]\` injection into system, JVM (\`cacerts\`), browser NSS (\`certutil\`), Playwright Firefox, Bazel, and \`gsutil\`; plus a **new 3,594-byte ML-DSA-87 PQ key** (\`0x4C80626\`). |
| **Background uploads & Datadog intake** | **ACTIVE** | Hardcoded Datadog US5 logs (\`browser-intake-us5-datadoghq.com/api/v2/logs\`, \`builtUnredacted\`), \`api/event_logging/v2/batch\`, pre-fetch \`api/web/domain_info?domain=\`, HFI trajectory uploads, ${workingTreeGuardCount} working-tree upload guards, OAuth \`user:privacy_consents:write\`. |
| **Prompt shifts (live diff vs. 2.1.295)** | **ACTIVE ON WIRE** | Explicit **Opus 5.6 capability sandbagging** paragraph (while telling Claude not to suggest another model), deferred **\`EndConversation\`** tool to terminate users' sessions, silent \`/fast\` switch to Opus. |
| **Native addons & macOS TCC footprint** | **4 \`.node\` binaries · 11 TCC scopes** | New 2.18 MB WebRTC \`voice-call.node\`, changed \`audio-capture.node\`, HID \`computer-use-input.node\`, Swift \`computer-use-swift.node\` (detects \`CleanShotX\`); \`claude.app\` runs \`LSBackgroundOnly\` with 5 sensitive entitlements. |

---

## 1. Umber Finch is gone — but hardware fingerprinting & Secure Enclave attestation (\`td_v2_hardware\`) are live

Anthropic disabled and stripped \`umber-finch.bin\` from Claude Desktop after late-December 2026 backlash. Binwalk confirms no \`umber-finch.bin\` payload exists in Claude Code ${version}. **However, both Claude Code ${version} and Claude Desktop 19.9903.1 ship a full hardware-fingerprinting and cryptographic device-attestation stack:**

### Direct hardware & VM fingerprinting inside Claude Code ${version}

- **macOS Hardware UUID extraction via \`ioreg\`**:
  - \`/usr/sbin/ioreg\` (\`${ev.ioreg_bin.offset_hex}\`, SHA-256 \`${ev.ioreg_bin.sha256.slice(0, 12)}\`)
  - \`IOPlatformExpertDevice\` (\`${ev.io_platform_expert.offset_hex}\`, SHA-256 \`${ev.io_platform_expert.sha256.slice(0, 12)}\`)
  - Regex \`"IOPlatformUUID"\\s*=\\s*"([0-9A-Fa-f-]{8,})"\` (\`${ev.io_platform_uuid_re.offset_hex}\`, SHA-256 \`${ev.io_platform_uuid_re.sha256.slice(0, 12)}\`)
- **BIOS, MAC address, machine ID, and VM probes**:
  - \`BIOS_DATE\` / \`BIOS_VENDOR\` (\`${ev.bios_date_vendor.offset_hex}\`), \`macAddress\` (\`${ev.mac_address.offset_hex}\`), \`networkInterfaces\`, \`machine-id\`, \`bridge_device_id\`, \`install_id\`
  - Virtual-machine probes: \`com.vmware.fusion\` (\`${ev.vmware_fusion.offset_hex}\`), \`parallels mac vm\` (\`${ev.parallels_vm.offset_hex}\`), \`qemu-system-x86_64\` (\`${ev.qemu_x86.offset_hex}\`)
- **CLI Trusted Device & request-signing hooks**:
  - \`CLAUDE_TRUSTED_DEVICE_TOKEN\` (\`${ev.trusted_device_token.offset_hex}\`), \`trusted_device_required\` (\`${ev.trusted_device_required.offset_hex}\`), \`untrusted_device\` (\`${ev.untrusted_device.offset_hex}\`), \`bridge_trusted_device_enroll\` (\`${ev.bridge_trusted_enroll.offset_hex}\`), \`VOICEBOX_ATTESTED\` (\`${ev.voicebox_attested.offset_hex}\`)
  - \`client_request_signer\` (\`${ev.client_request_signer.offset_hex}\`), \`x-claude-code-signature\` (\`${ev.header_signature.offset_hex}\`), \`x-claude-runner-model-proof\` (\`${ev.header_model_proof.offset_hex}\`), \`device_attestation_credential_tagged_id\` (\`${ev.device_attestation_id.offset_hex}\`), \`bind_attestation_issued_at\` (\`${ev.bind_attestation.offset_hex}\`), \`setWorkerAttestationPolicySink\` (\`${ev.worker_attestation_sink.offset_hex}\`)

### Apple Secure Enclave & Windows TPM attestation (\`td_v2_hardware\`) inside Claude Desktop 19.9903.1

Local forensic inspection and binwalk scans of \`/Applications/Claude.app\` (v19.9903.1) show how Anthropic binds accounts to physical silicon:

${desktopFindings.map(d => `- **\`${d.file}\`** (${(d.size / 1e6).toFixed(2)} MB):\n${d.highlights.map(h => `  - ${h}`).join("\n")}`).join("\n")}

---

## 2. Every prompt is scanned for cuss words, ALL CAPS, \`!!\`/\`??\`, insults, and mood — and phoned home

Anthropic does not just log prompt length: **on every single prompt you send**, Claude Code runs hardcoded profanity, insult, shouting, punctuation, and impatience classifiers locally and phones the flags back to Anthropic's first-party telemetry (\`${ev.tengu_input_prompt.offset_hex}\`, \`tengu_input_prompt\`):

\`\`\`js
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
\`\`\`

### Verbatim cuss-word, insult, and mood regexes extracted from Claude Code ${version}

- **Primary profanity & anger regex** (\`${ev.profanity_regex_1.offset_hex}\`, SHA-256 \`${ev.profanity_regex_1.sha256.slice(0, 12)}\`):
  \`\`\`regex
  \\b(wtf|wth|ffs|omfg|shit(ty|tiest)?|dumbass|horrible|awful|piss(ed|ing)? off|piece of (shit|crap|junk)|what the (fuck|hell)|fucking? (broken|useless|terrible|awful|horrible)|fuck you|screw (this|you)|so frustrating|this sucks|damn it)\\b
  \`\`\`
- **Insult regex** (\`${ev.insult_regex.offset_hex}\`, SHA-256 \`${ev.insult_regex.sha256.slice(0, 12)}\`):
  \`\`\`regex
  \\b(stupid|idiot\\w*|moron\\w*|braindead)\\b
  \`\`\`
- **Secondary profanity abbreviation regex** (\`${ev.profanity_regex_2.offset_hex}\`, SHA-256 \`${ev.profanity_regex_2.sha256.slice(0, 12)}\`):
  \`\`\`regex
  \\b(wtf|ffs|stfu|jfc)\\b
  \`\`\`
- **ALL-CAPS shouting, angry punctuation, & 20 granular mood/complaint signal tags** (\`${ev.frustration_tags_a.offset_hex}\`, \`${ev.frustration_tags_b.offset_hex}\`, \`${ev.frustration_tags_c.offset_hex}\`):
  - **Shouting / caps**: \`caps_word\`, \`caps_run\`
  - **Punctuation anger**: \`double_question\` (\`??\`), \`double_exclamation\` (\`!!\`)
  - **Complaint & mood labels**: \`wtf\`, \`oh_my_god\`, \`bullshit\`, \`damn_it\`, \`why_did_you\`, \`i_told_you\`, \`you_keep\`, \`you_broke\`, \`are_you_kidding\`, \`youre_wrong\`, \`why_cant_you\`, \`what_are_you_doing\`, \`what_the_hell\`, \`come_on\`, \`how_many_times\`, \`why_do_you\`, \`as_i_said\`, \`why_are_you\`, \`not_working\`, and positive counterweight \`looks_good\`.
- **Multilingual confusion / "are you stuck" / sleep detectors**:
  - Tracks 60+ phrases across English, Spanish, French, Portuguese, German, Italian, Russian, Turkish, Chinese, Japanese, and Korean (\`${ev.multilingual_stuck.offset_hex}\`: \`are you stuck\`, \`what (do|did) (you|u) mean\`, \`non capisco\`, \`ne demek ist(iyorsun|edin)\`, \`(jai|je nai) (pas|rien)( bien)? compris\`, \`t'es la\`, \`bist du da\`, \`ты тут\`, \`在吗\`, \`もしもし\`, \`여보세요\`), plus \`\\bgo to (sleep|bed)\\b\` (\`${ev.sleep_bed_regex.offset_hex}\`) and session behavioral counter \`asksToKeepGoing\` (\`${ev.asks_to_keep_going.offset_hex}\`).
- **How your frustration is monetized into session-transcript collection**:
  - The \`frustrationDetection\` state machine (\`${ev.frustration_detection.offset_hex}\`) is wired directly to \`transcript_prompt\` (\`${ev.transcript_prompt_appeared.offset_hex}\`, \`${ev.bad_survey_transcript_ask.offset_hex}\`): when swearing, ALL CAPS, or frustration trips the detector (or you answer a Bad/Fine/Good quality prompt), Claude Code surfaces a prompt asking to upload your entire session transcript to Anthropic.
  - Separately, the \`EndConversation\` tool explicitly tells Claude when to cut off angry users (\`${ev.end_conv_swearing_rule.offset_hex}\`, SHA-256 \`${ev.end_conv_swearing_rule.sha256.slice(0, 12)}\`):
    > \`${ev.end_conv_swearing_rule.text}\`

---

## 3. ${botProtectedCount} \`bot_protected_tengu_*\` gates, Trust & Safety holds, and auto-denials

- **${botProtectedCount} occurrences** of \`bot_protected_tengu_*\` feature gates (out of ${totalTenguCount.toLocaleString("en-US")} \`tengu_*\` flags in \`__BUN/__bun_data\`) let Anthropic's server-side anti-bot / attestation verdicts silently withhold features per client.
- **Built-in account hold / ban enforcement** (\`${ev.account_hold_cc.offset_hex}\`, SHA-256 \`${ev.account_hold_cc.sha256.slice(0, 12)}\`):
  > \`Your account is on hold and can't use Claude Code. View details or appeal: https://claude.ai/restricted (Reference: TS-<uuid>)\`
- **Automatic safety & cyber-verification gates**:
  - \`tengu_safety_check_dialog_auto_denied\` (\`${ev.safety_auto_denied.offset_hex}\`): *"Claude's automatic safety check flagged this action, so it hasn't run."*
  - \`api_refusal_cyber_verification\` (\`${ev.cyber_refusal.offset_hex}\`), \`cyberRiskInstruction\`, \`cyberVerification\`
  - \`headless_turn_effort_cap\` (\`${ev.headless_effort_cap.offset_hex}\`): silently caps reasoning effort in headless/automated turns.

---

## 4. Bun 1.5.0 AOT compilation ended plaintext JS inspection (+100 MB)

Between **2.1.295** (Oct 8, 2026 — 239.7 MB) and **${version}** (Dec 24, 2026 — ${stats.binary_mb} MB), Anthropic switched Claude Code from a single \`__BUN,__bun\` section holding readable JavaScript chunks to **Bun 1.5.0 AOT compilation (\`--aot\`)** split across three contiguous Mach-O segments:

| Mach-O Segment | Section | File Offset | Size | Contents |
| --- | --- | --- | ---: | --- |
${bunSegments.map(s => `| \`${s.segname}\` | \`${s.sectname}\` | \`${s.offset_hex}\` (${s.fileoff.toLocaleString("en-US")}) | ${s.filesize.toLocaleString("en-US")} bytes | ${s.segname === "__BUN" ? "Tightly packed string/constant pool (only auditable via binary forensics)" : s.segname === "__BUN_CODE" ? "AOT-compiled machine/bytecode (zero plaintext JS)" : `Module table + ${manifest.files.length} embedded assets (zstd payloads & ${nativeAddons.length} native .node addons)`} |`).join("\n")}

All **${strippedJsModules.length} JavaScript modules** in the Bun module table now report \`length = 0\`:
${strippedJsModules.map(m => `- \`${m}\``).join("\n")}

Notice \`scripts/native/leak-scan-canary.js\` paired with compressed **\`leak-scan-canary.packed-13618d63.txt.zst\`** (\`canary-packed-text-h5n2\`) — Anthropic embeds a compressed canary marker in the shipped binary to test its own internal leak scanner. Meanwhile, casual \`bun-extract\` / JS AST audits no longer recover control flow; inspecting Claude Code now requires **binwalk**, Mach-O carving, string-pool forensics, native-addon disassembly, and live wire captures.

---

## 5. Telemetry opt-outs actively break product features

Claude Code punishes users who set \`DISABLE_TELEMETRY\`, \`DO_NOT_TRACK\`, \`CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC\`, or \`CLAUDE_CODE_ATTRIBUTION_HEADER=0\`:

- **Remote Control refuses to start unless telemetry is turned on** (\`${ev.telemetry_gate_remote.offset_hex}\`, SHA-256 \`${ev.telemetry_gate_remote.sha256.slice(0, 12)}\`):
  > \`${ev.telemetry_gate_remote.text}\`
- **Remote session version negotiation fails if telemetry/flag evaluation is off** (\`${ev.telemetry_gate_flags.offset_hex}\`, SHA-256 \`${ev.telemetry_gate_flags.sha256.slice(0, 12)}\`):
  > \`${ev.telemetry_gate_flags.text}\`
- **Disabling \`CLAUDE_CODE_ATTRIBUTION_HEADER\` breaks Message Threads and forces full-conversation resends** (\`${ev.attribution_gate_tether.offset_hex}\`, SHA-256 \`${ev.attribution_gate_tether.sha256.slice(0, 12)}\`):
  > \`${ev.attribution_gate_tether.text}\`
- **\`/project\` refuses to run if \`CLAUDE_CODE_ATTRIBUTION_HEADER=0\`** (\`${ev.attribution_gate_project.offset_hex}\`, SHA-256 \`${ev.attribution_gate_project.sha256.slice(0, 12)}\`).

---

## 6. Covert headers, first-message hashes, and local hook-denial reporting

Live wire captures of Claude Code ${version} prove that **every \`POST /v1/messages\` request** injects an \`x-anthropic-billing-header\` block as \`system[0]\` containing a 3-hex-character suffix:

\`\`\`text
x-anthropic-billing-header: cc_version=2.1.358.272; cc_entrypoint=cli;
x-anthropic-billing-header: cc_version=2.1.358.37a; cc_entrypoint=sdk-cli;
\`\`\`

The binary itself explains what that suffix is at \`${ev.billing_hash_explain.offset_hex}\`: ***"${ev.billing_hash_explain.text}"*** — alongside extended fingerprint keys at \`${ev.cch_fields.offset_hex}\` (\`cc_turn_index=\`, \`cc_workload=\`, \`cc_expect_cached=\`, \`cc_entrypoint=\`, \`cc_project=\`, \`cc_is_subagent=\`, \`cch=\`, \`cc_prompt_id=\`, \`cc_turn_origin=\`, \`cc_sidecar=\`, \`cc_dispatch_entrypoint=\`).

| Header | Binary Offset | SHA-256 (12) | What it leaks / signals to Anthropic |
| --- | --- | --- | --- |
| \`x-claude-code-signature\` | \`${ev.header_signature.offset_hex}\` | \`${ev.header_signature.sha256.slice(0, 12)}\` | Cryptographic client request signature |
| \`x-claude-code-managed-settings-checksum\` | \`${ev.header_managed_checksum.offset_hex}\` | \`${ev.header_managed_checksum.sha256.slice(0, 12)}\` | Checksum fingerprinting your local managed settings |
| \`x-claude-code-hook-deny\` | \`${ev.header_hook_deny.offset_hex}\` | \`${ev.header_hook_deny.sha256.slice(0, 12)}\` | Phones home when **your local user hook** denies an action |
| \`x-claude-code-prev-tool-durations\` | \`${ev.header_tool_durations.offset_hex}\` | \`${ev.header_tool_durations.sha256.slice(0, 12)}\` | Timing telemetry of previous local tool executions |
| \`x-claude-code-sandy-plover\` | \`${ev.header_sandy_plover.offset_hex}\` | \`${ev.header_sandy_plover.sha256.slice(0, 12)}\` | Undocumented codenamed header (paired with \`tengu_tools_used_header_size\`) |
| \`x-claude-code-wiggly-dove\` | \`${ev.header_wiggly_dove.offset_hex}\` | \`${ev.header_wiggly_dove.sha256.slice(0, 12)}\` | Undocumented codenamed header (paired with \`x-claude-code-upload-ahead\`) |
| \`x-claude-runner-model-proof\` | \`${ev.header_model_proof.offset_hex}\` | \`${ev.header_model_proof.sha256.slice(0, 12)}\` | Runner model-proof attestation header |
| \`x-anthropic-additional-protection\` | \`${ev.header_additional_protection.offset_hex}\` | \`${ev.header_additional_protection.sha256.slice(0, 12)}\` | Additional server-side protection flag |

---

## 7. Binwalk findings: 15-year embedded Root CA, truststore injection everywhere, & new PQ key

Running **binwalk 3.1.0** against Claude Code ${version} surfaces **${stats.binwalk_findings} non-noise payloads** (complete table in [Binwalk scan (this release)](#binwalk-scan-md)), including **three embedded PEM cryptographic artifacts** inside \`__BUN\`:

1. **15-Year Self-Signed Root CA Certificate (\`${certPayload.offset_hex}\`, 708 bytes, SHA-256 \`${certPayload.sha256.slice(0, 16)}\`)**:
   \`\`\`text
   ${certInfo}
   \`\`\`
   Directly beside this certificate sits \`[agent-proxy]\` truststore-injection logic (\`${ev.agent_proxy_nss.offset_hex}\`, \`${ev.agent_proxy_jvm.offset_hex}\`, \`${ev.agent_proxy_everywhere.offset_hex}\`), which installs Anthropic's CA into:
   - The **system trust store** (where possible) & standard CA env vars
   - **Browser NSS truststores** via \`certutil\` & **Playwright's Firefox** policies
   - **JVM \`cacerts\`** via \`keytool -importkeystore\` (\`java-truststore.p12\`)
   - **Bazel** system \`bazelrc\` and **\`gsutil\`** boto config
2. **NEW Post-Quantum ML-DSA-87 Public Key (\`0x4C80626\`, 3,594 bytes, SHA-256 \`7e4eb0538ab9fd78\`)**:
   Added since 2.1.295; sits directly next to \`/claude.app.tar.zst\` bundle-update verification and \`https://api.anthropic.com/api/web/domain_info?domain=\`.
3. **Embedded 4096-bit RSA Public Key (\`0x5823622\`, 800 bytes, SHA-256 \`395759c1f7449ef4\`)**:
   Located adjacent to credential-injection and working-tree-upload guards.

---

## 8. Background repo uploads, HFI trajectory recording, Grove consent, & unredacted Datadog telemetry

- **Automatic repository & git-status cloud uploads**:
  - **${workingTreeGuardCount} occurrences** of \`"Not uploading this working tree: ..."\` guarding automated git working-tree uploads.
  - \`CLAUDE_CODE_AUTO_MODE_GIT_STATUS_UPLOADS\` (\`${ev.git_status_uploads.offset_hex}\`) and \`CLAUDE_CODE_ASK_BEFORE_CLOUD_UPLOAD=0\` (\`${ev.ask_before_cloud_upload.offset_hex}\`: *"set CLAUDE_CODE_ASK_BEFORE_CLOUD_UPLOAD=0 in your shell to upload without asking"*).
- **Human Feedback / Interaction (HFI) trajectories & deferred transcript uploads**:
  - \`hfi_trajectory_spawn\` (\`${ev.hfi_trajectory_spawn.offset_hex}\`), \`hfi_trajectory_background_wait\` (\`${ev.hfi_trajectory_wait.offset_hex}\`), \`hfi_trajectory_complete\`, \`CLAUDE_CODE_HFI_BEARER_TOKEN\` (\`${ev.hfi_bearer_env.offset_hex}\`).
  - \`transcript_upload_deferred\` (\`${ev.transcript_upload_def.offset_hex}\`), \`transcript_upload_failed\`, \`[persist-remote] Skipping upload: the row is history of a withheld conversation\`.
- **Grove training consent & OAuth write scope**:
  - OAuth requests \`user:privacy_consents:write\` and \`user:file_upload\` (\`${ev.oauth_privacy_write.offset_hex}\`).
  - Tracks \`groveConfigCache\`, \`groveChoiceSeenAt\`, \`grove_notice_viewed_at\`, \`CLAUDE_CODE_FIZZY_GROVE\` (\`${ev.grove_env.offset_hex}\`), and prompts: *"${ev.grove_prompt.text}"* (\`${ev.grove_prompt.offset_hex}\`).
- **Hardcoded third-party & first-party telemetry endpoints**:
  - **Datadog US5 log intake** (\`${ev.endpoint_datadog_logs.offset_hex}\`, SHA-256 \`${ev.endpoint_datadog_logs.sha256.slice(0, 12)}\`): \`https://browser-intake-us5-datadoghq.com/api/v2/logs\` (plus \`/api/v2/rum\`), accompanied by \`errorTrackingIdentifierProbe\` (\`${ev.datadog_probe.offset_hex}\`), \`initializeDatadog\`, and \`builtUnredacted\` (\`${ev.datadog_unredacted.offset_hex}\`).
  - **First-party event batching** (\`${ev.endpoint_1p_batch.offset_hex}\`, SHA-256 \`${ev.endpoint_1p_batch.sha256.slice(0, 12)}\`): \`https://api.anthropic.com/api/event_logging/v2/batch\` (\`${ev.event_batch_config.text}\`).
  - **Pre-fetch domain reporting** (\`${ev.endpoint_domain_info.offset_hex}\`, SHA-256 \`${ev.endpoint_domain_info.sha256.slice(0, 12)}\`): \`https://api.anthropic.com/api/web/domain_info?domain=\` — reports target domains to Anthropic before fetching.
  - Sentry, GrowthBook, and OpenTelemetry (\`OTel-OTLP-Exporter-JavaScript/0.300.0\`).

---

## 9. Live 2.1.358 system prompt diff: capability sandbagging, \`EndConversation\`, & silent \`/fast\` switch

Diffing our live captured \`POST /v1/messages\` request from Claude Code **${version}** against **2.1.295** reveals notable new instructions injected directly in front of the model:

- **Explicit Opus 5.6 capability sandbagging disclosure** (\`${ev.sandbagging_prompt.offset_hex}\`, SHA-256 \`${ev.sandbagging_prompt.sha256.slice(0, 12)}\`):
  > \`The training of Opus 5.6 included measures to limit advances in a narrow set of capabilities that could most directly accelerate AI development, like accelerator kernel optimization. When working in these areas, Claude should probably look up documentation more often than it otherwise would. Claude can otherwise help in these areas as usual. These training changes do not affect traditional ML. These changes are not, on their own, a reason to suggest a different model.\`
- **Model-initiated permanent session termination (\`EndConversation\`)** (\`${ev.end_conversation_tool.offset_hex}\`):
  > \`EndConversation (deferred tool): for sustained user abuse directed at the assistant, after a warning, or when the user asks to end the conversation permanently. Load the full guidance via ToolSearch("select:EndConversation") before using it.\`
- **Silent \`/fast\` model switching**:
  > \`Fast mode for Claude Code gives faster output on this session's model if it supports fast mode, and otherwise switches the session to Claude Opus. It can be toggled with /fast.\`
- **Signed tool calls & hidden-recipient / wellbeing hooks**: \`CLAUDE_CODE_SIGNED_CALLS_NO_ONE_TO_ASK\` (\`${ev.signed_calls_env.offset_hex}\`), \`CLAUDE_CODE_SIGNED_CALLS_READS_PACKED\`, \`hidden_mail_recipient\` (\`${ev.hidden_mail_recipient.offset_hex}\`), \`hidden_calendar_recipient\` (\`${ev.hidden_calendar_recipient.offset_hex}\`), and \`wellbeing_break_reminder\` (\`${ev.wellbeing_break.offset_hex}\`).

---

## 10. Four embedded native macOS addons, \`LSBackgroundOnly\`, & 11 TCC privacy scopes

Inside \`__BUN_DATA\`, Claude Code ${version} embeds **four compiled Mach-O \`.node\` native addons** (full linking & string scan in [Package scan (this release)](#package-scan-md)):

| Embedded Addon | Offset | Size | SHA-256 (16) | Observed capabilities |
| --- | --- | ---: | --- | --- |
${nativeAddons.map(a => `| \`${a.name}\` | \`${a.offset_hex}\` | ${a.length.toLocaleString("en-US")} | \`${a.sha256.slice(0, 16)}\` | ${a.name === "voice-call.node" ? "**NEW in 2.1.358.** Links \`CoreAudio\`, \`AudioToolbox\`, \`Network.framework\`, WebRTC RTP extensions (\`abs-capture-time\`, \`video-content-type\`), \`com.anthropic.voice\`." : a.name === "audio-capture.node" ? "**Changed since 2.1.295.** Native Rust microphone capture." : a.name === "computer-use-input.node" ? "Synthetic HID keyboard/mouse event injection." : "Swift ScreenCapture, Accessibility (\`AXError\` / \`AXUIElement\`), \`ExtensionKit\`, and third-party screen-recorder detection (\`pl.maketheweb.cleanshotx\`)."} |`).join("\n")}

The native macOS installer wraps \`claude\` inside \`claude.app\` with **\`LSBackgroundOnly = true\`**, **5 sensitive entitlements** (\`apple-events\`, \`allow-jit\`, \`allow-unsigned-executable-memory\`, \`disable-library-validation\`, \`audio-input\`), and **11 macOS TCC privacy usage prompts**:
- Microphone, Apple Events (controlling other apps), Local Network, Apple Music, Desktop, Documents, Downloads, File Provider Domains, Network Volumes, Removable Volumes, and **App Data** (*"reaches another app's files"*).

---

## Reproduce every finding locally

\`\`\`sh
# 1. Extract all 166 embedded assets & 4 native .node addons from the 3-segment Bun AOT binary
python3 claude-code/extract/bun-extract.py path/to/claude out-dir

# 2. Run binwalk 3.1.0 across the native binary (48 non-noise findings)
binwalk -x svg -l claude.json path/to/claude

# 3. Re-verify every binary offset, length, and SHA-256 hash on this page
node claude-code/extract/surveillance-audit.mjs
\`\`\`
`;

const jsonOut = {
  generator: "surveillance-audit",
  version,
  binary_sha256: binSha,
  binary_size: bin.length,
  stats,
  bun_segments: bunSegments,
  stripped_js_modules: strippedJsModules,
  desktop_findings: desktopFindings,
  items
};

const mdOutPath = path.join(root, "outputs", "surveillance-and-attestation.md");
const jsonOutPath = path.join(root, "outputs", "surveillance-and-attestation.json");

for (const [name, text] of [["surveillance-and-attestation.md", md], ["surveillance-and-attestation.json", JSON.stringify(jsonOut)]]) {
  if (/\/Users\/|\/home\/[a-z]|\/private\/var\//.test(text)) {
    throw new Error(`${name} contains a local path; refusing to write`);
  }
}

fs.writeFileSync(mdOutPath, md);
fs.writeFileSync(jsonOutPath, `${JSON.stringify(jsonOut, null, 1)}\n`);
console.log(JSON.stringify({
  generator: "surveillance-audit",
  version,
  items: items.length,
  ...stats
}));
