#!/usr/bin/env node
// Studio 1920x1080 30fps compositor & renderer for the Claude Code 2.1.358 & Safe Trace 16:9 demo video.
// Uses headless Chrome HTML/CSS/SVG rendering across 4 parallel tabs -> ffmpeg H.264/AAC bt709 +faststart.
// Writes:
//   private/video/claude-audit/stills/*.png        (review stills + poster)
//   private/video/claude-audit/claude-audit-16x9-yt.mp4   (high-bitrate YouTube archival copy)
//   site/assets/shared/trace-demo-16x9.mp4         (web-optimized <= 20 MB copy for Cloudflare Workers)
//   site/assets/shared/trace-demo-poster.webp      (16:9 poster frame)
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { spawn, execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "../..");
const MEDIA = path.join(REPO, "private/video/claude-audit");
const SHOTS_DIR = path.join(MEDIA, "shots");
const STILLS_DIR = path.join(MEDIA, "stills");
const CHUNKS_DIR = path.join(MEDIA, "chunks");
const MIX_WAV = path.join(MEDIA, "audio/mix.wav");
const TIMELINE_PATH = path.join(MEDIA, "timeline.json");
const OUT_YT = path.join(MEDIA, "claude-audit-16x9-yt.mp4");
const OUT_WEB = path.join(REPO, "site/assets/shared/trace-demo-16x9.mp4");
const OUT_POSTER = path.join(REPO, "site/assets/shared/trace-demo-poster.webp");

fs.mkdirSync(STILLS_DIR, { recursive: true });
fs.mkdirSync(CHUNKS_DIR, { recursive: true });

const STILLS_ONLY = process.argv.includes("--stills-only");
const timeline = JSON.parse(fs.readFileSync(TIMELINE_PATH, "utf8"));

const SHOT_FILES = [
  "docs_spotlight",
  "docs_mood",
  "docs_mood_2",
  "docs_binwalk",
  "docs_finch",
  "docs_gates",
  "docs_shady_1",
  "docs_shady_2",
  "trace_t3_overview",
  "trace_t3_agents",
  "trace_cc_overview",
  "trace_cc_injected",
];

function buildStageHTML() {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
  :root {
    --bg: #06080c;
    --ink: #eef4f9;
    --muted: #aab6c6;
    --lime: #c8f784;
    --pink: #ff5ccd;
    --red: #ff6b6b;
    --amber: #ffd479;
    --blue: #7fb8ff;
    --sans: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Avenir Next", "Helvetica Neue", system-ui, sans-serif;
    --mono: "SF Mono", ui-monospace, Menlo, Consolas, monospace;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1920px; height: 1080px; overflow: hidden;
    background: var(--bg); color: var(--ink);
    font-family: var(--sans);
    -webkit-font-smoothing: antialiased;
  }
  #stage { position: relative; width: 1920px; height: 1080px; overflow: hidden; background: var(--bg); }
  .layer { position: absolute; inset: 0; overflow: hidden; }
  .shot-wrap {
    position: absolute; left: 0; top: 0; width: 1920px; height: 1080px;
    transform-origin: 0 0; will-change: transform;
  }
  .shot-wrap img {
    display: block; width: 1920px; height: 1080px;
    filter: contrast(1.04) saturate(1.06);
  }
  .vignette {
    position: absolute; inset: 0; pointer-events: none;
    background: radial-gradient(ellipse at 50% 44%, rgba(0,0,0,0) 54%, rgba(0,0,0,0.48) 100%);
  }
  .bottom-scrim {
    position: absolute; left: 0; right: 0; bottom: 0; height: 220px; pointer-events: none;
    background: linear-gradient(to top, rgba(4,6,10,0.88) 0%, rgba(4,6,10,0.42) 55%, rgba(4,6,10,0) 100%);
  }
  /* Cold open */
  .cold-bg {
    background: radial-gradient(ellipse at 50% 45%, #161d2b 0%, #090d14 55%, #05070a 100%);
    display: flex; align-items: center; justify-content: center;
  }
  .cold-box { width: 1560px; display: flex; flex-direction: column; gap: 22px; margin-bottom: 90px; }
  .cold-kicker {
    font-family: var(--mono); font-weight: 800; font-size: 22px; letter-spacing: 3.5px;
    color: var(--red); display: flex; align-items: center; gap: 12px;
  }
  .cold-dot { width: 12px; height: 12px; border-radius: 50%; background: var(--red); box-shadow: 0 0 18px var(--red); }
  .cold-call {
    font-family: var(--mono); font-weight: 700; font-size: 32px; line-height: 1.25; color: var(--lime); white-space: nowrap;
  }
  .cold-regex-panel {
    background: rgba(11, 16, 24, 0.92); border: 1.5px solid rgba(255, 107, 107, 0.42);
    border-left: 6px solid var(--red); border-radius: 16px; padding: 28px 32px;
    box-shadow: 0 24px 70px rgba(0, 0, 0, 0.65), 0 0 40px rgba(255, 107, 107, 0.08);
  }
  .cold-regex {
    font-family: var(--mono); font-weight: 700; font-size: 31px; line-height: 1.48;
    color: #f4f7fb; word-break: break-word; white-space: pre-wrap;
  }
  .hl-red {
    border-radius: 6px; padding: 2px 6px; margin: 0 -2px;
    color: #ffffff;
  }
  .cursor-bar { color: var(--lime); font-weight: 900; }
  .cold-meta { display: flex; align-items: center; gap: 16px; margin-top: 6px; }
  .pill {
    font-family: var(--mono); font-weight: 800; font-size: 20px; letter-spacing: 0.6px;
    border-radius: 999px; padding: 7px 18px; display: inline-flex; align-items: center; gap: 8px;
  }
  .pill-amber { background: var(--amber); color: #191306; }
  .pill-red { background: rgba(255, 107, 107, 0.22); color: #ffd4d4; border: 1.5px solid rgba(255, 107, 107, 0.65); }
  .pill-lime { background: rgba(200, 247, 132, 0.16); color: var(--lime); border: 1.5px solid rgba(200, 247, 132, 0.55); }
  .pill-blue { background: rgba(127, 184, 255, 0.16); color: #d4e8ff; border: 1.5px solid rgba(127, 184, 255, 0.55); }
  .pill-pink { background: rgba(255, 92, 205, 0.18); color: #ffd0f1; border: 1.5px solid rgba(255, 92, 205, 0.6); }
  .cold-meta-note { font-family: var(--mono); font-size: 21px; font-weight: 600; color: var(--muted); }

  /* Chapter chip (top-left) */
  #chip {
    position: absolute; top: 34px; left: 44px; z-index: 40;
    display: inline-flex; align-items: center; gap: 10px;
    padding: 9px 18px; border-radius: 999px;
    background: rgba(8, 12, 19, 0.88); border: 1px solid rgba(255, 255, 255, 0.16);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
    font-family: var(--mono); font-weight: 800; font-size: 18px; letter-spacing: 1.4px;
    color: var(--ink);
  }
  #chip .dot { width: 9px; height: 9px; border-radius: 50%; background: var(--lime); }

  /* Floating evidence card (left sidebar column so it never obscures doc text) */
  .ev-card {
    position: absolute; left: 36px; top: 102px; width: 496px; z-index: 30;
    background: rgba(9, 14, 22, 0.94); border: 1.5px solid rgba(255, 255, 255, 0.14);
    border-radius: 18px; padding: 20px 22px;
    box-shadow: 0 24px 64px rgba(0, 0, 0, 0.72);
    backdrop-filter: blur(8px);
  }
  .ev-title {
    font-family: var(--mono); font-weight: 800; font-size: 15px; letter-spacing: 2px;
    color: var(--amber); margin-bottom: 14px; text-transform: uppercase;
  }
  .ev-rows { display: flex; flex-direction: column; gap: 12px; }
  .ev-row {
    background: rgba(255, 255, 255, 0.04); border-left: 4px solid var(--amber);
    border-radius: 10px; padding: 11px 14px;
  }
  .ev-row-top { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; margin-bottom: 3px; }
  .ev-key { font-family: var(--mono); font-weight: 800; font-size: 17px; color: #fff; }
  .ev-off { font-family: var(--mono); font-weight: 700; font-size: 13px; color: var(--muted); }
  .ev-desc { font-size: 16px; line-height: 1.35; color: #cfd8e3; font-weight: 550; }
  .ev-foot {
    margin-top: 14px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.1);
    font-family: var(--mono); font-size: 13px; color: var(--muted);
  }

  /* Trace floating stat bar (sits cleanly below Trace's top-left HUD) */
  .stat-strip {
    position: absolute; left: 32px; top: 186px; z-index: 30;
    display: flex; flex-wrap: wrap; gap: 10px; max-width: 780px;
  }
  .stat-pill {
    background: rgba(8, 13, 21, 0.9); border: 1.5px solid rgba(127, 184, 255, 0.5);
    border-radius: 12px; padding: 10px 16px;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
  }
  .stat-pill b { display: block; font-size: 24px; font-weight: 800; color: #fff; line-height: 1.1; }
  .stat-pill span { font-family: var(--mono); font-size: 13px; font-weight: 700; color: var(--blue); text-transform: uppercase; letter-spacing: 0.8px; }

  /* Screen-space glowing highlight frame */
  .hl-box {
    position: absolute; z-index: 25; border-radius: 14px; pointer-events: none;
  }

  /* Captions (exact Findings grammar: dark rounded pill, bold white with active lime word) */
  #caption-wrap {
    position: absolute; left: 50%; bottom: 40px; transform: translateX(-50%);
    z-index: 50; max-width: 1580px; width: max-content; text-align: center;
    background: rgba(6, 8, 12, 0.88); border-radius: 18px; padding: 14px 30px;
    border: 1px solid rgba(255, 255, 255, 0.11);
    box-shadow: 0 14px 44px rgba(0, 0, 0, 0.65);
    font-weight: 800; font-size: 38px; line-height: 1.22; color: #ffffff;
  }

  /* End card */
  .end-card {
    position: absolute; inset: 0; z-index: 60;
    background: radial-gradient(ellipse at 50% 42%, rgba(16, 28, 42, 0.92) 0%, rgba(6, 8, 12, 0.97) 70%);
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 22px;
    text-align: center; padding: 60px;
  }
  .end-kicker {
    font-family: var(--mono); font-weight: 800; font-size: 20px; letter-spacing: 3px;
    color: var(--amber); text-transform: uppercase;
  }
  .end-url {
    font-size: 86px; font-weight: 850; letter-spacing: -2.2px; color: #ffffff; line-height: 1.05;
    display: flex; align-items: center; gap: 22px;
  }
  .end-url .mark { color: var(--lime); font-size: 92px; }
  .end-sub {
    font-size: 30px; color: #cfd9e6; max-width: 1120px; line-height: 1.38; font-weight: 550;
  }
  .end-pills { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; margin-top: 10px; }
  .end-pill {
    font-family: var(--mono); font-weight: 700; font-size: 20px; color: var(--lime);
    background: rgba(200, 247, 132, 0.1); border: 1.5px solid rgba(200, 247, 132, 0.42);
    border-radius: 999px; padding: 10px 22px;
  }
  .end-pill.red { color: #ffc8c8; background: rgba(255, 107, 107, 0.12); border-color: rgba(255, 107, 107, 0.48); }
  .end-pill.blue { color: #cde4ff; background: rgba(127, 184, 255, 0.12); border-color: rgba(127, 184, 255, 0.48); }
  .end-foot {
    margin-top: 16px; font-family: var(--mono); font-size: 20px; color: var(--muted); font-weight: 600;
  }

  /* Poster mode */
  .poster-overlay {
    position: absolute; inset: 0; z-index: 70;
    background: linear-gradient(110deg, rgba(6, 9, 14, 0.92) 0%, rgba(6, 9, 14, 0.72) 48%, rgba(6, 9, 14, 0.18) 100%);
    display: flex; flex-direction: column; justify-content: center; padding: 72px 86px; gap: 22px;
  }
  .poster-badge {
    width: max-content; font-family: var(--mono); font-weight: 800; font-size: 22px; letter-spacing: 2px;
    color: #ffd0d0; background: rgba(255, 86, 86, 0.22); border: 1.5px solid rgba(255, 107, 107, 0.72);
    border-radius: 999px; padding: 9px 22px;
  }
  .poster-h1 {
    font-size: 74px; font-weight: 850; line-height: 1.04; letter-spacing: -2px; max-width: 1020px;
    color: #ffffff; text-shadow: 0 10px 40px rgba(0, 0, 0, 0.75);
  }
  .poster-h1 span { color: var(--lime); }
  .poster-sub {
    font-size: 30px; line-height: 1.38; color: #d6e1ee; max-width: 900px; font-weight: 550;
  }
  .poster-chips { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 8px; }
  .poster-chip {
    font-family: var(--mono); font-size: 20px; font-weight: 750; padding: 9px 18px; border-radius: 10px;
    background: rgba(11, 18, 28, 0.88); border: 1px solid rgba(255, 255, 255, 0.2); color: #eef4f9;
  }
  .poster-play {
    position: absolute; right: 110px; bottom: 88px;
    display: flex; align-items: center; gap: 18px;
    background: rgba(11, 17, 26, 0.9); border: 2px solid var(--lime);
    border-radius: 999px; padding: 16px 32px 16px 22px;
    box-shadow: 0 18px 50px rgba(0, 0, 0, 0.75);
  }
  .poster-tri {
    width: 52px; height: 52px; border-radius: 50%; background: var(--lime);
    display: grid; place-items: center; color: #09100b; font-size: 24px; font-weight: 900; padding-left: 4px;
  }
  .poster-play-text b { display: block; font-size: 24px; color: #fff; }
  .poster-play-text span { font-family: var(--mono); font-size: 16px; color: var(--lime); font-weight: 700; }

  #fade-black { position: absolute; inset: 0; background: #000; z-index: 90; pointer-events: none; opacity: 0; }
</style>
</head>
<body>
<div id="stage">
  <div id="bg-layer" class="layer"></div>
  <div id="fg-layer" class="layer"></div>
  <div class="vignette"></div>
  <div class="bottom-scrim" id="scrim"></div>
  <div id="overlay-layer" class="layer" style="pointer-events:none"></div>
  <div id="chip" style="display:none"><span class="dot"></span><span id="chip-text"></span></div>
  <div id="caption-wrap" style="display:none"></div>
  <div id="end-layer" class="layer" style="display:none"></div>
  <div id="poster-layer" class="layer" style="display:none"></div>
  <div id="fade-black"></div>
</div>
<script>
const TL = ${JSON.stringify(timeline)};
const SHOT_NAMES = ${JSON.stringify(SHOT_FILES)};
const IMGS = {};

window.__preload = async () => {
  await Promise.all(SHOT_NAMES.map(name => new Promise((resolve, reject) => {
    const img = new Image();
    img.src = "/shots/" + name + ".png";
    img.onload = () => img.decode().then(() => { IMGS[name] = img; resolve(); }).catch(() => { IMGS[name] = img; resolve(); });
    img.onerror = reject;
  })));
  return Object.keys(IMGS).length;
};

const clamp01 = x => Math.max(0, Math.min(1, x));
const easeOut = t => 1 - Math.pow(1 - clamp01(t), 3);
const easeIO = t => { t = clamp01(t); return t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2; };
const lerp = (a, b, t) => a + (b - a) * t;
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");

// Render a 1920x1080 shot with smooth camera (cx, cy in 1920x1080 space, z >= 1)
function renderShotHTML(shotName, cx, cy, z, opacity = 1) {
  const hw = 1920 / (2 * z), hh = 1080 / (2 * z);
  const ccx = Math.min(1920 - hw, Math.max(hw, cx));
  const ccy = Math.min(1080 - hh, Math.max(hh, cy));
  const tx = 960 - ccx * z;
  const ty = 540 - ccy * z;
  return '<div class="shot-wrap" style="opacity:' + opacity.toFixed(4) + ';transform:translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0) scale(' + z.toFixed(5) + ')"><img src="/shots/' + shotName + '.png"></div>';
}

function interpCam(keys, t) {
  if (t <= keys[0].t) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t <= b.t) {
      const p = easeIO((t - a.t) / Math.max(0.001, b.t - a.t));
      return {
        cx: lerp(a.cx, b.cx, p),
        cy: lerp(a.cy, b.cy, p),
        z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), p)),
      };
    }
  }
  return keys[keys.length - 1];
}

// Section start/end helper
const SEC = Object.fromEntries(TL.sections.map(s => [s.id, s]));

function renderCold(t) {
  const s = SEC.cold;
  const dt = t - s.t0;
  const callFull = 'logEvent("tengu_input_prompt", { is_negative, is_keep_going, is_wakeup })';
  const rFull = '\\\\b(wtf|wth|ffs|omfg|shit(ty|tiest)?|dumbass|horrible|awful|piss(ed|ing)? off|piece of (shit|crap|junk)|what the (fuck|hell)|fucking? (broken|useless|terrible|awful|horrible)|fuck you|screw (this|you)|so frustrating|this sucks|damn it)\\\\b';
  const n1 = Math.floor(clamp01((dt - 0.35) / 2.6) * callFull.length);
  const n2 = Math.floor(clamp01((dt - 2.6) / 3.8) * rFull.length);
  const hit = easeOut((dt - 5.1) / 1.1);
  const metaA = easeOut((dt - 4.3) / 0.6);

  let shownRegex = esc(rFull.slice(0, n2));
  if (hit > 0.01 && n2 >= rFull.length * 0.7) {
    const bg = 'rgba(255,107,107,' + (0.36 * hit).toFixed(3) + ')';
    for (const pat of ['what the (fuck|hell)', 'fuck you', 'shit(ty|tiest)?', 'this sucks|damn it']) {
      shownRegex = shownRegex.replace(esc(pat), '<span class="hl-red" style="background:' + bg + '">' + esc(pat) + '</span>');
    }
  }
  const blink = (Math.floor(dt * 2.5) % 2 === 0);
  const cur1 = n1 > 0 && n1 < callFull.length && blink ? '<span class="cursor-bar">▍</span>' : '';
  const cur2 = n2 > 0 && n2 < rFull.length && blink ? '<span class="cursor-bar">▍</span>' : '';

  return '<div class="layer cold-bg"><div class="cold-box">'
    + '<div class="cold-kicker" style="opacity:' + easeOut(dt / 0.45).toFixed(3) + '"><span class="cold-dot"></span>BAKED INTO CLAUDE CODE 2.1.358 · OFFSET 0x4DBC189</div>'
    + '<div class="cold-call">' + esc(callFull.slice(0, n1)) + cur1 + '</div>'
    + '<div class="cold-regex-panel" style="opacity:' + easeOut((dt - 2.2) / 0.4).toFixed(3) + ';transform:translateY(' + ((1 - easeOut((dt - 2.2) / 0.4)) * 16).toFixed(1) + 'px)">'
    + '<div class="cold-regex">' + shownRegex + cur2 + '</div>'
    + '</div>'
    + '<div class="cold-meta" style="opacity:' + metaA.toFixed(3) + ';transform:translateY(' + ((1 - metaA) * 10).toFixed(1) + 'px)">'
    + '<span class="pill pill-amber">VERBATIM IN BINARY</span>'
    + '<span class="cold-meta-note">SHA-256 6ea892d4f2db · scanned on every user prompt</span>'
    + '</div>'
    + '</div></div>';
}

function renderEvCard(t, title, rows, foot, accent = "#ffd479") {
  const visible = rows.filter(r => t >= r.at);
  if (!visible.length) return "";
  const aCard = easeOut((t - visible[0].at) / 0.35);
  const rowsHTML = visible.map(r => {
    const a = easeOut((t - r.at) / 0.35);
    const col = r.color || accent;
    return '<div class="ev-row" style="border-left-color:' + col + ';opacity:' + a.toFixed(3) + ';transform:translateX(' + ((1 - a) * -14).toFixed(1) + 'px)">'
      + '<div class="ev-row-top"><span class="ev-key">' + esc(r.key) + '</span>' + (r.off ? '<span class="ev-off">' + esc(r.off) + '</span>' : '') + '</div>'
      + '<div class="ev-desc">' + esc(r.desc) + '</div>'
      + '</div>';
  }).join("");
  return '<div class="ev-card" style="opacity:' + aCard.toFixed(3) + ';transform:translateY(' + ((1 - aCard) * 14).toFixed(1) + 'px)">'
    + '<div class="ev-title" style="color:' + accent + '">' + esc(title) + '</div>'
    + '<div class="ev-rows">' + rowsHTML + '</div>'
    + '<div class="ev-foot">' + esc(foot) + '</div>'
    + '</div>';
}

function renderHLBox(t, t0, t1, x, y, w, h, color = "#ff6b6b") {
  if (t < t0 || t > t1) return "";
  const a = easeOut((t - t0) / 0.35) * (1 - easeOut((t - (t1 - 0.35)) / 0.35));
  if (a <= 0.01) return "";
  return '<div class="hl-box" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;opacity:' + a.toFixed(3) + ';border:3.5px solid ' + color + ';box-shadow:0 0 28px ' + color + '66, inset 0 0 20px ' + color + '18"></div>';
}

function renderStatStrip(t, pills) {
  const shown = pills.filter(p => t >= p.at);
  if (!shown.length) return "";
  return '<div class="stat-strip">' + shown.map(p => {
    const a = easeOut((t - p.at) / 0.35);
    const col = p.color || "#7fb8ff";
    return '<div class="stat-pill" style="border-color:' + col + '88;opacity:' + a.toFixed(3) + ';transform:translateY(' + ((1 - a) * 12).toFixed(1) + 'px)"><b>' + esc(p.big) + '</b><span style="color:' + col + '">' + esc(p.small) + '</span></div>';
  }).join("") + '</div>';
}

function renderCaptions(t) {
  const el = document.getElementById("caption-wrap");
  if (t >= TL.cardAt) {
    el.style.display = "none";
    return;
  }
  const c = TL.captions.find(x => t >= x.t0 && t < x.t1);
  if (!c) {
    el.style.display = "none";
    return;
  }
  const a = easeOut((t - c.t0) / 0.14);
  const words = c.text.split(" ");
  let cur = -1;
  if (c.words && c.words.length) {
    const w0 = c.words[0][1], w1 = c.words[c.words.length - 1][2];
    const ratio = (t - w0) / Math.max(0.05, w1 - w0);
    if (ratio >= 0 && ratio <= 1.04) {
      cur = Math.min(words.length - 1, Math.floor(ratio * words.length));
    }
  }
  el.style.display = "block";
  el.style.opacity = a.toFixed(3);
  el.style.transform = 'translateX(-50%) translateY(' + ((1 - a) * 8).toFixed(1) + 'px)';
  el.innerHTML = words.map((w, i) =>
    '<span style="color:' + (i === cur ? '#c8f784' : '#ffffff') + '">' + esc(w) + (i < words.length - 1 ? ' ' : '') + '</span>'
  ).join("");
}

window.__renderPoster = () => {
  document.getElementById("bg-layer").innerHTML = renderShotHTML("trace_t3_overview", 1040, 520, 1.08, 1);
  document.getElementById("fg-layer").innerHTML = "";
  document.getElementById("overlay-layer").innerHTML = "";
  document.getElementById("chip").style.display = "none";
  document.getElementById("caption-wrap").style.display = "none";
  document.getElementById("end-layer").style.display = "none";
  document.getElementById("fade-black").style.opacity = "0";
  const pl = document.getElementById("poster-layer");
  pl.style.display = "block";
  pl.innerHTML = '<div class="poster-overlay">'
    + '<div class="poster-badge">CLAUDE CODE 2.1.358 · BINWALK AUDIT &amp; TRACE DEMO</div>'
    + '<div class="poster-h1">Cuss-Word Tracking, Post-Finch Attestation &amp; <span>3D Trace</span></div>'
    + '<div class="poster-sub">Real binary offsets from Claude Code 2.1.358 + safe interactive Trace examples across 4 machines &amp; multiple AI labs.</div>'
    + '<div class="poster-chips">'
    + '<span class="poster-chip">0x4DBC189 · Profanity &amp; 20 Mood Tags</span>'
    + '<span class="poster-chip">199.8 MB Bun AOT · 510 Bot Gates</span>'
    + '<span class="poster-chip">15-yr Root CA · Truststore Injection</span>'
    + '<span class="poster-chip">64 Agents · 8,348 Requests in 3D</span>'
    + '</div>'
    + '</div>';
};

window.__setFrame = (f) => {
  const t = f / TL.fps;
  const XF = 0.4;
  const bg = document.getElementById("bg-layer");
  const fg = document.getElementById("fg-layer");
  const ov = document.getElementById("overlay-layer");
  const chip = document.getElementById("chip");
  const chipText = document.getElementById("chip-text");
  const endEl = document.getElementById("end-layer");
  const scrim = document.getElementById("scrim");
  document.getElementById("poster-layer").style.display = "none";

  // Active section
  let active = TL.sections[TL.sections.length - 1];
  for (const s of TL.sections) {
    if (t >= s.t0 && t < s.t1) { active = s; break; }
  }

  // Chapter chip (top-center during Trace beats so Trace's own top-left HUD stays 100% readable)
  if (active.chip && t < TL.cardAt) {
    chip.style.display = "inline-flex";
    chipText.textContent = active.chip;
    const isTrace = active.id.startsWith("trace");
    chip.style.left = isTrace ? "50%" : "36px";
    chip.style.top = isTrace ? "22px" : "34px";
    chip.style.transform = isTrace ? "translateX(-50%)" : "none";
    const dot = chip.querySelector(".dot");
    dot.style.background = isTrace ? "#7fb8ff" : (active.id === "cold" || active.id === "mood" || active.id === "shady" ? "#ff6b6b" : "#ffd479");
  } else {
    chip.style.display = "none";
  }

  bg.innerHTML = "";
  fg.innerHTML = "";
  ov.innerHTML = "";
  endEl.style.display = "none";
  scrim.style.opacity = t >= TL.cardAt ? "0" : "1";

  // --- BEAT 1: COLD OPEN ---
  if (t < SEC.cold.t1) {
    fg.innerHTML = renderCold(t);
  }

  // --- BEAT 2: MOOD & FRUSTRATION ---
  else if (t < SEC.mood.t1) {
    const s = SEC.mood;
    const split = 14.3;
    if (t < split + XF) {
      const cam = interpCam([
        { t: s.t0, cx: 990, cy: 480, z: 1.08 },
        { t: split, cx: 1020, cy: 550, z: 1.18 },
      ], t);
      bg.innerHTML = renderShotHTML("docs_mood", cam.cx, cam.cy, cam.z, 1);
    }
    if (t >= split) {
      const alpha = easeOut((t - split) / XF);
      const cam2 = interpCam([
        { t: split, cx: 1015, cy: 430, z: 1.14 },
        { t: 21.0, cx: 1020, cy: 515, z: 1.17 },
        { t: s.t1, cx: 1025, cy: 650, z: 1.20 },
      ], t);
      fg.innerHTML = renderShotHTML("docs_mood_2", cam2.cx, cam2.cy, cam2.z, alpha);
    }
    ov.innerHTML = renderEvCard(t, "PROMPT MOOD CLASSIFIERS", [
      { at: 9.6, key: "tengu_input_prompt", off: "0x4DBC189", desc: "Profanity & insult regexes run on every prompt", color: "#ff6b6b" },
      { at: 13.0, key: "caps_word · caps_run", off: "0x4DBC275", desc: "Tracks ALL CAPS shouting plus !! and ?? punctuation", color: "#ffd479" },
      { at: 16.2, key: "20 mood tags", off: "0x4DBC4AF", desc: "wtf · bullshit · i_told_you · you_broke · are_you_kidding", color: "#ffd479" },
      { at: 21.3, key: "frustrationDetection", off: "0x4ABF49F", desc: "Triggers transcript_prompt to upload your full session", color: "#ff6b6b" },
    ], "Verified in Claude Code 2.1.358 · /claude-code/surveillance-and-attestation/", "#ff6b6b");
  }

  // --- BEAT 3: POST-UMBER FINCH & BINWALK ---
  else if (t < SEC.finch.t1) {
    const s = SEC.finch;
    const tAOT = 35.8;
    const tHW = 41.3;
    const tGates = 46.8;
    if (t < tAOT + XF) {
      const cam = interpCam([
        { t: s.t0, cx: 990, cy: 360, z: 1.08 },
        { t: tAOT, cx: 1020, cy: 480, z: 1.16 },
      ], t);
      bg.innerHTML = renderShotHTML("docs_finch", cam.cx, cam.cy, cam.z, 1);
    }
    if (t >= tAOT && t < tHW + XF) {
      const a = t < tAOT + XF ? easeOut((t - tAOT) / XF) : 1;
      const cam = interpCam([
        { t: tAOT, cx: 1015, cy: 730, z: 1.14 },
        { t: tHW, cx: 1025, cy: 800, z: 1.19 },
      ], t);
      (t < tHW ? fg : bg).innerHTML = renderShotHTML("docs_gates", cam.cx, cam.cy, cam.z, a);
    }
    if (t >= tHW && t < tGates + XF) {
      const a = t < tHW + XF ? easeOut((t - tHW) / XF) : 1;
      const cam = interpCam([
        { t: tHW, cx: 1020, cy: 460, z: 1.17 },
        { t: tGates, cx: 1025, cy: 550, z: 1.20 },
      ], t);
      (t < tGates ? fg : bg).innerHTML = renderShotHTML("docs_finch", cam.cx, cam.cy, cam.z, a);
    }
    if (t >= tGates) {
      const a = easeOut((t - tGates) / XF);
      const cam = interpCam([
        { t: tGates, cx: 1015, cy: 330, z: 1.14 },
        { t: s.t1, cx: 1025, cy: 430, z: 1.18 },
      ], t);
      fg.innerHTML = renderShotHTML("docs_gates", cam.cx, cam.cy, cam.z, a);
    }
    ov.innerHTML = renderEvCard(t, "POST-UMBER FINCH · BINWALK 2.1.358", [
      { at: 28.4, key: "umber-finch.bin pulled", off: "Dec 2026", desc: "Removed from Desktop — but attestation stack remains live", color: "#ffd479" },
      { at: 36.2, key: "199.8 MB __BUN_CODE", off: "0x7714000", desc: "Bun 1.5.0 AOT compilation — 7 JS modules length=0", color: "#ffd479" },
      { at: 41.8, key: "/usr/sbin/ioreg", off: "0x521478F", desc: "Extracts your Mac hardware IOPlatformUUID + VM checks", color: "#ff6b6b" },
      { at: 46.8, key: "510 bot_protected flags", off: "tengu_*", desc: "Server-side anti-bot / attestation gates + auto-denials", color: "#ff6b6b" },
      { at: 49.6, key: "SecureEnclave.MLDSA65", off: "Desktop 19.9903", desc: "Apple Secure Enclave + TPM td_v2_hardware attestation", color: "#ff6b6b" },
    ], "Binwalk 3.1.0 against 339.7 MB Mach-O binary + Claude Desktop 19.9903.1", "#ffd479");
  }

  // --- BEAT 4: COERCION, HOOK-DENY, ROOT CA & DATADOG ---
  else if (t < SEC.shady.t1) {
    const s = SEC.shady;
    const tCA = 65.2;
    if (t < tCA + XF) {
      const cam = interpCam([
        { t: s.t0, cx: 1015, cy: 360, z: 1.13 },
        { t: 60.0, cx: 1020, cy: 520, z: 1.17 },
        { t: tCA, cx: 1020, cy: 740, z: 1.18 },
      ], t);
      bg.innerHTML = renderShotHTML("docs_shady_1", cam.cx, cam.cy, cam.z, 1);
    }
    if (t >= tCA) {
      const a = easeOut((t - tCA) / XF);
      const cam2 = interpCam([
        { t: tCA, cx: 1015, cy: 400, z: 1.14 },
        { t: 71.5, cx: 1020, cy: 520, z: 1.18 },
        { t: s.t1, cx: 1025, cy: 700, z: 1.19 },
      ], t);
      fg.innerHTML = renderShotHTML("docs_shady_2", cam2.cx, cam2.cy, cam2.z, a);
    }
    ov.innerHTML = renderEvCard(t, "COERCION, HEADERS & ROOT CA", [
      { at: 55.0, key: "DISABLE_TELEMETRY", off: "0x55536EF", desc: "Setting DO_NOT_TRACK or disabling telemetry breaks Remote Control", color: "#ff6b6b" },
      { at: 60.2, key: "x-claude-code-hook-deny", off: "Covert header", desc: "Reports your own local hook denials back to Anthropic", color: "#ff6b6b" },
      { at: 65.6, key: "15-yr Anthropic Root CA", off: "0x52D4DEB", desc: "708-byte PEM carved beside certutil (NSS) & JVM cacerts injection", color: "#ffd479" },
      { at: 72.0, key: "Datadog US5 log intake", off: "builtUnredacted", desc: "Hardcoded logs endpoint + ML-DSA-87 PQ bundle key", color: "#ff6b6b" },
    ], "Every offset & SHA-256 hash reproducible locally via surveillance-audit.mjs", "#ff6b6b");
  }

  // --- BEAT 5: SAFE TRACE EXAMPLE #1 — T3 MULTI-MACHINE ---
  else if (t < SEC.trace_t3.t1) {
    const s = SEC.trace_t3;
    const tLab = 88.4;
    if (t < tLab + XF) {
      const cam = interpCam([
        { t: s.t0, cx: 960, cy: 540, z: 1.00 },
        { t: tLab, cx: 960, cy: 525, z: 1.08 },
      ], t);
      bg.innerHTML = renderShotHTML("trace_t3_overview", cam.cx, cam.cy, cam.z, 1);
    }
    if (t >= tLab) {
      const a = easeOut((t - tLab) / XF);
      const cam2 = interpCam([
        { t: tLab, cx: 980, cy: 540, z: 1.00 },
        { t: s.t1, cx: 1030, cy: 560, z: 1.06 },
      ], t);
      fg.innerHTML = renderShotHTML("trace_t3_agents", cam2.cx, cam2.cy, cam2.z, a);
    }
    let overlayHTML = renderStatStrip(t, [
      { at: 80.5, big: "4 Machines", small: "Environments", color: "#7fb8ff" },
      { at: 82.6, big: "Multi-Lab", small: "Claude Code + Codex/ChatGPT", color: "#c8f784" },
      { at: 84.5, big: "64 Agents", small: "Drawn in 3D", color: "#ff5ccd" },
      { at: 86.2, big: "8,348", small: "Requests", color: "#ffd479" },
    ]);
    if (t >= 89.2) {
      overlayHTML += renderHLBox(t, 89.2, s.t1 - 0.1, 1478, 495, 420, 445, "#c8f784");
    }
    ov.innerHTML = overlayHTML;
  }

  // --- BEAT 6: SAFE TRACE EXAMPLE #2 — 90-SUBAGENT CLAUDE CODE ---
  else if (t < SEC.trace_cc.t1) {
    const s = SEC.trace_cc;
    const tInj = 99.6;
    if (t < tInj + XF) {
      const cam = interpCam([
        { t: s.t0, cx: 960, cy: 540, z: 1.00 },
        { t: tInj, cx: 940, cy: 525, z: 1.07 },
      ], t);
      bg.innerHTML = renderShotHTML("trace_cc_overview", cam.cx, cam.cy, cam.z, 1);
    }
    if (t >= tInj) {
      const a = easeOut((t - tInj) / XF);
      const cam2 = interpCam([
        { t: tInj, cx: 990, cy: 540, z: 1.00 },
        { t: s.t1, cx: 1030, cy: 555, z: 1.06 },
      ], t);
      fg.innerHTML = renderShotHTML("trace_cc_injected", cam2.cx, cam2.cy, cam2.z, a);
    }
    let overlayHTML = renderStatStrip(t, [
      { at: 96.8, big: "90 Subagents", small: "Safe Claude Code Example", color: "#ff5ccd" },
      { at: 100.1, big: "Injected Layer", small: "Verbatim <system-reminder>", color: "#ff5ccd" },
    ]);
    if (t >= 100.2) {
      overlayHTML += renderHLBox(t, 100.2, s.t1 - 0.1, 1496, 560, 400, 290, "#ff5ccd");
    }
    ov.innerHTML = overlayHTML;
  }

  // --- BEAT 7: CLOSE & END CARD ---
  else {
    const s = SEC.close;
    const endFade = t >= TL.cardAt - 0.35 ? easeOut((t - (TL.cardAt - 0.35)) / 0.7) : 0;
    if (endFade < 0.99) {
      const cam = interpCam([
        { t: s.t0, cx: 1080, cy: 480, z: 1.05 },
        { t: s.t1, cx: 1100, cy: 520, z: 1.15 },
      ], t);
      bg.innerHTML = renderShotHTML("docs_spotlight", cam.cx, cam.cy, cam.z, 1 - endFade);
    }

    if (endFade > 0.005) {
      const bgTrace = renderShotHTML("trace_t3_overview", 960, 540, 1.06, 0.24);
      endEl.style.display = "block";
      endEl.style.opacity = endFade.toFixed(3);
      endEl.innerHTML = bgTrace + '<div class="end-card">'
        + '<div class="end-kicker">CLAUDE CODE 2.1.358 BINWALK AUDIT · SAFE TRACE EXAMPLES</div>'
        + '<div class="end-url"><span class="mark">≋</span><span>harness.dtmont.com</span></div>'
        + '<div class="end-sub">Every binary offset, profanity &amp; mood regex, and safe 3D Trace example — open in your browser now.</div>'
        + '<div class="end-pills">'
        + '<span class="end-pill red">/claude-code/surveillance-and-attestation/</span>'
        + '<span class="end-pill blue">/trace/?example=t3-multi-machine</span>'
        + '<span class="end-pill">/trace/?example=source-map-development</span>'
        + '</div>'
        + '<div class="end-foot">Trace runs 100% locally in your browser — nothing leaves your machine.</div>'
        + '</div>';
    }
  }

  // Captions
  renderCaptions(t);

  // Fade to black at the very end
  const fadeBlack = document.getElementById("fade-black");
  if (t >= TL.duration - 1.2) {
    fadeBlack.style.opacity = clamp01((t - (TL.duration - 1.2)) / 1.15).toFixed(3);
  } else {
    fadeBlack.style.opacity = "0";
  }
};
</script>
</body>
</html>`;
}

function startServer(html) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const p = (req.url || "/").split("?")[0];
      if (p === "/" || p === "/index.html") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(html);
        return;
      }
      if (p.startsWith("/shots/")) {
        const f = path.join(SHOTS_DIR, path.basename(p));
        if (fs.existsSync(f)) {
          res.writeHead(200, { "Content-Type": "image/png" });
          fs.createReadStream(f).pipe(res);
          return;
        }
      }
      res.writeHead(404);
      res.end("Not found");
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
  const userDataDir = path.join(CHUNKS_DIR, ".chrome-render-profile");
  fs.rmSync(userDataDir, { recursive: true, force: true });
  fs.mkdirSync(userDataDir, { recursive: true });
  const proc = spawn(
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    [
      "--headless=new",
      "--remote-debugging-port=0",
      `--user-data-dir=${userDataDir}`,
      "--window-size=1920,1080",
      "--force-device-scale-factor=1",
      "--use-gl=angle",
      "--use-angle=metal",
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
  return { proc, httpBase, userDataDir };
}

async function openTab(httpBase, url) {
  const target = await fetch(`${httpBase}/json/new?${encodeURIComponent(url)}`, { method: "PUT" }).then((r) => r.json());
  const ws = new WebSocket(target.webSocketDebuggerUrl);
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
    deviceScaleFactor: 1,
    mobile: false,
  });
  // Wait for preload helper
  for (let i = 0; i < 60; i++) {
    const ready = await cdp.eval(`typeof window.__preload === "function"`);
    if (ready) break;
    await sleep(100);
  }
  await cdp.eval(`window.__preload()`);
  return cdp;
}

async function renderStills(cdp) {
  const stillSpecs = [
    ["01_cold", Math.round(6.6 * timeline.fps)],
    ["02_mood_regex", Math.round(11.8 * timeline.fps)],
    ["03_mood_frustration", Math.round(23.5 * timeline.fps)],
    ["04_finch_aot", Math.round(38.5 * timeline.fps)],
    ["05_finch_hw", Math.round(50.8 * timeline.fps)],
    ["06_shady_ca", Math.round(69.0 * timeline.fps)],
    ["07_trace_t3", Math.round(86.8 * timeline.fps)],
    ["08_trace_t3_labs", Math.round(92.0 * timeline.fps)],
    ["09_trace_cc", Math.round(101.8 * timeline.fps)],
    ["10_close_card", Math.round(114.5 * timeline.fps)],
  ];
  for (const [name, frame] of stillSpecs) {
    await cdp.eval(`window.__setFrame(${frame})`);
    const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(path.join(STILLS_DIR, `${name}.png`), Buffer.from(data, "base64"));
  }
  // Also render dedicated 16:9 poster frame
  await cdp.eval(`window.__renderPoster()`);
  const { data: posterData } = await cdp.send("Page.captureScreenshot", { format: "png" });
  const posterPng = path.join(STILLS_DIR, "poster.png");
  fs.writeFileSync(posterPng, Buffer.from(posterData, "base64"));
  execFileSync("/opt/homebrew/bin/cwebp", ["-q", "86", "-resize", "1600", "900", "-metadata", "none", posterPng, "-o", OUT_POSTER], {
    stdio: "pipe",
  });
  console.log(`rendered ${stillSpecs.length} review stills + ${OUT_POSTER}`);
}

async function renderChunk(cdp, chunkIdx, fStart, fEnd) {
  const outChunk = path.join(CHUNKS_DIR, `chunk_${chunkIdx}.mp4`);
  const ff = spawn(
    "/opt/homebrew/bin/ffmpeg",
    [
      "-y",
      "-loglevel", "error",
      "-f", "image2pipe",
      "-vcodec", "mjpeg",
      "-framerate", String(timeline.fps),
      "-i", "-",
      "-c:v", "libx264",
      "-preset", "fast",
      "-crf", "14",
      "-pix_fmt", "yuv420p",
      "-vf", "scale=in_range=full:out_range=tv,format=yuv420p",
      "-color_range", "tv",
      "-colorspace", "bt709",
      "-color_primaries", "bt709",
      "-color_trc", "bt709",
      outChunk,
    ],
    { stdio: ["pipe", "inherit", "inherit"] }
  );

  const ffDone = new Promise((resolve, reject) => {
    ff.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg chunk ${chunkIdx} exited ${code}`))));
    ff.on("error", reject);
  });

  const t0 = Date.now();
  for (let f = fStart; f < fEnd; f++) {
    await cdp.eval(`window.__setFrame(${f})`);
    const { data } = await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 95 });
    const buf = Buffer.from(data, "base64");
    if (!ff.stdin.write(buf)) {
      await new Promise((r) => ff.stdin.once("drain", r));
    }
    if ((f - fStart + 1) % 200 === 0 || f === fEnd - 1) {
      const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
      console.log(`  chunk ${chunkIdx}: ${f - fStart + 1}/${fEnd - fStart} frames (${elapsed}s)`);
    }
  }
  ff.stdin.end();
  await ffDone;
  return outChunk;
}

async function main() {
  const html = buildStageHTML();
  const { server, port } = await startServer(html);
  const url = `http://127.0.0.1:${port}/`;
  const { proc, httpBase, userDataDir } = await launchChrome();

  try {
    const WORKERS = STILLS_ONLY ? 1 : 4;
    const tabs = [];
    for (let i = 0; i < WORKERS; i++) {
      tabs.push(await openTab(httpBase, url));
    }

    // Always render review stills + poster first
    await renderStills(tabs[0]);
    if (STILLS_ONLY) {
      for (const t of tabs) t.close();
      return;
    }

    const total = timeline.totalFrames;
    const step = Math.ceil(total / WORKERS);
    const tRender = Date.now();
    const chunks = await Promise.all(
      tabs.map((tab, idx) => {
        const a = idx * step;
        const b = Math.min(total, (idx + 1) * step);
        return renderChunk(tab, idx, a, b);
      })
    );
    for (const t of tabs) t.close();
    console.log(`all ${total} frames rendered in ${((Date.now() - tRender) / 1000).toFixed(1)}s`);

    // Concat raw video chunks
    const concatList = path.join(CHUNKS_DIR, "concat.txt");
    fs.writeFileSync(concatList, chunks.map((c) => `file '${c}'`).join("\n") + "\n");
    const rawVideo = path.join(MEDIA, "video_raw.mp4");
    execFileSync("/opt/homebrew/bin/ffmpeg", [
      "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", concatList, "-c", "copy", rawVideo,
    ]);

    // Mux archival YouTube copy (CRF 18, AAC 256k, bt709, +faststart)
    execFileSync("/opt/homebrew/bin/ffmpeg", [
      "-y", "-loglevel", "error",
      "-i", rawVideo, "-i", MIX_WAV,
      "-map", "0:v", "-map", "1:a",
      "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-profile:v", "high", "-pix_fmt", "yuv420p",
      "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
      "-x264-params", "colorprim=bt709:transfer=bt709:colormatrix=bt709:fullrange=off",
      "-c:a", "aac", "-b:a", "256k", "-ar", "48000",
      "-movflags", "+faststart", "-shortest",
      OUT_YT,
    ]);

    // Mux crisp web delivery copy for site/assets/shared/trace-demo-16x9.mp4 (~14-16 MB, well under Cloudflare 25 MiB cap)
    execFileSync("/opt/homebrew/bin/ffmpeg", [
      "-y", "-loglevel", "error",
      "-i", rawVideo, "-i", MIX_WAV,
      "-map", "0:v", "-map", "1:a",
      "-c:v", "libx264", "-preset", "slow", "-crf", "25", "-maxrate", "1100k", "-bufsize", "2200k",
      "-profile:v", "high", "-pix_fmt", "yuv420p",
      "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
      "-x264-params", "colorprim=bt709:transfer=bt709:colormatrix=bt709:fullrange=off",
      "-c:a", "aac", "-b:a", "128k", "-ar", "48000",
      "-movflags", "+faststart", "-shortest",
      OUT_WEB,
    ]);

    const ytMB = (fs.statSync(OUT_YT).size / 1e6).toFixed(2);
    const webMB = (fs.statSync(OUT_WEB).size / 1e6).toFixed(2);
    const posterKB = Math.round(fs.statSync(OUT_POSTER).size / 1024);
    console.log(`wrote YT copy:  ${OUT_YT} (${ytMB} MB)`);
    console.log(`wrote WEB copy: ${OUT_WEB} (${webMB} MB)`);
    console.log(`wrote POSTER:   ${OUT_POSTER} (${posterKB} KB)`);
  } finally {
    proc.kill("SIGTERM");
    server.close();
    await sleep(300);
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
