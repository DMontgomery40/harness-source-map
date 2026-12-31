// Everything that identifies the Claude Code section of the one site (site/src/shared/site.mjs).
import { SITE, productOrigin } from "../shared/site.mjs";

export const site = {
  origin: productOrigin("claude-code"),
  name: "Claude Code Prompt Source Map",
  homeTitle: "Claude Code Prompt Source Map · Prompts, Tools, Config",
  shareTitle: "Claude Code Prompt Source Map: prompts, tools, env vars, config",
  description: "Forensic binwalk audit of Claude Code 2.1.358 (cuss-word & mood tracking, hardware attestation, 510 bot-protected gates, Bun AOT obfuscation, Root CA injection, telemetry coercion, covert headers) alongside every prompt, tool, reminder, agent, skill, setting, env var, and hook.",
  dek: "What Claude Code sends the model, what its 339.7 MB binary tracks and hides under the hood (cuss-word & mood regexes, hardware attestation, embedded Root CA, 510 bot-protected gates, telemetry coercion), and every setting, flag, and env var.",
  socialCard: { file: "social-card.png", alt: "Claude Code prompt source map card listing prompts, tools, env vars, and config." },
  follow: { handle: "_DMontgomery40", url: "https://x.com/_DMontgomery40" },
  repo: { url: SITE.repo },
  // Featured at the top of the sidebar on every page and under the home page intro.
  feature: {
    path: "outputs/what-wins.md",
    kicker: "Interactive",
    title: "What wins",
    line: "When an env var, a setting and a flag disagree, see which one Claude Code uses.",
    homeLine: "Pick the values you have set, and each card shows which one Claude Code uses and every source it checked on the way, in order, traced to the shipped code.",
    cta: "Open What wins"
  },
  introLabel: "BINWALK / ATTESTATION / PROMPTS / RECEIPTS",
  themeColor: "#101710",
  // The search palette's suggested pages (slugs), shown before anything is typed.
  searchFeatured: ["surveillance-and-attestation", "what-wins", "binwalk-scan", "system-prompt", "env-vars", "tools", "hooks"],
  // "index": the home page lists the documents instead of embedding all of them.
  homeMode: "index"
};
