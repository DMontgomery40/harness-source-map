# Claude Code 2.1.358 & Safe Trace Demo (2:01, 16:9)

Updated 16:9 demo video covering:
1. Claude Code 2.1.358 profanity, ALL-CAPS, `!!`/`??`, 20 mood tags, and `frustrationDetection` → `transcript_prompt` (`0x4DBC189`..`0x4ABF49F`).
2. Post-Umber Finch binwalk & binary receipts (199.8 MB `__BUN_CODE` AOT, `/usr/sbin/ioreg` `IOPlatformUUID`, 510 `bot_protected_tengu_*` gates, Desktop `SecureEnclave.MLDSA65` / `td_v2_hardware`).
3. Telemetry opt-out coercion (`DISABLE_TELEMETRY` / `DO_NOT_TRACK`), `x-claude-code-hook-deny`, 15-year embedded Anthropic Root CA + browser/JVM truststore injection, and Datadog US5 log intake.
4. Both user-authorized public Trace examples only (`t3-multi-machine` across 4 machines & multiple AI labs including Claude Code and Codex/ChatGPT, and the scrubbed 90-subagent `source-map-development` Claude Code session). No private sessions or credentials are used.

## Rebuild
```sh
npm run build                              # build site/dist
python3 video/claude-audit/tts.py          # ElevenLabs /with-timestamps -> private/video/claude-audit/audio/vo/
node video/claude-audit/capture.mjs        # 4K Chrome WebGL/docs captures -> private/video/claude-audit/shots/
python3 video/claude-audit/build_audio.py  # timeline.json + ducked -14 LUFS mix.wav
node video/claude-audit/render.mjs         # 1080p 30fps H.264/AAC bt709 +faststart:
                                           #   private/video/claude-audit/claude-audit-16x9-yt.mp4
                                           #   site/assets/shared/trace-demo-16x9.mp4
                                           #   site/assets/shared/trace-demo-poster.webp
```
