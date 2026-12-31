#!/usr/bin/env node
// Captures crisp 3840x2160 (1920x1080 @ DPR 2) real browser footage from local site/dist
// for the Claude Code 2.1.358 & Safe Trace 16:9 demo video.
// Uses ONLY the published site pages and the user-authorized public Trace examples
// (t3-multi-machine and source-map-development).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "../..");
const DIST = path.join(REPO, "site/dist");
const OUT = path.join(REPO, "private/video/claude-audit/shots");
fs.mkdirSync(OUT, { recursive: true });

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jsonl": "application/x-ndjson; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".md": "text/markdown; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
      let filePath = path.join(DIST, urlPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, "index.html");
      }
      if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => resolve({ server, port: server.address().port }));
  });
}

class CDP {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(`${msg.error.code}: ${msg.error.message}`));
        else resolve(msg.result);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error("Eval error: " + (res.exceptionDetails.exception?.description || res.exceptionDetails.text));
    }
    return res.result?.value;
  }
  close() {
    this.ws.close();
  }
}

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function launchChrome() {
  const userDataDir = path.join(OUT, ".chrome-profile");
  fs.rmSync(userDataDir, { recursive: true, force: true });
  fs.mkdirSync(userDataDir, { recursive: true });
  const proc = spawn(
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    [
      "--headless=new",
      "--remote-debugging-port=0",
      `--user-data-dir=${userDataDir}`,
      "--window-size=1920,1080",
      "--force-device-scale-factor=2",
      "--use-gl=angle",
      "--use-angle=metal",
      "--enable-webgl",
      "--ignore-gpu-blocklist",
      "--disable-background-timer-throttling",
      "--disable-renderer-backgrounding",
      "--no-first-run",
      "--no-default-browser-check",
      "--hide-scrollbars",
      "about:blank",
    ],
    { stdio: ["ignore", "pipe", "pipe"] }
  );

  const wsUrl = await new Promise((resolve, reject) => {
    let stderr = "";
    const timer = setTimeout(() => reject(new Error("Chrome startup timeout:\n" + stderr)), 20000);
    proc.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
      const m = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resolve(m[1]);
      }
    });
    proc.on("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome exited early (${code}):\n${stderr}`));
    });
  });

  const httpBase = wsUrl.replace(/^ws:/, "http:").replace(/\/devtools\/browser\/.*$/, "");
  let pageTarget = null;
  for (let i = 0; i < 30; i++) {
    const targets = await fetch(`${httpBase}/json/list`).then((r) => r.json());
    pageTarget = targets.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
    if (pageTarget) break;
    await sleep(150);
  }
  if (!pageTarget) throw new Error("No page target found");

  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });
  const cdp = new CDP(ws);
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1920,
    height: 1080,
    deviceScaleFactor: 2,
    mobile: false,
  });
  return { proc, cdp, userDataDir };
}

async function waitFor(cdp, expr, timeoutMs = 45000, stepMs = 250) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const ok = await cdp.eval(expr);
      if (ok) return true;
    } catch {}
    await sleep(stepMs);
  }
  throw new Error(`Timeout waiting for: ${expr}`);
}

async function goto(cdp, url) {
  await cdp.send("Page.navigate", { url });
  await waitFor(cdp, `document.readyState === "complete"`, 30000, 150);
  await sleep(600);
}

async function snap(cdp, name) {
  await sleep(250);
  const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
  const dest = path.join(OUT, `${name}.png`);
  fs.writeFileSync(dest, Buffer.from(data, "base64"));
  const sizeKB = Math.round(fs.statSync(dest).size / 1024);
  console.log(`captured ${name}.png (${sizeKB} KB)`);
  return dest;
}

async function scrollHeading(cdp, substring, offsetY = 56) {
  const info = await cdp.eval(`(() => {
    const hs = [...document.querySelectorAll("main h1, main h2, main h3, article h1, article h2, article h3, h1, h2, h3")];
    const h = hs.find(el => el.textContent.includes(${JSON.stringify(substring)}));
    if (!h) return null;
    const top = h.getBoundingClientRect().top + window.scrollY - ${offsetY};
    window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
    const r = h.getBoundingClientRect();
    return { text: h.textContent.trim(), scrollY: window.scrollY, rect: [r.left*2, r.top*2, r.right*2, r.bottom*2] };
  })()`);
  await sleep(300);
  return info;
}

async function dismissIntro(cdp) {
  await cdp.eval(`(() => {
    const btn = document.querySelector(".intro-skip");
    if (btn) btn.click();
    const intro = document.querySelector(".intro-overlay, #intro-overlay, .intro");
    if (intro && intro.closest && intro.classList.contains("intro-overlay")) intro.remove();
  })()`);
  await sleep(450);
}

async function main() {
  const { server, port } = await startServer();
  const base = `http://127.0.0.1:${port}`;
  const { proc, cdp, userDataDir } = await launchChrome();
  const meta = {};

  try {
    // 1. /claude-code/ spotlight card (skip intro overlay first)
    await goto(cdp, `${base}/claude-code/`);
    await dismissIntro(cdp);
    await cdp.eval(`window.scrollTo({ top: 0, behavior: "instant" })`);
    await sleep(300);
    meta.docs_spotlight = await cdp.eval(`(() => {
      const card = document.querySelector(".home-spotlight");
      if (!card) return null;
      const r = card.getBoundingClientRect();
      return { card: [r.left*2, r.top*2, r.right*2, r.bottom*2] };
    })()`);
    await snap(cdp, "docs_spotlight");

    // 2. /claude-code/surveillance-and-attestation/ -> Section 2 top (cuss words regex) & bottom (mood tags + frustrationDetection)
    await goto(cdp, `${base}/claude-code/surveillance-and-attestation/`);
    await dismissIntro(cdp);
    meta.docs_mood = await scrollHeading(cdp, "2. Every prompt is scanned for cuss words", 44);
    await snap(cdp, "docs_mood");
    await cdp.eval(`window.scrollBy({ top: 760, behavior: "instant" })`);
    await sleep(250);
    await snap(cdp, "docs_mood_2");

    // 3. /claude-code/binwalk-scan/ -> 2.1.358 Bun AOT & carved artifacts
    await goto(cdp, `${base}/claude-code/binwalk-scan/`);
    await dismissIntro(cdp);
    await cdp.eval(`window.scrollTo({ top: 60, behavior: "instant" })`);
    await sleep(250);
    await snap(cdp, "docs_binwalk");

    // 4. /claude-code/surveillance-and-attestation/ -> Section 1 (Umber Finch + Secure Enclave + IOPlatformUUID)
    await goto(cdp, `${base}/claude-code/surveillance-and-attestation/`);
    await dismissIntro(cdp);
    meta.docs_finch = await scrollHeading(cdp, "1. Umber Finch is gone", 44);
    await snap(cdp, "docs_finch");

    // 5. Section 3 (510 bot_protected gates) + Section 4 (Bun AOT)
    meta.docs_gates = await scrollHeading(cdp, "3. 510 bot_protected_tengu_* gates", 44);
    await snap(cdp, "docs_gates");

    // 6. Section 5 & 6 (telemetry opt-outs break features + covert headers / hook-deny)
    meta.docs_shady_1 = await scrollHeading(cdp, "5. Telemetry opt-outs actively break", 44);
    await snap(cdp, "docs_shady_1");

    // 7. Section 7 & 8 (Binwalk 15-yr Root CA, truststore injection, Datadog US5)
    meta.docs_shady_2 = await scrollHeading(cdp, "7. Binwalk findings: 15-year embedded Root CA", 44);
    await snap(cdp, "docs_shady_2");

    // 8. Safe Trace Example #1: T3 Code multi-machine, multi-lab family
    await goto(cdp, `${base}/trace/?example=t3-multi-machine`);
    await waitFor(
      cdp,
      `(() => {
        const app = document.getElementById("app");
        const canvas = document.querySelector("#stage canvas");
        const stats = document.getElementById("stats");
        return app && !app.hidden && canvas && canvas.width > 0 && stats && stats.textContent.includes("8,348");
      })()`,
      60000,
      400
    );
    await sleep(1800);
    meta.trace_t3_overview = await cdp.eval(`(() => ({
      title: document.getElementById("title")?.textContent?.trim(),
      stats: document.getElementById("stats")?.textContent?.trim(),
      lenses: [...document.querySelectorAll("#lenses button")].map(b => b.textContent.trim()),
    }))()`);
    await snap(cdp, "trace_t3_overview");

    // 9. T3 interactive detail: Agents lens (shows multi-lab Claude Code + Codex/ChatGPT + environments) & Network lens
    meta.trace_t3_agents = await cdp.eval(`(async () => {
      const btns = [...document.querySelectorAll("#lenses button")];
      const agentsBtn = btns.find(b => /agents/i.test(b.textContent));
      if (agentsBtn) agentsBtn.click();
      await new Promise(r => setTimeout(r, 900));
      return {
        clickedLens: agentsBtn?.textContent?.trim(),
        panelHeading: document.querySelector("#panel h2")?.textContent?.trim(),
      };
    })()`);
    await sleep(500);
    await snap(cdp, "trace_t3_agents");

    meta.trace_t3_network = await cdp.eval(`(async () => {
      const btns = [...document.querySelectorAll("#lenses button")];
      const netBtn = btns.find(b => /network/i.test(b.textContent));
      if (netBtn) netBtn.click();
      await new Promise(r => setTimeout(r, 900));
      return {
        clickedLens: netBtn?.textContent?.trim(),
        panelHeading: document.querySelector("#panel h2")?.textContent?.trim(),
      };
    })()`);
    await sleep(500);
    await snap(cdp, "trace_t3_network");

    // 10. Safe Trace Example #2: 90-subagent scrubbed Claude Code session
    await goto(cdp, `${base}/trace/?example=source-map-development`);
    await waitFor(
      cdp,
      `(() => {
        const app = document.getElementById("app");
        const canvas = document.querySelector("#stage canvas");
        const stats = document.getElementById("stats");
        return app && !app.hidden && canvas && canvas.width > 0 && stats && stats.textContent.trim().length > 10;
      })()`,
      60000,
      400
    );
    await sleep(1800);
    meta.trace_cc_overview = await cdp.eval(`(() => ({
      title: document.getElementById("title")?.textContent?.trim(),
      stats: document.getElementById("stats")?.textContent?.trim(),
      lenses: [...document.querySelectorAll("#lenses button")].map(b => b.textContent.trim()),
    }))()`);
    await snap(cdp, "trace_cc_overview");

    // 11. Click "What was injected at this point?" -> open a real Claude Code product system-reminder in the reader!
    meta.trace_cc_injected = await cdp.eval(`(async () => {
      const injLink = [...document.querySelectorAll("#panel button, #panel a")].find(el => /what was injected/i.test(el.textContent));
      if (injLink) injLink.click();
      await new Promise(r => setTimeout(r, 1100));
      // Pick a product-injected reminder (not .mine user setup) so viewers see Anthropic's own injected instructions
      const gheads = [...document.querySelectorAll("#panel .group:not(.mine) .ghead")];
      const remGroup = gheads.find(g => /reminder|hook|claude|memory|system|git|tool|plan|task/i.test(g.textContent)) || gheads[0] || document.querySelector("#panel .ghead");
      if (remGroup) remGroup.click();
      await new Promise(r => setTimeout(r, 700));
      const groupEl = remGroup?.closest(".group");
      const item = groupEl?.querySelector(".items .item") || document.querySelector("#panel .group.open .item, #panel .items .item");
      if (item) item.click();
      await new Promise(r => setTimeout(r, 900));
      const reader = document.querySelector("#panel .reader");
      if (reader) reader.scrollIntoView({ block: "center", behavior: "instant" });
      await new Promise(r => setTimeout(r, 250));
      const r = reader ? reader.getBoundingClientRect() : null;
      return {
        clickedGroup: remGroup?.textContent?.trim()?.slice(0, 80),
        hasReader: !!reader,
        readerRect: r ? [r.left*2, r.top*2, r.right*2, r.bottom*2] : null,
        readerSample: reader?.textContent?.trim()?.slice(0, 160),
      };
    })()`);
    await sleep(500);
    await snap(cdp, "trace_cc_injected");

    fs.writeFileSync(path.join(OUT, "shots.json"), JSON.stringify(meta, null, 2));
    console.log("meta:", JSON.stringify(meta, null, 2));
  } finally {
    cdp.close();
    proc.kill("SIGTERM");
    server.close();
    fs.rmSync(userDataDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
