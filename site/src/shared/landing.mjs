// The site's front door: pick a supported harness, or open the shared Trace viewer.
import { SITE, siteOrigin, ICON_LINKS } from "./site.mjs";
import { searchField, searchScript } from "./search-ui.mjs";

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const CHOICES = [
  {
    id: "claude-code",
    kicker: "Anthropic · 2.1.358 Binwalk Audit",
    title: "Claude Code",
    line: "NEW 2.1.358 forensic binwalk & binary audit: what stays shipped after Umber Finch — cuss-word, ALL-CAPS & mood tracking on every prompt, IOPlatformUUID & Secure Enclave attestation, 510 bot-protected gates, Bun AOT obfuscation, telemetry opt-out coercion, embedded 15-yr Root CA truststore injection, plus every prompt, tool, setting, env var, and What wins."
  },
  {
    id: "codex",
    kicker: "OpenAI",
    title: "Codex/ChatGPT",
    line: "GPT-6 base and persistent-mode instructions, conditional modules, Codex CLI prompts, ChatGPT desktop and Work prompts, config.toml and env vars, read from the shipped apps and catalogs."
  },
  {
    id: "opencode",
    kicker: "Open source",
    title: "OpenCode",
    line: "Model and agent prompts, conversation instructions, tools, configuration and network request assembly, read from release-pinned public source. Trace real OpenRouter runs and their visible reasoning."
  },
  {
    id: "cursor",
    kicker: "Anysphere",
    title: "Cursor",
    line: "Agent instructions, approval prompts, tool schemas, the AgentService request path, reasoning events and configuration from the shipped desktop app and Agent CLI, plus Binwalk and package scans."
  },
  {
    id: "antigravity",
    kicker: "Google",
    title: "Antigravity",
    line: "Go text/template system prompt modules, built-in skills, Teamwork, Boost and LEMMA multi-agent prompts, and the desktop app.asar ConnectRPC and Mendel flags, read from the shipped desktop app and CLI, plus Binwalk-carved embedded runtimes."
  },
  {
    id: "t3code", kicker: "Orchestrator", title: "T3 Code",
    line: "An orchestrator that runs the other harnesses, Antigravity included. Its orchestration instructions, MCP tools (full or deferred-proxy), provider delivery and T3 Connect (managed tunnels, relay auth, linked environments), read from release-pinned public source."
  }
];

export function renderLanding({ cardFile = "social-card.png" } = {}) {
  const origin = siteOrigin();
  const title = `${SITE.name} · What coding-agent harnesses send the model`;
  const description = "The prompts, reminders, tools and settings that Claude Code, Codex/ChatGPT, OpenCode, Cursor and Antigravity put in front of the model, and what the T3 Code orchestrator adds, with source provenance. Trace your own session and captured network requests.";
  const cards = CHOICES.map(c => `
      <a class="choice" href="${esc(SITE.products[c.id].path)}/">
        <span class="kicker">${esc(c.kicker)}</span>
        <span class="choice-title">${esc(c.title)}</span>
        <span class="choice-line">${esc(c.line)}</span>
        <span class="go" aria-hidden="true">Open →</span>
      </a>`).join("");
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${origin}/">
  <link rel="describedby" href="/llms.txt" type="text/plain">
  ${ICON_LINKS}
  <meta name="theme-color" content="#0b100e">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${origin}/">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${origin}/${esc(cardFile)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${origin}/${esc(cardFile)}">
  <script>document.documentElement.classList.add("js")</script>
  <style>
    :root{color-scheme:dark;--bg:#0b100e;--panel:#111a14;--line:#2c3d2d;--ink:#eef4e6;--ink-2:#a9b8a3;--accent:#c8f784}
    *{box-sizing:border-box}
    html,body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif}
    main{max-width:1040px;margin:0 auto;padding:clamp(28px,6vw,72px) 16px 48px}
    .eyebrow{font:600 12px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;color:var(--accent)}
    h1{font-size:clamp(34px,6vw,60px);line-height:1.04;letter-spacing:-.02em;margin:14px 0 14px}
    .dek{max-width:680px;color:var(--ink-2);font-size:clamp(16px,2.2vw,19px);margin:0 0 clamp(28px,5vw,44px)}
    h2{font-size:15px;font-weight:600;color:var(--ink-2);margin:0 0 14px}
    .choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
    @media(max-width:640px){.choices{grid-template-columns:1fr}}
    .choice{display:flex;flex-direction:column;gap:10px;padding:26px 24px 22px;border:1px solid var(--line);border-radius:14px;background:var(--panel);color:inherit;text-decoration:none;transition:border-color .15s,transform .15s}
    .choice:hover,.choice:focus-visible{border-color:var(--accent);transform:translateY(-2px);outline:none}
    .kicker{font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.12em;text-transform:uppercase;color:var(--ink-2)}
    .choice-title{font-size:clamp(26px,3.6vw,34px);font-weight:700;letter-spacing:-.01em}
    .choice-line{color:var(--ink-2)}
    .go{margin-top:auto;padding-top:6px;color:var(--accent);font-weight:600}
    .trace{display:grid;grid-template-columns:1fr auto;gap:18px 24px;align-items:center;margin-top:20px;padding:22px 22px 22px;border:1px solid var(--line);border-radius:18px;background:var(--panel)}
    .trace-title{font-size:clamp(22px,3vw,28px);font-weight:700;letter-spacing:-.01em;margin:0;color:var(--ink)}
    .trace p{margin:6px 0 0;color:var(--ink-2);max-width:640px}
    .trace-actions{justify-self:end;display:flex;flex-wrap:wrap;gap:10px;align-items:center}
    .trace-go{padding:11px 18px;border-radius:999px;background:var(--accent);color:#0b100e;font-weight:700;text-decoration:none;white-space:nowrap}
    .trace-demo{padding:10px 16px;border-radius:999px;border:1px solid var(--line);background:#152019;color:var(--ink);font-weight:650;text-decoration:none;white-space:nowrap}
    .trace-demo:hover,.trace-demo:focus-visible{border-color:var(--accent);outline:none}
    .trace-media{grid-column:1/-1;display:grid;grid-template-columns:1.15fr 1fr;gap:16px;align-items:start}
    .trace-shot{position:relative;display:block;border-radius:12px;overflow:hidden;border:1px solid #2a3e54;background:#0f131a;box-shadow:0 30px 70px -30px rgba(0,0,0,.8);text-decoration:none}
    .trace-shot img{display:block;width:100%;height:auto;transition:transform .5s ease}
    .trace-shot:hover img,.trace-shot:focus-visible img{transform:scale(1.015)}
    .trace-shot:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
    .trace-shot-bar{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 14px;border-top:1px solid #1e2c3b;background:#0d131c;color:var(--ink-2);font-size:13px}
    .trace-shot-bar strong{color:var(--ink)}
    .trace-shot-cta{color:var(--accent);font-weight:650;white-space:nowrap}
    .trace-video{margin:0;border-radius:12px;overflow:hidden;border:1px solid #2a3e54;background:#0d131c;box-shadow:0 30px 70px -30px rgba(0,0,0,.8)}
    .trace-video-frame{position:relative;width:100%;aspect-ratio:16/9;background:#090d14}
    .trace-video-frame iframe,.trace-video-frame video{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;object-fit:cover;background:#090d14}
    .trace-video figcaption{padding:10px 14px;border-top:1px solid #1e2c3b;color:var(--ink-2);font-size:13px;line-height:1.4}
    .trace-video figcaption strong{color:var(--ink)}
    .trace-video figcaption a{color:var(--accent);text-decoration:none}
    .trace-video figcaption a:hover{text-decoration:underline}
    @media (max-width:860px){.trace-media{grid-template-columns:1fr}}
    .search-field{display:flex;align-items:center;gap:12px;width:min(680px,100%);margin:0 0 clamp(28px,5vw,44px);padding:13px 14px 13px 16px;border:1px solid #35506a;border-radius:12px;background:#0d141d;color:#b4bfcc;font:16px/1.4 ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif;text-align:left;cursor:text;transition:border-color .15s}
    .search-field:hover,.search-field:focus-visible{border-color:#6d9fd6;color:var(--ink);outline:none}
    .search-field-icon{display:grid;place-items:center;color:#9fc4e8;flex:none}
    .search-field-text{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .search-field kbd{flex:none;font:12px/1 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--ink);background:#1a2532;border:1px solid #3a4d63;border-radius:5px;padding:3px 6px}
    html:not(.js) .search-field{display:none}
    footer{display:flex;flex-wrap:wrap;gap:18px;margin-top:40px;color:var(--ink-2);font-size:14px}
    footer a{color:var(--ink-2)}
    @media (max-width:560px){.trace{grid-template-columns:1fr;padding:18px 14px}.trace-actions{justify-self:start}.search-field kbd{display:none}}
    @media (prefers-reduced-motion:reduce){.choice,.search-field,.trace-shot img{transition:none}}
  </style>
</head>
<body>
  <main>
    <div class="eyebrow">${esc(SITE.name)}</div>
    <h1>What the agent harness puts in front of the model.</h1>
    <p class="dek">The prompts, reminders, tool descriptions and settings that Claude Code, Codex/ChatGPT, OpenCode, Cursor and Antigravity send, and what the T3 Code orchestrator adds around them, read from shipped apps and public source, each with its provenance.</p>
    ${searchField()}
    <h2 id="pick">Which harness or orchestrator?</h2>
    <nav class="choices" aria-labelledby="pick">${cards}
    </nav>
    <section class="trace" aria-labelledby="trace-title">
      <div><h2 id="trace-title" class="trace-title">Trace a session</h2><p>Explore a real T3 Code multi-machine, multi-lab family (64 agents across 4 machines &amp; multiple AI labs · 8,348 requests), watch the updated 2:01 Claude Code 2.1.358 &amp; safe Trace demo, or open your own Claude Code, Codex/ChatGPT, OpenCode, Cursor, or T3 Code session. Runs in your browser; nothing is uploaded.</p></div>
      <div class="trace-actions"><a class="trace-demo" href="trace/?example=t3-multi-machine">Open T3 example</a><a class="trace-go" href="trace/">Open Trace</a></div>
      <div class="trace-media">
        <a class="trace-shot" href="trace/?example=t3-multi-machine"><img src="trace-landscape-2000.webp" srcset="trace-landscape-1000.webp 1000w, trace-landscape-2000.webp 2000w" sizes="(max-width: 860px) calc(100vw - 32px), 560px" width="2000" height="1163" loading="lazy" decoding="async" alt="Trace showing a real T3 Code multi-machine, multi-lab family as a 3D landscape: 64 agents across 4 environments, 8,348 requests, with Environment and Lab filters and a sidebar breaking down context layers."><span class="trace-shot-bar"><span><strong>Real T3 Code example</strong> · 64 agents · 4 machines · multiple AI labs · 8,348 requests</span><span class="trace-shot-cta">Open 3D →</span></span></a>
        <figure class="trace-video"><div class="trace-video-frame"><video controls playsinline preload="metadata" poster="trace-demo-poster.webp" aria-label="2:01 demo: Claude Code 2.1.358 cuss-word and mood tracking, post-Umber Finch binwalk findings, and safe T3 Code and Claude Code Trace examples"><source src="trace-demo-16x9.mp4" type="video/mp4"></video></div><figcaption><strong>2:01 demo (updated)</strong> — Claude Code 2.1.358 profanity &amp; mood tracking, post-Umber Finch binwalk receipts, and the safe T3 Code &amp; Claude Code Trace examples. <a href="claude-code/surveillance-and-attestation/">All 10 findings →</a></figcaption></figure>
      </div>
    </section>
    <footer>
      <a href="${esc(SITE.follow.url)}">Follow @${esc(SITE.follow.handle)} on X</a>
      <a href="${esc(SITE.repo)}">Source on GitHub</a>
      <a href="llms.txt">For agents: llms.txt</a>
    </footer>
  </main>
  ${searchScript("")}
</body>
</html>
`;
}
