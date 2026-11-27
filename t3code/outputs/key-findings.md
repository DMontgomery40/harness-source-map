# T3 Code: an orchestrator over other harnesses

T3 Code runs Claude Code, Codex/ChatGPT, Antigravity, OpenCode, Cursor, Kiro, Pi, Muse, Grok, fx and ACP-registry providers. It adds orchestration instructions and a capability-filtered t3-code MCP server (either full or deferred-proxy via `tool_search`/`tool_call`) to their own harness context.

## Delivery is provider-specific

Claude Code receives a preset system-prompt append and device guidance through a SubagentStart hook. Codex/ChatGPT receives numbered application developer-context sections below the 4,000-byte per-entry cap. Antigravity receives ACP prompts and, when supported by the runtime, a native system-prompt append via `_meta.antigravity.systemPrompt.append`. OpenCode receives system text; generic ACP providers and Cursor prepend instructions to the user request. Pi loads the MCP extension source. Runtime identity and PR-linking text accompany the applicable provider paths.

## T3 Connect and remote infrastructure

T3 Connect links local and remote environments through relay-brokered JWT proofs (`t3-env-link+jwt`, `t3-cloud-mint+jwt`, `t3-env-activity+jwt`), Clerk loopback OAuth (`https://app.t3.codes/connect`), managed `cloudflared` tunnels (`ManagedEndpointRuntime.ts`), reachability probes (`ConnectReachability.ts`), and SSH/Tailscale routes. Build intel records the public relay, Clerk, telemetry, managed CLI release (including Antigravity CLI manifests), and update configuration.

## Source and observation

Release v0.1.14-nightly.20261127.5345, commit `4c72563d949f4aa022c7b10e5c2fea3464e17a9d`. Pinned public source evidence, not observed model delivery. Runtime settings and tool capabilities control activation. Templates retain upstream substitutions; no local values or private sessions are inputs. The source inventory accounts for the public runtime workspace closure. The discovery ledger reports unanswered classification separately.

## Tools and infrastructure

The tool catalog preserves every Tool.make declaration across all MCP toolkits (orchestrator, thread, project, worktree, pullRequests, issues, preview, previewControls, device, html, attachment, environment, theme, feedback, message, toolSearch, workflow) and their parameter-schema source dependencies. Server settings and per-launch capabilities filter the catalog. See the pinned source links on each record.
