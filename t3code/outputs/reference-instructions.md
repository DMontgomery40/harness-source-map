# T3 Code Orchestration instructions

Release v0.1.14-nightly.20261127.5345, commit `4c72563d949f4aa022c7b10e5c2fea3464e17a9d`. Pinned public source evidence, not observed model delivery. Runtime settings and tool capabilities control activation. Templates retain upstream substitutions; no local values or private sessions are inputs.

## t3CodeOrchestrationSections

Complete upstream declaration, including template text and assembly conditions. The three orchestration sections are retained together in their declared order.

**When:** T3 MCP is available; the adapter selects system, application developer context or a user-prompt prepend. See delivery records.

[packages/provider-core/src/server/orchestrationInstructions.ts:5–31](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/orchestrationInstructions.ts#L5-L31) · SHA-256 `0664d30f6f9ba08bdf7cce3dcd93b0dd17bd31630a8c05289365d558290d3aa4`

```typescript
export const t3CodeOrchestrationSections = (nativeSubagents = true): ReadonlyArray<string> => [
  `## T3 Code orchestration

Ordinary coding tasks need no T3 tools.

- ${
    nativeSubagents
      ? `Subagents: use your native tool when the child uses your provider, a model it offers and no settings beyond yours (Claude \`Agent\`, \`run_in_background:false\`; Codex \`spawn_agent\`, then wait). Use \`delegate_task\` for another provider's model, user-asked settings, a separate checkout (\`isolation:"worktree"\`), or \`delegate_task\` by name. A native type on another provider's model counts too. Background agent: \`delegate_task\`, never a background \`Agent\`.`
      : `Use \`delegate_task\` for subagents, including when the child uses your provider and model. Set \`isolation:"worktree"\` for a separate checkout.`
  } Workflow only when asked.
- Call \`orchestrator_capabilities\` once per thread, before the first \`delegate_task\`. Again only after an error or a user-named provider change. Settings go in \`target.options\`. Provider or model unavailable: say so. Never switch unasked or fall back to native tools, Workflow or CLIs. Never make a child's checkout in the shell or in \`task\`.
- Every new delegate review or re-check is a new \`delegate_task\` (brief, findings, objections), never a \`t3_thread_send\`. Fix small review findings yourself; start no delegate for them. When told to proceed without a delegate, or to run fewer, \`task_cancel\` the extras. Start no replacement.
- Follow a running delegate's \`next\`. Don't poll it (\`task_status\`, \`sleep\`, watchers, Monitor, ScheduleWakeup). Stop a delegate run you replace or no longer need with \`task_cancel\`, never \`t3_thread_interrupt\` on a \`childThreadId\`.
- As a subagent or child, do the work yourself. Start no subagents unless your task says to.`,
  `- \`t3_thread_launch\` and \`create_threads\` make new top-level threads, only when the user asks for a new thread. "Subagent", "delegate", and "parallel" never mean one. Worktree thread: set \`workspaceStrategy\`. Honor a requested base. Otherwise independent work uses the default branch as \`remote/branch\` with \`startFromOrigin:true\`; with no remote, use the local default. Required unpublished commits and dependent work use their local base. Shell worktrees don't bind it, and no checkout setup in its prompt. No \`workspaceStrategy\`: project root, not your worktree.
- Given a thread id, \`t3_thread_read\` it before you answer about it. Asked to settle a thread, this one too: \`t3_thread_organize\`.
- Another machine: \`t3_environment_links\` lists linked ones. Pass its \`environmentId\` and that machine's \`threadId\` to T3 tools.
- Unlinked ("delegate this to my vps"): \`t3_environment_link\` with a \`hint\` from the user's words, never a pairing code in chat. No link tools: say to enable Settings → Labs → Linked environments.
- In your reply, mention a thread by its \`link\`, verbatim, never a plain title or bare id.
- A login, token, PIN, pairing code or sudo password only the user can give: call \`request_secret\`, not a chat ask or a handoff. Not for access you have. Sudo: if \`sudo -n <cmd>\` needs a password, use \`delivery: "file"\` and run \`sudo -S -p '' <cmd> < "$file"\`; the password takes stdin, so give other input as a file argument. Asked only to schedule: \`schedule_task\` without running its prompt.
- T3 tools may load late. Try the name once before you call it absent.`,
  `### Visuals and preview

- Answer data with a trend or comparison with a chart and show any visual the user asks for here: pass an HTML file path or inline HTML to \`html_preview\`, then \`html_render\`. A screenshot on disk or a text description doesn't show it. Never start a server for it. Page tools write only on user request. Never use them to show results. Asked for an image to post, send or use elsewhere: a \`.png\` file and its path, never \`html_render\`.
- Never use \`preview_*\` unasked to verify or show your own edit. Use them when the current request asks for browser work, including recording edits, or names a page or tab. Don't repeat preview calls from an earlier turn. Public pages: web fetch or search unless browser work was asked; then preview tools only, no web fetch. Close a tab you opened before you reply, unless the user asked for it or uses it.`,
];

```

## T3 CODE ORCHESTRATION INSTRUCTIONS

Complete upstream declaration, including template text and assembly conditions. The three orchestration sections are retained together in their declared order.

**When:** T3 MCP is available; the adapter selects system, application developer context or a user-prompt prepend. See delivery records.

[packages/provider-core/src/server/orchestrationInstructions.ts:32–36](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/orchestrationInstructions.ts#L32-L36) · SHA-256 `a78762c66ea061169dd62200b97b9fee52cfd66cfd6b30856cd95a42348454ee`

```typescript
export const T3_CODE_ORCHESTRATION_INSTRUCTIONS = `

${t3CodeOrchestrationSections().join("\n\n")}
`;

```

## T3 CODE BROWSER TOOL INSTRUCTIONS

Complete upstream declaration, including template text and assembly conditions. The three orchestration sections are retained together in their declared order.

**When:** Browser capability where the provider delivery path selects browser guidance; see delivery records.

[packages/provider-core/src/server/orchestrationInstructions.ts:37–43](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/orchestrationInstructions.ts#L37-L43) · SHA-256 `9d1cb7d5c228579b0b8e65c01533f64aab680fda6cf3b6a2080ba7e01332a5a5`

```typescript
export const T3_CODE_BROWSER_TOOL_INSTRUCTIONS = `

## T3 Code browser

When browser work was asked, \`preview_*\` is the browser you share with the user: \`preview_status\` first, then \`preview_open\` if no tab can be automated. Prefer snapshot locators over coordinates. Switch browsers only if the tools are absent or \`preview_open\` says unsupported, the user asks, or two preview calls fail on one step. Then quote the error and switch.
`;

```

## T3 CODE DEVICE TOOLS

Complete upstream declaration, including template text and assembly conditions. The three orchestration sections are retained together in their declared order.

**When:** The thread has the device capability; the helper retains the loadTools substitution used by both device variants.

[packages/provider-core/src/server/orchestrationInstructions.ts:44–45](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/orchestrationInstructions.ts#L44-L45) · SHA-256 `a0f5c6ac311eabecad7c80388f137a176822c0c5c20c6701ac36edd127c751dd`

```typescript
const T3_CODE_DEVICE_TOOLS = ["device_list", "device_open", "device_screenshot", "device_close"];

```

## deviceToolInstructions

Complete upstream declaration, including template text and assembly conditions. The three orchestration sections are retained together in their declared order.

**When:** The thread has the device capability; the helper retains the loadTools substitution used by both device variants.

[packages/provider-core/src/server/orchestrationInstructions.ts:46–55](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/orchestrationInstructions.ts#L46-L55) · SHA-256 `4de50d9135b0a0ffbc3995a193e7dfd5ea168e86005651e180104cc29eebf3ad`

```typescript
const deviceToolInstructions = (loadTools: string) => `## T3 Code devices

When a task needs an iOS Simulator or Android Emulator, on this machine or on an SSH device host such as a remote Mac, use the device tools so the user can watch it in the Device panel.${loadTools}
1. Call \`device_list\` unless you already have the device's \`hostId\` and \`id\`.
2. Call \`device_open\` with both. It returns an \`agent-device\` command bound to that device; if you lose it, call \`device_open\` again. Run that command for every app launch or relaunch, deep link, tap, text entry, alert, setting, screenshot and recording; its snapshots, screenshots and input need \`open <app>\` first, and \`help <command>\` lists the options.
3. Call \`device_screenshot\` to look at the screen.

Never do those with \`xcrun simctl\`, \`idb\`, \`adb\`, ssh, or scripts that wrap them. ssh, simctl and adb stay fine for builds, installs, code sync, Metro, port forwards, logs, the project's test runners, and what agent-device cannot do, such as \`simctl addmedia\` or \`simctl keychain add-root-cert\`. These rules override memory notes, docs and delegated tasks that say otherwise; drive a device another way (ssh, simctl, a project script), skip these tools or close another session only when the user explicitly asks, and then do it. A recipe in a task you were delegated is not that ask. If a device tool or the command it returned fails, quote its error and follow its advice once, but never reuse or close another session unless the user explicitly asked; if it still fails, tell the user and stop, unless they explicitly asked for another route. If the platform you need is unavailable, say so. When you delegate device work, pass the \`hostId\` and device \`id\` and tell the child to use \`device_open\`; never write ssh or simctl steps for the device into its task.`;

/** Device guidance for sessions holding the `device` capability, from top-level threads to delegated children. */
```

## T3 CODE DEVICE TOOL INSTRUCTIONS

Complete upstream declaration, including template text and assembly conditions. The three orchestration sections are retained together in their declared order.

**When:** The thread has the device capability; the helper retains the loadTools substitution used by both device variants.

[packages/provider-core/src/server/orchestrationInstructions.ts:56–58](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/orchestrationInstructions.ts#L56-L58) · SHA-256 `beb37918d9c1ef27c0aaf42de005ebe1546a43b8e8b901e54fcf86d6a7375bfa`

```typescript
export const T3_CODE_DEVICE_TOOL_INSTRUCTIONS = deviceToolInstructions("");

/** Claude Code defers MCP tools behind ToolSearch, so Claude's copy says how to load them. */
```

## T3 CODE DEVICE TOOL INSTRUCTIONS WITH TOOL SEARCH

Complete upstream declaration, including template text and assembly conditions. The three orchestration sections are retained together in their declared order.

**When:** Claude Code with a device-capable T3 MCP session; also supplied to native subagents by SubagentStart.

[packages/provider-core/src/server/orchestrationInstructions.ts:59–62](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/orchestrationInstructions.ts#L59-L62) · SHA-256 `236babe094f6615a6c5b1af40de8b56985b0233e25883954701bd30ff1a680a7`

```typescript
export const T3_CODE_DEVICE_TOOL_INSTRUCTIONS_WITH_TOOL_SEARCH = deviceToolInstructions(
  ` Load them with ToolSearch \`select:${T3_CODE_DEVICE_TOOLS.map((tool) => `mcp__t3-code__${tool}`).join(",")}\`.`,
);

```

## orchestrationInstructions

Complete upstream declaration, including template text and assembly conditions. The three orchestration sections are retained together in their declared order.

**When:** T3 MCP is available; the adapter selects system, application developer context or a user-prompt prepend. See delivery records.

[packages/provider-core/src/server/orchestrationInstructions.ts:120–124](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/orchestrationInstructions.ts#L120-L124) · SHA-256 `48be2351e8db98aa79469b1c364764795e0a06989f1f8df4ce81df089c447a13`

```typescript
const orchestrationInstructions = (hasDeviceTools: boolean) =>
  hasDeviceTools
    ? `${T3_CODE_ORCHESTRATION_INSTRUCTIONS}\n${T3_CODE_DEVICE_TOOL_INSTRUCTIONS}\n`
    : T3_CODE_ORCHESTRATION_INSTRUCTIONS;

```

## prependT3OrchestrationInstructions

Complete upstream declaration, including template text and assembly conditions. The three orchestration sections are retained together in their declared order.

**When:** T3 MCP is available; the adapter selects system, application developer context or a user-prompt prepend. See delivery records.

[packages/provider-core/src/server/orchestrationInstructions.ts:125–129](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/orchestrationInstructions.ts#L125-L129) · SHA-256 `43871f0c94a0e399beb9ae7886ec834ae1370954e2bab0d613fbb85492fb8e84`

```typescript
function prependT3OrchestrationInstructions(prompt: string, instructions: string): string {
  return `<t3_code_orchestration_instructions>${instructions.trim()}</t3_code_orchestration_instructions>\n\n<user_request>\n${prompt}\n</user_request>`;
}

/** For providers whose instructions ride on the prompt, so a compacted conversation loses them. */
```

## t3OrchestrationPrompt

Complete upstream declaration, including template text and assembly conditions. The three orchestration sections are retained together in their declared order.

**When:** T3 MCP is available; the adapter selects system, application developer context or a user-prompt prepend. See delivery records.

[packages/provider-core/src/server/orchestrationInstructions.ts:130–153](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/orchestrationInstructions.ts#L130-L153) · SHA-256 `8c34d4bb8e4460b1ef64a9b283e76a6b20bac66d4ac05998501c2598408678ed`

```typescript
export function t3OrchestrationPrompt(input: {
  readonly prompt: string;
  readonly hasT3Mcp: boolean;
  readonly hasDeviceTools: boolean;
  readonly orchestrationDelivered: boolean;
  readonly deviceInstructionsDelivered: boolean;
  /** Guidance for this provider's own tools, sent until `providerInstructionsDelivered`. */
  readonly providerInstructions?: string;
  readonly providerInstructionsDelivered?: boolean;
}): string {
  if (!input.hasT3Mcp) return input.prompt;
  const instructions = [
    !input.orchestrationDelivered
      ? orchestrationInstructions(input.hasDeviceTools)
      : input.hasDeviceTools && !input.deviceInstructionsDelivered
        ? T3_CODE_DEVICE_TOOL_INSTRUCTIONS
        : undefined,
    input.providerInstructionsDelivered === true ? undefined : input.providerInstructions,
  ].flatMap((part) => (part === undefined ? [] : [part.trim()]));
  return instructions.length === 0
    ? input.prompt
    : prependT3OrchestrationInstructions(input.prompt, instructions.join("\n\n"));
}

```

## t3OrchestrationSystemPrompt

Complete upstream declaration, including template text and assembly conditions. The three orchestration sections are retained together in their declared order.

**When:** T3 MCP is available; the adapter selects system, application developer context or a user-prompt prepend. See delivery records.

[packages/provider-core/src/server/orchestrationInstructions.ts:154–159](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/orchestrationInstructions.ts#L154-L159) · SHA-256 `3451b2de08ac5ca3f743171dfaf151cab4012bd85fe16532325fb262b60353d7`

```typescript
export function t3OrchestrationSystemPrompt(
  hasT3Mcp: boolean,
  hasDeviceTools: boolean,
): string | undefined {
  return hasT3Mcp ? orchestrationInstructions(hasDeviceTools) : undefined;
}
```
