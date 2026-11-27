# T3 Code Runtime and interaction modes

Release v0.1.14-nightly.20261127.5345, commit `4c72563d949f4aa022c7b10e5c2fea3464e17a9d`. Pinned public source evidence, not observed model delivery. Runtime settings and tool capabilities control activation. Templates retain upstream substitutions; no local values or private sessions are inputs.

## T3 CODE ACP DEFERRED PROXY INSTRUCTIONS

Complete upstream declaration, including template text and assembly conditions. The three orchestration sections are retained together in their declared order.

**When:** ACP first prompt or interaction/tool-state change. Slash commands bypass injection; unchanged state does not resend text.

[packages/provider-core/src/server/orchestrationInstructions.ts:63–67](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/orchestrationInstructions.ts#L63-L67) · SHA-256 `a4b3cfe9931d19400ec863e13e2078df946a2964ab8925f39c30d6eb7c1d186c`

```typescript
const T3_CODE_ACP_DEFERRED_PROXY_INSTRUCTIONS =
  "Deferred T3 tools: only core orchestration tools, `tool_search`, and `tool_call` are declared directly. For any T3 tool not declared directly (including `delegate_task` if omitted, or optional tools like `preview_*`, `device_*`, `html_preview`, `html_render`, `t3_thread_*`, `t3_project_*`, `t3_worktree_*`, pull requests, `schedule_task`, `request_secret`, etc.), call `tool_search` to get its schema and `tool_call({ name, arguments })` to run it.";

// ACP only: some ACP agents accept the injected MCP server but never expose
// its tools, so they need the terminal transport other harnesses never use.
```

## T3 CODE ACP MCP FALLBACK INSTRUCTIONS

Complete upstream declaration, including template text and assembly conditions. The three orchestration sections are retained together in their declared order.

**When:** ACP first prompt or interaction/tool-state change. Slash commands bypass injection; unchanged state does not resend text.

[packages/provider-core/src/server/orchestrationInstructions.ts:68–69](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/orchestrationInstructions.ts#L68-L69) · SHA-256 `8ea4ddc68ba091d5deeb1b4f45b44ec40295fbfbe9b75f7ff95e8c1b85136b38`

```typescript
const T3_CODE_ACP_MCP_FALLBACK_INSTRUCTIONS = `ACP fallback: if the T3 tools are absent and \`T3_ACP_MCP_NODE\` is present, call them through the terminal: \`ELECTRON_RUN_AS_NODE=1 "$T3_ACP_MCP_NODE" \${T3_ACP_MCP_ENTRYPOINT:+"$T3_ACP_MCP_ENTRYPOINT"} acp-mcp-call orchestrator_capabilities '{}'\` (\`T3_ACP_MCP_ENTRYPOINT\` is unset for a standalone executable). Delegate with \`acp-mcp-call delegate_task '{"task":"...","target":{"providerInstanceId":"...","model":"..."},"mode":"async","clientRequestId":"..."}'\`. On Windows, run \`T3_ACP_MCP_CALL\` instead and pipe the JSON to stdin, as in PowerShell \`'{}' | & $env:T3_ACP_MCP_CALL orchestrator_capabilities -\`, writing non-ASCII characters as \`\\uXXXX\` escapes.`;

```

## T3 CODE ACP DEFAULT MODE INSTRUCTIONS

Complete upstream declaration, including template text and assembly conditions. The three orchestration sections are retained together in their declared order.

**When:** ACP first prompt or interaction/tool-state change. Slash commands bypass injection; unchanged state does not resend text.

[packages/provider-core/src/server/orchestrationInstructions.ts:70–73](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/orchestrationInstructions.ts#L70-L73) · SHA-256 `aa29adea993fe2c5a9fabdb598c9df661dec6faac8270f6aefe407c20f494434`

```typescript
const T3_CODE_ACP_DEFAULT_MODE_INSTRUCTIONS = `## T3 Code interaction mode: Default

Prefer making reasonable assumptions and carrying out the user's request. Ask a concise question only when a missing user decision would materially change the result. Treat this mode as active until T3 Code supplies a different interaction-mode instruction.`;

```

## T3 CODE ACP PLAN MODE INSTRUCTIONS

Complete upstream declaration, including template text and assembly conditions. The three orchestration sections are retained together in their declared order.

**When:** ACP first prompt or interaction/tool-state change. Slash commands bypass injection; unchanged state does not resend text.

[packages/provider-core/src/server/orchestrationInstructions.ts:74–77](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/orchestrationInstructions.ts#L74-L77) · SHA-256 `cdd716e8e93e5664d67665a2534a4b2beecc25e8029fc122aebd57c92dedac6e`

```typescript
const T3_CODE_ACP_PLAN_MODE_INSTRUCTIONS = `## T3 Code interaction mode: Plan

Investigate with read-only actions and do not edit files or otherwise execute the implementation. Resolve discoverable facts before asking questions. When the requirements are decision complete, return a concrete implementation plan and do not start implementing it. Treat this mode as active until T3 Code supplies a different interaction-mode instruction.`;

```

## t3AcpPromptWithInstructions

Complete upstream declaration, including template text and assembly conditions. The three orchestration sections are retained together in their declared order.

**When:** ACP first prompt or interaction/tool-state change. Slash commands bypass injection; unchanged state does not resend text.

[packages/provider-core/src/server/orchestrationInstructions.ts:86–119](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/orchestrationInstructions.ts#L86-L119) · SHA-256 `dd92cbf10b8aab52093e97e2206c8ec5acd8a41296c0dfa1d538b5aeff88c249`

```typescript
export function t3AcpPromptWithInstructions(input: {
  readonly prompt: string;
  readonly state: T3AcpInstructionState;
  readonly previousState?: T3AcpInstructionState;
}): string {
  // Native slash commands must remain at the start of the prompt.
  if (input.prompt.trimStart().startsWith("/")) return input.prompt;
  if (
    input.previousState?.interactionMode === input.state.interactionMode &&
    input.previousState.hasT3Mcp === input.state.hasT3Mcp &&
    input.previousState.hasDeviceTools === input.state.hasDeviceTools &&
    input.previousState.toolExposure === input.state.toolExposure
  ) {
    return input.prompt;
  }
  const instructions = [
    input.state.interactionMode === "plan"
      ? T3_CODE_ACP_PLAN_MODE_INSTRUCTIONS
      : T3_CODE_ACP_DEFAULT_MODE_INSTRUCTIONS,
    ...(input.state.hasT3Mcp
      ? [
          T3_CODE_BROWSER_TOOL_INSTRUCTIONS.trim(),
          ...(input.state.hasDeviceTools ? [T3_CODE_DEVICE_TOOL_INSTRUCTIONS] : []),
          T3_CODE_ORCHESTRATION_INSTRUCTIONS.trim(),
          ...(input.state.toolExposure === "deferred-proxy"
            ? [T3_CODE_ACP_DEFERRED_PROXY_INSTRUCTIONS]
            : []),
          T3_CODE_ACP_MCP_FALLBACK_INSTRUCTIONS,
        ]
      : []),
  ];
  return `<t3_code_instructions>\n${instructions.join("\n\n")}\n</t3_code_instructions>\n\n<user_request>\n${input.prompt}\n</user_request>`;
}

```

## Runtime: AGENT_FEEDBACK_INSTRUCTIONS

Exact runtime template and source; substitutions are not expanded from this machine.

**When:** Provider assembles runtime identity and PR-linking instructions; model and effort are omitted when managed dynamically by the harness.

[packages/provider-core/src/server/runtimeInstructions.ts:6–12](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/runtimeInstructions.ts#L6-L12) · SHA-256 `835e895b234e4dfd6fd1912efd4072b2cc90f8fa4a03857d9089749a8fae524f`

```typescript
export const AGENT_FEEDBACK_INSTRUCTIONS = {
  off: "",
  "on-request": "Use `t3_feedback` only when the user asks you to send T3 feedback.",
  auto: "`t3_feedback` reports are wanted and cheap. Send one, then continue, when a T3 tool or `t3` command fails or gives a wrong result, the user corrects how you use T3 Code, or a T3 capability you looked for is missing. Once per problem; also when the user asks. Only about T3 Code, never the user's code or other tools.",
} satisfies Record<AgentFeedbackMode, string>;

/** Session-invariant; harnesses with a native system-prompt append can carry it once per session. */
```

## Runtime: PULL_REQUEST_LINKING_INSTRUCTIONS

Exact runtime template and source; substitutions are not expanded from this machine.

**When:** Provider assembles runtime identity and PR-linking instructions; model and effort are omitted when managed dynamically by the harness.

[packages/provider-core/src/server/runtimeInstructions.ts:13–18](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/runtimeInstructions.ts#L13-L18) · SHA-256 `acccf9ddbe0046c6efde3aedf8a3745a0bba1d5cb04a0ec805774b70ebb3f472`

```typescript
export const PULL_REQUEST_LINKING_INSTRUCTIONS = `<pull_request_linking>
Link each PR you create, take over, or push to: link_pull_request, or link_pull_requests for several, full URL, every stack layer, as your next call. Host tools don't link for you. If linking fails, say so. Skip PRs you only read or review and PRs named only as background. Call watch_pull_request when asked to monitor or babysit, or when work you were asked to do, such as a merge, still waits on checks or reviews, even after an earlier unwatch. Finish any needed branch update and push first, then watch and end your turn. Otherwise act now or hand back. Delegated children never watch, even if the brief says babysit. After PR work, a child's last line is: PR <full URL>, head <SHA>, checks and reviews <state>. Links and watches persist across pushes. For PR waits, no sleep, loops, gh --watch, Monitor or ScheduleWakeup. Before handback, call unwatch_pull_request on any PR you watch. When pull_request_* tools are listed, use them, not gh or cafe, to read, list, open, edit, review, reply on, close, or merge PRs, and ci_logs and ci_rerun for their checks. pull_request_create links for you.
If available, call link_issue for each issue you take on or file, even via CLI; skip issues you only read.
</pull_request_linking>`;

/** Omit model and effort when the harness manages them dynamically. */
```

## Runtime: buildRuntimeInstructions

Exact runtime template and source; substitutions are not expanded from this machine.

**When:** Provider assembles runtime identity and PR-linking instructions; model and effort are omitted when managed dynamically by the harness.

[packages/provider-core/src/server/runtimeInstructions.ts:19–49](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/runtimeInstructions.ts#L19-L49) · SHA-256 `0453680638bc75901932e18f901658f29a5a56f07c1f07352a7068e656c7d622`

```typescript
export function buildRuntimeInstructions(runtime: {
  readonly harness: string;
  readonly agentFeedback?: AgentFeedbackMode;
  readonly model?: string | undefined;
  readonly modelName?: string | undefined;
  readonly reasoningEffort?: string | undefined;
  /** False when the session's system prompt already carries the linking instructions. */
  readonly pullRequestLinking?: boolean;
  /** Adds the folder list of a multi-folder thread. */
  readonly runtimePolicy?: Pick<ProviderAdapterV2RuntimePolicy, "cwd" | "workspace"> | undefined;
}): string {
  const harness = toSingleLine(runtime.harness);
  const model = toSingleLine(runtime.model ?? "");
  const modelName = toSingleLine(runtime.modelName ?? "");
  const effort = toSingleLine(runtime.reasoningEffort ?? "");
  const modelLabel =
    modelName && modelName !== model ? `${modelName} (model slug: ${model})` : model;
  const modelInfo = model && model !== "auto" && model !== "default" ? `, as ${modelLabel}` : "";
  const effortInfo = effort ? ` with ${effort} reasoning effort` : "";
  const runtimeInfo = `<runtime_info>In case you're asked: you are running in T3 Code through the ${harness} harness${modelInfo}${effortInfo}. No need to mention this otherwise. You can embed images, video, and audio using Markdown image syntax with absolute file paths. Link every other file you cite or produce by its absolute path, as in [http.ts:42](/abs/path/http.ts:42), so the user can open it in T3 Code's files viewer.</runtime_info>`;
  const feedbackLine = AGENT_FEEDBACK_INSTRUCTIONS[runtime.agentFeedback ?? "off"];
  const feedback = feedbackLine ? `\n${feedbackLine}` : "";
  const workspace =
    runtime.runtimePolicy === undefined ? "" : buildWorkspaceInstructions(runtime.runtimePolicy);
  const linked =
    runtime.pullRequestLinking === false
      ? runtimeInfo
      : `${runtimeInfo}\n\n${PULL_REQUEST_LINKING_INSTRUCTIONS}`;
  return [linked + feedback, ...(workspace === "" ? [] : [workspace])].join("\n\n");
}

```

## Runtime: toSingleLine

Exact runtime template and source; substitutions are not expanded from this machine.

**When:** Provider assembles runtime identity and PR-linking instructions; model and effort are omitted when managed dynamically by the harness.

[packages/provider-core/src/server/runtimeInstructions.ts:50–54](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/runtimeInstructions.ts#L50-L54) · SHA-256 `95f5df9e21578763c2ce5d47c50b67966bca419b6886c3ccd6ca9fb2b952dc41`

```typescript
function toSingleLine(value: string): string {
  return value.replaceAll(/\s+/g, " ").trim();
}

// Codex truncates context entries over 4,000 bytes, and this block is sent as its own entry.
```

## Runtime: WORKSPACE_INSTRUCTIONS_MAX_BYTES

Exact runtime template and source; substitutions are not expanded from this machine.

**When:** Provider assembles runtime identity and PR-linking instructions; model and effort are omitted when managed dynamically by the harness.

[packages/provider-core/src/server/runtimeInstructions.ts:55–55](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/runtimeInstructions.ts#L55-L55) · SHA-256 `ddfafb61539e582ca4ff8f68f6bc31a43504fcb9ca66be6fea7b0d47971555ce`

```typescript
const WORKSPACE_INSTRUCTIONS_MAX_BYTES = 3_600;
```

## Runtime: FOLDER_NAME_MAX_LENGTH

Exact runtime template and source; substitutions are not expanded from this machine.

**When:** Provider assembles runtime identity and PR-linking instructions; model and effort are omitted when managed dynamically by the harness.

[packages/provider-core/src/server/runtimeInstructions.ts:56–57](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/runtimeInstructions.ts#L56-L57) · SHA-256 `fbae76760aafc9deb203c1e4e137835372310cdaad99fe316c0798cdc0daa249`

```typescript
const FOLDER_NAME_MAX_LENGTH = 64;
// Control characters and Unicode line separators would let a name or path add lines.
```

## Runtime: LINE_BREAKING

Exact runtime template and source; substitutions are not expanded from this machine.

**When:** Provider assembles runtime identity and PR-linking instructions; model and effort are omitted when managed dynamically by the harness.

[packages/provider-core/src/server/runtimeInstructions.ts:58–58](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/runtimeInstructions.ts#L58-L58) · SHA-256 `70ac0d1d93e7106f3729f174a47a41f6f18418f940b8d848c5e711006cad528b`

```typescript
const LINE_BREAKING = /[\p{Cc}\p{Zl}\p{Zp}]/gu;
```

## Runtime: textEncoder

Exact runtime template and source; substitutions are not expanded from this machine.

**When:** Provider assembles runtime identity and PR-linking instructions; model and effort are omitted when managed dynamically by the harness.

[packages/provider-core/src/server/runtimeInstructions.ts:59–60](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/runtimeInstructions.ts#L59-L60) · SHA-256 `1a85d1c79c60c4d99dba7e7a9e2c2bce0ec74b6cf440e93d01ed58e6c11301e4`

```typescript
const textEncoder = new TextEncoder();

```

## Runtime: byteLength

Exact runtime template and source; substitutions are not expanded from this machine.

**When:** Provider assembles runtime identity and PR-linking instructions; model and effort are omitted when managed dynamically by the harness.

[packages/provider-core/src/server/runtimeInstructions.ts:61–63](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/runtimeInstructions.ts#L61-L63) · SHA-256 `75956487c473fb9b528fb537277e3dc784e2e4c5ffed5d7be0acb23debdf080e`

```typescript
const byteLength = (value: string) => textEncoder.encode(value).length;

/** Names come from users and disk; keep each one a short label that cannot close the block. */
```

## Runtime: folderLabel

Exact runtime template and source; substitutions are not expanded from this machine.

**When:** Provider assembles runtime identity and PR-linking instructions; model and effort are omitted when managed dynamically by the harness.

[packages/provider-core/src/server/runtimeInstructions.ts:64–73](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/runtimeInstructions.ts#L64-L73) · SHA-256 `8af01d766e461c66bac4093139e4c8dcb51b84a9ecab5982268aaa1a2a3095e7`

```typescript
function folderLabel(name: string): string {
  const label = Array.from(
    name.replaceAll(LINE_BREAKING, " ").replaceAll(/[<>`]/g, " ").replaceAll(/\s+/g, " ").trim(),
  );
  if (label.length === 0) return "folder";
  return label.length > FOLDER_NAME_MAX_LENGTH
    ? `${label.slice(0, FOLDER_NAME_MAX_LENGTH - 1).join("")}…`
    : label.join("");
}

```

## Runtime: folderPath

Exact runtime template and source; substitutions are not expanded from this machine.

**When:** Provider assembles runtime identity and PR-linking instructions; model and effort are omitted when managed dynamically by the harness.

[packages/provider-core/src/server/runtimeInstructions.ts:74–77](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/runtimeInstructions.ts#L74-L77) · SHA-256 `725090ecea7c5de49d32ed85ecca1c5e9df46919c16282cddee53aece5143807`

```typescript
const folderPath = (value: string) =>
  value.replaceAll(LINE_BREAKING, "?").replaceAll("<", "‹").replaceAll(">", "›");

/** Lists a multi-folder thread's folders. Empty for single-folder threads, so their text is unchanged. */
```

## Runtime: buildWorkspaceInstructions

Exact runtime template and source; substitutions are not expanded from this machine.

**When:** Provider assembles runtime identity and PR-linking instructions; model and effort are omitted when managed dynamically by the harness.

[packages/provider-core/src/server/runtimeInstructions.ts:78–107](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/runtimeInstructions.ts#L78-L107) · SHA-256 `a5a72e2704e44bfa99c9434de4b21d89253bedfebd0df7aec08f206e5c55fd7c`

```typescript
export function buildWorkspaceInstructions(
  runtimePolicy: Pick<ProviderAdapterV2RuntimePolicy, "cwd" | "workspace">,
): string {
  const workspace = runtimePolicy.workspace;
  if (workspace === undefined || workspace.folders.length === 0) return "";
  const head = [
    "<workspace_folders>",
    "This project spans several folders. Each Git repository has its own history and branches: run Git commands inside the repository you change, and commit each one separately.",
    ...(runtimePolicy.cwd === null
      ? []
      : [`- Your working directory: ${folderPath(runtimePolicy.cwd)}`]),
  ];
  const tail = ["</workspace_folders>"];
  const entries = workspace.folders.map(
    (folder) =>
      `- ${folderLabel(folder.name)} (${folder.isGitRepository ? "Git repository" : "folder"}): ${folderPath(folder.path)}`,
  );
  // Reserve room for the line that counts folders left out.
  let budget = WORKSPACE_INSTRUCTIONS_MAX_BYTES - byteLength([...head, ...tail].join("\n")) - 32;
  const shown: Array<string> = [];
  for (const entry of entries) {
    budget -= byteLength(entry) + 1;
    if (budget < 0) break;
    shown.push(entry);
  }
  const hidden = entries.length - shown.length;
  return [...head, ...shown, ...(hidden > 0 ? [`- Not listed: ${hidden} more`] : []), ...tail].join(
    "\n",
  );
}
```

## Claude Code background-wait rule



**When:** Claude Code query options include T3 MCP servers; appended to the claude_code preset system prompt.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:2556–2564](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L2556-L2564) · SHA-256 `b8e1eafe90572aaaa0a40ff629b8f43c0786cac0fa1354593a29694212750e08`

```typescript
const CLAUDE_BACKGROUND_WAIT_INSTRUCTIONS = `

### Background work you wait on

To wait for a background command or Monitor you started (tests, a build), call \`t3_background_wait\` with its task ID before you end your turn. Do not mark work you leave running, or PRs. T3 MCP tools are deferred: load one with ToolSearch before you call it.
`;

// Claude 5.1+ returns text written before a tool call as a progress update, which the API
// returns only as a summary.
```
