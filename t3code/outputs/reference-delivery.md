# T3 Code Delivery to each provider

Release v0.1.14-nightly.20261127.5345, commit `4c72563d949f4aa022c7b10e5c2fea3464e17a9d`. Pinned public source evidence, not observed model delivery. Runtime settings and tool capabilities control activation. Templates retain upstream substitutions; no local values or private sessions are inputs.

## Claude Code: subagentDeviceInstructions

SDK query options are source evidence; downstream SDK flag serialization is outside this checkout.

**When:** Runtime always appended; orchestration/background wait require MCP; device text and SubagentStart hook additionally require deviceToolsAvailable=true. User append-system-prompt text follows.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:2572–2579](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L2572-L2579) · SHA-256 `755379ed18d17577c6cf2fe01c5cf6075bb4db52056a938de130494e2eb58b88`

```typescript
const subagentDeviceInstructions: HookCallback = () =>
  Promise.resolve({
    hookSpecificOutput: {
      hookEventName: "SubagentStart",
      additionalContext: T3_CODE_DEVICE_TOOL_INSTRUCTIONS_WITH_TOOL_SEARCH,
    },
  });

```

## Claude Code: makeClaudeQueryOptions

SDK query options are source evidence; downstream SDK flag serialization is outside this checkout.

**When:** Runtime always appended; orchestration/background wait require MCP; device text and SubagentStart hook additionally require deviceToolsAvailable=true. User append-system-prompt text follows.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:2580–2803](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L2580-L2803) · SHA-256 `3f678a6ffbd087de0f8a11ca45247a7786ae69a9884baed4c4528eed3d2d018e`

```typescript
export function makeClaudeQueryOptions(input: {
  readonly modelSelection: ModelSelection;
  readonly modelCatalog?: ClaudeModelCatalog;
  readonly nativeThreadId: string;
  readonly title?: string;
  readonly resume: boolean;
  readonly resumeSessionAt?: string;
  readonly cwd: string | null;
  /** The thread's other folders: listed in the system prompt and granted as directories. */
  readonly workspace?: ProviderAdapter.ProviderAdapterV2RuntimePolicy["workspace"];
  readonly attachmentsDir?: string;
  readonly settings?: ClaudeSettings;
  readonly promptSuggestions?: boolean;
  readonly sdkSettings?: string | ClaudeSdkSettings;
  readonly environment?: NodeJS.ProcessEnv;
  readonly mcpServers?: ClaudeQueryOptions["mcpServers"];
  readonly agentFeedback?: AgentFeedbackMode;
  /** The thread's T3 MCP session holds the `device` capability. */
  readonly deviceToolsAvailable?: boolean;
  readonly tools?: ClaudeAgentSdkQueryTools;
  readonly allowedTools?: ReadonlyArray<string>;
  readonly disallowedTools?: ReadonlyArray<string>;
  readonly permissionMode?: PermissionMode;
  readonly canUseTool?: CanUseTool;
  readonly onUserDialog?: ClaudeQueryOptions["onUserDialog"];
  readonly onElicitation?: ClaudeQueryOptions["onElicitation"];
  readonly onStop?: HookCallback;
  readonly supportedDialogKinds?: ClaudeQueryOptions["supportedDialogKinds"];
  readonly allowDangerouslySkipPermissions?: boolean;
  readonly appendSystemPromptFileText?: string;
  // Flag settings, because a user's settings.json env beats the process env in Claude Code.
  readonly toolSearchOverride?: "true";
}): ClaudeAgentSdkQueryOptions {
  const compiledSelection = compileClaudeModelSelection(input.modelSelection, input.modelCatalog);
  const {
    // claudeLaunchArgDirectories reads every --add-dir into additionalDirectories.
    "add-dir": _launchArgAddDir,
    // claudeLaunchArgPluginDirectories reads every --plugin-dir into plugins.
    "plugin-dir": launchArgPluginDir,
    "permission-mode": launchArgPermissionMode,
    "dangerously-skip-permissions": launchArgSkipPermissions,
    "append-system-prompt": launchArgAppendSystemPrompt,
    "append-system-prompt-file": _launchArgAppendSystemPromptFile,
    // The SDK replaces this flag with options.settings, so it arrives read as sdkSettings.
    settings: _launchArgSettings,
    ...extraArgs
  } = input.settings === undefined
    ? {}
    : parseCliArgs(input.settings.launchArgs, claudeLaunchArgParseOptions).flags;
  // Claude Code overwrites its CLI append text with the SDK's initialize
  // appendSystemPrompt, so launch-argument text has to travel in that value.
  // The CLI puts file text before inline text and trims one trailing newline.
  const launchAppendSystemPrompt = [
    input.appendSystemPromptFileText?.replace(/\r?\n$/, ""),
    launchArgAppendSystemPrompt,
  ].filter((text): text is string => typeof text === "string" && text.length > 0);
  const requestThinkingSummaries =
    compiledSelection.settings.alwaysThinkingEnabled !== false &&
    extraArgs["thinking-display"] !== "omitted";
  if (requestThinkingSummaries && extraArgs["thinking-display"] === undefined) {
    extraArgs["thinking-display"] = "summarized";
  }
  const pluginDirectories =
    input.settings === undefined ? [] : claudeLaunchArgPluginDirectories(input.settings.launchArgs);
  // A bare --plugin-dir still reaches Claude, which reports the missing path.
  if (launchArgPluginDir === null) extraArgs["plugin-dir"] = null;
  const threadIdentity: ClaudeAgentSdkThreadIdentity = input.resume
    ? { resume: input.nativeThreadId }
    : { sessionId: input.nativeThreadId };
  const selectedTools = input.tools ?? CLAUDE_CODE_PRESET_TOOLS;
  const selectionSettings =
    Object.keys(compiledSelection.settings).length === 0
      ? undefined
      : (compiledSelection.settings as ClaudeSdkSettings);
  const querySettings =
    selectionSettings === undefined
      ? input.sdkSettings
      : typeof input.sdkSettings === "object" && input.sdkSettings !== null
        ? ({ ...input.sdkSettings, ...selectionSettings } as ClaudeSdkSettings)
        : selectionSettings;
  const autoCompactWindow =
    input.settings?.autoCompactWindow === undefined || input.settings.autoCompactWindow.length === 0
      ? undefined
      : input.settings.autoCompactWindow;
  const compactQuerySettings =
    autoCompactWindow === undefined
      ? querySettings
      : ({
          ...(typeof querySettings === "object" && querySettings !== null ? querySettings : {}),
          autoCompactWindow: Number(autoCompactWindow),
        } as ClaudeSdkSettings);
  // Claude Code expands a bare alias to its own model, so a custom model with an alias's name
  // pins the alias to itself.
  const aliasOverrideEnv =
    compiledSelection.pinnedAlias === undefined
      ? undefined
      : {
          [`ANTHROPIC_DEFAULT_${compiledSelection.pinnedAlias.toUpperCase()}_MODEL`]:
            compiledSelection.pinnedAlias,
        };
  // A settings file path cannot take extra keys, so it goes through unchanged.
  const effectiveQuerySettings =
    (input.toolSearchOverride === undefined &&
      aliasOverrideEnv === undefined &&
      autoCompactWindow === undefined) ||
    typeof compactQuerySettings === "string"
      ? compactQuerySettings
      : ({
          ...compactQuerySettings,
          env: {
            ...compactQuerySettings?.env,
            ...aliasOverrideEnv,
            // Claude Code ranks this env var above the autoCompactWindow setting.
            ...(autoCompactWindow === undefined
              ? {}
              : { CLAUDE_CODE_AUTO_COMPACT_WINDOW: autoCompactWindow }),
            ...(input.toolSearchOverride === undefined
              ? {}
              : { ENABLE_TOOL_SEARCH: input.toolSearchOverride }),
          },
        } as ClaudeSdkSettings);
  const deviceInstructions = input.mcpServers !== undefined && input.deviceToolsAvailable === true;
  const agentFeedback = input.mcpServers === undefined ? "off" : (input.agentFeedback ?? "off");
  const options: ClaudeAgentSdkQueryOptions = {
    model: compiledSelection.apiModelId,
    // T3 names threads; a supplied title skips Claude's redundant naming request.
    ...(input.title === undefined ? {} : { title: input.title }),
    tools: claudeAgentSdkQueryToolsForSdk(selectedTools),
    permissionMode:
      (launchArgPermissionMode as PermissionMode | null | undefined) ??
      (launchArgSkipPermissions === null || launchArgSkipPermissions === "true"
        ? "bypassPermissions"
        : (input.permissionMode ?? "default")),
    includePartialMessages: true,
    promptSuggestions: input.promptSuggestions === true,
    ...(compiledSelection.effort === undefined
      ? {}
      : {
          effort: compiledSelection.effort as NonNullable<ClaudeQueryOptions["effort"]>,
        }),
    ...threadIdentity,
    ...(input.resumeSessionAt === undefined ? {} : { resumeSessionAt: input.resumeSessionAt }),
    ...(input.allowedTools === undefined ? {} : { allowedTools: [...input.allowedTools] }),
    ...(input.disallowedTools === undefined ? {} : { disallowedTools: [...input.disallowedTools] }),
    ...(input.canUseTool === undefined ? {} : { canUseTool: input.canUseTool }),
    ...(input.allowDangerouslySkipPermissions === true
      ? { allowDangerouslySkipPermissions: true }
      : {}),
    ...(requestThinkingSummaries
      ? {
          thinking: { type: "adaptive" as const, display: "summarized" as const },
          settings:
            typeof effectiveQuerySettings === "string"
              ? effectiveQuerySettings
              : {
                  ...effectiveQuerySettings,
                  showThinkingSummaries: true,
                },
        }
      : effectiveQuerySettings === undefined
        ? {}
        : { settings: effectiveQuerySettings }),
    ...(input.onUserDialog === undefined ? {} : { onUserDialog: input.onUserDialog }),
    ...(input.onElicitation === undefined ? {} : { onElicitation: input.onElicitation }),
    ...(input.supportedDialogKinds === undefined
      ? {}
      : { supportedDialogKinds: input.supportedDialogKinds }),
    ...(input.settings?.binaryPath
      ? { pathToClaudeCodeExecutable: input.settings.binaryPath }
      : {}),
    ...(input.environment === undefined ? {} : { env: input.environment }),
    ...(input.mcpServers === undefined ? {} : { mcpServers: input.mcpServers }),
    systemPrompt: {
      type: "preset" as const,
      preset: "claude_code" as const,
      append: [
        buildRuntimeInstructions({
          harness: "Claude Code",
          agentFeedback,
          runtimePolicy: { cwd: input.cwd, workspace: input.workspace },
        }) +
          (input.mcpServers === undefined
            ? ""
            : T3_CODE_ORCHESTRATION_INSTRUCTIONS +
              CLAUDE_BACKGROUND_WAIT_INSTRUCTIONS +
              CLAUDE_SEND_TO_USER_INSTRUCTIONS +
              (deviceInstructions
                ? `\n${T3_CODE_DEVICE_TOOL_INSTRUCTIONS_WITH_TOOL_SEARCH}\n`
                : "")),
        ...launchAppendSystemPrompt,
      ].join("\n\n"),
    },
    ...(deviceInstructions || input.onStop !== undefined
      ? {
          hooks: {
            ...(deviceInstructions
              ? { SubagentStart: [{ hooks: [subagentDeviceInstructions] }] }
              : {}),
            ...(input.onStop === undefined ? {} : { Stop: [{ hooks: [input.onStop] }] }),
          },
        }
      : {}),
    ...(pluginDirectories.length === 0
      ? {}
      : { plugins: pluginDirectories.map((path) => ({ type: "local" as const, path })) }),
    ...(Object.keys(extraArgs).length === 0 ? {} : { extraArgs }),
  };
  const additionalDirectories = [
    ...(input.cwd === null ? [] : [input.cwd]),
    ...(input.workspace?.extraRoots ?? []),
    ...(input.attachmentsDir === undefined ? [] : [input.attachmentsDir]),
    ...claudeLaunchArgDirectories(input.settings?.launchArgs),
  ];
  const withDirectories =
    additionalDirectories.length === 0 ? options : { ...options, additionalDirectories };
  return input.cwd === null ? withDirectories : { ...withDirectories, cwd: input.cwd };
}

/**
 * Checks the append launch arguments the way the Claude CLI would and reads the
 * file (leading ~ expanded) relative to the thread's cwd. makeClaudeQueryOptions
 * folds these flags out of extraArgs, so a value the CLI would have rejected has
 * to be rejected here or it silently disappears.
 */
```

## Codex/ChatGPT application developer context

Kept outside collaboration mode because model-catalog mode text can override client developer_instructions.

**When:** One numbered application context value per orchestration section, plus runtime and available browser/device guidance. Each value must fit the 4,000-byte cap.

[apps/server/src/provider/CodexDeveloperInstructions.ts:1–62](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/CodexDeveloperInstructions.ts#L1-L62) · SHA-256 `ca3fc591970b383e7c01b4213747dcac6d9595d8d8ab3f3d2b4835b331893aef`

```typescript
import type { AgentFeedbackMode } from "@t3tools/contracts";
import type { V2TurnStartParams__AdditionalContextEntry } from "effect-codex-app-server/schema";
import { buildRuntimeInstructions } from "@t3tools/provider-core/server/runtimeInstructions";

import {
  T3_CODE_BROWSER_TOOL_INSTRUCTIONS,
  T3_CODE_DEVICE_TOOL_INSTRUCTIONS,
  t3CodeOrchestrationSections,
} from "@t3tools/provider-core/server/orchestrationInstructions";

/** Codex silently truncates additionalContext values over 1,000 tokens, counted as UTF-8 bytes / 4. */
export const CODEX_ADDITIONAL_CONTEXT_VALUE_MAX_BYTES = 4_000;

export interface T3CodeToolAvailability {
  readonly browser: boolean;
  readonly device: boolean;
  readonly nativeSubagents?: boolean;
}

const normalizeAvailability = (
  availability: boolean | T3CodeToolAvailability,
): T3CodeToolAvailability =>
  typeof availability === "boolean" ? { browser: availability, device: false } : availability;

/** Instructions for unavailable tools would steer the model away from its remaining automation. */
const toolInstructions = (tools: T3CodeToolAvailability): string =>
  [
    tools.browser ? T3_CODE_BROWSER_TOOL_INSTRUCTIONS : "",
    tools.device ? T3_CODE_DEVICE_TOOL_INSTRUCTIONS : "",
  ]
    .filter(Boolean)
    .join("\n\n");

export interface CodexRuntimeInfo {
  readonly agentFeedback?: AgentFeedbackMode;
  readonly model: string;
  readonly modelName?: string | undefined;
  readonly reasoningEffort?: string | undefined;
}

/** Keep this outside collaboration mode; model-catalog mode text overrides client developer_instructions. */
export function buildCodexAdditionalContext(
  runtime: CodexRuntimeInfo,
  toolsAvailable: boolean | T3CodeToolAvailability = true,
): Record<string, V2TurnStartParams__AdditionalContextEntry> {
  const availability = normalizeAvailability(toolsAvailable);
  const tools = toolInstructions(availability);
  // Split values to fit per-entry caps; number keys because Codex emits them in key order.
  return {
    ...Object.fromEntries(
      t3CodeOrchestrationSections(availability.nativeSubagents).map((section, index) => [
        `t3_code_orchestration_${String(index + 1).padStart(2, "0")}`,
        { kind: "application" as const, value: section },
      ]),
    ),
    t3_code_runtime: {
      kind: "application",
      value: buildRuntimeInstructions({ harness: "Codex", ...runtime }),
    },
    ...(tools ? { t3_code_tools: { kind: "application", value: tools } } : {}),
  };
}
```

## Pi: MCP extension source

Complete generated extension source, retaining all nested template substitutions.

**When:** Pi loads the T3 MCP extension; the extension constructs instructions and tool bridge from the per-launch MCP session.

[packages/provider-pi/src/server/mcpExtensionSource.ts:1–569](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-pi/src/server/mcpExtensionSource.ts#L1-L569) · SHA-256 `fe7b681dd4d689ce67b682188984332f486c04af852fcb3ef1537f11a172e954`

```typescript
// No T3 imports inside the string; resolve Pi and typebox from the user's Pi install.
import { T3_CODE_ORCHESTRATION_INSTRUCTIONS } from "@t3tools/provider-core/server/orchestrationInstructions";
import { PULL_REQUEST_LINKING_INSTRUCTIONS } from "@t3tools/provider-core/server/runtimeInstructions";

export const PI_T3_MCP_EXTENSION_FILENAME = "pi-t3-mcp-extension.ts";

export const T3_MCP_URL_ENV = "T3_MCP_URL";
export const T3_MCP_BEARER_ENV = "T3_MCP_BEARER_TOKEN";
export const T3_PI_RUNTIME_MODE_ENV = "T3_PI_RUNTIME_MODE";
export const T3_PI_MCP_EXTENSION_PATH_ENV = "T3_PI_MCP_EXTENSION_PATH";
export const PI_T3_SERVICE_TIER_COMMAND = "t3-service-tier";

// These tools trigger file-change approvals, bypassed by Auto-accept edits.
export const PI_FILE_CHANGE_TOOLS = ["edit", "write"] as const;

export const PI_T3_MCP_EXTENSION_SOURCE = `\
import { stripFrontmatter, type ExtensionAPI, type ExtensionContext } from "@earendil-works/pi-coding-agent";
import * as NodeCrypto from "node:crypto";
import * as NodeFSP from "node:fs/promises";
import * as NodePath from "node:path";
import { Type } from "typebox";

const URL_ENV = ${JSON.stringify(T3_MCP_URL_ENV)};
const TOKEN_ENV = ${JSON.stringify(T3_MCP_BEARER_ENV)};
const RUNTIME_MODE_ENV = ${JSON.stringify(T3_PI_RUNTIME_MODE_ENV)};
const EXTENSION_PATH_ENV = ${JSON.stringify(T3_PI_MCP_EXTENSION_PATH_ENV)};
const ORCHESTRATION_INSTRUCTIONS = ${JSON.stringify(T3_CODE_ORCHESTRATION_INSTRUCTIONS.trim())};
const PULL_REQUEST_LINKING_INSTRUCTIONS = ${JSON.stringify(PULL_REQUEST_LINKING_INSTRUCTIONS)};
const SERVICE_TIER_COMMAND = ${JSON.stringify(PI_T3_SERVICE_TIER_COMMAND)};
const PROTOCOL = "2025-06-18";
const READ_ONLY_TOOLS = new Set(["read", "grep", "find", "ls"]);
const FILE_CHANGE_TOOLS = new Set(${JSON.stringify(PI_FILE_CHANGE_TOOLS)});

type RuntimeMode = "approval-required" | "auto-accept-edits" | "auto" | "full-access";

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

type JsonRpcResponse = {
  readonly id?: number | string;
  readonly result?: JsonValue;
  readonly error?: { readonly message?: string };
};

type McpTool = {
  readonly name: string;
  readonly description?: string;
  readonly inputSchema?: Record<string, unknown>;
  readonly annotations?: { readonly readOnlyHint?: boolean };
  readonly outputSchema?: Record<string, unknown>;
};

function env(name: string): string | undefined {
  const value = process.env[name];
  return value && value.length > 0 ? value : undefined;
}

function runtimeMode(): RuntimeMode {
  const value = env(RUNTIME_MODE_ENV);
  return value === "approval-required" ||
    value === "auto-accept-edits" ||
    value === "auto" ||
    value === "full-access"
    ? value
    : "full-access";
}

// T3 keys "Always allow this session" on this text, so a cut summary ends with the
// full input's hash: calls that differ only past the cut get separate grants.
function toolInputSummary(input: unknown): string {
  let text: string;
  try {
    text = JSON.stringify(input, null, 2) ?? String(input);
  } catch {
    text = String(input);
  }
  if (text.length <= 4_000) return text;
  const hash = NodeCrypto.createHash("sha256").update(text, "utf16le").digest("hex");
  return text.slice(0, 4_000) + "\\n... " + (text.length - 4_000) +
    " more characters not shown (sha256 " + hash + ")";
}

function parseSseOrJson(body: string, contentType: string): JsonRpcResponse {
  if (contentType.includes("text/event-stream")) {
    for (const line of body.split("\\n")) {
      const trimmed = line.startsWith("data:") ? line.slice(5).trim() : "";
      if (trimmed.length === 0) continue;
      const parsed = JSON.parse(trimmed) as JsonRpcResponse;
      if (parsed.id !== undefined || parsed.result !== undefined || parsed.error !== undefined) {
        return parsed;
      }
    }
    throw new Error("MCP SSE response had no JSON-RPC payload.");
  }
  return JSON.parse(body) as JsonRpcResponse;
}

function jsonSchemaToTypebox(schema: Record<string, unknown> | undefined) {
  const unsafe = (Type as { Unsafe?: (value: unknown) => unknown }).Unsafe;
  if (typeof unsafe === "function" && schema !== undefined) {
    // Zero-argument MCP tools may omit "properties", which some OpenAI-compatible
    // servers reject. Declare it, as Pi does for its own MCP tools.
    return unsafe({
      ...schema,
      type: schema.type ?? "object",
      ...(schema.properties === undefined ? { properties: {} } : {}),
    });
  }
  return Type.Object({}, { additionalProperties: true });
}

type ModelContent =
  | { type: "text"; text: string }
  | { type: "image"; data: string; mimeType: string };

function mcpModelContent(result: unknown): ModelContent[] {
  if (result === null || result === undefined) return [];
  if (typeof result !== "object") return [{ type: "text", text: String(result) }];
  const record = result as {
    readonly content?: ReadonlyArray<{
      readonly type?: string;
      readonly text?: string;
      readonly data?: string;
      readonly mimeType?: string;
    }>;
    readonly structuredContent?: unknown;
  };
  const content: ModelContent[] = [];
  if (Array.isArray(record.content)) {
    for (const part of record.content) {
      if (part?.type === "text" && typeof part.text === "string") {
        content.push({ type: "text", text: part.text });
      } else if (part?.type === "image" && typeof part.data === "string" && typeof part.mimeType === "string") {
        content.push({ type: "image", data: part.data, mimeType: part.mimeType });
      }
    }
  }
  // Structured output belongs to scripts. Only use it as model text when
  // the server supplied no model-facing blocks, matching Pi's native MCP tools.
  if (content.length === 0) {
    content.push({ type: "text", text: JSON.stringify(record.structuredContent ?? result) });
  }
  return content;
}

function mcpScriptResult(result: JsonValue | undefined) {
  if (typeof result !== "object" || result === null || Array.isArray(result)) return result;
  const { _meta: _ignored, ...scriptResult } = result;
  return scriptResult;
}

function mcpOutputSchema(tool: McpTool) {
  return jsonSchemaToTypebox({
    type: "object",
    properties: {
      content: { type: "array", items: { type: "object" } },
      ...(tool.outputSchema === undefined ? {} : { structuredContent: tool.outputSchema }),
      isError: { type: "boolean" },
      _meta: { type: "object" },
    },
    required: ["content"],
  });
}

function isMcpToolError(result: unknown): boolean {
  return (
    typeof result === "object" &&
    result !== null &&
    "isError" in result &&
    result.isError === true
  );
}

function createMcpClient(endpoint: string, token: string) {
  let nextId = 1;
  let sessionId: string | undefined;

  const headers = (): Record<string, string> => {
    const next: Record<string, string> = {
      accept: "application/json, text/event-stream",
      authorization: token.startsWith("Bearer ") ? token : \`Bearer \${token}\`,
      "content-type": "application/json",
      // Effect's HTTP MCP rejects post-initialize requests without this
      // (400). The worktree client in McpHttpServer tests sends the same
      // header; initialize itself does not require it.
      "mcp-protocol-version": PROTOCOL,
    };
    if (sessionId !== undefined) next["mcp-session-id"] = sessionId;
    return next;
  };

  const request = async (method: string, params?: unknown, signal?: AbortSignal) => {
    const id = nextId++;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
      signal,
    });
    const nextSession = response.headers.get("mcp-session-id");
    if (nextSession) sessionId = nextSession;
    const body = await response.text();
    if (!response.ok) {
      throw new Error(\`MCP \${method} failed (\${response.status}): \${body.slice(0, 400)}\`);
    }
    if (body.length === 0) return undefined;
    const parsed = parseSseOrJson(body, response.headers.get("content-type") ?? "");
    if (parsed.error) {
      throw new Error(parsed.error.message ?? \`MCP \${method} returned an error\`);
    }
    return parsed.result;
  };

  const notify = async (method: string, params?: unknown, signal?: AbortSignal) => {
    await fetch(endpoint, {
      method: "POST",
      headers: headers(),
      body: JSON.stringify({ jsonrpc: "2.0", method, params }),
      signal,
    });
  };

  return {
    async connect(signal?: AbortSignal) {
      await request(
        "initialize",
        {
          protocolVersion: PROTOCOL,
          capabilities: {},
          clientInfo: { name: "t3-pi-mcp", version: "1.0.0" },
        },
        signal,
      );
      await notify("notifications/initialized", {}, signal).catch(() => undefined);
    },
    async listTools(signal?: AbortSignal) {
      const tools: McpTool[] = [];
      let cursor: string | undefined;
      do {
        const result = (await request(
          "tools/list",
          cursor === undefined ? {} : { cursor },
          signal,
        )) as { tools?: McpTool[]; nextCursor?: string } | undefined;
        tools.push(...(result?.tools ?? []));
        cursor = result?.nextCursor;
      } while (cursor);
      return tools;
    },
    async callTool(name: string, args: Record<string, unknown>, signal?: AbortSignal) {
      return request("tools/call", { name, arguments: args }, signal);
    },
  };
}

export default async function t3McpExtension(pi: ExtensionAPI) {
  // RPC has no trust prompt, so Pi skips an untrusted folder's protected resources. Session
  // replacement reruns this factory without project_trust, and T3 drops notices outside a turn,
  // so check each session's first turn. An explicit --no-approve is deliberate and stays quiet.
  let projectTrustChecked = false;
  pi.on("before_agent_start", (_event, ctx) => {
    if (projectTrustChecked) return;
    projectTrustChecked = true;
    if (ctx.isProjectTrusted() || process.argv.some((arg) => arg === "--no-approve" || arg === "-na")) return;
    ctx.ui.notify(
      \`Pi did not load project settings, extensions, skills, prompts, MCP servers or system prompt files for \${ctx.cwd} because the folder is not trusted. To load them, run the configured Pi binary there with the same PI_CODING_AGENT_DIR (if set), trust the folder or its parent with /trust, then start a new thread in that same worktree. To trust every project, add --approve to Pi's launch arguments in T3 Code settings; to keep them off without this notice, add --no-approve.\`,
      "warning",
    );
  });

  // Keep skill chips in the request. Pi expands only one leading /skill:
  // command, so use its own frontmatter loader for every selected chip here.
  pi.on("input", async (event, ctx) => {
    if (!event.text.includes("$")) return;
    const commands = pi.getCommands().filter((command) => command.source === "skill");
    const nativeSkill = /^\\/skill:([^ ]+)(?: |$)/.exec(event.text)?.[1];
    const seen = new Set<string>(nativeSkill === undefined ? [] : [nativeSkill]);
    const blocks: string[] = [];
    for (const match of event.text.matchAll(/(^|\\s)\\$([^\\s]+)(?=\\s|$)/g)) {
      const name = match[2];
      if (name === undefined || seen.has(name)) continue;
      const command = commands.find((candidate) => candidate.name === "skill:" + name);
      if (command === undefined) continue;
      seen.add(name);
      const path = command.sourceInfo.path;
      try {
        const body = stripFrontmatter(await NodeFSP.readFile(path, "utf8")).trim();
        blocks.push(
          \`<skill name="\${name}" location="\${path}">\\nReferences are relative to \${NodePath.dirname(path)}.\\n\\n\${body}\\n</skill>\`,
        );
      } catch {
        ctx.ui.notify(\`Could not load skill \${name} from \${path}.\`, "error");
      }
    }
    if (blocks.length === 0) return;
    return {
      action: "transform",
      text: event.text + "\\n\\n" + blocks.join("\\n\\n"),
      images: event.images,
    };
  });

  // Pi has no service tier setting, so T3 sets one through this command before each turn.
  // Only a tier the active model advertises is sent; Standard sends none.
  let serviceTier: string | undefined;
  pi.registerCommand(SERVICE_TIER_COMMAND, {
    description: "Set the service tier T3 Code sends with provider requests",
    handler: async (args) => {
      serviceTier = args.trim() || undefined;
    },
  });

  pi.on("before_provider_request", (event, ctx) => {
    const payload = event.payload;
    if (typeof payload !== "object" || payload === null || Array.isArray(payload)) return;
    const replacement = { ...payload } as Record<string, unknown>;
    let changed = false;
    // Workaround for an upstream Pi context-budgeting bug: pi-ai reuses the
    // previous response's usage even when a fork's instructions/tools differ,
    // then reserves almost all remaining context for output. OpenRouter can
    // reject even a short conversation. Remove this cap when Pi accounts for
    // the current request prefix reliably (api/simple-options + utils/estimate).
    if (ctx.model?.provider === "openrouter") {
      for (const key of ["max_tokens", "max_completion_tokens"]) {
        const limit = replacement[key];
        if (typeof limit === "number" && Number.isFinite(limit) && limit > 32_768) {
          replacement[key] = 32_768;
          changed = true;
        }
      }
    }
    const tiers = (ctx.model as { serviceTiers?: unknown } | undefined)?.serviceTiers;
    if (
      serviceTier !== undefined &&
      Array.isArray(tiers) &&
      tiers.some((tier) => tier?.id === serviceTier)
    ) {
      replacement.service_tier = serviceTier;
      changed = true;
    }
    if (changed) return replacement;
  });

  // Pi deliberately leaves permission policy to extensions. T3's injected
  // bridge uses Pi's public blocking tool hook so the shared runtime modes
  // keep their normal meaning without replacing or shadowing Pi's runtime.
  // Only Pi's own search is known to be read-only. An extension that replaces
  // it keeps the name, and cannot discover deferred tools either.
  // OmO reports Pi's builtin search with angle brackets around the same path.
  const BUILTIN_TOOL_SEARCH_PATHS = new Set(["builtin:tool-search", "<builtin:tool-search>"]);
  const hasBuiltinToolSearch = () =>
    typeof pi.getAllTools === "function" &&
    pi.getAllTools().some((tool) => tool.name === "tool_search" && BUILTIN_TOOL_SEARCH_PATHS.has(tool.sourceInfo?.path ?? ""));

  const readOnlyMcpTools = new Set<string>();
  const isReadOnlyMcpTool = (name: string) => {
    const extensionPath = env(EXTENSION_PATH_ENV);
    if (extensionPath === undefined || !readOnlyMcpTools.has(name) || typeof pi.getAllTools !== "function") return false;
    // A user extension may own the same name. Only our registered HTTP bridge
    // may inherit the canonical T3 server's read-only annotation.
    return pi.getAllTools().some((tool) => tool.name === name &&
      typeof tool.sourceInfo?.path === "string" &&
      NodePath.resolve(tool.sourceInfo.path) === NodePath.resolve(extensionPath));
  };

  pi.on("tool_call", async (event, ctx) => {
    const mode = runtimeMode();
    if (mode === "full-access") return;
    if ((event.toolName === "tool_search" ? hasBuiltinToolSearch() : READ_ONLY_TOOLS.has(event.toolName)) || isReadOnlyMcpTool(event.toolName)) {
      return;
    }
    if (mode === "auto-accept-edits" && FILE_CHANGE_TOOLS.has(event.toolName)) {
      return;
    }
    const approved = await ctx.ui.confirm(
      \`Allow \${event.toolName}?\`,
      toolInputSummary(event.input),
      { signal: ctx.signal },
    );
    if (!approved) {
      return { block: true, reason: \`\${event.toolName} was declined in T3 Code.\` };
    }
  });

  const endpoint = env(URL_ENV);
  const token = env(TOKEN_ENV);
  if (endpoint === undefined || token === undefined) {
    pi.on("session_start", async (_event, ctx) => {
      ctx.ui.notify(
        "t3-code MCP unavailable: T3_MCP_URL or T3_MCP_BEARER_TOKEN is missing.",
        "warning",
      );
    });
    return;
  }

  // Tool exposure arrived with registerMcpServer in Pi 0.99. Keep the HTTP
  // bridge as the credential owner: mcp.json overrides native registrations.
  const supportsExposure = "registerMcpServer" in pi && typeof pi.registerMcpServer === "function";
  const directTools = new Set(["orchestrator_capabilities", "delegate_task", "task_status"]);
  const ALIAS_PREFIX = "mcp__t3_code__";
  let deferOptionalTools = supportsExposure;
  const isDeferred = (name: string) => deferOptionalTools && !directTools.has(name);
  // An alias follows its public tool: gone when --exclude-tools removed it,
  // off while a direct one is off.
  const followsPublicTool = (
    name: string,
    registered: ReadonlySet<string>,
    active: ReadonlyArray<string>,
  ) =>
    registered.has("mcp__t3-code__" + name) &&
    (isDeferred(name) || active.includes("mcp__t3-code__" + name));
  let catalog: ReadonlyArray<McpTool> = [];

  const client = createMcpClient(endpoint, token);
  let started: Promise<void> | undefined;

  const registerTools = () => {
    // Preserve public names for saved loadouts and tool selectors. The alias,
    // Pi's own MCP name for T3, reserves it against Pi's configured MCP servers.
    // model-only keeps it out of codemode; it hides its own declaration.
    const prefixes = supportsExposure ? ["mcp__t3-code__", ALIAS_PREFIX] : ["mcp__t3-code__"];
    readOnlyMcpTools.clear();
    for (const tool of catalog) {
      const name = tool.name;
      for (const prefix of prefixes) {
        const toolName = \`\${prefix}\${name}\`;
        if (tool.annotations?.readOnlyHint === true) readOnlyMcpTools.add(toolName);
        const isAlias = prefix === ALIAS_PREFIX;
        const exposure = isAlias ? "model-only" : isDeferred(name) ? "deferred" : "direct";
        pi.registerTool({
          name: toolName,
          label: name,
          // Pi records active declarations in the transcript even when hidden, and
          // estimates context from them. The model sees only the public schema;
          // T3's server still validates the arguments.
          description: isAlias ? "Same as mcp__t3-code__" + name + "." : (tool.description ?? name),
          parameters: jsonSchemaToTypebox(isAlias ? { type: "object" } : tool.inputSchema),
          ...(supportsExposure ? { outputSchema: mcpOutputSchema(tool) } : {}),
          ...(supportsExposure ? { exposure } : {}),
          ...(isAlias ? { prepareLoadout: () => ({ hiddenDeclarations: [toolName] }) } : {}),
          async execute(_toolCallId, params, signal) {
            // Another extension may switch the public tool off after reconciliation.
            if (
              isAlias &&
              !followsPublicTool(name, new Set(pi.getAllTools().map((tool) => tool.name)), pi.getActiveTools())
            ) {
              return { content: [{ type: "text", text: \`Tool \${toolName} not found\` }], details: {}, isError: true };
            }
            const result = await client.callTool(
              name,
              (params ?? {}) as Record<string, unknown>,
              signal,
            );
            const content = mcpModelContent(result);
            if (isMcpToolError(result) && !content.some((part) => part.type === "text" && part.text.length > 0)) {
              content.push({ type: "text", text: "MCP tool t3-code/" + name + " returned an error" });
            }
            return {
              content,
              structuredContent: mcpScriptResult(result),
              details: { server: "t3-code", tool: name },
              ...(isMcpToolError(result) ? { isError: true } : {}),
            };
          },
        });
      }
    }
  };

  const ensureStarted = () => {
    if (started !== undefined) return started;
    const attempt = (async () => {
      const signal = AbortSignal.timeout(10_000);
      await client.connect(signal);
      catalog = await client.listTools(signal);
      registerTools();
    })();
    started = attempt;
    void attempt.catch(() => {
      if (started === attempt) started = undefined;
    });
    return attempt;
  };

  // CLI extensions load before builtins, and Pi keeps the first registration
  // of a tool name. Register now so the bridge owns the T3 namespace even when
  // mcp.json configures it; retry a failed connection at session_start.
  await ensureStarted().catch(() => undefined);

  const reconcileDiscovery = (ctx: Pick<ExtensionContext, "model">) => {
    if (!supportsExposure) return;
    // A disabled or replaced search builtin cannot discover deferred tools.
    const hasToolSearch = hasBuiltinToolSearch();
    const exposureChanged = deferOptionalTools !== hasToolSearch;
    deferOptionalTools = hasToolSearch;
    if (exposureChanged) registerTools();
    // Completion gateways can silently drop calls to undeclared tools named
    // in history or guidance. Eagerly load T3 schemas, including after tree
    // restores, while retaining deferred exposure for Pi's allowlist rules.
    // Pi still applies --tools/--exclude-tools to this active loadout.
    const eagerSchemas = ctx.model?.api === "openai-completions";
    const required = [
      ...(hasToolSearch ? ["tool_search"] : []),
      ...(eagerSchemas ? catalog.map((tool) => "mcp__t3-code__" + tool.name) : []),
    ];
    const current = pi.getActiveTools();
    const missing = required.filter((name) => !current.includes(name));
    if (missing.length > 0) pi.setActiveTools([...current, ...missing]);
    // An alias is callable only while active, and Pi records every active
    // declaration in the transcript, hidden or not. Calls to the alias of an
    // active public tool are renamed at message_end instead. Once tool_search
    // loads a deferred tool, its alias is already in the transcript: dropping it
    // re-declares it in the prompt head, so the next request misses the cache.
    const registered = new Set(pi.getAllTools().map((tool) => tool.name));
    const loaded = pi.getActiveTools();
    const aliases = catalog
      .filter((tool) => registered.has(ALIAS_PREFIX + tool.name) &&
        followsPublicTool(tool.name, registered, loaded) &&
        (!loaded.includes("mcp__t3-code__" + tool.name) ||
          (!eagerSchemas && isDeferred(tool.name) && loaded.includes(ALIAS_PREFIX + tool.name))))
      .map((tool) => ALIAS_PREFIX + tool.name);
    const kept = loaded.filter((name) => !name.startsWith(ALIAS_PREFIX) || aliases.includes(name));
    const added = aliases.filter((name) => !loaded.includes(name));
    if (added.length > 0 || kept.length !== loaded.length) pi.setActiveTools([...kept, ...added]);
  };

  // Pi runs a message's tool calls after message_end handlers replace it.
  pi.on("message_end", (event) => {
    const message = event.message;
    if (!supportsExposure || message.role !== "assistant" || !Array.isArray(message.content)) return undefined;
    const active = pi.getActiveTools();
    let renamed = false;
    const content = message.content.map((part) => {
      if (part.type !== "toolCall" || !part.name.startsWith(ALIAS_PREFIX)) return part;
      const publicName = "mcp__t3-code__" + part.name.slice(ALIAS_PREFIX.length);
      if (!active.includes(publicName)) return part;
      renamed = true;
      return { ...part, name: publicName };
    });
    return renamed ? { message: { ...message, content } } : undefined;
  });

  // Tree navigation restores its saved loadout after session_start.
  pi.on("session_tree", (_event, ctx) => reconcileDiscovery(ctx));
  pi.on("model_select", (_event, ctx) => reconcileDiscovery(ctx));
  pi.on("session_start", async (_event, ctx) => {
    reconcileDiscovery(ctx);
    try {
      await ensureStarted();
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      ctx.ui.notify(\`t3-code MCP unavailable: \${message}\`, "warning");
    }
  });

  // Keep guidance in the system prompt so leading slash commands still expand.
  pi.on("before_agent_start", (event, ctx) => {
    reconcileDiscovery(ctx);
    const instructions = ORCHESTRATION_INSTRUCTIONS + "\\n\\n" + PULL_REQUEST_LINKING_INSTRUCTIONS;
    const sections = event.systemPromptOptions?.sections;
    if (sections && typeof sections === "object" && event.systemPromptOptions?.forceSystemPrompt === undefined) {
      // A full prompt override bypasses Pi's later section rendering.
      sections.t3_code_orchestration = instructions;
      return undefined;
    }
    return { systemPrompt: event.systemPrompt + "\\n\\n" + instructions };
  });
}
`;
```

## OpenCode: instruction delivery 1

Source window around the delivery call; the complete referenced templates are separate records.

**When:** Adapter passes a system prompt assembled from orchestration (when MCP available), runtime identity and applicable guidance.

[packages/provider-opencode/src/server/adapter.ts:1088–1137](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-opencode/src/server/adapter.ts#L1088-L1137) · SHA-256 `b8c7fa7b7fa16319f151480b16aa5e44438fb52f903f3163c74b4c9d210c9804`

```typescript
        const client = runtime.createOpenCodeSdkClient({
          baseUrl: connection.url,
          directory: cwd,
          ...(connection.serverPassword !== undefined
            ? { serverPassword: connection.serverPassword }
            : {}),
        });

        const mcpSession = yield* mcpSessions.read(input.threadId);
        const hasT3Mcp = mcpSession !== undefined && !connection.external;
        const orchestrationSystemPrompt = t3OrchestrationSystemPrompt(
          hasT3Mcp,
          mcpSession?.capabilities?.has("device") === true,
        );
        if (hasT3Mcp) {
          yield* OpenCodeRuntime.runOpenCodeSdk("mcp.add", () =>
            client.mcp.add({
              name: "t3-code",
              config: {
                type: "remote",
                url: mcpSession.endpoint,
                headers: { Authorization: mcpSession.authorizationHeader },
                oauth: false,
              },
            }),
          );
        }

        const now = yield* DateTime.now;
        let sessionEntity: OrchestrationV2ProviderSession = {
          id: input.providerSessionId,
          driver: OPENCODE_PROVIDER,
          providerInstanceId: options.instanceId,
          status: "ready",
          cwd,
          model: input.modelSelection.model,
          capabilities: OpenCodeProviderCapabilitiesV2,
          createdAt: now,
          updatedAt: now,
          lastError: null,
        };
        const events = yield* Queue.unbounded<ProviderAdapter.ProviderAdapterV2Event, Cause.Done>();
        let nativeStreamFailure: OrchestrationV2ProviderFailure | null = null;
        const threads = new Map<string, OpenCodeThreadState>();
        const variantCache: OpenCodeRuntime.OpenCodeVariantCache = new Map();
        const commandReceipts = new Map<string, Deferred.Deferred<void>>();
        const commandControllers = new Map<string, Set<AbortController>>();
        const pendingRequests = new Map<string, PendingOpenCodeRequest>();
        const pendingRequestsByNativeId = new Map<string, PendingOpenCodeRequest>();
        const subagentsByNativeItemId = new Map<string, OpenCodeSubagentContext>();
```

## OpenCode: instruction delivery 2

Source window around the delivery call; the complete referenced templates are separate records.

**When:** Adapter passes a system prompt assembled from orchestration (when MCP available), runtime identity and applicable guidance.

[packages/provider-opencode/src/server/adapter.ts:3514–3563](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-opencode/src/server/adapter.ts#L3514-L3563) · SHA-256 `fd365fd88d1e23993caa7731993f9b7f1d165f4338738e06a3d6aca6a0f2f529`

```typescript
        const turnPromptOptions = (turn: ActiveOpenCodeTurn) => {
          const agent =
            getModelSelectionStringOptionValue(turn.modelSelection, "agent") ??
            (turn.runtimePolicy.interactionMode === "plan" ? "plan" : undefined);
          const variant = OpenCodeRuntime.openCodeVariant(turn.modelSelection);
          return {
            ...(agent === undefined ? {} : { agent }),
            ...(variant === undefined ? {} : { variant }),
            system: [
              orchestrationSystemPrompt,
              buildRuntimeInstructions({
                harness: "OpenCode",
                model: turn.modelSelection.model,
                agentFeedback: hasT3Mcp ? turn.agentFeedback : "off",
                runtimePolicy: turn.runtimePolicy,
              }),
            ]
              .filter(Boolean)
              .join("\n\n"),
          };
        };

        // Native commands await generation; user-message receipts admit their background requests.
        const submitPrompt = Effect.fn("OpenCode.submitPrompt")(function* (
          state: OpenCodeThreadState,
          turn: ActiveOpenCodeTurn,
          inputPayload: Parameters<typeof client.session.promptAsync>[0] & {
            messageID: string;
            sessionID: string;
          },
          abortController: AbortController,
          messageText: string,
        ) {
          const sendIfLive =
            <A>(send: (signal: AbortSignal) => Promise<A>) =>
            async (signal: AbortSignal) => {
              const requestSignal = AbortSignal.any([signal, abortController.signal]);
              if (requestSignal.aborted || !turnIsLive(state, turn)) return;
              if (turn.unsentRootPromptId === inputPayload.messageID) {
                turn.unsentRootPromptId = null;
              }
              return send(requestSignal);
            };
          const { variant, ...payloadWithoutVariant } = inputPayload;
          const selectedVariant = yield* OpenCodeRuntime.resolveOpenCodeVariant(
            client,
            inputPayload.model,
            variant,
            abortController.signal,
            variantCache,
```

## OpenCode v2: instruction delivery 1

Source window around the delivery call; the complete referenced templates are separate records.

**When:** Adapter calls the shared instruction builder for the selected provider session.

[packages/provider-opencode/src/server/v2/adapter.ts:4494–4549](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-opencode/src/server/v2/adapter.ts#L4494-L4549) · SHA-256 `1ccf386c21b0288aaaba25d41469f680af7d1a839317686247590195fbd54a5f`

```typescript
              ),
            ),
          );
        if (mcpAvailable) state.mcp = wanted;
        // Before 2.2.6, OpenCode loads a new server's tools 100 ms after it connects, and a prompt sent sooner lacks them.
        if (mcpAvailable && fresh && compareSemverVersions(connection.version, "2.2.6") < 0) {
          yield* Effect.sleep(MCP_TOOL_RELOAD_SETTLE);
        }
      }
      const instructions = [
        buildRuntimeInstructions({
          agentFeedback: mcpAvailable ? (turnInput.agentFeedback ?? "off") : "off",
          harness: "OpenCode",
          model: turnInput.modelSelection.model,
          runtimePolicy: turnInput.runtimePolicy,
        }),
        t3OrchestrationSystemPrompt(mcpAvailable, mcpSession?.capabilities?.has("device") === true),
        mcpAvailable
          ? "To wait for a background shell you started (tests, a build), call `t3_background_wait` with its shell ID before you end your turn. Do not mark work you leave running, or PRs."
          : undefined,
      ]
        .filter((part) => part !== undefined && part.length > 0)
        .join("\n\n");
      if (instructions !== state.instructions) {
        yield* client.session.instructions.entry.put({
          sessionID: Session.ID.make(sessionId),
          key: INSTRUCTIONS_KEY,
          value: instructions,
        });
        state.instructions = instructions;
      }
    });

    const markBefore = (sessionId: string, before: string | null) =>
      Effect.sync(() => {
        const turn = threads.get(sessionId)?.active;
        if (turn !== undefined) turn.before = before;
      });

    const beginTurn = Effect.fn("OpenCode2Adapter.beginTurn")(function* (
      state: ThreadState,
      turnInput: ProviderAdapter.ProviderAdapterV2TurnInput,
      awaitingStart: boolean,
    ) {
      const startedAt = yield* DateTime.now;
      const nativeTurnId = `${state.sessionId}:attempt:${turnInput.attemptId}`;
      const providerTurn: OrchestrationV2ProviderTurn = {
        id: idAllocator.derive.providerTurn({ driver, nativeTurnId }),
        providerThreadId: turnInput.providerThread.id,
        nodeId: turnInput.rootNodeId,
        runAttemptId: turnInput.attemptId,
        nativeTurnRef: ref(
          isContinuation(turnInput)
            ? wakeTurnId(state.sessionId, turnInput.attemptId)
            : turnPromptId(state.sessionId, turnInput.attemptId),
          "weak",
```

## Cursor: instruction delivery 1

Source window around the delivery call; the complete referenced templates are separate records.

**When:** Orchestration prepended to user prompt when not already delivered; device guidance can be added later. Runtime identity follows the prompt.

[packages/provider-cursor/src/server/adapter.ts:2877–2926](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-cursor/src/server/adapter.ts#L2877-L2926) · SHA-256 `e593f446a936be53fecc8fd501253c20a4a384f3be57bb5322be60933fbe60f8`

```typescript
            readonly device: boolean;
            readonly backgroundWait: boolean;
            readonly runtime: string | undefined;
          },
          interrupted: string | undefined,
        ) {
          const rawText = turnInput.message.text;
          if (rawText.trim() === "/compress" && turnInput.message.attachments.length === 0) {
            return { message: "/compress", prompt: undefined, runtimeInstructions: undefined };
          }
          const newText = t3OrchestrationPrompt({
            prompt: yield* providerMessageTextWithAttachmentPaths({
              text: yield* resolveCursorSkillText(
                rawText,
                turnInput.runtimePolicy.cwd ?? undefined,
              ),
              attachments: turnInput.message.attachments,
              resolveAttachmentPath: host.resolveAttachmentPath,
              resolveExtractedTextPath: host.resolveExtractedTextPath,
            }),
            hasT3Mcp: mcpServers !== undefined,
            hasDeviceTools,
            orchestrationDelivered: delivered.orchestration,
            deviceInstructionsDelivered: delivered.device,
            providerInstructions: CURSOR_BACKGROUND_WAIT_INSTRUCTIONS,
            providerInstructionsDelivered: delivered.backgroundWait,
          });
          const userText =
            interrupted === undefined
              ? newText
              : `Your previous turn was interrupted and is missing from your history. Some of its work may already be done. Its request was:\n\n${interrupted}\n\nThe new message, which may continue or change that request:\n\n${newText}`;
          const images = yield* Effect.forEach(
            turnInput.message.attachments.filter(isProviderNativeImageAttachment),
            (attachment: ChatAttachment) =>
              Effect.gen(function* () {
                const path = host.resolveAttachmentPath(attachment);
                if (path === null) {
                  return yield* new ProviderAdapter.ProviderAdapterProtocolError({
                    driver: CursorAgentSdk.CURSOR_PROVIDER,
                    detail: `Invalid attachment id '${attachment.id}'.`,
                  });
                }
                const bytes = yield* fileSystem.readFile(path).pipe(
                  Effect.mapError(
                    (cause) =>
                      new ProviderAdapter.ProviderAdapterProtocolError({
                        driver: CursorAgentSdk.CURSOR_PROVIDER,
                        detail: `Failed to read attachment '${attachment.id}'.`,
                        reason: "attachment_unreadable",
                        payload: cause,
```

## Cursor: instruction delivery 2

Source window around the delivery call; the complete referenced templates are separate records.

**When:** Orchestration prepended to user prompt when not already delivered; device guidance can be added later. Runtime identity follows the prompt.

[packages/provider-cursor/src/server/adapter.ts:2933–2982](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-cursor/src/server/adapter.ts#L2933-L2982) · SHA-256 `6d892c2a94ba6901ea159deed5fa4a8a72abb97986e19174e6aee4d3fc9140e9`

```typescript
                };
              }),
            { concurrency: 1 },
          );
          if (userText.length === 0 && images.length === 0) {
            return yield* new ProviderAdapter.ProviderAdapterProtocolError({
              driver: CursorAgentSdk.CURSOR_PROVIDER,
              detail: "Cursor turn requires non-empty text or attachments.",
            });
          }
          const runtimeInstructions = buildRuntimeInstructions({
            agentFeedback: mcpServers === undefined ? "off" : (turnInput.agentFeedback ?? "off"),
            harness: "Cursor",
            model: turnInput.modelSelection.model,
            runtimePolicy: turnInput.runtimePolicy,
          });
          // Resend only on a new/compacted/rewound conversation or when the instructions change.
          const sendRuntimeInstructions = delivered.runtime !== runtimeInstructions;
          const text = sendRuntimeInstructions
            ? userText.length === 0
              ? runtimeInstructions
              : `${userText}\n\n${runtimeInstructions}`
            : userText;
          return {
            message: images.length === 0 ? text : ({ text, images } satisfies SDKUserMessage),
            prompt: userText,
            runtimeInstructions: sendRuntimeInstructions ? runtimeInstructions : undefined,
          };
        });

        const startTurn = Effect.fn("CursorAdapterV2.startTurn")(
          function* (turnInput: ProviderAdapter.ProviderAdapterV2TurnInput) {
            const current = yield* Ref.get(activeTurn);
            if (current !== null) {
              return yield* new ProviderAdapter.ProviderAdapterProtocolError({
                driver: CursorAgentSdk.CURSOR_PROVIDER,
                detail: `Cursor provider turn ${current.providerTurnId} is still active.`,
                reason: "previous_turn_active",
              });
            }
            const agentId = nativeThreadId(turnInput.providerThread);
            const agent = yield* openAgent({
              operation: "resume",
              agentId,
              storeCwd: turnInput.providerThread.nativeMetadata?.cursorStoreCwd,
              threadId: turnInput.threadId,
              modelSelection: turnInput.modelSelection,
              runtimePolicy: turnInput.runtimePolicy,
            });
            const mcpSession = yield* mcpSessions.read(turnInput.threadId);
```

## ACP: instruction delivery 1

Source window around the delivery call; the complete referenced templates are separate records.

**When:** First ACP prompt or mode/tool change; prepended to user content, with the fallback only when T3 MCP is configured.

[packages/provider-acp/src/server/adapter.ts:10085–10142](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-acp/src/server/adapter.ts#L10085-L10142) · SHA-256 `608a4c6fb35ee81c4f69afd423f05ee3485c03ff0e9e560b24cb1c9fac848dc7`

```typescript
          // Read delivery state after the awaits above, so a compaction that lands
          // while the prompt is prepared still resends the notes in this prompt.
          const previousInstructionState = (yield* Ref.get(promptInstructionStates)).get(sessionId);
          const compactionMarker = (yield* Ref.get(compactionMarkers)).get(sessionId);
          const deliveredContext = (yield* Ref.get(deliveredAppContext)).get(sessionId);
          const appContextEntries = unsentAcpAppContext(
            turnInput.appContext,
            deliveredContext,
            isNativeSlashCommand,
          );
          const text = t3AcpPromptWithInstructions({
            prompt: messageText,
            state: instructionState,
            ...(previousInstructionState === undefined || compactionMarker !== undefined
              ? {}
              : { previousState: previousInstructionState }),
          });
          const sessionSetup = yield* Ref.get(activeSessionSetup);
          const runtimeInstructions = buildRuntimeInstructions({
            agentFeedback: instructionState.hasT3Mcp ? (turnInput.agentFeedback ?? "off") : "off",
            harness: flavor.runtimeHarness ?? driver,
            model: turnInput.modelSelection.model,
            runtimePolicy: turnInput.runtimePolicy,
            pullRequestLinking:
              sessionSetup === null ||
              flavor.sessionCarriesPullRequestLinking?.(sessionSetup.initializeResult) !== true,
          });
          // The agent keeps its own history, so resend only after compaction or when the text changes.
          const sendRuntimeInstructions =
            !isNativeSlashCommand &&
            (compactionMarker !== undefined ||
              (yield* Ref.get(promptRuntimeInstructions)).get(sessionId) !== runtimeInstructions);
          const promptText = flavor.buildAttachmentPrompt ? text.trim() : text;
          const prompt: Array<EffectAcpSchema.ContentBlock> =
            promptText.length > 0 ? [{ type: "text", text: promptText }] : [];
          prompt.push(...attachmentBlocks);
          if (prompt.length === 0) {
            return yield* new ProviderAdapter.ProviderAdapterProtocolError({
              driver,
              detail: "ACP turn requires non-empty text or attachments",
            });
          }
          if (appContextEntries.length > 0) {
            prompt.unshift(
              ...appContextEntries.map((entry) => ({
                type: "text" as const,
                text: formatAcpAppContextEntry(entry),
              })),
            );
          }
          if (sendRuntimeInstructions) {
            prompt.push({ type: "text", text: runtimeInstructions });
          }
          return {
            prompt,
            instructionState: text === messageText ? undefined : instructionState,
            runtimeInstructions: sendRuntimeInstructions ? runtimeInstructions : undefined,
            appContextEntries,
```

## Antigravity: instruction delivery 1

Source window around the delivery call; the complete referenced templates are separate records.

**When:** Adapter calls the shared instruction builder for the selected provider session.

[apps/server/src/orchestration-v2/Adapters/AntigravityAdapterV2.ts:13–62](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/AntigravityAdapterV2.ts#L13-L62) · SHA-256 `13df9232ab175d000318616fd552684c93c959f0acc8ab71ea64db6ffd8d3a29`

```typescript
import * as Exit from "effect/Exit";
import * as Semaphore from "effect/Semaphore";
import * as Scope from "effect/Scope";
import * as EffectAcpErrors from "effect-acp/errors";

import * as ProviderHost from "@t3tools/provider-core/server/ProviderHost";
import { PULL_REQUEST_LINKING_INSTRUCTIONS } from "@t3tools/provider-core/server/runtimeInstructions";
import type { AntigravityAuth } from "../../provider/AntigravityAuth.ts";
import type * as AcpSessionRuntime from "@t3tools/provider-acp/server/AcpSessionRuntime";
import {
  antigravityAppendsSystemPrompt,
  antigravityPermissionDisposition,
  antigravityPermissionMode,
  antigravityRuntimeModeForSessionMode,
  antigravitySteersWithPrompt,
  applyAntigravityAcpModelSelection,
  buildAntigravityPrompt,
  type AntigravityAcpRuntimeInput,
} from "../../provider/acp/AntigravityAcpSupport.ts";
import {
  ANTIGRAVITY_SUBAGENT_BATCH_TITLE,
  antigravitySubagentLaunches,
  describeAntigravitySubagentLaunches,
  readAntigravityChildrenAtWork,
  readAntigravityExecutedModel,
  readAntigravityPendingReply,
  readAntigravitySubagentTranscript,
} from "../../provider/acp/AntigravityChildWork.ts";
import { readAntigravityClientTextFile } from "../../provider/acp/AntigravityClientFiles.ts";
import { watchAntigravityPromptOutcome } from "../../provider/acp/AntigravityTurnOutcome.ts";
import {
  antigravityApprovalOptions,
  antigravitySwarmAddChildSessionId,
  antigravitySwarmAddModel,
  antigravityToolOutlivesPrompt,
  antigravityCommandOutlivesPrompt,
  antigravitySubagentOutput,
  classifyAntigravitySubagentToolCall,
  extractAntigravityElicitationForm,
  extractAntigravityUserInputQuestion,
  makeAntigravityReadRepair,
  makeAntigravityUpdateStepsPlans,
  makeAntigravityUserInputResponse,
  normalizeAntigravityToolCall,
} from "../../provider/acp/AntigravityProtocol.ts";
import { isAntigravitySignInRequiredError } from "../../provider/antigravityAuthSupport.ts";
import {
  AcpProviderCapabilitiesV2,
  makeAcpAdapterV2,
  type AcpAdapterV2Flavor,
```

## Antigravity: instruction delivery 2

Source window around the delivery call; the complete referenced templates are separate records.

**When:** Adapter calls the shared instruction builder for the selected provider session.

[apps/server/src/orchestration-v2/Adapters/AntigravityAdapterV2.ts:230–282](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/AntigravityAdapterV2.ts#L230-L282) · SHA-256 `599eee9f62081e790c14b215ea0d35b06040827be4cc790502f2d5afc09728cc`

```typescript

  return {
    driver: ANTIGRAVITY_PROVIDER,
    runtimeHarness: "Antigravity",
    capabilities: AntigravityProviderCapabilitiesV2,
    supportsNativeGoals: options.supportsNativeGoals ?? Effect.succeed(false),
    // Agents that advertise HTTP MCP skip the stdio bridge process; others keep stdio.
    mcpOverHttp: true,
    // Antigravity freezes its toolbox per turn, so optional T3 tools run through `tool_call`.
    deferMcpTools: "proxy",
    sessionCarriesPullRequestLinking: antigravityAppendsSystemPrompt,
    makeRuntime,
    buildAttachmentPrompt: ({ text, attachments, resolveAttachmentPath, promptCapabilities }) =>
      buildAntigravityPrompt({
        input: text,
        attachments,
        resolveAttachmentPath,
        promptCapabilities,
      }).pipe(
        Effect.map((blocks) => (text.trim() ? blocks.slice(1) : blocks)),
        Effect.provideService(FileSystem.FileSystem, options.fileSystem),
        Effect.provideService(Path.Path, options.path),
      ),
    // Loading history replays tool calls; resume avoids replay.
    subagentsIdleOnTurnCompletion: true,
    // A finished background command or timer wakes the agent with no prompt open: it streams a
    // reply and asks for permissions, and no prompt response ever ends that reply.
    enablePostSettleContinuation: true,
    deferFinalizeForBackgroundWork: true,
    wakeOnDetachedRequest: true,
    replyEndsWithUsageUpdate: true,
    toolOutlivesPrompt: antigravityToolOutlivesPrompt,
    // agy sometimes loses the terminal update or wake for a background command, which would
    // hold the turn in Working forever. 30 minutes still leaves long commands room.
    postSettleCommandHold: {
      timeout: "30 minutes",
      isCommand: antigravityCommandOutlivesPrompt,
    },
    // session/cancel ends the agent's running commands, so only Stop sends it once the prompt
    // has ended. A message sent while a command runs leaves the command alone.
    preserveRuntimeOnSettledInterrupt: true,
    // `agy acp` reads a prompt sent mid-turn as a steer; cancel-and-restart killed its subagents.
    steersWithPrompt: antigravitySteersWithPrompt,
    ...(options.onSessionEvent === undefined ? {} : { onSessionEvent: options.onSessionEvent }),
    applyModelSelection: Effect.fn("AntigravityAdapterV2.applyModelSelection")(function* ({
      runtime,
      modelSelection,
    }) {
      const defaultModel = yield* options.defaultModel;
      return yield* applyAntigravityAcpModelSelection({
        runtime,
        model:
          modelSelection.model === ANTIGRAVITY_DEFAULT_MODEL ? undefined : modelSelection.model,
```

## Antigravity ACP: instruction delivery 1

Source window around the delivery call; the complete referenced templates are separate records.

**When:** Adapter calls the shared instruction builder for the selected provider session.

[apps/server/src/provider/acp/AntigravityAcpSupport.ts:93–167](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/acp/AntigravityAcpSupport.ts#L93-L167) · SHA-256 `909b7cf41ac8bcd6cc206c9dc65b3dd8dea46788c1d56ae50dbd47407149e2b4`

```typescript
  initializeResult: EffectAcpSchema.InitializeResponse,
) => {
  const extension = initializeResult.agentCapabilities?._meta?.antigravity;
  return (
    Predicate.isObject(extension) &&
    Predicate.isObject(extension.systemPrompt) &&
    extension.systemPrompt.append === true
  );
};

export function antigravitySessionMeta(
  initializeResult: EffectAcpSchema.InitializeResponse,
  systemPromptAppend?: string,
): EffectAcpSchema.NewSessionRequest["_meta"] | undefined {
  return systemPromptAppend !== undefined && antigravityAppendsSystemPrompt(initializeResult)
    ? { antigravity: { systemPrompt: { append: systemPromptAppend } } }
    : undefined;
}

export const makeAntigravityAcpRuntime = Effect.fn("makeAntigravityAcpRuntime")(function* (
  input: AntigravityAcpRuntimeInput,
): Effect.fn.Return<
  AcpSessionRuntime.AcpSessionRuntime["Service"],
  EffectAcpErrors.AcpError,
  SecureRandom.SecureRandom | Scope.Scope
> {
  const context = yield* Layer.build(
    AcpSessionRuntime.layer({
      ...input,
      authMethodId: input.authMethod ?? "oauth-personal",
      authenticateEagerly: true,
      resumeMethod: "resume",
      cancelBehavior: "wait-for-prompt",
      clientInfo: { name: "t3-code", title: "T3 Code", version: packageJson.version },
      sessionMeta: (initializeResult) =>
        antigravitySessionMeta(initializeResult, input.sessionSystemPromptAppend),
      clientCapabilities: {
        ...input.clientCapabilities,
        // Advertising writes swaps the agent's diff edits for whole-file client_edit_file.
        fs: {
          readTextFile: input.clientFileReads === true,
          writeTextFile: false,
        },
        terminal: false,
      },
      transformStdout: makeAntigravityStdoutTransform(
        input.onAuthorizationUrl ? { onAuthorizationUrl: input.onAuthorizationUrl } : {},
      ),
      onStderr: makeAntigravityStderrHandler(
        input.onAuthorizationUrl ? { onAuthorizationUrl: input.onAuthorizationUrl } : {},
      ),
      transformSessionUpdate: normalizeAntigravitySessionUpdate,
    }).pipe(
      Layer.provide(
        Layer.succeed(ChildProcessSpawner.ChildProcessSpawner, input.childProcessSpawner),
      ),
    ),
  );
  return yield* Effect.service(AcpSessionRuntime.AcpSessionRuntime).pipe(Effect.provide(context));
});

export function antigravityPermissionMode(runtimeMode: RuntimeMode): string {
  switch (runtimeMode) {
    case "full-access":
      return "yolo";
    case "auto-accept-edits":
      return "auto_edit";
    case "auto":
      return "auto";
    case "approval-required":
      return "default";
  }
}

/**
```

## Antigravity ACP: instruction delivery 2

Source window around the delivery call; the complete referenced templates are separate records.

**When:** Adapter calls the shared instruction builder for the selected provider session.

[apps/server/src/provider/acp/AntigravityAcpSupport.ts:415–464](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/acp/AntigravityAcpSupport.ts#L415-L464) · SHA-256 `b2747f1b0d002a1a8d167f74f85105b8fe43bc634b7e96db6fd83069cbf92b08`

```typescript
  ".vue",
  ".log",
  ".diff",
  ".patch",
  ".ini",
  ".conf",
]);
const ANTIGRAVITY_MAX_TEXT_ATTACHMENT_BYTES = 1024 * 1024;
const MAX_TOTAL_ATTACHMENT_BYTES = PROVIDER_SEND_TURN_MAX_FILE_BYTES;

export const buildAntigravityPrompt = Effect.fn("buildAntigravityPrompt")(function* (input: {
  readonly input: ProviderSendTurnInput["input"];
  readonly attachments: ProviderSendTurnInput["attachments"];
  readonly resolveAttachmentPath: (
    attachment: NonNullable<ProviderSendTurnInput["attachments"]>[number],
  ) => string | null;
  readonly promptCapabilities: EffectAcpSchema.AgentCapabilities["promptCapabilities"];
}): Effect.fn.Return<
  ReadonlyArray<EffectAcpSchema.ContentBlock>,
  EffectAcpErrors.AcpError,
  FileSystem.FileSystem | Path.Path
> {
  const fileSystem = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const blocks: Array<EffectAcpSchema.ContentBlock> = [];
  const text = input.input?.trim();
  if (text) blocks.push({ type: "text", text });
  let totalBytes = 0;

  for (const attachment of input.attachments ?? []) {
    const isPastedText =
      attachment.type === "file" &&
      "source" in attachment &&
      attachment.source?._tag === "pasted-text";
    // The text already carries the path; keep folded pastes lazy so agents can search without embedding the whole file.
    const mimeType = attachment.mimeType.split(";", 1)[0]?.trim().toLowerCase() ?? "";
    const image = attachment.type === "image" && IMAGE_MIME_TYPES.has(mimeType);
    const audio = attachment.type === "file" && AUDIO_MIME_TYPES.has(mimeType);
    const pdf = attachment.type === "file" && mimeType === "application/pdf";
    const textFile =
      attachment.type === "file" &&
      (mimeType.startsWith("text/") ||
        TEXT_MIME_TYPES.has(mimeType) ||
        TEXT_FILE_EXTENSIONS.has(path.extname(attachment.name).toLowerCase()));
    const isPathOnly =
      (attachment.type === "image" && (!image || input.promptCapabilities?.image !== true)) ||
      (attachment.type === "file" &&
        (isPastedText ||
          (audio
            ? input.promptCapabilities?.audio !== true
```

## Muse: instruction delivery 1

Source window around the delivery call; the complete referenced templates are separate records.

**When:** Adapter calls the shared instruction builder for the selected provider session.

[packages/provider-muse/src/server/adapter.ts:2203–2252](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-muse/src/server/adapter.ts#L2203-L2252) · SHA-256 `db69a98439b127e56398b9216a931c383bdff2186e0ecd7b3742e0bb1646967b`

```typescript
            const extraWorkspaceRoots = yield* Effect.forEach(
              turnInput.runtimePolicy.workspace?.extraRoots ?? [],
              (root) => museCanonicalPath(root).pipe(Effect.flatMap(museWorkspaceRoot)),
            );
            const result = yield* request(
              "turn/start",
              {
                input: [
                  {
                    type: "text",
                    text: buildRuntimeInstructions({
                      agentFeedback: hasT3Mcp ? (turnInput.agentFeedback ?? "off") : "off",
                      harness: "Muse Code",
                      model: session.model ?? undefined,
                      reasoningEffort: effort,
                      runtimePolicy: turnInput.runtimePolicy,
                    }),
                  },
                  ...parts,
                ],
                displayText: turnInput.message.text || "Image attachment",
                // Resumed sessions retain old roots; pin edits to the current checkouts.
                workspaceRoots: [workspaceRoot, ...extraWorkspaceRoots],
                ifBusy: "queue",
                ...(effort ? { reasoningEffort: effort } : {}),
              },
              true,
              nativeId,
            ).pipe(Effect.flatMap((value) => decode(MuseTurnStartResult, value)));
            if (result.turnId !== nativeId) {
              yield* eventPermit.withPermits(1)(
                failHost(new Error("Muse admitted an unowned turn")),
              );
              return yield* protocolError("Muse admitted the turn under an unexpected identity");
            }
          }
        }).pipe(
          Effect.onError((cause) => {
            const error = Cause.squash(cause);
            const detail = isProtocolError(error)
              ? error.detail
              : error instanceof Error
                ? error.message
                : "Muse could not start the turn.";
            return eventPermit.withPermits(1)(finish(turn, "failed", detail));
          }),
        );
      });
      const snapshot = Effect.fnUntraced(function* (
        current: OrchestrationV2ProviderThread,
```

## Codex/ChatGPT: instruction delivery 1

Source window around the delivery call; the complete referenced templates are separate records.

**When:** Adapter calls the shared instruction builder for the selected provider session.

[apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts:973–1022](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L973-L1022) · SHA-256 `3b965ee4a089580278a91c94a4b10c77be65df01dcabac4098eef360badcfc3e`

```typescript
          ].find(isCodexCyberAccessProgram);
    // MCP-written app context must be quoted user input, not developer instructions.
    const appContext = Object.fromEntries(
      (input.appContext ?? []).map((entry) => [
        entry.key,
        { kind: "untrusted" as const, value: entry.text },
      ]),
    );
    const t3Context =
      input.hasT3Mcp === true
        ? buildCodexAdditionalContext(
            {
              model: input.modelSelection.model,
              reasoningEffort: effort ?? undefined,
              agentFeedback: input.agentFeedback ?? "off",
            },
            {
              browser: input.browserToolsAvailable ?? true,
              device: input.deviceToolsAvailable ?? false,
              nativeSubagents: input.subscriptionSharing !== true,
            },
          )
        : undefined;
    // Its own entry, so the folder list reaches the model without T3 Code's MCP tools too.
    const workspaceInstructions = buildWorkspaceInstructions(input.runtimePolicy);
    const workspaceContext =
      workspaceInstructions === ""
        ? undefined
        : { t3_code_workspace: { kind: "application" as const, value: workspaceInstructions } };
    const additionalContext =
      t3Context === undefined &&
      workspaceContext === undefined &&
      Object.keys(appContext).length === 0
        ? undefined
        : { ...t3Context, ...workspaceContext, ...appContext };
    return yield* decodeCodexTurnStartParams({
      threadId: input.nativeThreadId,
      input: input.codexInput,
      ...(additionalContext ? { additionalContext } : {}),
      cwd: input.runtimePolicy.cwd,
      model: input.modelSelection.model,
      // Catalogues can default summaries to "none", and turn/start overrides the user's config,
      // so pass theirs through or `auto`: some providers (Amazon Bedrock) reject `detailed`.
      summary: input.configuredReasoningSummary ?? "auto",
      // Omitting the reviewer on resume preserves the previous Auto reviewer.
      approvalsReviewer: runtimeModeDefaults.approvalsReviewer,
      ...(approvalPolicy === undefined ? {} : { approvalPolicy }),
      ...(sandboxPolicy === undefined ? {} : { sandboxPolicy }),
      ...(effort === undefined ? {} : { effort }),
      ...(serviceTier === undefined ? {} : { serviceTier }),
```
