# T3 Code Provider launch flags and environment

Release v0.1.14-nightly.20261127.5345, commit `4c72563d949f4aa022c7b10e5c2fea3464e17a9d`. Pinned public source evidence, not observed model delivery. Runtime settings and tool capabilities control activation. Templates retain upstream substitutions; no local values or private sessions are inputs.

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:199–257](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L199-L257) · SHA-256 `6f1f130fe4fb4edff535b7043382dc135428cb7de277438c3c09914616eec4f8`

```typescript
import * as ProcessRunner from "../../processRunner.ts";
import * as ServerSettings from "../../serverSettings.ts";
import { expandHomePath } from "@t3tools/provider-core/server/pathExpansion";
import { spawnAndCollect } from "@t3tools/provider-core/server/snapshotProbe";
import { signalProcessGroup } from "@t3tools/provider-core/server/processGroup";
import {
  claudeLocalSettingsDirectory,
  claudeSignedOutMessage,
  makeClaudeEnvironment,
  mergeClaudeProcessEnvironment,
  resolveClaudeHomePath,
} from "../../provider/Drivers/ClaudeHome.ts";
import {
  BUNDLED_CLAUDE_MODEL_CATALOG,
  resolveClaudeCatalogContextWindowTokens,
  type ClaudeModelCatalog,
  getClaudeCatalogModelCapabilities,
  resolveClaudeModelSlug,
  resolveClaudeReportedModelSlug,
  scopeClaudeModelCatalog,
} from "../../provider/ClaudeModelCatalog.ts";
import {
  boundProviderEventForLogging,
  shouldPersistProviderEvent,
} from "../../provider/EventNdjsonLogger.ts";
import * as ProviderEventLoggers from "@t3tools/provider-core/server/ProviderEventLoggers";
import {
  claudeRateLimitEventToUpdate,
  type ClaudeScopedLimitNames,
} from "../../provider/claudeUsageLimits.ts";
import type { ManagedServerProvider } from "@t3tools/provider-core/server/snapshot";
import {
  T3_CODE_DEVICE_TOOL_INSTRUCTIONS_WITH_TOOL_SEARCH,
  T3_CODE_ORCHESTRATION_INSTRUCTIONS,
} from "@t3tools/provider-core/server/orchestrationInstructions";
import { buildRuntimeInstructions } from "@t3tools/provider-core/server/runtimeInstructions";
import {
  mcpToolPresentation,
  normalizeMcpText,
} from "@t3tools/provider-core/server/mcpToolPresentation";
import * as McpProviderSession from "@t3tools/provider-core/server/mcpSession";
import * as McpProviderSessions from "@t3tools/provider-core/server/McpProviderSessions";
import * as IdAllocator from "@t3tools/provider-core/server/IdAllocator";
import {
  makeProviderFailure,
  makeProviderRetryTurnItem,
  PROVIDER_RETRY_BUDGET_MS,
  providerProcessExitGuidance,
} from "@t3tools/provider-core/server/failure";
import { turnScopedSelectionTransition } from "@t3tools/provider-core/server/selectionTransition";
import { providerMessageTextWithAttachmentPaths } from "@t3tools/provider-core/server/attachmentPrompt";
import * as ProviderAdapter from "@t3tools/provider-core/server/ProviderAdapter";
import {
  ProviderAdapterDriverCreateError,
  type ProviderAdapterDriverCreateInput,
} from "@t3tools/provider-core/server/adapterDriver";
import {
  type BackgroundWorkReport,
  backgroundWorkNotification,
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:406–480](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L406-L480) · SHA-256 `b551671a848d7262736dc26467e37f5039e72e1b2f267eda7aba4f8ac2e79079`

```typescript
const CLAUDE_STDERR_TAIL_LENGTH = 2_048;
// The process group is killed on exit, so its stderr closes promptly.
const CLAUDE_STDERR_DRAIN_TIMEOUT = Duration.seconds(1);
// How often a working CLI's process tree is recorded when no agent scope will stop what it leaves.
const CLAUDE_DESCENDANT_POLL = "1 second";
const CLAUDE_FORKED_SKILL_TRANSCRIPT_POLL = "1 second";
// Claude Code's refusal of bypassPermissions as root, which it explains only on stderr.
const CLAUDE_ROOT_REFUSAL =
  "--dangerously-skip-permissions cannot be used with root/sudo privileges for security reasons";
// Claude Code's answer to a --resume whose session store is gone, as a result error and on stderr.
const CLAUDE_CONVERSATION_NOT_FOUND = "No conversation found with session ID:";

// fd 4 gates the launch until the server has recorded the process it is about to become.
// The shell enters the cwd itself: as a native cwd, a mount that hangs chdir freezes the server.
const CLAUDE_GROUP_WATCH_SCRIPT = [
  "read -r _ <&4 || exit 1",
  "exec 4<&-",
  "{ trap '' TERM; read -r _ <&3; kill -TERM 0; sleep 5; kill -KILL 0; } </dev/null >/dev/null 2>&1 &",
  'cd -P -- "$1" || exit 125',
  "shift",
  'exec "$@" 3<&-',
].join("\n");

/**
 * Kill the CLI's group on exit to stop MCP grandchildren; `onExit` stops its agent scope for
 * setsid daemons. The CLI keeps working after its pipes close, so a watcher stops the group on
 * EOF from a pipe only this server holds, including when the server crashes. `register` records
 * the CLI before it may run, so a restarted server can reap it if the watcher did not.
 */
export function spawnClaudeProcessGroup(
  options: ClaudeSpawnOptions,
  onExit?: () => void,
  onStderr: (text: string) => void = () => {},
  onStderrClose: () => void = () => {},
  register?: (pid: number) => () => void,
): ClaudeSpawnedProcess & Pick<NodeChildProcess.ChildProcess, "pid"> {
  // Relative to the server's cwd, as a native cwd is; the `./` keeps CDPATH out of it.
  const cwd = options.cwd ?? ".";
  const child = NodeChildProcess.spawn(
    "/bin/sh",
    [
      "-c",
      CLAUDE_GROUP_WATCH_SCRIPT,
      "t3-claude",
      cwd.startsWith("/") ? cwd : `./${cwd}`,
      options.command,
      ...options.args,
    ],
    {
      env: options.env,
      signal: options.signal,
      stdio: ["pipe", "pipe", "pipe", "pipe", "pipe"],
      detached: true,
    },
  );
  let forget: (() => void) | undefined;
  // Always drained, so a chatty CLI never blocks on a full stderr pipe.
  child.stderr?.setEncoding("utf8").on("data", onStderr).once("close", onStderrClose);
  child.once("exit", () => {
    try {
      signalProcessGroup(child.pid ?? 0, "SIGKILL");
    } catch {}
    try {
      forget?.();
    } catch {}
    onExit?.();
  });
  const gate = child.stdio[4];
  if (child.pid !== undefined && gate !== null && gate !== undefined && "end" in gate) {
    try {
      forget = register?.(child.pid);
      gate.on("error", () => child.kill("SIGKILL"));
      gate.end("ready\n");
    } catch (cause) {
      child.kill("SIGKILL");
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 3

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:933–1020](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L933-L1020) · SHA-256 `0c317d710e026ed2f6c22bbb01910cd3ae5d79afa23c4700d67fb60ea04f497a`

```typescript
export class ClaudeAppendSystemPromptFileError extends Schema.TaggedError<ClaudeAppendSystemPromptFileError>()(
  "ClaudeAppendSystemPromptFileError",
  {
    path: Schema.String,
    cause: Schema.optional(Schema.Defect()),
  },
) {
  override get message(): string {
    return `Claude could not read the --append-system-prompt-file launch argument at ${this.path}. Fix the path in the Claude launch arguments, then send the message again.`;
  }
}

export class ClaudeAppendSystemPromptMissingValueError extends Schema.TaggedError<ClaudeAppendSystemPromptMissingValueError>()(
  "ClaudeAppendSystemPromptMissingValueError",
  { flag: Schema.Literals(["--append-system-prompt", "--append-system-prompt-file"]) },
) {
  override get message(): string {
    return `The ${this.flag} launch argument has no ${this.flag === "--append-system-prompt" ? "text" : "file path"}. Add it after the flag in the Claude launch arguments, then send the message again.`;
  }
}

export class ClaudeSettingsLaunchArgError extends Schema.TaggedError<ClaudeSettingsLaunchArgError>()(
  "ClaudeSettingsLaunchArgError",
  {
    path: Schema.optional(Schema.String),
    cause: Schema.optional(Schema.Defect()),
  },
) {
  override get message(): string {
    return `Claude could not read the --settings launch argument${this.path === undefined ? "" : ` at ${this.path}`} as a JSON object. Fix it in the Claude launch arguments, then send the message again.`;
  }
}

export interface ClaudeAgentSdkQueryRunnerShape {
  readonly allocateSessionId: Effect.Effect<string, ClaudeAgentSdkQueryRunnerError>;
  readonly open: (
    input: ClaudeAgentSdkQueryOpenInput,
  ) => Effect.Effect<ClaudeAgentSdkQuerySession, ClaudeAgentSdkQueryRunnerError>;
  readonly forkSession: (
    input: ClaudeAgentSdkSessionForkInput,
  ) => Effect.Effect<
    ForkSessionResult & { readonly headMessageId?: string },
    ClaudeAgentSdkQueryRunnerError
  >;
  readonly subagentLaunchToolUseId: (
    input: ClaudeAgentSdkSubagentLookupInput,
  ) => Effect.Effect<string | null, ClaudeAgentSdkQueryRunnerError>;
  /** The model a subagent's transcript says it ran on. */
  readonly subagentModel: (
    input: ClaudeAgentSdkSubagentLookupInput,
  ) => Effect.Effect<string | null, ClaudeAgentSdkQueryRunnerError>;
  readonly assertComplete: Effect.Effect<void, ClaudeAgentSdkQueryRunnerError>;
}

export class ClaudeAgentSdkQueryRunner extends Context.Service<
  ClaudeAgentSdkQueryRunner,
  ClaudeAgentSdkQueryRunnerShape
>()("t3/orchestration-v2/Adapters/ClaudeAdapterV2/ClaudeAgentSdkQueryRunner") {}

export interface ClaudeAgentSdkSessionForkInput {
  readonly sessionId: string;
  readonly options: ForkSessionOptions;
  readonly environment: NodeJS.ProcessEnv;
  readonly threadId: ThreadId;
  readonly providerSessionId: OrchestrationV2ProviderSession["id"];
}

export interface ClaudeAgentSdkSubagentLookupInput {
  readonly sessionId: string;
  readonly agentId: string;
  readonly dir: string | null;
  readonly threadId: ThreadId;
  readonly providerSessionId: OrchestrationV2ProviderSession["id"];
}

const isClaudeAgentSdkQueryRunnerError = Schema.is(ClaudeAgentSdkQueryRunnerError);

const isClaudeConversationNotFound = (cause: Cause.Cause<ClaudeAgentSdkQueryRunnerError>) => {
  const error = Cause.squash(cause);
  return (
    isClaudeAgentSdkQueryRunnerError(error) &&
    Predicate.isTagged(error.cause, "ClaudeConversationNotFoundError")
  );
};
const isClaudeMcpRegistrationTimeoutError = Schema.is(ClaudeMcpRegistrationTimeoutError);
const isProviderAdapterRuntimeRequestResponseError = Schema.is(
  ProviderAdapter.ProviderAdapterRuntimeRequestResponseError,
);
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 4

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:1105–1138](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L1105-L1138) · SHA-256 `236c018b1af64461ca4861d5cccb6ca284cc2fe158f297fb7c0f89d79a918a75`

```typescript
const decodeClaudePermissionRules = Schema.decodeUnknownEffect(ClaudePermissionRules);

// Without these, tools carry no `_meta.ui` and a model-shaped result would reach the app.
const CLAUDE_MCP_APP_CAPABILITIES = [
  "mcp_tool_ui_meta_v1",
  "mcp_read_resource_v1",
  "mcp_call_result_not_for_model_v1",
] as const;
// Captured inline, unlike Codex's shared app-server: a slow read delays only this session's stream, and only this long.
const CLAUDE_MCP_APP_CAPTURE_TIMEOUT = "20 seconds";

function claudeSupportsMcpApps(capabilities: ReadonlySet<string>): boolean {
  return CLAUDE_MCP_APP_CAPABILITIES.every((capability) => capabilities.has(capability));
}

// Claude Code routes `mcp__a__b__tool` to server `a` even when `a__b` is connected, so either prefix is ambiguous.
function claudeMcpServerPrefixOverlaps(
  statuses: ReadonlyArray<ClaudeMcpServerStatus>,
  server: string,
): boolean {
  const prefix = claudeMcpToolPrefix(server);
  return statuses.some((status) => {
    if (status.name === server) return false;
    const other = claudeMcpToolPrefix(status.name);
    return other.startsWith(prefix) || prefix.startsWith(other);
  });
}

function findClaudeMcpTool(
  statuses: ReadonlyArray<ClaudeMcpServerStatus>,
  toolName: string,
):
  | { readonly server: string; readonly tool: NonNullable<ClaudeMcpServerStatus["tools"]>[number] }
  | undefined {
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 5

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:1386–1421](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L1386-L1421) · SHA-256 `02f392c22db46ec78c12a7dc59307bfdd91045cfcf8750569c36fea08f6e3c5e`

```typescript
  return {
    model: options.model,
    tools: options.tools,
    permissionMode: options.permissionMode,
    ...(options.sessionId === undefined ? {} : { sessionId: options.sessionId }),
    ...(options.resume === undefined ? {} : { resume: options.resume }),
    ...(options.resumeSessionAt === undefined ? {} : { resumeSessionAt: options.resumeSessionAt }),
    ...(options.cwd === undefined ? {} : { cwd: options.cwd }),
    ...(options.allowedTools === undefined ? {} : { allowedTools: options.allowedTools }),
    ...(options.disallowedTools === undefined ? {} : { disallowedTools: options.disallowedTools }),
    // Settings can carry the user's --settings values, such as an env block with credentials.
    ...(typeof options.settings === "object" && options.settings !== null
      ? { settingKeys: Object.keys(options.settings) }
      : {}),
    ...(options.effort === undefined ? {} : { effort: options.effort }),
    ...(options.includePartialMessages === true ? { includePartialMessages: true } : {}),
    ...(options.pathToClaudeCodeExecutable === undefined
      ? {}
      : { pathToClaudeCodeExecutable: options.pathToClaudeCodeExecutable }),
    ...(options.extraArgs === undefined ? {} : { hasExtraArgs: true }),
    ...(options.allowDangerouslySkipPermissions === true
      ? { allowDangerouslySkipPermissions: true }
      : {}),
    ...(options.canUseTool === undefined ? {} : { hasCanUseTool: true }),
    ...(options.env === undefined ? {} : { hasEnvironment: true }),
    ...(options.mcpServers === undefined ? {} : { hasMcpServers: true }),
  };
}

function makeClaudeAgentSdkProtocolLogger(input: {
  readonly nativeEventLogger: ProviderEventLoggers.EventNdjsonLogger | undefined;
  readonly threadId: ThreadId;
  readonly providerSessionId: OrchestrationV2ProviderSession["id"];
}): ClaudeAgentSdkProtocolLogger | undefined {
  const { nativeEventLogger } = input;
  if (nativeEventLogger === undefined) {
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 6

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:1522–1555](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L1522-L1555) · SHA-256 `7373bb4caa4665b2a56b0c5817c372f496088ef28b334d816e99d755a2e5ead9`

```typescript
  return end === messages.length ? undefined : messages[end - 1]?.uuid;
}

// Transcript lines can exceed 100 KB; the tail only has to reach this process's last message.
const CLAUDE_TRANSCRIPT_TAIL_BYTES = 2 * 1024 * 1024;
// A long terminal exchange pushes that message out of the tail; one wider read looks for it.
const CLAUDE_TRANSCRIPT_WIDE_TAIL_BYTES = 32 * 1024 * 1024;

/** Whether a live process missed messages a terminal `claude --resume` appended to its session.
 * Anchors on the last message the process emitted; Claude flushes the file after streaming, so
 * an emitted message can be missing from it. Lines with no anchor before them prove nothing:
 * they can all predate the process, so the answer is undefined. */
function claudeTranscriptHasUnseenMessages(
  lines: ReadonlyArray<string>,
  emittedUuids: ReadonlySet<string>,
): boolean | undefined {
  let anchored = false;
  let unseen: Array<ClaudeHistoryMessage> = [];
  for (const line of lines) {
    let entry: unknown;
    try {
      entry = JSON.parse(line);
    } catch {
      continue;
    }
    const uuid = field(entry, "uuid");
    if (typeof uuid !== "string" || !isClaudeTranscriptConversationLine(entry)) continue;
    if (emittedUuids.has(uuid)) {
      anchored = true;
      unseen = [];
      continue;
    }
    if (
      field(entry, "isSidechain") === true ||
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 7

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:1560–1660](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L1560-L1660) · SHA-256 `ad3d4602a03db19958d46e95e4f4b71a37cf17dbd71ac56031878ec00b74de4c`

```typescript
    }
    unseen.push({ type: entry.type, uuid, message: { content: entry.message.content } });
  }
  return anchored ? claudeMessagesBeforeTrailingAborts(unseen) > 0 : undefined;
}

const claudeConfigDirOf = (
  path: Path.Path,
  environment: NodeJS.ProcessEnv,
  homeDirectory: string,
) => path.resolve(environment.CLAUDE_CONFIG_DIR ?? path.join(homeDirectory, ".claude"));

// The SDK reads CLAUDE_CONFIG_DIR from process.env. Isolate custom homes in a
// worker so concurrent providers keep the server's environment.
const runClaudeWorker = Effect.fn("runClaudeWorker")(function* (input: {
  readonly method: "forkSession" | "getSessionMessages";
  readonly sessionId: string;
  readonly options?: ForkSessionOptions;
  readonly environment: NodeJS.ProcessEnv;
}) {
  const path = yield* Path.Path;
  const fromSource = import.meta.url.endsWith(".ts");
  // A single executable hosts the worker itself; it has no sibling script.
  const workerArguments = (yield* HostProcess.IsExecutable)
    ? ["__claude-history"]
    : [
        ...(fromSource ? ["--experimental-strip-types"] : []),
        yield* path.fromFileUrl(
          new URL(
            fromSource ? "../../claude-history-worker.ts" : "./claude-history-worker.mjs",
            import.meta.url,
          ),
        ),
      ];
  const executablePath = yield* HostProcess.ExecutablePath;
  const result = yield* spawnAndCollect(
    executablePath,
    ChildProcess.make(
      executablePath,
      [...workerArguments, input.method, input.sessionId, encodeClaudeJson(input.options ?? {})],
      {
        env: {
          ...input.environment,
          ELECTRON_RUN_AS_NODE: "1",
        },
      },
    ),
    // Complete session histories have no status-probe size limit; stderr stays bounded.
    input.method === "getSessionMessages"
      ? { maxStdoutBytes: Number.POSITIVE_INFINITY }
      : undefined,
  ).pipe(Effect.timeout("30 seconds"));
  if (result.code !== 0) {
    return yield* new ClaudeAgentSdkQueryRunnerError({
      method: input.method,
      cause: result.stderr.trim() || `Claude history worker exited with code ${result.code}.`,
    });
  }
  return result.stdout;
});

const forkClaudeSessionInWorker = Effect.fn("forkClaudeSessionInWorker")(function* (
  input: ClaudeAgentSdkSessionForkInput,
) {
  return yield* runClaudeWorker({ ...input, method: "forkSession" }).pipe(
    Effect.flatMap(decodeClaudeHistoryFork),
  );
});

const CLAUDE_CAN_USE_TOOL_SHADOWED_WARNING = "CLAUDE_SDK_CAN_USE_TOOL_SHADOWED";

// query() warns when canUseTool meets bypassPermissions or bare allowedTools. T3 installs
// canUseTool in every mode on purpose (AskUserQuestion, ask rules), so it is per-session noise.
export function withoutClaudeCanUseToolShadowedWarning<A>(run: () => A): A {
  const emitWarning = process.emitWarning;
  process.emitWarning = function (this: NodeJS.Process, ...args: Parameters<typeof emitWarning>) {
    const [, options] = args;
    if (typeof options === "object" && options.code === CLAUDE_CAN_USE_TOOL_SHADOWED_WARNING) {
      return;
    }
    return Reflect.apply(emitWarning, this, args);
  } as typeof emitWarning;
  try {
    return run();
  } finally {
    process.emitWarning = emitWarning;
  }
}

export const layerQueryRunner: Layer.Layer<
  ClaudeAgentSdkQueryRunner,
  never,
  | ChildProcessSpawner.ChildProcessSpawner
  | SecureRandom.SecureRandom
  | Path.Path
  | PortScanner.PortDiscovery
  | ProviderEventLoggers.ProviderEventLoggers
> = Layer.effect(
  ClaudeAgentSdkQueryRunner,
  Effect.gen(function* () {
    const random = yield* SecureRandom.SecureRandom;
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 8

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:1666–1700](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L1666-L1700) · SHA-256 `559dbaf21f11f06aeb5420160c9a058db8078ad1d49ebb35873d5365e2f7934c`

```typescript
    const platform = yield* HostProcess.Platform;
    const runFork = Effect.runForkWith(yield* Effect.context<never>());
    const hostEnvironment = yield* HostProcess.Environment;
    const portDiscovery = yield* PortScanner.PortDiscovery;
    const processRunner = yield* ProcessRunner.make();
    const psProcessTable = processRunner
      .run({
        command: "ps",
        args: ["-A", "-o", "pid=,ppid=,pgid=,lstart="],
        env: { LC_ALL: "C", TZ: "UTC0" },
        timeout: "5 seconds",
      })
      .pipe(
        Effect.map((result) => (result.code === 0 ? parseClaudeProcessTable(result.stdout) : [])),
        Effect.orElseSucceed(() => []),
      );
    const monitor = Option.getOrUndefined(yield* Effect.serviceOption(NativeTelemetryClient));
    const nativeTable = platform === "darwin" ? monitor?.processIdentities : undefined;
    // Both readers use epoch seconds so a sidecar restart preserves tracked orphans.
    const readProcessTable =
      nativeTable === undefined
        ? psProcessTable
        : nativeTable.pipe(
            Effect.flatMap((rows) => {
              const table: ClaudeProcessRow[] = [];
              for (const { pid, ppid, pgid, startTimeMicros } of rows) {
                if (pgid === undefined || startTimeMicros === undefined) return psProcessTable;
                table.push({
                  pid,
                  ppid,
                  pgid,
                  startTimeSeconds: Math.floor(startTimeMicros / 1_000_000),
                  startTimeMicros,
                });
              }
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 9

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:1760–1833](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L1760-L1833) · SHA-256 `02fad50727900258826855bfb414667605cbd7b39a357adbae0a29e68ad0e1bc`

```typescript
      // Jobs the agent starts inherit the thread, so port discovery can attribute their servers.
      let resumeSessionAt = sdkOptions.resumeSessionAt;
      let endsOnFailedRequest = false;
      if (input.resume && sdkOptions.resume !== undefined) {
        const messages = yield* runClaudeWorker({
          method: "getSessionMessages",
          sessionId: sdkOptions.resume,
          options: sdkOptions.cwd === undefined ? {} : { dir: sdkOptions.cwd },
          environment: sdkOptions.env ?? hostEnvironment,
        }).pipe(
          Effect.flatMap(decodeClaudeHistoryMessages),
          Effect.mapError((cause) => queryRunnerError(cause, "getSessionMessages")),
          Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
          Effect.provideService(Path.Path, path),
        );
        const boundary =
          resumeSessionAt === undefined
            ? messages.length
            : messages.findIndex((message) => message.uuid === resumeSessionAt) + 1;
        const history = messages.slice(0, boundary);
        endsOnFailedRequest = claudeHistoryEndsOnFailedRequest(history);
        resumeSessionAt = claudeResumeSessionAt(history) ?? resumeSessionAt;
      }
      const queryOptions = {
        ...sdkOptions,
        ...(resumeSessionAt === undefined ? {} : { resumeSessionAt }),
        env: {
          ...(sdkOptions.env ?? hostEnvironment),
          // The CLI would re-run a failed request by itself, then run the resume prompt as a second turn.
          ...(input.resume && !endsOnFailedRequest
            ? {
                CLAUDE_CODE_RESUME_INTERRUPTED_TURN: "1",
                CLAUDE_CODE_RESUME_REASON: "user_resume",
              }
            : {}),
          [PortScanner.AGENT_THREAD_ENV]: input.threadId,
        },
      };
      // The SDK can prepend a scope wrapper to native binaries; script entries run through node.
      const binaryPath = queryOptions.pathToClaudeCodeExecutable;
      const launch =
        binaryPath === undefined || CLAUDE_SCRIPT_EXTENSIONS.some((ext) => binaryPath.endsWith(ext))
          ? undefined
          : yield* agentScope.wrap({
              command: binaryPath,
              args: [],
              name: "claude",
              threadId: input.threadId,
              env: queryOptions.env,
            });
      const options =
        launch === undefined || launch.args.length === 0
          ? queryOptions
          : {
              ...queryOptions,
              pathToClaudeCodeExecutable: launch.command,
              executableArgs: [...launch.args, ...(queryOptions.executableArgs ?? [])],
            };
      const unit = launch?.unit;
      const stopScope = unit === undefined ? undefined : () => void runFork(agentScope.stop(unit));
      // Only a CLI that fails before its first message explains itself on
      // stderr. The known root refusal becomes a curated failure; any other
      // stderr can hold private text, so it stays out of turn failures.
      let stderrTail = "";
      let stderrClosed: Promise<void> = Promise.resolve();
      let answered = false;
      let conversationMissing = false;
      const appendStderr = (text: string) => {
        if (answered) return;
        stderrTail = (stderrTail + text).slice(-CLAUDE_STDERR_TAIL_LENGTH);
      };
      let descendants: ReturnType<typeof trackDescendants> | undefined;
      const spawnProcess =
        options.spawnClaudeCodeProcess ??
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 10

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:1847–1880](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L1847-L1880) · SHA-256 `52cc15e37ac57af55ad03d353f6137aa7b5c117be927f21b2b25e10cd054105d`

```typescript
              const tracker = trackDescendants(child.pid);
              child.once("exit", () => runFork(tracker.stop));
              descendants = tracker;
            }
            return child;
          }
          const child = SpawnWorker.spawnPiped(spawnOptions.command, spawnOptions.args, {
            cwd: spawnOptions.cwd,
            env: spawnOptions.env,
            signal: spawnOptions.signal,
            windowsHide: true,
          });
          child.stderr.setEncoding("utf8").on("data", (chunk: string) => options.stderr?.(chunk));
          return child;
        });
      let spawnedProcess: ClaudeSpawnedProcess | undefined;
      let processExited = false;
      let processExit: Promise<void> | undefined;
      const spawnClaudeCodeProcess = (spawnOptions: ClaudeSpawnOptions) => {
        const child = spawnProcess(spawnOptions);
        spawnedProcess = child;
        // A spawn that fails emits only "error".
        const releaseAgent = portDiscovery.trackAgent();
        child.once("exit", releaseAgent);
        child.on("error", releaseAgent);
        processExited = child.exitCode !== null || child.signalCode != null;
        processExit = new Promise<void>((resolve) => {
          if (processExited) resolve();
          else
            child.once("exit", () => {
              processExited = true;
              resolve();
            });
        });
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 11

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:2434–2467](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L2434-L2467) · SHA-256 `f7b37a0eaf00f1186d017c8d3617e14dd9f95b8d366280ae547452dfa50e1a88`

```typescript
  };
}

// A delegated child is its own SDK session, so Claude Code gives it the main-conversation cache
// TTL. When the user sets Claude's subagentPromptCacheTtl, the child follows it like a native
// subagent would. A resumed session's first request otherwise goes out before its MCP servers
// connect, and Claude Code tells the agent they disconnected. Explicit instance values still win.
export function claudeQueryEnvironment(
  environment: NodeJS.ProcessEnv,
  appThread: Pick<OrchestrationV2AppThread, "lineage">,
  subagentPromptCacheTtl: "5m" | "1h" | undefined,
  resume = false,
): NodeJS.ProcessEnv {
  const promptCacheTtl =
    appThread.lineage.relationshipToParent === "subagent" &&
    subagentPromptCacheTtl !== undefined &&
    environment.CLAUDE_CODE_PROMPT_CACHE_TTL === undefined
      ? subagentPromptCacheTtl
      : undefined;
  const blockingMcpConnect = resume && environment.MCP_CONNECTION_NONBLOCKING === undefined;
  if (promptCacheTtl === undefined && !blockingMcpConnect) {
    return environment;
  }
  return {
    ...environment,
    ...(promptCacheTtl === undefined ? {} : { CLAUDE_CODE_PROMPT_CACHE_TTL: promptCacheTtl }),
    ...(blockingMcpConnect ? { MCP_CONNECTION_NONBLOCKING: "0" } : {}),
  };
}

// Claude Code's auto tool search sends every MCP schema in full while they fit under a share of the
// context window, which T3's tools do on 1M models. auto:0 already means on and auto:100 off.
export function claudeToolSearchOverride(value: string | undefined): "true" | undefined {
  if (value === undefined) return undefined;
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 12

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:2568–2601](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L2568-L2601) · SHA-256 `d067a7cf9ccb271239719dcde9e40f26b637ed327d461faa65c411bf3924847f`

```typescript
Text you write before a tool call may reach the user only as a one-line summary. When the user must read something in full before your turn ends, such as a draft, a code block, or what a question you're about to ask refers to, send it with \`send_to_user\`. Put everything else in your final reply.
`;

// Native subagents start from their task, not this session's system prompt.
const subagentDeviceInstructions: HookCallback = () =>
  Promise.resolve({
    hookSpecificOutput: {
      hookEventName: "SubagentStart",
      additionalContext: T3_CODE_DEVICE_TOOL_INSTRUCTIONS_WITH_TOOL_SEARCH,
    },
  });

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
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 13

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:2607–2669](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L2607-L2669) · SHA-256 `d1f516f0694993e72493440b953c768a5a8137117d6f3b74925f561754949705`

```typescript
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
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 14

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:2681–2792](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L2681-L2792) · SHA-256 `3805986947f1ee22ddf13f119f6a4d6d0426f0208cb0b83d04b2336840c0ecd3`

```typescript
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
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 15

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:2805–2868](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L2805-L2868) · SHA-256 `f1bb4be3e54e3ad6f15e40a190c96f3e22b5c854d63deea55d4119d7b2027bef`

```typescript
  readonly settings: ClaudeSettings | undefined;
  readonly cwd: string | null;
  readonly fileSystem: FileSystem.FileSystem;
  readonly path: Path.Path;
}) {
  if (input.settings === undefined) return undefined;
  const flags = parseCliArgs(input.settings.launchArgs, claudeLaunchArgParseOptions).flags;
  // parseCliArgs gives null for a flag with no following value. An explicit
  // `--append-system-prompt ""` is a value the CLI accepts, so it stays.
  if (flags["append-system-prompt"] === null) {
    return yield* new ClaudeAppendSystemPromptMissingValueError({
      flag: "--append-system-prompt",
    });
  }
  const file = flags["append-system-prompt-file"];
  if (file === undefined) return undefined;
  // `--append-system-prompt-file=` is "" and names no file either.
  if (file === null || file === "") {
    return yield* new ClaudeAppendSystemPromptMissingValueError({
      flag: "--append-system-prompt-file",
    });
  }
  const filePath = input.path.resolve(
    input.cwd ?? ".",
    expandHomePath(file, yield* HostProcess.HomeDirectory),
  );
  return yield* input.fileSystem
    .readFileString(filePath)
    .pipe(
      Effect.mapError((cause) => new ClaudeAppendSystemPromptFileError({ path: filePath, cause })),
    );
});

const decodeClaudeLaunchArgSettings = Schema.decodeUnknownEffect(
  fromLenientJson(Schema.Record(Schema.String, Schema.Unknown)),
);

/**
 * Reads the --settings launch argument: a value starting with a brace is inline
 * JSON, anything else is a file path that expands a leading ~ and is otherwise
 * relative to the thread's cwd (the project or its worktree).
 * makeClaudeQueryOptions merges the result beneath T3's own settings.
 */
export const readClaudeLaunchArgSettings = Effect.fn("ClaudeAdapterV2.readLaunchArgSettings")(
  function* (input: {
    readonly settings: ClaudeSettings | undefined;
    readonly cwd: string | null;
    readonly fileSystem: FileSystem.FileSystem;
    readonly path: Path.Path;
  }) {
    if (input.settings === undefined) return undefined;
    const value = parseCliArgs(input.settings.launchArgs, claudeLaunchArgParseOptions).flags
      .settings;
    if (value === undefined) return undefined;
    const trimmed = value?.trim() ?? "";
    if (trimmed.length === 0) return yield* new ClaudeSettingsLaunchArgError({});
    // The CLI also wants a closing brace, but then malformed JSON, secrets included, would
    // become the file path in the error message.
    if (trimmed.startsWith("{")) {
      return (yield* decodeClaudeLaunchArgSettings(trimmed).pipe(
        Effect.mapError((cause) => new ClaudeSettingsLaunchArgError({ cause })),
      )) as ClaudeSdkSettings;
    }
    const filePath = input.path.resolve(
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 16

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:2871–2961](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L2871-L2961) · SHA-256 `33a99a0595202ef90313df3ee46ba36ad5c1d0d04b84cd4435139b80a8026e11`

```typescript
    );
    return (yield* input.fileSystem.readFileString(filePath).pipe(
      Effect.flatMap(decodeClaudeLaunchArgSettings),
      Effect.mapError((cause) => new ClaudeSettingsLaunchArgError({ path: filePath, cause })),
    )) as ClaudeSdkSettings;
  },
);

export const CLAUDE_T3_MCP_TOOL_WILDCARD = "mcp__t3-code__*";

// Keep in sync with OrchestratorToolkit Tool.Readonly annotations; ClaudeAdapterV2.test.ts checks this.
export const CLAUDE_READ_ONLY_T3_MCP_ALLOWED_TOOLS: ReadonlyArray<string> = [
  "mcp__t3-code__orchestrator_capabilities",
  "mcp__t3-code__list_scheduled_tasks",
  "mcp__t3-code__t3_background_wait",
  "mcp__t3-code__t3_thread_list",
  "mcp__t3-code__t3_thread_wait",
  "mcp__t3-code__t3_worktree_status",
  "mcp__t3-code__t3_worktree_list",
  "mcp__t3-code__t3_project_list",
  "mcp__t3-code__t3_project_read",
  "mcp__t3-code__t3_thread_search",
  "mcp__t3-code__t3_preview_list",
  "mcp__t3-code__t3_environment_read",
  "mcp__t3-code__t3_environment_links",
  "mcp__t3-code__t3_theme_read",
  "mcp__t3-code__html_preview",
  "mcp__t3-code__html_render",
  "mcp__t3-code__send_to_user",
  "mcp__t3-code__t3_submit_output",
];

// The name this adapter registers T3's MCP server under, and so the one Claude gives for it.
const CLAUDE_T3_MCP_SERVER = "t3-code";

// request_secret can wait an hour; exceed Claude's default 60 s timeout.
export const CLAUDE_T3_MCP_TOOL_TIMEOUT_MS = 65 * 60 * 1_000;

// allowedTools pre-approves calls; tools controls availability. Pre-approve T3 tools for headless modes,
// limited to annotated read-only tools in read-only sandboxes.

export function claudeMcpQueryOverrides(input: {
  readonly mcpSession: McpProviderSession.McpProviderSessionConfig | undefined;
  readonly readOnlySandbox: boolean;
  readonly allowedTools?: ReadonlyArray<string>;
}): {
  readonly allowedTools?: ReadonlyArray<string>;
  readonly mcpServers?: ClaudeQueryOptions["mcpServers"];
} {
  const session = input.mcpSession;
  if (session === undefined) {
    return input.allowedTools === undefined ? {} : { allowedTools: input.allowedTools };
  }
  const mcpAllowedTools = input.readOnlySandbox
    ? CLAUDE_READ_ONLY_T3_MCP_ALLOWED_TOOLS
    : [CLAUDE_T3_MCP_TOOL_WILDCARD];
  return {
    allowedTools: Array.from(new Set([...(input.allowedTools ?? []), ...mcpAllowedTools])),
    mcpServers: {
      [CLAUDE_T3_MCP_SERVER]: {
        type: "http",
        url: session.endpoint,
        headers: {
          Authorization: session.authorizationHeader,
        },
        timeout: CLAUDE_T3_MCP_TOOL_TIMEOUT_MS,
      },
    },
  };
}

function providerSession(input: {
  readonly providerSessionId: OrchestrationV2ProviderSession["id"];
  readonly providerInstanceId: ProviderInstanceId;
  readonly cwd: string | null;
  readonly model: string;
  readonly now: DateTime.Utc;
}): OrchestrationV2ProviderSession {
  return {
    id: input.providerSessionId,
    driver: CLAUDE_PROVIDER,
    providerInstanceId: input.providerInstanceId,
    status: "ready",
    cwd: input.cwd ?? process.cwd(),
    model: input.model,
    capabilities: ClaudeProviderCapabilitiesV2,
    createdAt: input.now,
    updatedAt: input.now,
    lastError: null,
  };
}
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 17

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:3939–4006](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L3939-L4006) · SHA-256 `2ede684449358ff79241a9b1a77e798a5f033ad393316549d37803868b72aa5a`

```typescript
            ...(disableBypassPermissionsMode === "disable" ? { disableBypassPermissionsMode } : {}),
            ...(nestedAutoMode === "disable" ? { disableAutoMode: nestedAutoMode } : {}),
          },
        }
      : {}),
  };
}

// --settings travels to the SDK as options.settings, whose type only allows "disable".
// Shapes the schema rejects keep their current pass-through; resolveBypassAvailability
// already treats them as a bypass failure.
const decodeClaudeLaunchArgBypassSettingsOption = Schema.decodeUnknownOption(ClaudeBypassSettings);
function claudeSdkLaunchArgSettings(settings: ClaudeSdkSettings): ClaudeSdkSettings {
  const decoded = decodeClaudeLaunchArgBypassSettingsOption(settings);
  return Option.isNone(decoded)
    ? settings
    : (claudeSdkBypassSettings(decoded.value) as ClaudeSdkSettings);
}

const ClaudePromptCacheTtl = Schema.Literals(["5m", "1h"]);
const decodeClaudePromptCacheTtl = Schema.decodeUnknownOption(ClaudePromptCacheTtl);
const decodeClaudeSubagentCacheSettings = Schema.decodeUnknownEffect(
  fromLenientJson(
    Schema.StructWithRest(
      Schema.Struct({ subagentPromptCacheTtl: Schema.optionalKey(ClaudePromptCacheTtl) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ),
  ),
);
const decodeClaudeCompactSettings = Schema.decodeUnknownEffect(
  Schema.fromJsonString(
    Schema.Struct({
      autoCompactEnabled: Schema.optionalKey(Schema.Unknown),
      autoCompactWindow: Schema.optionalKey(Schema.Unknown),
      modelSettings: Schema.optionalKey(Schema.Unknown),
    }),
  ),
);
const decodeClaudeCompactWindow = Schema.decodeUnknownOption(Schema.Int);
const decodeClaudeEnvSettings = Schema.decodeUnknownEffect(
  fromLenientJson(
    Schema.StructWithRest(
      Schema.Struct({ env: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)) }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ),
  ),
);

function claudeBypassAvailability(
  settings: typeof ClaudeBypassSettings.Type,
): ClaudeBypassAvailability {
  return {
    bypassDisabled: settings.permissions?.disableBypassPermissionsMode === "disable",
    autoDisabled:
      settings.disableAutoMode === "disable" || settings.permissions?.disableAutoMode === "disable",
  };
}

const CLAUDE_AUTO_DISABLED_BY_ORDER = [
  "managed-settings",
  "user-settings",
  "project-settings",
] as const satisfies ReadonlyArray<ProviderRuntimeModeLimitReason>;

/**
 * Which of Claude's permission modes its settings turn off for `cwd`, read from the settings
 * files without starting Claude. A setting cannot say what Claude decides at start-up, so a mode
 * reported available here can still be refused.
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 18

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:4032–4065](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L4032-L4065) · SHA-256 `dee9d5efa25d3ebb15906d4535c3088044cda97d82e4799e2e7a78080c468c4b`

```typescript
        resolveClaudeSettings({
          ...(cwd === null ? {} : { cwd }),
          settingSources: customHome ? ["project", "local"] : ["user", "project", "local"],
          serverManagedSettings: claudeSdkBypassSettings(remote),
        }),
      catch: (cause) => queryRunnerError(cause, "resolveSettings"),
    });
    const launchArgSettings = yield* readClaudeLaunchArgSettings({
      settings: input.settings,
      cwd,
      fileSystem,
      path,
    });
    const launch = yield* decodeClaudeLaunchArgBypassSettings(launchArgSettings ?? {});
    const sources = [resolved.effective, home, remote, launch].map(claudeBypassAvailability);
    const autoDisabledBy = new Set<ProviderRuntimeModeLimitReason>();
    if (claudeBypassAvailability(remote).autoDisabled) autoDisabledBy.add("managed-settings");
    // T3's own launch arguments and a custom Claude home are the person's, like user settings.
    if ([home, launch].some((source) => claudeBypassAvailability(source).autoDisabled)) {
      autoDisabledBy.add("user-settings");
    }
    for (const { source, settings } of resolved.sources) {
      if (!claudeBypassAvailability(settings).autoDisabled) continue;
      autoDisabledBy.add(
        source === "managed"
          ? "managed-settings"
          : source === "user"
            ? "user-settings"
            : source === "project" || source === "local"
              ? "project-settings"
              : "settings",
      );
    }
    const autoDisabled = sources.some((source) => source.autoDisabled);
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 19

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:4105–4160](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L4105-L4160) · SHA-256 `95d9324c49d130087d80b6c07645116520b12482228d565198fd95a18ec86163`

```typescript
  const policy = context.queryPolicy;
  return policy.installPermissionCallback || policy.permissionMode === "bypassPermissions";
}

function claudeRuntimeQueryPolicyKey(policy: ClaudeRuntimeQueryPolicy): string {
  return JSON.stringify({
    permissionMode: policy.permissionMode,
    tools: policy.tools,
    allowedTools: policy.allowedTools,
    allowDangerouslySkipPermissions: policy.allowDangerouslySkipPermissions,
    installPermissionCallback: policy.installPermissionCallback,
  });
}

// Live-query reuse must include MCP pre-approvals, which can differ for the same policy key.
export function claudeEffectiveQueryPolicyKey(
  queryPolicy: ClaudeRuntimeQueryPolicy,
  mcpOverrides: {
    readonly allowedTools?: ReadonlyArray<string>;
    readonly mcpServers?: ClaudeQueryOptions["mcpServers"];
  },
  // Folders are fixed when a query starts, so a changed list needs a new one.
  workspace?: ProviderAdapter.ProviderAdapterV2RuntimePolicy["workspace"],
): string {
  return JSON.stringify({
    workspace,
    runtimePolicy: claudeRuntimeQueryPolicyKey({
      ...queryPolicy,
      ...(mcpOverrides.allowedTools === undefined
        ? {}
        : { allowedTools: mcpOverrides.allowedTools }),
    }),
    mcpServers: mcpOverrides.mcpServers,
  });
}

type ClaudeToolItemType = Extract<
  OrchestrationV2TurnItem["type"],
  "command_execution" | "file_change" | "dynamic_tool" | "web_search"
>;

interface ClaudeToolClassification {
  readonly normalizedName: string;
  readonly itemType: ClaudeToolItemType;
  readonly requestKind: ProviderRequestKind;
}

function normalizedClaudeToolName(toolName: string): string {
  return toolName.toLowerCase().replaceAll(/[\s_-]/g, "");
}

const CLAUDE_KNOWN_TOOL_CLASSIFICATIONS: Record<
  string,
  {
    readonly itemType: ClaudeToolItemType;
    readonly requestKind: ProviderRequestKind;
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 20

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:6122–6155](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L6122-L6155) · SHA-256 `c736c7a85d126cd646869446cd3f16c61ad022163de8afb2d37115670007ecb4`

```typescript
      status: Schema.Literals(["pending", "in_progress", "completed"]),
      metadata: Schema.optional(Schema.Record(Schema.String, Schema.Unknown)),
    }),
  ),
);

const readClaudeTaskList = Effect.fnUntraced(
  function* (input: {
    readonly environment: NodeJS.ProcessEnv;
    readonly cwd: string | null | undefined;
    readonly nativeThreadId: string;
  }) {
    const fileSystem = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const configDirOverride = input.environment.CLAUDE_CONFIG_DIR?.trim();
    const configDir = configDirOverride
      ? path.resolve(input.cwd ?? ".", configDirOverride)
      : yield* resolveClaudeHomePath({ homePath: "" });
    const listId = input.environment.CLAUDE_CODE_TASK_LIST_ID?.trim() || input.nativeThreadId;
    const directory = path.join(configDir, "tasks", listId.replace(/[^a-zA-Z0-9_-]/g, "-"));
    const tasks = new Map<string, Omit<OrchestrationV2PlanStep, "id">>();
    const names = (yield* fileSystem.readDirectory(directory))
      .filter((name) => /^\d+\.json$/.test(name))
      .toSorted((left, right) => Number.parseInt(left, 10) - Number.parseInt(right, 10));
    for (const name of names) {
      const contents = yield* fileSystem
        .readFileString(path.join(directory, name))
        .pipe(Effect.orElseSucceed(() => ""));
      const task = Option.getOrUndefined(decodeClaudeTaskFile(contents));
      if (task === undefined || task.metadata?._internal) continue;
      tasks.set(task.id, {
        text: task.subject,
        status: task.status === "in_progress" ? "running" : task.status,
      });
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 21

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:6171–6204](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L6171-L6204) · SHA-256 `a36999e2c153e4d3365bb80026f6d5bb1948964b2314f42e1c674b994bc5d240`

```typescript
  const plan = typeof value === "object" && value !== null ? Reflect.get(value, "plan") : undefined;
  return typeof plan === "string" && plan.trim().length > 0 ? plan.trim() : null;
}

export interface ClaudeAdapterV2Options {
  readonly instanceId: ProviderInstanceId;
  readonly settings: ClaudeSettings;
  readonly modelCatalog?: Effect.Effect<ClaudeModelCatalog>;
  readonly environment: NodeJS.ProcessEnv;
  readonly attachmentsDir: string;
  readonly fileSystem: FileSystem.FileSystem;
  readonly path: Path.Path;
  readonly random: SecureRandom.SecureRandom["Service"];
  readonly idAllocator: IdAllocator.IdAllocatorV2["Service"];
  readonly queryRunner: ClaudeAgentSdkQueryRunnerShape;
  readonly scopedLimitNames?: Ref.Ref<ClaudeScopedLimitNames>;
  readonly onUsageLimits?: ManagedServerProvider["applyUsageLimits"];
  /**
   * Called with the requested cwd on a process's first init message, after its synchronous
   * SessionStart hooks have run, so cwd-keyed workspace scans can be refreshed.
   */
  readonly onSessionInit?: (cwd: string) => Effect.Effect<void>;
  /**
   * Applies Claude Code's reported model ids for a turn's cwd, so turns send ids its backend
   * accepts. Defaults to the catalog unchanged.
   */
  readonly routeModelCatalog?: (
    catalog: ClaudeModelCatalog,
    cwd: string | null,
    launchSettings?: ClaudeSdkSettings,
  ) => Effect.Effect<ClaudeModelCatalog>;
  readonly continuationRequests?: {
    readonly offer: (
      request: ProviderContinuationRequests.ProviderContinuationRequest,
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 22

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:6308–6361](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L6308-L6361) · SHA-256 `a33dfd3b6b29c146f0f682273852ab988f053c92f073c991f1a6264754929cac`

```typescript
              path.join(localDirectory, ".claude", "settings.local.json"),
              ...(localDirectory === cwd ? [] : [path.join(cwd, ".claude", "settings.local.json")]),
              path.join(cwd, ".claude", "settings.json"),
            ]),
        path.join(homePath, "settings.json"),
      ];
    },
  );
  // Settings env beats the process env, --settings over local over project over user, and a local
  // file an older Claude Code left in cwd applies under the root one. resolveSettings reads local
  // from cwd only.
  const resolveClaudeEnv = Effect.fn("ClaudeAdapterV2.resolveClaudeEnv")(function* (
    cwd: string | null,
    launchArgSettings: ClaudeSdkSettings | undefined,
    name: string,
  ) {
    const launchValue = launchArgSettings?.env?.[name];
    if (typeof launchValue === "string") return launchValue;
    for (const settingsFile of yield* settingsFilesByPrecedence(cwd)) {
      const value = yield* readSettingsEnv(settingsFile, name);
      if (value !== undefined) return value;
    }
    return adapterOptions.environment[name];
  });
  const resolveToolSearchOverride = (
    cwd: string | null,
    launchArgSettings: ClaudeSdkSettings | undefined,
  ) =>
    resolveClaudeEnv(cwd, launchArgSettings, "ENABLE_TOOL_SEARCH").pipe(
      Effect.map(claudeToolSearchOverride),
    );

  const resolveAutoCompactWindow = Effect.fn("ClaudeAdapterV2.resolveAutoCompactWindow")(function* (
    cwd: string | null,
    modelSelection: ModelSelection,
    launchArgSettings: ClaudeSdkSettings | undefined,
  ) {
    // With auto-compaction off Claude never compacts, so there is no threshold to report.
    for (const name of ["DISABLE_COMPACT", "DISABLE_AUTO_COMPACT"]) {
      const value = yield* resolveClaudeEnv(cwd, launchArgSettings, name);
      if (isClaudeEnvTruthy(value)) return "";
    }
    const launchEnabled = launchArgSettings?.autoCompactEnabled;
    let autoCompactEnabled = typeof launchEnabled === "boolean" ? launchEnabled : undefined;
    for (const settingsFile of yield* settingsFilesByPrecedence(cwd)) {
      if (autoCompactEnabled !== undefined) break;
      const settings = yield* fileSystem.readFileString(settingsFile).pipe(
        Effect.flatMap(decodeClaudeCompactSettings),
        Effect.orElseSucceed(() => undefined),
      );
      if (typeof settings?.autoCompactEnabled === "boolean") {
        autoCompactEnabled = settings.autoCompactEnabled;
      }
    }
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 23

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:7244–7277](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L7244-L7277) · SHA-256 `c97aa13f395cc16c96a49a44f8e22d7d1d35c19be8a9951622eb4f2efb199607`

```typescript
              return;
            }
            const enriched = withAdapterNativeMetadata(providerThread, nativeThreadId);
            yield* Ref.update(lastProviderThreadByNativeThread, (current) =>
              new Map(current).set(nativeThreadId, enriched),
            );
          });

        // `claude --resume` shows the native title. A failed or timed-out rename forgets the
        // applied title so the next turn, even after a restart, sends it again.
        const applySessionTitle = Effect.fn("ClaudeAdapterV2.applySessionTitle")(function* (
          query: ClaudeAgentSdkQuerySession,
          nativeThreadId: string,
          title: string,
        ) {
          if (appliedSessionTitles.get(nativeThreadId) === title) return;
          const renamed = yield* query
            .renameSession(title)
            .pipe(Effect.timeout("10 seconds"), Effect.isSuccess);
          if (renamed) {
            appliedSessionTitles.set(nativeThreadId, title);
          } else {
            appliedSessionTitles.delete(nativeThreadId);
          }
          const remembered = (yield* Ref.get(lastProviderThreadByNativeThread)).get(nativeThreadId);
          if (remembered !== undefined) {
            yield* rememberProviderThread(remembered);
          }
        });

        const rosterForNativeThread = (
          all: ReadonlyMap<string, Map<string, OrchestrationV2PendingBackgroundTask>>,
          nativeThreadId: string,
        ): Map<string, OrchestrationV2PendingBackgroundTask> =>
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 24

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:12776–12809](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L12776-L12809) · SHA-256 `88a220f8103e2922a228219678a1c49e9f04c2770095d91a24a6d72d324a0796`

```typescript
              // afterward the cache also records an unavailable store.
              const storedTaskList =
                !taskLists.has(liveQuery.nativeThreadId) &&
                !(
                  toolCall.toolName === "TaskList" &&
                  Array.isArray(claudeTaskField(outputValue, "tasks"))
                )
                  ? yield* readClaudeTaskList({
                      environment: adapterOptions.environment,
                      cwd: context.input.runtimePolicy.cwd,
                      nativeThreadId: liveQuery.nativeThreadId,
                    }).pipe(
                      Effect.provideService(FileSystem.FileSystem, fileSystem),
                      Effect.provideService(Path.Path, path),
                    )
                  : undefined;
              const taskList =
                applyClaudeTaskTool(
                  knownTaskList ?? storedTaskList ?? new Map(),
                  toolCall.toolName,
                  claudeNativeToolInputValue(toolCall.input),
                  outputValue,
                ) ?? storedTaskList;
              yield* Ref.set(
                taskListsByNativeThread,
                new Map(taskLists).set(liveQuery.nativeThreadId, taskList ?? knownTaskList),
              );
              if (taskList !== undefined) {
                yield* emitClaudePlanProjection({
                  context,
                  nativeItemId: `claude-tasks:${context.providerTurnId}`,
                  kind: "todo_list",
                  steps: claudeTaskSteps(taskList),
                }).pipe(Effect.orDie);
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 25

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:13675–13708](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L13675-L13708) · SHA-256 `381b02d807417ce262cd9e0056c565228ddb6c58b4d1823ae38bfedff64af43f`

```typescript
            // No card was shown, so the user made no choice. MCP reserves
            // "decline" for an explicit no; "cancel" tells the server the
            // request was dismissed and may be asked another way.
            return { action: "cancel" } satisfies ElicitationResult;
          }
          // T3's own tools leave what they ask with the thread's MCP session while they wait.
          // A request is T3's when it is one of those, whatever a server calls itself.
          const ownRequest =
            request.serverName === CLAUDE_T3_MCP_SERVER
              ? yield* mcpSessions.findApprovalRequest(context.input.threadId, request.message)
              : undefined;
          const grantKey = `${request.serverName}\u0000${request.message}`;
          // T3 Code asks only when a person has to answer, so its own request is never answered
          // from an earlier answer and offers none to remember.
          if (
            ownRequest === undefined &&
            (yield* Ref.get(mcpElicitationSessionGrants)).has(grantKey)
          ) {
            return acceptance;
          }
          // The CLI waits on this answer, so a turn held for its prompt echo
          // must show its output now, as canUseTool does.
          if (context.heldRootFrames.length > 0) {
            yield* releaseHeldRootFrames(context);
          }

          // The SDK's requestId names this control request; T3 allocates its own
          // runtime request id from it.
          const nativeRequestId = `mcp-elicitation:${callbackOptions.requestId}`;
          const artifacts = yield* buildApprovalRequestArtifacts({
            context,
            nativeItemId: nativeRequestId,
            nativeRequestId,
            requestKind: "mcp-elicitation",
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 26

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:14049–14082](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L14049-L14082) · SHA-256 `0851fddc435ca05a3e0aad4b0df377e72c66003a8cd5b42fc9f251fda2731fa5`

```typescript
              }),
            );
          const mcpOverrides = claudeMcpQueryOverrides({
            mcpSession,
            readOnlySandbox:
              sandboxPolicyKindForClaudeRuntimePolicy(turnInput.runtimePolicy) === "readOnly",
            ...(queryPolicy.allowedTools === undefined
              ? {}
              : { allowedTools: queryPolicy.allowedTools }),
          });
          const queryPolicyKey = claudeEffectiveQueryPolicyKey(
            queryPolicy,
            mcpOverrides,
            turnInput.runtimePolicy.workspace,
          );
          const resumeSessionAt = yield* getNativeConversationHeadId(turnInput.providerThread);
          const existing = yield* Ref.get(queryContext);
          // Continuations drain existing output without prompting; retain the live process regardless of selection.
          if (
            existing !== null &&
            existing.nativeThreadId === nativeThreadId &&
            !existing.stopping &&
            isClaudeProviderContinuationTurn(turnInput)
          ) {
            return existing;
          }
          let replaceStaleProcess = false;
          if (
            !turnInput.resume &&
            existing !== null &&
            existing.nativeThreadId === nativeThreadId &&
            existing.queryPolicyKey === queryPolicyKey &&
            !existing.stopping &&
            // A pinned head already decides where a fresh process resumes.
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 27

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:14245–14289](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L14245-L14289) · SHA-256 `61557a6ea6231da2cba4b5abf53fb600df2c993439efc418612673d8e15a381f`

```typescript
            attachmentsDir,
            settings: adapterOptions.settings,
            // Delegated threads have no one typing, so they never ask for suggestions.
            promptSuggestions:
              !isDelegatedAppThread(turnInput.appThread) && (yield* promptSuggestionsEnabled),
            ...(launchArgSettings === undefined
              ? {}
              : { sdkSettings: claudeSdkLaunchArgSettings(launchArgSettings) }),
            environment: claudeQueryEnvironment(
              adapterOptions.environment,
              turnInput.appThread,
              turnInput.appThread.lineage.relationshipToParent === "subagent"
                ? yield* resolveSubagentPromptCacheTtl(turnInput.runtimePolicy.cwd)
                : undefined,
              shouldResume,
            ),
            tools: queryPolicy.tools ?? CLAUDE_CODE_PRESET_TOOLS,
            ...(mcpOverrides.allowedTools === undefined
              ? {}
              : { allowedTools: mcpOverrides.allowedTools }),
            ...(mcpOverrides.mcpServers === undefined
              ? {}
              : { mcpServers: mcpOverrides.mcpServers }),
            deviceToolsAvailable: mcpSession?.capabilities?.has("device") === true,
            permissionMode: queryPolicy.permissionMode,
            ...(queryPolicy.allowDangerouslySkipPermissions === undefined
              ? {}
              : {
                  allowDangerouslySkipPermissions: queryPolicy.allowDangerouslySkipPermissions,
                }),
            canUseTool,
            onUserDialog,
            onElicitation,
            onStop,
            supportedDialogKinds: ["resume_return"],
            ...(appendSystemPromptFileText === undefined ? {} : { appendSystemPromptFileText }),
            ...(toolSearchOverride === undefined ? {} : { toolSearchOverride }),
          });
          const resolvedTurnCwd = yield* fileSystem
            .realPath(turnInput.runtimePolicy.cwd ?? ".")
            .pipe(Effect.orElseSucceed(() => turnInput.runtimePolicy.cwd));
          // Read right before opening so an update during startup counts too.
          const openQueryRuntime = readProgram.pipe(
            Effect.flatMap((program) =>
              queryRunner
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 28

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:16032–16065](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L16032-L16065) · SHA-256 `4577bd8ad1db89217c9bb12fdf10b7c5d3a0d82c515c4946d3f3f6214b618d70`

```typescript
              const upToMessageId = yield* resolveClaudeForkUpToMessageId(forkInput);
              // A moved project still has its transcript under the original cwd.
              // Let the SDK find the session by ID within this Claude home.
              const forkOptions: ForkSessionOptions =
                upToMessageId === undefined ? {} : { upToMessageId };
              const forked = yield* queryRunner.forkSession({
                sessionId: sourceNativeThreadId,
                options: forkOptions,
                environment: adapterOptions.environment,
                threadId: forkInput.targetThreadId,
                providerSessionId: input.providerSessionId,
              });
              yield* Ref.update(openedNativeThreads, (current) => {
                const updated = new Set(current);
                updated.add(forked.sessionId);
                return updated;
              });
              const now = yield* DateTime.now;
              // Native forks retain document/image history. Inherit full current
              // usage even at an earlier fork point; this is conservative.
              const claudeAttachmentBudget =
                forkInput.sourceProviderThread.nativeMetadata?.claudeAttachmentBudget;
              return makeProviderThread({
                idAllocator,
                providerInstanceId: adapterOptions.instanceId,
                appThreadId: forkInput.targetThreadId,
                ownerNodeId: forkInput.ownerNodeId ?? null,
                providerSessionId: input.providerSessionId,
                nativeThreadId: forked.sessionId,
                forkedFrom: {
                  providerThreadId: forkInput.sourceProviderThread.id,
                  ...(forkInput.providerTurnId === undefined
                    ? {}
                    : { providerTurnId: forkInput.providerTurnId }),
```

## apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts · launch 29

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts:16135–16177](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts#L16135-L16177) · SHA-256 `7e8045e5c474771d7451b552d1b6fd430a57cd8281e10c3c6d44d5747a6f16f8`

```typescript
    const serverConfig = yield* ServerConfig.ServerConfig;
    const continuationRequests = yield* ProviderContinuationRequests.ProviderContinuationRequests;
    const installationGate = yield* ProviderInstallationGate.ProviderInstallationGate;
    const baseEnvironment = yield* mergeClaudeProcessEnvironment(
      config,
      environment,
      hostEnvironment,
    );
    const claudeEnvironment = yield* makeClaudeEnvironment(config, baseEnvironment);
    const path = yield* Path.Path;
    const random = yield* SecureRandom.SecureRandom;
    const binaryPath = yield* resolveClaudeSdkExecutablePath(
      expandHomePath(config.binaryPath, yield* HostProcess.HomeDirectory),
      claudeEnvironment,
    );
    return yield* makeClaudeAdapterV2({
      instanceId,
      settings: { ...config, enabled, binaryPath },
      environment: claudeEnvironment,
      attachmentsDir: serverConfig.attachmentsDir,
      fileSystem,
      path,
      random,
      idAllocator,
      queryRunner,
      continuationRequests,
      installationGate,
      ...hooks,
    });
  },
  (effect, input, _hooks) =>
    effect.pipe(
      Effect.mapError(
        (cause) =>
          new ProviderAdapterDriverCreateError({
            driver: CLAUDE_PROVIDER,
            instanceId: input.instanceId,
            detail: "Failed to create Claude Agent SDK adapter.",
            cause,
          }),
      ),
    ),
);
```

## apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts:89–124](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L89-L124) · SHA-256 `d6522555976a6fad1eee57915393ae826db6f4c71135e7b6b8b002dfaca9be61`

```typescript
  ProviderApprovalOption,
  ProviderApprovalPushHooks,
  ProviderRequestKind,
  ProviderThreadId,
  ProviderTurnId,
  ProviderInstanceId,
  RuntimeMode,
} from "@t3tools/contracts";
import * as CodexClient from "effect-codex-app-server/client";
import * as CodexErrors from "effect-codex-app-server/errors";
import * as CodexSchema from "effect-codex-app-server/schema";
import * as Cause from "effect/Cause";
import * as Context from "effect/Context";
import * as Digest from "effect/crypto/Digest";
import * as DateTime from "effect/DateTime";
import * as Deferred from "effect/Deferred";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import * as Fiber from "effect/Fiber";
import * as FileSystem from "effect/FileSystem";
import * as Function from "effect/Function";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";
import * as Path from "effect/Path";
import * as Queue from "effect/Queue";
import * as Ref from "effect/Ref";
import * as Schema from "effect/Schema";
import * as Scope from "effect/Scope";
import * as Semaphore from "effect/Semaphore";
import * as Stream from "effect/Stream";
import { FetchHttpClient, HttpClient } from "effect/http";
import { ChildProcess, ChildProcessSpawner } from "effect/process";

import { resolveAttachmentPath, resolveAttachmentPathById } from "../../attachmentStore.ts";
import * as PortScanner from "../../preview/PortScanner.ts";
import { getCodexServiceTierOptionValue } from "../../codexModelOptions.ts";
```

## apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts:190–224](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L190-L224) · SHA-256 `14e6660358a7145d51854f2effc91152a5f0a1d3f98f9e42c1d02bdc328cece8`

```typescript
// Diff parsers split at Git headers once one exists, so each file of a multi-file patch needs its own.
function codexMultiFilePatch(
  changes: ReadonlyArray<CodexSchema.V2ItemCompletedNotification__FileUpdateChange>,
): string {
  return changes
    .map(({ path, kind, diff }) => {
      const oldPath = path;
      const newPath = (kind.type === "update" && kind.move_path) || path;
      const git = `diff --git ${JSON.stringify(`a/${oldPath}`)} ${JSON.stringify(`b/${newPath}`)}\n`;
      if (kind.type === "update" && diff.startsWith("diff --git ")) return diff;
      if (kind.type === "update" && diff.startsWith("--- ")) return `${git}${diff}`;
      let hunks = diff;
      // Codex records added and deleted files as their raw contents.
      if (kind.type !== "update") {
        const lines = diff.split("\n");
        const hasFinalNewline = diff.endsWith("\n");
        if (hasFinalNewline) lines.pop();
        const added = kind.type === "add";
        const range = `1,${lines.length}`;
        hunks = `@@ -${added ? "0,0" : range} +${added ? range : "0,0"} @@\n${lines.map((line) => `${added ? "+" : "-"}${line}`).join("\n")}\n${hasFinalNewline ? "" : "\\ No newline at end of file\n"}`;
      }
      const before = kind.type === "add" ? "/dev/null" : JSON.stringify(`a/${oldPath}`);
      const after = kind.type === "delete" ? "/dev/null" : JSON.stringify(`b/${newPath}`);
      return `${git}--- ${before}\n+++ ${after}\n${hunks}`;
    })
    .map((section) => (section.endsWith("\n") ? section : `${section}\n`))
    .join("");
}

// The prompt states the operation being approved; Codex's `reason` goes to the item's `reason`.
function codexFileChangeApprovalPrompt(input: {
  readonly grantRoot?: string | null;
  readonly fileChanges?: CodexFileChangeKinds;
}): string | undefined {
  const entries = Object.entries(input.fileChanges ?? {}).toSorted(([left], [right]) =>
```

## apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts · launch 3

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts:460–493](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L460-L493) · SHA-256 `534c063b329a25fcd51413a5728557834ba41ec7bca8cb159be8fbd0a283fc91`

```typescript
}

const CODEX_THREAD_IN_USE_MESSAGE =
  "This conversation is open in another Codex client, such as the Codex app, the Codex CLI, or an IDE extension. Codex lets one client write to a conversation at a time. Quit that client, then send your message again.";

const isCodexAppServerRequestError = Schema.is(CodexErrors.CodexAppServerRequestError);

// Codex holds a per-thread writer lock for as long as a thread stays loaded in
// any app-server sharing the same CODEX_HOME, and reports a conflict this way.
function isCodexActiveWriterError(error: unknown): boolean {
  return (
    isCodexAppServerRequestError(error) &&
    error.code === -32600 &&
    error.errorMessage.includes("already has an active writer")
  );
}

function isCodexThreadNotFoundError(error: unknown): boolean {
  return (
    isCodexAppServerRequestError(error) &&
    error.code === -32600 &&
    error.errorMessage.startsWith("thread not found:")
  );
}

function codexTimestamp(seconds: number | null | undefined): DateTime.Utc {
  return seconds === null || seconds === undefined
    ? DateTime.nowUnsafe()
    : DateTime.makeUnsafe(seconds * 1000);
}

function codexUserMessageText(
  content: ReadonlyArray<CodexSchema.V2ItemCompletedNotification__UserInput>,
): string {
```

## apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts · launch 4

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts:623–673](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L623-L673) · SHA-256 `5a9e31be2781f03ac5a69cc81b3f70b0469492a8f3cfb04a2bf903874a5fbfd9`

```typescript
  }
  return resultOutput === undefined
    ? { error: item.error.message }
    : { error: item.error.message, result: resultOutput };
}

// A hung MCP resource read must not hold run ingestion open.
const MCP_APP_CAPTURE_TIMEOUT = "20 seconds";
// Session setup and turn start requests answer promptly; silence this long means a wedged app-server.
const CODEX_APP_SERVER_REQUEST_DEADLINE = "2 minutes";

class CodexAppServerUnresponsiveError extends Schema.TaggedError<CodexAppServerUnresponsiveError>()(
  "CodexAppServerUnresponsiveError",
  { method: Schema.String },
) {
  override get message() {
    return `Codex app-server did not answer ${this.method} within ${CODEX_APP_SERVER_REQUEST_DEADLINE}.`;
  }
}

class CodexAppServerRetiredError extends Schema.TaggedError<CodexAppServerRetiredError>()(
  "CodexAppServerRetiredError",
  {},
) {
  override get message() {
    return "Codex app-server was retired and accepts no new work.";
  }
}

function codexMcpAppResourceUri(item: CodexDynamicToolItem): string | undefined {
  if (item.type !== "mcpToolCall") return undefined;
  const uri = item.mcpAppUi?.resourceUri ?? item.mcpAppResourceUri ?? item.appContext?.resourceUri;
  return typeof uri === "string" && uri.startsWith(MCP_APP_RESOURCE_SCHEME) ? uri : undefined;
}

const CODEX_IMAGE_DATA_URL = /^data:(image\/[a-z0-9.+-]+);base64,([A-Za-z0-9+/=]+)$/i;

export function codexDynamicToolOutput(
  item: Extract<CodexDynamicToolItem, { readonly type: "dynamicToolCall" }>,
): unknown | undefined {
  if (item.contentItems !== null && item.contentItems !== undefined) {
    return item.contentItems.map((content) => {
      if (content.type !== "inputImage") return content;
      const match = CODEX_IMAGE_DATA_URL.exec(content.imageUrl);
      return match?.[1] && match[2]
        ? { type: "image", mimeType: match[1].toLowerCase(), data: match[2] }
        : content;
    });
  }
  return item.success === false ? { success: false } : undefined;
}
```

## apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts · launch 5

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts:1660–1793](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L1660-L1793) · SHA-256 `430bf8e412058a77c43456a5c879643dc793d04ec0d21c3c239ff8245447c002`

```typescript

export interface CodexAppServerClientFactoryShape {
  readonly open: (input: {
    readonly instanceId: ProviderInstanceId;
    readonly threadId: ThreadId;
    readonly providerSessionId: OrchestrationV2ProviderSession["id"];
    readonly runtimePolicy: ProviderAdapter.ProviderAdapterV2RuntimePolicy;
    readonly settings: CodexSettings;
    readonly environment: NodeJS.ProcessEnv;
  }) => Effect.Effect<
    CodexClient.CodexAppServerClient["Service"],
    ProviderAdapter.ProviderAdapterOpenSessionError,
    Scope.Scope
  >;
}

export class CodexAppServerClientFactory extends Context.Service<
  CodexAppServerClientFactory,
  CodexAppServerClientFactoryShape
>()("t3/orchestration-v2/Adapters/CodexAdapterV2/CodexAppServerClientFactory") {}

/** MCP startup grace in milliseconds; the 1 s default excludes cold npx/uvx servers from the first model request. */
export const CODEX_THREAD_CONFIG = {
  "tools.update_plan.enabled": true,
  mcp_optional_startup_grace_ms: 10_000,
  // Tool calls stop waiting on the detailed reasoning summary. Codex applies it only to its
  // built-in OpenAI provider and sends each summary section whole, not as token deltas.
  "features.concurrent_reasoning_summaries": true,
} as const;

// request_secret can wait an hour; keep Codex's MCP timeout above that.
const CODEX_T3_MCP_TOOL_TIMEOUT_SEC = 65 * 60;
const CODEX_T3_MCP_SERVER = "t3-code";
// Holds T3 tools Codex must call directly, never from Code Mode. Calls arrive as
// `t3-code-direct.<tool>`; t3McpToolPresentation.ts must keep resolving that form.
const CODEX_T3_DIRECT_MCP_SERVER = "t3-code-direct";
// The names this adapter registers T3's MCP server under, and so the ones Codex gives for it.
const CODEX_T3_MCP_SERVERS: ReadonlySet<string> = new Set([
  CODEX_T3_MCP_SERVER,
  CODEX_T3_DIRECT_MCP_SERVER,
]);
const CODEX_DIRECT_ONLY_T3_TOOLS = ["t3_thread_wait", "delegate_task"];

/** Names of the stdio MCP servers in a `config/read` config, the ones Codex starts per thread. */
function codexStdioMcpServerNames(mcpServers: unknown): ReadonlyArray<string> {
  if (mcpServers === null || typeof mcpServers !== "object") return [];
  return Object.entries(mcpServers)
    .filter(
      ([name, server]) =>
        // Codex splits config override keys on every dot.
        !name.includes(".") &&
        server !== null &&
        typeof server === "object" &&
        typeof Reflect.get(server, "command") === "string",
    )
    .map(([name]) => name);
}

function codexThreadRuntimeParams(input: {
  readonly threadId: ThreadId | null;
  readonly mcpSession: McpProviderSession.McpProviderSessionConfig | undefined;
  readonly stdioMcpServers?: ReadonlyArray<string>;
  readonly modelSelection?: { readonly model: string };
  readonly runtimePolicy?: ProviderAdapter.ProviderAdapterV2RuntimePolicy;
}): {
  readonly cwd?: string;
  readonly model?: string;
  readonly config: Readonly<Record<string, Schema.Json>>;
} {
  const { mcpSession } = input;
  const t3Server =
    mcpSession === undefined
      ? undefined
      : {
          url: mcpSession.endpoint,
          tool_timeout_sec: CODEX_T3_MCP_TOOL_TIMEOUT_SEC,
          http_headers: { Authorization: mcpSession.authorizationHeader },
        };
  return {
    ...(input.runtimePolicy?.cwd == null ? {} : { cwd: input.runtimePolicy.cwd }),
    ...(input.modelSelection === undefined ? {} : { model: input.modelSelection.model }),
    config: {
      ...CODEX_THREAD_CONFIG,
      // One app-server serves many threads, so the id goes in per-thread shell config, not its env.
      ...(input.threadId === null
        ? {}
        : {
            [`shell_environment_policy.set.${PortScanner.AGENT_THREAD_ENV}`]: input.threadId,
            // Codex starts the user's stdio MCP servers per thread, outside the shell policy.
            ...Object.fromEntries(
              (input.stdioMcpServers ?? []).map((name) => [
                `mcp_servers.${name}.env.${PortScanner.AGENT_THREAD_ENV}`,
                input.threadId,
              ]),
            ),
          }),
      ...(t3Server === undefined
        ? {}
        : {
            // Override only T3's servers so launch-argument MCP servers survive.
            [`mcp_servers.${CODEX_T3_MCP_SERVER}`]: {
              ...t3Server,
              disabled_tools: CODEX_DIRECT_ONLY_T3_TOOLS,
            },
            // Code Mode runs a blocking wait or delegate wait as a nested call, and the model
            // keeps polling it. A second, direct-only registration makes it a plain tool call.
            [`mcp_servers.${CODEX_T3_DIRECT_MCP_SERVER}`]: {
              ...t3Server,
              enabled_tools: CODEX_DIRECT_ONLY_T3_TOOLS,
              omit_tools_from: ["code_mode", "deferred"],
            },
          }),
    },
  };
}

const decodeCodexResumeMetadata = Schema.decodeUnknownEffect(
  Schema.Struct({ thread: Schema.Struct({ id: Schema.String, updatedAt: Schema.Number }) }),
);

const CodexChildSelection = Schema.Struct({
  thread: Schema.Struct({ id: Schema.String }),
  model: Schema.NullOr(Schema.String),
  reasoningEffort: Schema.optional(Schema.NullOr(Schema.String)),
  serviceTier: Schema.optional(Schema.NullOr(Schema.String)),
});
const decodeCodexChildModel = Schema.decodeUnknownEffect(CodexChildSelection);

const decodeCodexChildThread = Schema.decodeUnknownEffect(
  Schema.Struct({
    thread: Schema.Struct({
      id: Schema.String,
      model: Schema.optional(Schema.NullOr(Schema.String)),
      reasoningEffort: Schema.optional(Schema.NullOr(Schema.String)),
```

## apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts · launch 6

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts:1797–1871](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L1797-L1871) · SHA-256 `5e739a50aa59d546a45678ea98ddd90f1e8312820a046db6792e26296621f450`

```typescript

// Without a deadline the spawner waits indefinitely for a process that ignores SIGTERM.
const CODEX_APP_SERVER_FORCE_KILL_AFTER = "2 seconds";

export const makeCodexAppServerSpawnCommand = Effect.fn(
  "CodexAdapterV2.makeCodexAppServerSpawnCommand",
)(function* (input: {
  readonly command: string;
  readonly args: ReadonlyArray<string>;
  readonly cwd?: string | undefined;
  readonly env?: NodeJS.ProcessEnv | undefined;
  readonly extendEnv?: boolean | undefined;
  readonly threadId?: string | undefined;
}) {
  const launch = yield* (yield* AgentScope).wrap({
    command: input.command,
    args: input.args,
    name: "codex",
    threadId: input.threadId,
    env: input.env,
    shared: true,
  });
  const spawnCommand = yield* resolveSpawnCommand(launch.command, launch.args, {
    ...(input.env === undefined ? {} : { env: input.env }),
    ...(input.extendEnv === undefined ? {} : { extendEnv: input.extendEnv }),
  });
  return ChildProcess.make(spawnCommand.command, spawnCommand.args, {
    ...(input.cwd === undefined ? {} : { cwd: input.cwd }),
    ...(input.env === undefined ? {} : { env: input.env }),
    ...(input.extendEnv === undefined ? {} : { extendEnv: input.extendEnv }),
    shell: spawnCommand.shell,
    forceKillAfter: CODEX_APP_SERVER_FORCE_KILL_AFTER,
  });
});

function readCodexProtocolPath(value: unknown, ...path: ReadonlyArray<string>): unknown {
  let current = value;
  for (const key of path) {
    if (current === null || typeof current !== "object") return undefined;
    current = Reflect.get(current, key);
  }
  return current;
}

/** Codex sets this on every command it starts, to that command's item id. */
const CODEX_COMMAND_ITEM_ENV = "CODEX_TOOL_CALL_ID";
const CODEX_THREAD_ENV_CONFIG_KEY = `shell_environment_policy.set.${PortScanner.AGENT_THREAD_ENV}`;

/**
 * One app-server serves every Codex thread on an instance, so each frame is routed to the
 * T3 thread it belongs to. Frames tied to no thread, such as `initialize`, go to the global log.
 */
function makeCodexProtocolThreadRouter() {
  const threadIdsByNativeId = new Map<string, ThreadId>();
  const threadIdsByRequest = new Map<string, ThreadId>();
  return (direction: "incoming" | "outgoing", frame: unknown): ThreadId | null => {
    const id = readCodexProtocolPath(frame, "id");
    const method = readCodexProtocolPath(frame, "method");
    const isRequest = typeof method === "string";
    const requestKey =
      typeof id === "string" || typeof id === "number"
        ? `${isRequest === (direction === "outgoing") ? "client" : "server"}:${id}`
        : undefined;
    if (!isRequest) {
      if (requestKey === undefined) return null;
      const threadId = threadIdsByRequest.get(requestKey);
      threadIdsByRequest.delete(requestKey);
      const nativeThreadId = readCodexProtocolPath(frame, "result", "thread", "id");
      if (threadId !== undefined && typeof nativeThreadId === "string") {
        threadIdsByNativeId.set(nativeThreadId, threadId);
      }
      return threadId ?? null;
    }

    const params = readCodexProtocolPath(frame, "params");
```

## apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts · launch 7

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts:1912–1945](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L1912-L1945) · SHA-256 `94a2da3f3e0c7629382c0dfb3ce982ccb0550a6b953f1811f71a1adcc3c93f26`

```typescript
  const routeThread = makeCodexProtocolThreadRouter();
  return (event) => {
    if (!shouldPersistProviderEvent("native", event)) return Effect.void;
    const threadId = event.stage === "decoded" ? routeThread(event.direction, event.payload) : null;
    return nativeEventLogger
      .write(
        {
          provider: CODEX_PROVIDER,
          protocol: "codex.app-server",
          kind: "protocol",
          providerSessionId: input.providerSessionId,
          event: redactCodexProtocolValue(boundProviderEventForLogging(event)),
        },
        threadId,
      )
      .pipe(Effect.ignore);
  };
}

function redactCodexProtocolValue(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(redactCodexProtocolValue);
  }
  if (value === null || typeof value !== "object") {
    if (typeof value !== "string") {
      return value;
    }
    if (/^Bearer\s+/i.test(value)) {
      return "[REDACTED]";
    }
    const trimmed = value.trim();
    if (
      !(
        (trimmed.startsWith("{") && trimmed.endsWith("}")) ||
```

## apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts · launch 8

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts:1995–2051](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L1995-L2051) · SHA-256 `e2826952e32343ce5f52d39631635cd511b048c76caaa1ef7dbccee9ce928b6c`

```typescript
    return CodexAppServerClientFactory.of({
      open: Effect.fn("CodexAdapterV2.open")(function* (input) {
        const scope = yield* Scope.Scope;
        const environment = {
          ...codexAppServerEnvironment(input.environment),
          ...(input.settings.homePath ? { CODEX_HOME: input.settings.homePath } : {}),
        };
        const binaryPath = input.settings.binaryPath || "codex";
        const args = yield* resolveCodexAppServerArgs({
          binaryPath,
          launchArgs: resolveCodexLaunchArgs(input.settings.launchArgs, input.environment),
          cwd: yield* HostProcess.WorkingDirectory,
          environment,
        }).pipe(Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner));
        const command = yield* makeCodexAppServerSpawnCommand({
          command: binaryPath,
          args,
          env: environment,
          threadId: input.threadId,
        }).pipe(Effect.provideService(AgentScope, agentScope));
        const handle = yield* spawner.spawn(command).pipe(
          Effect.provideService(Scope.Scope, scope),
          Effect.mapError(
            (cause) =>
              new ProviderAdapter.ProviderAdapterOpenSessionError({
                driver: CODEX_PROVIDER,
                providerSessionId: input.providerSessionId,
                cause,
              }),
          ),
        );
        // Its shells carry each thread's T3CODE_THREAD_ID, so port discovery reads listeners' threads.
        yield* Effect.acquireRelease(Effect.sync(portDiscovery.trackAgent), (release) =>
          Effect.sync(release),
        );
        const protocolLogger = makeCodexAppServerProtocolLogger({
          nativeEventLogger,
          providerSessionId: input.providerSessionId,
        });
        const clientOptions: CodexClient.CodexAppServerClientOptions =
          protocolLogger === undefined
            ? {}
            : {
                logIncoming: true,
                logOutgoing: true,
                logger: protocolLogger,
              };
        const context = yield* Layer.build(CodexClient.layerChildProcess(handle, clientOptions));
        return yield* Effect.service(CodexClient.CodexAppServerClient).pipe(
          Effect.provide(context),
        );
      }),
    });
  }),
);

export type CodexAdapterV2DriverEnv =
```

## apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts · launch 9

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts:2093–2141](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L2093-L2141) · SHA-256 `67398868cbf7f66bd7de6a07c4156bed5308928c3495c8aba549b4eadc311812`

```typescript
    binaryPath: expandHomePath(config.binaryPath, yield* HostProcess.HomeDirectory),
    homePath: homeLayout.effectiveHomePath ?? "",
    launchArgs: codexHomeLaunchArgs(yield* Path.Path, homeLayout, config.launchArgs),
  } satisfies CodexSettings;

  return yield* makeCodexAdapterV2({
    instanceId,
    settings,
    environment: yield* mergeProviderInstanceEnvironment(environment, hostEnvironment),
    clientFactory,
    digest,
    fileSystem,
    idAllocator,
    serverConfig,
    continuationRequests,
    watchCommandStops: portDiscovery.watchAgentCommandStops,
    ...hooks,
  });
});

export interface CodexAdapterV2Options {
  readonly instanceId: ProviderInstanceId;
  readonly settings: CodexSettings;
  readonly environment: NodeJS.ProcessEnv;
  readonly clientFactory: CodexAppServerClientFactoryShape;
  readonly onUsageLimits?: ManagedServerProvider["applyUsageLimits"];
  /** The provider's published models, read per turn for catalog defaults. */
  readonly models?: Effect.Effect<ReadonlyArray<ServerProviderModel>>;
  readonly resolveRuntime?: Effect.Effect<CodexEffectiveRuntime, ProviderSetupError, Scope.Scope>;
  readonly compatibility?: (
    version: string,
  ) => Effect.Effect<ServerProviderCompatibilityAdvisory | undefined>;
  readonly digest: Digest.Digest["Service"];
  readonly fileSystem: FileSystem.FileSystem;
  readonly idAllocator: IdAllocator.IdAllocatorV2["Service"];
  readonly serverConfig: ServerConfig["Service"];
  /** Omitting this leaves late completions projection-only. */
  readonly continuationRequests?: {
    readonly offer: (
      request: ProviderContinuationRequests.ProviderContinuationRequest,
    ) => Effect.Effect<void>;
  };
  /** Omitting this reports a command the user stopped as one that finished by itself. */
  readonly watchCommandStops?: PortScanner.PortDiscovery["Service"]["watchAgentCommandStops"];
}

export const makeCodexAdapterV2 = Effect.fn("makeCodexAdapterV2")(function* (
  adapterOptions: CodexAdapterV2Options,
) {
```

## apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts · launch 10

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts:2174–2207](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L2174-L2207) · SHA-256 `d208f19bffa076b2489f45926ea8ad1e99120e297df642459b3c511087e5058d`

```typescript
                ),
              );
        const client = yield* clientFactory.open({
          instanceId: adapterOptions.instanceId,
          threadId: input.threadId,
          providerSessionId: input.providerSessionId,
          runtimePolicy: input.runtimePolicy,
          settings: resolvedRuntime?.config ?? adapterOptions.settings,
          environment: resolvedRuntime?.environment ?? adapterOptions.environment,
        });
        const codexZone = codexTimeZone(resolvedRuntime?.environment ?? adapterOptions.environment);
        const additionalContextByThread = yield* Ref.make(
          new Map<string, NonNullable<CodexTurnStartParams["additionalContext"]>>(),
        );
        const threadsAwaitingContextRestore = yield* Ref.make(new Set<string>());
        // Codex 0.171 began keeping additionalContext in the compacted history; restoring it there duplicates it.
        let compactionKeepsAdditionalContext = false;
        // Older Codex drops client developer messages during compaction but only resends additionalContext
        // when it changes. Restore after turn/completed: items injected mid-turn make the turn sample again.
        const restoreAdditionalContext = Effect.fn("CodexAdapterV2.restoreAdditionalContext")(
          function* (threadId: string) {
            const context = (yield* Ref.get(additionalContextByThread)).get(threadId);
            if (!context) return;
            yield* client.request("thread/inject_items", {
              threadId,
              items: Object.entries(context).map(([key, entry]) =>
                entry.kind === "untrusted"
                  ? {
                      type: "message",
                      role: "user",
                      content: [
                        {
                          type: "input_text",
                          text: `<external_${key}>${entry.value}</external_${key}>`,
```

## apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts · launch 11

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts:2223–2327](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L2223-L2327) · SHA-256 `bcc49901597f4b9db22a96ba8c7bff5bebec2346bd84c3a88b176ff25967c80d`

```typescript
            }),
          ),
        );
        const events = yield* Queue.unbounded<
          ProviderAdapter.ProviderAdapterV2Event,
          ProviderAdapter.ProviderAdapterEventStreamError
        >();
        const initialized = yield* Ref.make(false);
        // After a timeout the session is retiring; waiters must not re-send to the hung app-server.
        const initializeTimeout = yield* Ref.make<
          ProviderAdapter.ProviderAdapterEventStreamError | undefined
        >(undefined);
        // Codex rejects a second initialize on the shared app-server.
        const initializePermit = yield* Semaphore.make(1);
        const ensureInitialized = initializePermit.withPermit(
          Effect.gen(function* () {
            const alreadyInitialized = yield* Ref.get(initialized);
            if (alreadyInitialized) {
              return;
            }
            const timedOut = yield* Ref.get(initializeTimeout);
            if (timedOut !== undefined) return yield* timedOut;

            const userAgent = yield* client
              .request("initialize", {
                clientInfo: buildCodexInitializeParams().clientInfo,
                capabilities: CODEX_CLIENT_CAPABILITIES,
              })
              .pipe(
                Effect.map((response) => response.userAgent),
                Effect.catchTags({
                  // Interruption can leave Codex initialized before the local flag is set.
                  CodexAppServerRequestError: (error) =>
                    error.code === -32600 && error.errorMessage === "Already initialized"
                      ? Effect.succeed(null)
                      : Effect.fail(error),
                }),
                // A hung app-server never answers, and every thread on this shared
                // session waits behind the permit. Failing the event stream retires
                // the session, so the next turn spawns a fresh app-server.
                Effect.timeoutOrElse({
                  duration: CODEX_INITIALIZE_TIMEOUT,
                  orElse: () => {
                    const error = new ProviderAdapter.ProviderAdapterEventStreamError({
                      driver: CODEX_PROVIDER,
                      providerSessionId: input.providerSessionId,
                      cause: `Codex app-server did not answer initialize within ${CODEX_INITIALIZE_TIMEOUT}.`,
                    });
                    return Ref.set(initializeTimeout, error).pipe(
                      Effect.andThen(Queue.fail(events, error)),
                      Effect.andThen(Effect.fail(error)),
                    );
                  },
                }),
              );
            const version = userAgent && /\/(\S+)/u.exec(userAgent)?.[1];
            const parsedVersion = version ? parseSemver(version) : null;
            if (parsedVersion)
              compactionKeepsAdditionalContext =
                parsedVersion.major > 0 || parsedVersion.minor >= 171;
            const advisory =
              version && adapterOptions.compatibility
                ? yield* adapterOptions.compatibility(version)
                : undefined;
            const refused =
              version &&
              brokenRuntimeError({
                instanceId: adapterOptions.instanceId,
                name: "Codex",
                version,
                advisory,
              });
            if (refused) return yield* refused;
            yield* client.notify("initialized", undefined);
            yield* Ref.set(initialized, true);
          }),
        );
        // A failed open is discarded, so the next turn spawns the updated binary.
        if (adapterOptions.compatibility !== undefined) yield* ensureInitialized;
        // Failing the event stream makes the session manager release this app-server.
        // Queue.fail lets readers take items already buffered before they see the failure.
        // Buffered events drain before the session manager drops this runtime; refuse work meanwhile.
        let retired = false;
        const retireAppServer = (cause: unknown) =>
          Effect.suspend(() => {
            retired = true;
            return Queue.fail(
              events,
              new ProviderAdapter.ProviderAdapterEventStreamError({
                driver: CODEX_PROVIDER,
                providerSessionId: input.providerSessionId,
                cause,
              }),
            );
          });
        const rejectIfRetired = Effect.suspend(() =>
          retired ? Effect.fail(new CodexAppServerRetiredError()) : Effect.void,
        );
        yield* client.awaitTermination.pipe(Effect.catch(retireAppServer), Effect.forkScoped);
        // The outcome of an unanswered request is unknown, so it fails rather than retries.
        const withAppServerDeadline =
          (method: string) =>
          <A, E, R>(effect: Effect.Effect<A, E, R>) =>
            effect.pipe(
              Effect.timeoutOrElse({
```

## apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts · launch 12

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts:2359–2392](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L2359-L2392) · SHA-256 `29c5181ff4740bd2eefdb955faed68e30fbd159eed6a66e658ed0b22c1d19000`

```typescript
        });
        const rateLimitSnapshot = yield* Ref.make<CodexRateLimitSnapshot | undefined>(undefined);
        const limitedTurnItems = yield* Ref.make(
          new Map<ProviderThreadId, Extract<OrchestrationV2TurnItem, { type: "error" }>>(),
        );
        const activeTurns = yield* Ref.make(new Map<string, ActiveCodexTurnContext>());
        // Codex reports MCP startup on thread start, usually before the turn context exists.
        const mcpStartupFailures = new Map<string, Map<string, CodexMcpStartupFailure>>();
        // By server name: the shared app-server signs a server in for every thread at once.
        const mcpSignIns = new Map<string, CodexMcpSignIn>();
        const turnTokenUsageByThread = new Map<string, CodexTurnTokenUsageState>();
        const usageStateForThread = (nativeThreadId: string) => {
          let state = turnTokenUsageByThread.get(nativeThreadId);
          if (!state) {
            state = makeCodexTurnTokenUsageState();
            turnTokenUsageByThread.set(nativeThreadId, state);
          }
          return state;
        };
        const beginTurnTokenUsage = (context: ActiveCodexTurnContext) => {
          const nativeThreadId = context.providerThread.nativeThreadRef?.nativeId;
          if (!nativeThreadId) return;
          const state = usageStateForThread(nativeThreadId);
          if (state.activeTurnId !== context.nativeTurnId) {
            state.byTurnId.clear();
            state.activeTurnId = context.nativeTurnId;
            getCodexTurnAccumulator(state, context.nativeTurnId);
          }
        };
        const markSubagentUsage = (context: ActiveCodexTurnContext) => {
          const nativeThreadId = context.providerThread.nativeThreadRef?.nativeId;
          if (!nativeThreadId) return;
          getCodexTurnAccumulator(
            usageStateForThread(nativeThreadId),
```

## apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts · launch 13

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts:6589–6622](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L6589-L6622) · SHA-256 `54d2e5083e03cae0ab7493e251542189268ce8b606107b1d644d55d310779bee`

```typescript
              );
              return {
                action: "cancel",
              } satisfies CodexSchema.McpServerElicitationRequestResponse;
            }

            // T3's own tools leave what they ask with the thread's MCP session while they wait.
            // A request is T3's when it is one of those, whatever a server calls itself.
            const ownRequest = CODEX_T3_MCP_SERVERS.has(payload.serverName)
              ? yield* mcpSessions.findApprovalRequest(context.input.threadId, payload.message)
              : undefined;
            // T3 Code asks only when a person has to answer, so its own request is never
            // answered here: a turn's runtime mode alone does not say the thread is in Full access.
            if (
              ownRequest === undefined &&
              context.input.runtimePolicy.runtimeMode === "full-access"
            ) {
              return acceptance;
            }

            const nativeRequestId =
              payload.mode === "url"
                ? payload.elicitationId
                : `mcp-elicitation:${payload.serverName}`;
            const described = describeMcpElicitation(payload);
            const artifacts = yield* buildApprovalRequestArtifacts({
              context,
              nativeItemId: nativeRequestId,
              nativeRequestId,
              requestKind: "mcp-elicitation",
              prompt: payload.message,
              // T3 Code asking is the app itself, so there is no other app to name.
              ...(ownRequest === undefined
                ? { appName: described.appName }
```

## apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts · launch 14

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts:8332–8365](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L8332-L8365) · SHA-256 `6c783e5526969e752b507e69876acd00fd1761c41719fd6b1a6c855af4e7fe24`

```typescript
        const mcpAppsError = (detail: string) => (cause: unknown) =>
          new ProviderAdapter.ProviderAdapterProtocolError({
            driver: CODEX_PROVIDER,
            detail,
            payload: cause,
          });
        // Codex unloads idle threads; MCP requests against one fail until it is resumed.
        // The session's model and cwd belong to whichever thread opened this shared
        // app-server, so leave them out: Codex resumes with the thread's saved settings
        // and loads that workspace's project MCP servers.
        const withLoadedThread = <A, E, R>(
          providerThread: OrchestrationV2ProviderThread,
          threadId: string,
          request: Effect.Effect<A, E, R>,
        ) =>
          request.pipe(
            Effect.catchIf(isCodexThreadNotFoundError, () =>
              Effect.all([
                readMcpSession(providerThread.appThreadId),
                readStdioMcpServers(undefined),
              ]).pipe(
                Effect.flatMap(([mcpSession, stdioMcpServers]) =>
                  resumeNativeThread(threadId, {
                    excludeTurns: true,
                    ...codexThreadRuntimeParams({
                      threadId: providerThread.appThreadId,
                      mcpSession,
                      stdioMcpServers,
                    }),
                  }),
                ),
                Effect.andThen(request),
              ),
            ),
```

## apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts · launch 15

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts:8470–8503](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L8470-L8503) · SHA-256 `1398a99e0b503dab479fd65d0e00bb2b84d75bb33e8511b82492a108ab5ae78c`

```typescript
          providerSessionId: input.providerSessionId,
          // Turn start republishes this record, so it carries the step MCP startup is still on.
          get providerSession() {
            return withStartupPhase(session);
          },
          events: Stream.fromEffectRepeat(Queue.take(events)),
          canReuseContextUsage: canReuseCodexContextUsage,
          normalizeThreadLoadModelSelection: normalizeCodexThreadLoadModelSelection,
          // Exec sessions, background terminals and subagents all live in the app-server process.
          backgroundTasksEndWithProcess: true,
          // Idle release can beat delayed subagent resumes: Codex reports them completed between turns with no resume-expected signal.
          hasPendingBackgroundWork: Effect.gen(function* () {
            for (const items of (yield* Ref.get(runningCommandItemsByTurn)).values()) {
              if (items.size > 0) {
                return true;
              }
            }
            for (const items of (yield* Ref.get(runningDynamicToolsByTurn)).values()) {
              if (items.size > 0) {
                return true;
              }
            }
            if ((yield* Ref.get(pendingMcpAppCaptures)).size > 0) {
              return true;
            }
            for (const state of imageTurns.values()) {
              if (state.running.size > 0 || state.saved.size > 0) return true;
            }
            for (const subagent of (yield* Ref.get(subagentThreads)).values()) {
              if (subagent.task.status === "running") {
                return true;
              }
            }
            return false;
```

## apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts · launch 16

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts:8822–8855](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L8822-L8855) · SHA-256 `fccb83c77b2aad77dac2af1127692fd2720d99eaf4ba5e0ea9ed25aa27278615`

```typescript
          }),
          applyModelSelection: Effect.fn("CodexAdapterV2.applyModelSelection")(function* ({
            providerThread,
            modelSelection,
          }) {
            const threadId = providerThread.nativeThreadRef?.nativeId;
            if (threadId != null) yield* applyServiceTier(threadId, modelSelection);
          }),
          // Dropping this connection's subscription lets the shared app-server
          // shut the native thread (and its MCP servers) down once it is idle.
          unloadThread: Effect.fn("CodexAdapterV2.unloadThread")(
            function* (unloadInput) {
              const nativeThreadId = yield* getNativeThreadId(unloadInput.providerThread);
              sessionApprovals.delete(nativeThreadId);
              // Archive also unloads, inline and without thread/closed; resumeNativeThread
              // unarchives it on the next turn.
              if (unloadInput.archive === true) {
                yield* client.request("thread/archive", { threadId: nativeThreadId });
              } else {
                // A resume may already wait on the pending entry; replacing it would strand that wait.
                const pending = threadClosings.get(nativeThreadId);
                const closing = pending ?? Deferred.makeUnsafe<void>();
                threadClosings.set(nativeThreadId, closing);
                const { status } = yield* client.request("thread/unsubscribe", {
                  threadId: nativeThreadId,
                });
                if (
                  status === "notLoaded" ||
                  (status === "notSubscribed" && pending === undefined)
                ) {
                  if (threadClosings.get(nativeThreadId) === closing) {
                    threadClosings.delete(nativeThreadId);
                  }
                  yield* Deferred.succeed(closing, undefined);
```

## apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts · launch 17

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts:9606–9639](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts#L9606-L9639) · SHA-256 `eafb2b0ab07c69405ab8337e4ef1603406f831e7aa8ab2789ce4ddd32e742474`

```typescript
              );
              if (historyMode !== "paginated") {
                return yield* new ProviderAdapter.ProviderAdapterRollbackThreadError({
                  driver: CODEX_PROVIDER,
                  providerThreadId: threadInput.providerThread.id,
                  cause: `Cannot roll back Codex thread ${threadId}: the thread uses legacy history, which Codex 0.156 cannot revert.`,
                });
              }
              // thread/revert requires the thread loaded in this app-server; resume after restart or idle release.
              // Like withLoadedThread, resume with the thread's saved model and cwd, not the session's.
              if (!loaded) {
                yield* resumeNativeThread(threadId, {
                  excludeTurns: true,
                  ...codexThreadRuntimeParams({
                    threadId: threadInput.providerThread.appThreadId,
                    mcpSession: yield* readMcpSession(threadInput.providerThread.appThreadId),
                    stdioMcpServers: yield* readStdioMcpServers(undefined),
                  }),
                });
              }
              const response = yield* ensureInitialized.pipe(
                Effect.andThen(
                  keptNativeTurnId === null
                    ? revertCodexThreadFromKnownTurns(client, threadId, nativeTurnIds)
                    : revertCodexThreadAfterTurn(client, threadId, keptNativeTurnId, numTurns),
                ),
              );
              turnTokenUsageByThread.delete(threadId);
              return {
                providerThread: {
                  ...threadInput.providerThread,
                  nativeThreadRef: {
                    driver: CODEX_PROVIDER,
                    nativeId: response.thread.id,
```

## apps/server/src/provider/AntigravityAuth.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/AntigravityAuth.ts:82–115](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/AntigravityAuth.ts#L82-L115) · SHA-256 `63d580a9ec3ee50c48a062f8fe0c3d304c2a596c888e5327a8a0fdb408073365`

```typescript
  readonly withProcess: <A, E, R>(
    stop: Effect.Effect<void>,
    task: Effect.Effect<A, E, R>,
  ) => Effect.Effect<A, E | ProviderSetupError, R | Scope.Scope>;
  /** A session started outside a flow, so an earlier flow's failure no longer describes sign-in. */
  readonly onSignedInElsewhere: Effect.Effect<void>;
}

/** `agy acp --login`: it prints a Google link and reads the code the Antigravity page shows. */
export interface AntigravityCodeLogin {
  readonly submit: (response: string) => Effect.Effect<void>;
  /** Succeeds once the runtime has stored the sign-in. */
  readonly completed: Effect.Effect<void, ProviderSetupError>;
}

export type AntigravityAuthRuntime = Pick<
  AcpSessionRuntime.AcpSessionRuntime["Service"],
  "initialize" | "start" | "request"
>;

export interface AntigravityAuthOptions<
  Runtime extends AntigravityAuthRuntime = AcpSessionRuntime.AcpSessionRuntime["Service"],
> {
  readonly instanceId: ProviderInstanceId;
  readonly makeRuntime: (input: {
    readonly onAuthorizationUrl?: (url: string) => Effect.Effect<void, AcpErrors.AcpError>;
  }) => Effect.Effect<Runtime, AcpErrors.AcpError | ProviderSetupError, Scope.Scope>;
  readonly onAuthenticated: (
    result: AcpSessionRuntime.AcpSessionRuntimeStartResult,
    runtime: Runtime,
  ) => Effect.Effect<void>;
  readonly onSignedOut: Effect.Effect<void>;
  readonly forwardCallback?: (callback: URL) => Effect.Effect<void, ProviderSetupError>;
  readonly usesBrowser?: boolean;
```

## apps/server/src/provider/antigravityAuthSupport.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/antigravityAuthSupport.ts:21–54](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/antigravityAuthSupport.ts#L21-L54) · SHA-256 `867551547caf9cbd616292e52879dc9fcad5ebe21f105206b454ad5f4572c66d`

```typescript
import type * as AcpSessionRuntime from "@t3tools/provider-acp/server/AcpSessionRuntime";
import {
  antigravityUserSkillDirectories,
  resolveAntigravityUserHome,
} from "./Drivers/AntigravitySkills.ts";

export const ANTIGRAVITY_AUTH_STDOUT_PREFIX =
  "Open the following link to authenticate the ACP server: ";
export const ANTIGRAVITY_AUTH_BROWSER_MARKER = "__T3_ANTIGRAVITY_AUTH_URL__";
export const ANTIGRAVITY_SIGN_IN_REQUIRED_MESSAGE =
  "Sign in to Antigravity in Settings before you continue.";

const maxAuthorizationUrlLength = 16_384;
const maxBrowserHelperLineLength =
  Math.max(ANTIGRAVITY_AUTH_BROWSER_MARKER.length, ANTIGRAVITY_AUTH_STDOUT_PREFIX.length) +
  maxAuthorizationUrlLength +
  2;
const maxStdoutLineBytes = 16 * 1024 * 1024;
const authPrefixBytes = new TextEncoder().encode(ANTIGRAVITY_AUTH_STDOUT_PREFIX);
const decodeUrl = Schema.decodeUnknownEffect(Schema.URLFromString);
const decodeBrowserHelperUrl = Schema.decodeUnknownEffect(Schema.fromJsonString(Schema.String));
const ProfileSettingsFile = Schema.Struct({
  auth: Schema.Struct({ type: Schema.String }),
  gcp: Schema.optional(
    Schema.Struct({
      project: Schema.optional(Schema.String),
      location: Schema.optional(Schema.String),
    }),
  ),
});
const encodeProfileSettings = Schema.encodeSync(Schema.fromJsonString(ProfileSettingsFile));
const isAcpRequestError = Schema.is(AcpErrors.AcpRequestError);
const isAcpTransportError = Schema.is(AcpErrors.AcpTransportError);

```

## apps/server/src/provider/antigravityAuthSupport.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/antigravityAuthSupport.ts:200–256](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/antigravityAuthSupport.ts#L200-L256) · SHA-256 `8e31ae89bb490c0f25b8a63ae238a4c0575f39d410b854d5ad5e0df611d5e729`

```typescript
}

function antigravityEnvironment(
  profile: AntigravityProfile,
  baseEnv: NodeJS.ProcessEnv,
  auth: AntigravityAuthConfig,
  runtimeTempDirectory?: string,
) {
  const environment: NodeJS.ProcessEnv = {};
  for (const [key, value] of Object.entries(baseEnv)) {
    // Windows treats environment keys as case-insensitive. Remove aliases too.
    if (!removedEnvironmentKeys.has(key.toUpperCase())) environment[key] = value;
  }
  // Put the GCP pair in settings.json because GOOGLE_API_KEY takes precedence in the environment.
  const credential =
    auth.authMethod === "gemini-api-key" && auth.apiKey
      ? { GEMINI_API_KEY: auth.apiKey }
      : auth.authMethod === "agent-platform" && auth.apiKey
        ? { GOOGLE_API_KEY: auth.apiKey }
        : {};
  // Each launch unpacks about 1 GB; use T3-owned temp so the driver can reclaim files after force-kill.
  const tempDirectory = runtimeTempDirectory ?? profile.tempDirectory;
  return {
    ...environment,
    ...credential,
    ...(profile.caBundlePath !== undefined &&
    baseEnv.SSL_CERT_FILE === undefined &&
    baseEnv.SSL_CERT_DIR === undefined
      ? { SSL_CERT_FILE: profile.caBundlePath }
      : {}),
    // The 1.5 CLI ignores AGY_ACP_FORCE_FILE_STORAGE and keeps Google sign-ins in one OS keyring
    // entry for every profile, unless it believes it runs over SSH. Sign-in then uses `--login`.
    ...(auth.authMethod === "oauth-personal"
      ? { SSH_CONNECTION: baseEnv.SSH_CONNECTION || "127.0.0.1 0 127.0.0.1 0" }
      : {}),
    GEMINI_HOME: profile.geminiHome,
    AGY_ACP_FORCE_FILE_STORAGE: "1",
    // agy's troubleshooting docs specify "true"; the interactive CLI keeps self-updating with "1".
    AGY_CLI_DISABLE_AUTO_UPDATE: "true",
    BROWSER: profile.browserCommand,
    PYTHONUNBUFFERED: "1",
    ELECTRON_RUN_AS_NODE: "1",
    ...(profile.platform === "win32"
      ? { TEMP: tempDirectory, TMP: tempDirectory }
      : { TMPDIR: tempDirectory }),
  };
}

class AntigravitySkillLinkError extends Schema.TaggedError<AntigravitySkillLinkError>()(
  "AntigravitySkillLinkError",
  { link: Schema.String, cause: Schema.Defect() },
) {
  override get message(): string {
    return `Could not link Antigravity user configuration at ${this.link}.`;
  }
}

```

## apps/server/src/provider/antigravityAuthSupport.ts · launch 3

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/antigravityAuthSupport.ts:469–504](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/antigravityAuthSupport.ts#L469-L504) · SHA-256 `130e0c05ac8e4feb23d475b3089980c4b8dd328d97ce0bd240df71c20813720b`

```typescript
    acpDirectory,
    tokenPath: path.join(acpDirectory, "acp_token.json"),
    tempDirectory,
    browserCommand,
    ...(caBundlePath === undefined ? {} : { caBundlePath }),
  };
  const environment = antigravityEnvironment(profile, input.baseEnv ?? process.env, auth);
  yield* Effect.gen(function* () {
    const child = yield* spawner.spawn(
      ChildProcess.make(helperExecutable, ["-e", browserHelperSource, "--", browserPreflightUrl], {
        env: environment,
        extendEnv: false,
        shell: false,
      }),
    );
    const [stdout, stderr, exitCode] = yield* Effect.all(
      [
        collectUint8StreamText({ stream: child.stdout, maxBytes: 4_096 }),
        collectUint8StreamText({ stream: child.stderr, maxBytes: 4_096 }),
        child.exitCode,
      ],
      { concurrency: "unbounded" },
    );
    if (
      Number(exitCode) !== 0 ||
      stdout.bytes !== 0 ||
      stdout.truncated ||
      stderr.truncated ||
      stderr.text !== `${ANTIGRAVITY_AUTH_BROWSER_MARKER}"${browserPreflightUrl}"\n`
    ) {
      return yield* authSupportError("Antigravity browser suppression could not be verified.");
    }
  }).pipe(
    Effect.scoped,
    Effect.timeoutOrElse({
      duration: "30 seconds",
```

## apps/server/src/provider/antigravityAuthSupport.ts · launch 4

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/antigravityAuthSupport.ts:549–601](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/antigravityAuthSupport.ts#L549-L601) · SHA-256 `462431b12c30a7ad042198cbdf3b8b67bca8827f0a49928e4544231e967c0c46`

```typescript
  readonly profile: AntigravityProfile;
  readonly cwd: string;
  readonly baseEnv?: NodeJS.ProcessEnv;
  readonly auth?: AntigravityAuthConfig;
  readonly runtimeTempDirectory?: string;
}): AcpSessionRuntime.AcpSpawnInput {
  return {
    command: input.installation.executablePath,
    args: [
      "acp",
      "--gemini-dir",
      input.profile.geminiHome,
      "--app-data-dir",
      // The CLI joins this beneath gemini-dir, including when the value is absolute.
      "antigravity-acp",
    ],
    cwd: input.cwd,
    env: antigravityEnvironment(
      input.profile,
      input.baseEnv ?? process.env,
      input.auth ?? ANTIGRAVITY_PERSONAL_AUTH,
      input.runtimeTempDirectory,
    ),
    extendEnv: false,
  };
}

/** Where `agy acp --login` sends Google; the page shows a code the user pastes back. */
const ANTIGRAVITY_CODE_REDIRECT_URI = "https://antigravity.google/oauth-callback";

export const parseAntigravityAuthorizationUrl = Effect.fn("parseAntigravityAuthorizationUrl")(
  function* (
    authorizationUrl: string,
    kind: "loopback" | "code" = "loopback",
  ): Effect.fn.Return<AntigravityAuthorizationUrl, AcpErrors.AcpError> {
    const invalidUrl = () =>
      authSupportError("Antigravity returned an invalid Google sign-in URL.");
    if (authorizationUrl.length > maxAuthorizationUrlLength || /\s/.test(authorizationUrl)) {
      return yield* invalidUrl();
    }
    const url = yield* decodeUrl(authorizationUrl).pipe(Effect.mapError(invalidUrl));
    const state = url.searchParams.get("state");
    const redirectUri = url.searchParams.get("redirect_uri");
    if (
      url.origin !== "https://accounts.google.com" ||
      url.pathname !== (kind === "loopback" ? "/o/oauth2/v2/auth" : "/o/oauth2/auth") ||
      url.username !== "" ||
      url.password !== "" ||
      url.hash !== "" ||
      url.searchParams.getAll("state").length !== 1 ||
      url.searchParams.getAll("redirect_uri").length !== 1 ||
      url.searchParams.getAll("response_type").length !== 1 ||
      url.searchParams.get("response_type") !== "code" ||
```

## apps/server/src/provider/antigravityAuthSupport.ts · launch 5

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/antigravityAuthSupport.ts:613–646](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/antigravityAuthSupport.ts#L613-L646) · SHA-256 `c6e606c42648cd3dce31dbdb6505fed8d499250a4ac0f392600ae8e2e4a5246a`

```typescript
    if (kind === "code") return { authorizationUrl, redirectUri, state };
    const redirect = yield* decodeUrl(redirectUri).pipe(Effect.mapError(invalidUrl));
    if (Number(redirect.port) < 1_024) return yield* invalidUrl();
    return { authorizationUrl, redirectUri, state };
  },
);

/**
 * What `agy acp --login` reads after its link: the code the Antigravity page shows, or that page's
 * URL, which must answer this sign-in. Undefined for anything else, including any line break.
 */
export function antigravityLoginResponse(
  pending: AntigravityAuthorizationUrl,
  response: string,
): string | undefined {
  const value = response.trim();
  if (/^[\w./~-]{1,2048}$/.test(value)) return value;
  if (value.length > maxAuthorizationUrlLength || /\s/.test(value)) return undefined;
  const url = URL.parse(value);
  if (
    url === null ||
    `${url.origin}${url.pathname}` !== pending.redirectUri ||
    url.username !== "" ||
    url.password !== "" ||
    url.searchParams.getAll("state").length !== 1 ||
    url.searchParams.get("state") !== pending.state ||
    url.searchParams.getAll("code").length !== 1 ||
    !url.searchParams.get("code")
  ) {
    return undefined;
  }
  return value;
}

```

## apps/server/src/provider/AntigravityInstallation.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/AntigravityInstallation.ts:599–632](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/AntigravityInstallation.ts#L599-L632) · SHA-256 `cebee98dab8a9d7f0a021af585e80385bfdaf16132c7891b33b31e4d2501cc01`

```typescript
          version: null,
          managedVersionDirectory: null,
        } satisfies AntigravityExecutable;
      }
    }
    return null;
  });

  const commandPath = (command: string, env: NodeJS.ProcessEnv) =>
    resolveCommandPath(command, { env }).pipe(
      Effect.map((resolved) => (resolved === null ? null : path.resolve(resolved))),
      Effect.provideService(HostProcess.Platform, platform),
      Effect.provideService(FileSystem.FileSystem, fs),
      Effect.provideService(Path.Path, path),
    );

  // Resolve per PATH entry so a candidate that is not the CLI falls through to later entries.
  const commandCandidates = Effect.fn("AntigravityInstallation.commandCandidates")(function* (
    command: string,
    processEnvironment = environment,
  ) {
    if (command.includes("/") || command.includes("\\")) {
      const resolved = yield* commandPath(command, processEnvironment);
      return resolved === null ? [] : [resolved];
    }
    const pathValue =
      platform === "win32"
        ? Object.entries(processEnvironment).findLast(([key]) => key.toUpperCase() === "PATH")?.[1]
        : processEnvironment.PATH;
    const candidates: string[] = [];
    for (const entry of (pathValue ?? "").split(platform === "win32" ? ";" : ":")) {
      if (entry.length === 0) continue;
      const resolved = yield* commandPath(command, { ...processEnvironment, PATH: entry });
      if (resolved !== null) candidates.push(resolved);
```

## apps/server/src/provider/AntigravityInstallation.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/AntigravityInstallation.ts:767–800](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/AntigravityInstallation.ts#L767-L800) · SHA-256 `c689649a097b9bd38e7f8291363f4fefadd4fa8683d827d3a34bc5b86bf38f30`

```typescript
            cwd: profileDirectory,
            baseEnv: environment,
          }),
          cwd: profileDirectory,
          childProcessSpawner:
            platform === "win32"
              ? ChildProcessSpawner.make(
                  Effect.fnUntraced(function* (command) {
                    const child = yield* spawner.spawn(command);
                    // Stop PyInstaller's tree before ACP closes pipes; after launcher exit, taskkill cannot reach children holding DLLs open.
                    yield* Scope.addFinalizer(
                      validationScope,
                      child.kill({ forceKillAfter: "1 second" }).pipe(Effect.orDie),
                    );
                    return child;
                  }),
                )
              : spawner,
        });
        const initialized = yield* runtime.initialize();
        if (
          initialized.agentInfo?.name !== "Antigravity ACP Server" ||
          initialized.agentInfo?.version !== expectedVersion ||
          (initialized.protocolVersion !== 1 && initialized.protocolVersion !== 2) ||
          initialized.agentCapabilities?.loadSession !== true ||
          !initialized.agentCapabilities.sessionCapabilities?.resume ||
          !initialized.agentCapabilities.auth?.logout ||
          !initialized.authMethods?.some((method) => method.id === "oauth-personal")
        ) {
          return yield* installationError(
            "verify",
            "The downloaded runtime did not identify as the expected Google Antigravity release.",
          );
        }
```

## apps/server/src/provider/AntigravityInstallation.ts · launch 3

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/AntigravityInstallation.ts:802–835](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/AntigravityInstallation.ts#L802-L835) · SHA-256 `c1dc023fc2921e40c67164231f1347d2b8b48813c29181e90e894d081b926274`

```typescript
      Effect.provideService(FileSystem.FileSystem, fs),
      Effect.provideService(Path.Path, path),
      Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
      Effect.provideService(SecureRandom.SecureRandom, random),
      Effect.mapError((cause) => {
        if (isInstallationError(cause)) return cause;
        const stderr = isAcpProcessExitedError(cause) ? (cause.stderr ?? "") : "";
        const detail = /\b(?:AF_INET6|enforce_kernel_ipv6_support)\b/.test(stderr)
          ? "Antigravity requires IPv6 socket support. Enable IPv6 in this environment. On WSL, remove ipv6.disable=1 from .wslconfig and run wsl --shutdown."
          : /page-size\.cc|Compile-time page size does not match/.test(stderr)
            ? LARGE_PAGE_KERNEL_MESSAGE
            : "The downloaded Antigravity runtime could not start in this environment.";
        return installationError("verify", detail, cause);
      }),
    );

  // Each update lands in its own directory. Best effort: a busy gate means a session is
  // resolving, so the next start or update finishes the cleanup.
  const pruneInactiveReleasesBody = Effect.gen(function* () {
    if ((yield* isSymlink(managedDirectory)) || (yield* isSymlink(versionsDirectory))) return;
    const active = yield* readRecord(activePath, ActiveRelease);
    for (const entry of yield* fs.readDirectory(versionsDirectory)) {
      if (entry === active.releaseId || !/^[a-f0-9]{64}$/u.test(entry)) continue;
      const directory = path.join(versionsDirectory, entry);
      if (leases.has(directory)) continue;
      yield* removeReleaseDirectory(directory).pipe(Effect.ignore);
    }
  });

  const pruneInactiveReleases = Effect.gen(function* () {
    if (!(yield* fs.exists(activePath))) return;
    yield* withManagedLock("activate", pruneInactiveReleasesBody);
  }).pipe(
    gate.withPermitsIfAvailable(1),
```

## apps/server/src/provider/AntigravityInstallation.ts · launch 4

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/AntigravityInstallation.ts:1014–1047](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/AntigravityInstallation.ts#L1014-L1047) · SHA-256 `f92ac0f681e9ed5f17a67c262dbf8fc571b526f02b717414cb01bdb44cac22f3`

```typescript
          !types.startsWith("-")
        ) {
          return yield* installationError(
            "extract",
            "The Antigravity archive must contain one regular executable.",
          );
        }
        yield* Effect.gen(function* () {
          const child = yield* spawner.spawn(
            ChildProcess.make(tar, ["-xOzf", archivePath, asset.executable.name], {
              stdout: "pipe",
              stderr: "pipe",
            }),
          );
          let extractedBytes = 0;
          yield* child.stdout.pipe(
            Stream.tap((chunk) =>
              Effect.gen(function* () {
                extractedBytes += chunk.byteLength;
                if (extractedBytes > MAX_EXECUTABLE_BYTES)
                  return yield* installationError(
                    "extract",
                    "The Antigravity executable exceeded its size limit.",
                  );
              }),
            ),
            Stream.run(fs.sink(executablePath, { flag: "wx", mode: 0o700 })),
          );
          if ((yield* child.exitCode) !== 0 || extractedBytes === 0)
            return yield* installationError(
              "extract",
              "Could not extract the Antigravity executable.",
            );
        }).pipe(Effect.scoped);
```

## apps/server/src/provider/codexLaunchArgs.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/codexLaunchArgs.ts:1–91](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/codexLaunchArgs.ts#L1-L91) · SHA-256 `dd52aba145999c8c2615c6f8364553f4d5bd28fdd2a60e06414455651a102e5b`

```typescript
import { tokenizeCliArgs } from "@t3tools/shared/cliArgs";
import { compareSemverVersions, parseSemver } from "@t3tools/shared/semver";

const T3CODE_CODEX_LAUNCH_ARGS_ENV = "T3CODE_CODEX_LAUNCH_ARGS";

export const resolveCodexLaunchArgs = (
  launchArgs?: string,
  environment: NodeJS.ProcessEnv = process.env,
) => {
  const override = environment[T3CODE_CODEX_LAUNCH_ARGS_ENV];
  return override?.trim() ? override : launchArgs?.trim() || "";
};

const codexLaunchArgv = (launchArgs?: string): ReadonlyArray<string> => tokenizeCliArgs(launchArgs);

export const codexUsesStrictConfig = (launchArgs?: string) =>
  codexLaunchArgv(launchArgs).includes("--strict-config");

export const codexAppServerArgs = (launchArgs?: string, strictConfigVersion?: string | null) => {
  const args = codexLaunchArgv(launchArgs);
  // Strict config rejects this key before Codex 0.154. Leave unknown versions untouched.
  const setUnloadDelay =
    !args.includes("--strict-config") ||
    (strictConfigVersion != null &&
      parseSemver(strictConfigVersion) !== null &&
      compareSemverVersions(strictConfigVersion, "0.154.0") >= 0);
  return ["app-server", ...(setUnloadDelay ? ["-c", "thread_unload_delay_secs=0"] : []), ...args];
};

interface LaunchArgFilter {
  readonly switches: ReadonlySet<string>;
  readonly valueFlags: ReadonlySet<string>;
  readonly inlinePrefixes: ReadonlyArray<string>;
}

const SHARED_VALUE_FLAGS = ["--config", "-c", "--enable", "--disable"];
const SHARED_INLINE_PREFIXES = ["--config=", "-c=", "--enable=", "--disable="];

const MCP_LIST_FILTER: LaunchArgFilter = {
  switches: new Set(),
  valueFlags: new Set([...SHARED_VALUE_FLAGS, "--profile", "-p"]),
  inlinePrefixes: [...SHARED_INLINE_PREFIXES, "--profile=", "-p="],
};

const EXEC_FILTER: LaunchArgFilter = {
  switches: new Set(["--strict-config", "--oss"]),
  valueFlags: new Set([...SHARED_VALUE_FLAGS, "--local-provider", "--profile", "-p"]),
  inlinePrefixes: [...SHARED_INLINE_PREFIXES, "--local-provider=", "--profile=", "-p="],
};

const filterLaunchArgs = (launchArgs: string | undefined, allowed: LaunchArgFilter) => {
  const args = codexLaunchArgv(launchArgs);
  const kept: Array<string> = [];

  for (let index = 0; index < args.length; index++) {
    const rawArg = args[index];
    if (rawArg === undefined) continue;
    const arg = rawArg.replace(/^(-[cp])(?=[^=])/u, "$1=");

    if (allowed.switches.has(arg)) {
      kept.push(arg);
    } else if (allowed.valueFlags.has(arg)) {
      const value = args[index + 1];
      if (value !== undefined && !value.startsWith("-")) {
        kept.push(arg, value);
        index++;
      }
    } else if (allowed.inlinePrefixes.some((prefix) => arg.startsWith(prefix))) {
      kept.push(arg);
    }
  }

  return kept;
};

const MCP_LIST_DISABLED_FEATURES = new Set(["apps", "connectors", "plugins"]);
const EXEC_DISABLED_FEATURES = new Set([...MCP_LIST_DISABLED_FEATURES, "hooks", "codex_hooks"]);

// Codex can apply explicit --enable flags after trailing -c overrides.
const omitFeatureEnables = (args: ReadonlyArray<string>, features: ReadonlySet<string>) =>
  args.filter((arg, index) => {
    if (arg.startsWith("--enable=")) return !features.has(arg.slice("--enable=".length));
    if (arg === "--enable") return !features.has(args[index + 1] ?? "");
    return !(args[index - 1] === "--enable" && features.has(arg));
  });

export const codexExecLaunchArgs = (launchArgs?: string) =>
  omitFeatureEnables(filterLaunchArgs(launchArgs, EXEC_FILTER), EXEC_DISABLED_FEATURES);

export const codexMcpListLaunchArgs = (launchArgs?: string) =>
  omitFeatureEnables(filterLaunchArgs(launchArgs, MCP_LIST_FILTER), MCP_LIST_DISABLED_FEATURES);
```

## apps/server/src/provider/CodexProvider.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/CodexProvider.ts:12–47](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/CodexProvider.ts#L12-L47) · SHA-256 `bbb853f3d1c2d4e0964700bdf1d37262ead603127d27fa005eca0cb329d85f8c`

```typescript
import * as RcMap from "effect/RcMap";
import * as Result from "effect/Result";
import * as Schema from "effect/Schema";
import * as Schedule from "effect/Schedule";
import * as Scope from "effect/Scope";
import * as Types from "effect/Types";
import * as ChildProcess from "effect/process/ChildProcess";
import * as ChildProcessSpawner from "effect/process/ChildProcessSpawner";
import * as CodexClient from "effect-codex-app-server/client";
import * as CodexSchema from "effect-codex-app-server/schema";
import * as CodexErrors from "effect-codex-app-server/errors";

import type {
  CodexSettings,
  CustomModelSetting,
  ServerProvider,
  ServerProviderState,
  ModelCapabilities,
  ProviderOptionDescriptor,
  ServerProviderModel,
  ServerProviderSkill,
} from "@t3tools/contracts";
import { PREFERRED_DEFAULT_CODEX_MODELS, ServerSettingsError } from "@t3tools/contracts";

import {
  codexModelFamily,
  createModelCapabilities,
  formatCodexModelName,
} from "@t3tools/shared/model";
import { resolveSpawnCommand } from "@t3tools/shared/shell";
import {
  codexAppServerArgs,
  codexUsesStrictConfig,
  resolveCodexLaunchArgs,
} from "./codexLaunchArgs.ts";
import {
```

## apps/server/src/provider/CodexProvider.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/CodexProvider.ts:604–637](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/CodexProvider.ts#L604-L637) · SHA-256 `e3a7df5a35e848a17d38cf43a7268716b2092b397b80895a6e6c0a135b19dec0`

```typescript
  return (
    (yield* withCodexDiscoveryDeadline(requestAllCodexModels(input.client), input.deadlineMs)) ??
    models
  );
});

/** Set originator at spawn; the pre-initialize refresh otherwise overwrites shared cache with plain-CLI models. */
export const codexAppServerEnvironment = (
  environment: NodeJS.ProcessEnv | undefined,
): NodeJS.ProcessEnv => ({
  CODEX_INTERNAL_ORIGINATOR_OVERRIDE: CODEX_CLIENT_NAME,
  ...environment,
});

export function buildCodexInitializeParams(): CodexSchema.V1InitializeParams {
  return {
    clientInfo: {
      name: CODEX_CLIENT_NAME,
      title: CODEX_CLIENT_NAME,
      version: packageJson.version,
    },
    capabilities: {
      experimentalApi: true,
    },
  };
}

const codexProcessEnvironment = Effect.fn("codexProcessEnvironment")(function* (input: {
  readonly homePath?: string | undefined;
  readonly environment?: NodeJS.ProcessEnv | undefined;
}) {
  // Expand CODEX_HOME explicitly: spawn passes a literal ~ that Codex rejects.
  const resolvedHomePath = input.homePath
    ? expandHomePath(input.homePath, yield* HostProcess.HomeDirectory)
```

## apps/server/src/provider/CodexProvider.ts · launch 3

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/CodexProvider.ts:646–698](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/CodexProvider.ts#L646-L698) · SHA-256 `a7fb95ebf24b4072fa5e23a336757e9699909a6057e9fab9ac5ae3ffd790abd6`

```typescript
  readonly binaryPath: string;
  readonly homePath?: string | undefined;
  readonly launchArgs?: string | undefined;
  readonly cwd: string;
  readonly environment?: NodeJS.ProcessEnv | undefined;
}) {
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const environment = yield* codexProcessEnvironment(input);
  const spawnCommand = yield* resolveSpawnCommand(
    input.binaryPath,
    yield* resolveCodexAppServerArgs(input),
    { env: environment, extendEnv: true },
  );
  const child = yield* spawner
    .spawn(
      ChildProcess.make(spawnCommand.command, spawnCommand.args, {
        cwd: input.cwd,
        env: environment,
        extendEnv: true,
        forceKillAfter: CODEX_APP_SERVER_PROBE_FORCE_KILL_AFTER,
        shell: spawnCommand.shell,
      }),
    )
    .pipe(
      Effect.mapError(
        (cause) =>
          new CodexErrors.CodexAppServerSpawnError({
            command: `${input.binaryPath} app-server`,
            cause,
          }),
      ),
    );
  const clientContext = yield* Layer.build(CodexClient.layerChildProcess(child));
  const client = yield* Effect.service(CodexClient.CodexAppServerClient).pipe(
    Effect.provide(clientContext),
  );
  const initialize = yield* client.request("initialize", buildCodexInitializeParams());
  yield* client.notify("initialized", undefined);
  return { client, initialize, pid: child.pid };
});

// Codex runs git (ssh for ssh URLs) for plugin marketplaces at launch and exits without waiting
// for it, so stopping a short probe mid-fetch strands ssh in an SSH-agent request.
const CODEX_STARTUP_WORK_GRACE = Duration.minutes(1);

const codexProcessGroupIsBusy = Effect.fn("codexProcessGroupIsBusy")(
  function* (pid: number) {
    const { stdout } = yield* spawnAndCollect(
      "pgrep",
      ChildProcess.make("pgrep", ["-g", `${pid}`]),
    );
    return stdout.split("\n").some((line) => line.trim() !== "" && Number(line) !== pid);
  },
```

## apps/server/src/provider/CodexProvider.ts · launch 4

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/CodexProvider.ts:834–952](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/CodexProvider.ts#L834-L952) · SHA-256 `6ca3d648a30ccb8dafa5ea909239030916710a293d4c81e74123568d50aab692`

```typescript
const probeCodexCliVersion = Effect.fn("probeCodexCliVersion")(
  function* (input: {
    readonly binaryPath: string;
    readonly homePath?: string | undefined;
    readonly cwd: string;
    readonly environment?: NodeJS.ProcessEnv | undefined;
  }) {
    const environment = yield* codexProcessEnvironment(input);
    const spawnCommand = yield* resolveSpawnCommand(input.binaryPath, ["--version"], {
      env: environment,
      extendEnv: true,
    });
    const result = yield* spawnAndCollect(
      input.binaryPath,
      ChildProcess.make(spawnCommand.command, spawnCommand.args, {
        cwd: input.cwd,
        env: environment,
        extendEnv: true,
        forceKillAfter: CODEX_APP_SERVER_PROBE_FORCE_KILL_AFTER,
        shell: spawnCommand.shell,
      }),
    );
    if (result.code !== 0) return null;
    return CODEX_CLI_VERSION_PATTERN.exec(result.stdout)?.[1] ?? null;
  },
  (effect, input) =>
    effect.pipe(
      Effect.timeoutOption(
        resolveProviderProbeTimeoutMs("codex", DEFAULT_TIMEOUT_MS, input.environment),
      ),
    ),
  Effect.map(Option.getOrNull),
  Effect.catch((cause) =>
    Effect.logDebug("Codex --version fallback failed.", { cause }).pipe(Effect.as(null)),
  ),
);

export const resolveCodexAppServerArgs = Effect.fn("resolveCodexAppServerArgs")(function* (input: {
  readonly binaryPath: string;
  readonly homePath?: string | undefined;
  readonly launchArgs?: string | undefined;
  readonly cwd: string;
  readonly environment?: NodeJS.ProcessEnv | undefined;
}) {
  const version = codexUsesStrictConfig(input.launchArgs)
    ? yield* probeCodexCliVersion(input)
    : undefined;
  return codexAppServerArgs(input.launchArgs, version);
});

export const probeCodexSkillsForCwd = Effect.fn("probeCodexSkillsForCwd")(function* (input: {
  readonly binaryPath: string;
  readonly homePath?: string;
  readonly launchArgs?: string;
  readonly cwd: string;
  readonly environment?: NodeJS.ProcessEnv;
}) {
  const { client } = yield* withCodexAppServerClient({
    ...input,
    environment: providerProbeEnvironment(input.environment ?? process.env),
  });
  const skillsResponse = yield* client.request("skills/list", { cwds: [input.cwd] });
  return parseCodexSkillsListResponse(skillsResponse, input.cwd);
});

// Long enough for a burst of workspace switches; short because the helper holds the user's
// binary open, and Windows refuses to overwrite or delete a running executable.
const CODEX_SKILLS_HELPER_IDLE_TTL = "30 seconds";

/** Reuses one app-server per launch identity; each read passes its cwd and rescans from disk. */
export const makeCodexSkillsProbe = Effect.fn("makeCodexSkillsProbe")(function* () {
  const helpers = yield* RcMap.make({
    lookup: (launch: {
      readonly binaryPath: string;
      readonly homePath?: string;
      readonly launchArgs?: string;
      readonly environment: NodeJS.ProcessEnv;
    }) =>
      withCodexAppServerClient({ ...launch, cwd: process.cwd() }).pipe(
        Effect.map(({ client }) => client),
      ),
    idleTimeToLive: CODEX_SKILLS_HELPER_IDLE_TTL,
  });
  return Effect.fn("CodexSkillsProbe.probe")(function* (input: {
    readonly binaryPath: string;
    readonly homePath?: string;
    readonly launchArgs?: string;
    readonly cwd: string;
    readonly environment?: NodeJS.ProcessEnv;
  }) {
    const { cwd, ...rest } = input;
    const launch = {
      ...rest,
      environment: providerProbeEnvironment(rest.environment ?? process.env),
    };
    // Retire helpers for a previous binary, home, credentials, or launch options.
    const stale = Array.from(yield* RcMap.keys(helpers)).filter(
      (key) => !Equal.equals(key, launch),
    );
    yield* Effect.forEach(stale, (key) => RcMap.invalidate(helpers, key), { discard: true });
    const skillsResponse = yield* RcMap.get(helpers, launch).pipe(
      Effect.flatMap((client) => client.request("skills/list", { cwds: [cwd], forceReload: true })),
      Effect.scoped,
      // RcMap keeps a failed spawn, and a dead helper keeps failing; drop it so the retry respawns.
      Effect.onError(() => RcMap.invalidate(helpers, launch)),
      Effect.retry({ times: 1 }),
    );
    return parseCodexSkillsListResponse(skillsResponse, cwd);
  });
});

const emptyCodexModelsFromSettings = (codexSettings: CodexSettings): ServerProvider["models"] =>
  appendCustomCodexModels([], codexSettings.customModels);

const makePendingCodexProvider = Effect.fn("CodexProvider.makePendingCodexProvider")(function* (
  codexSettings: CodexSettings,
): Effect.fn.Return<ServerProviderDraft> {
  const checkedAt = yield* Effect.map(DateTime.now, DateTime.formatIso);
  const models = emptyCodexModelsFromSettings(codexSettings);
```

## apps/server/src/provider/CodexProvider.ts · launch 5

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/CodexProvider.ts:1075–1161](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/CodexProvider.ts#L1075-L1161) · SHA-256 `fc86255aafc6acbb8aada2578bee140d6715ef0b89af560f85e852064c7361f2`

```typescript
    resolvedEnvironment,
  );
  const probeResult = yield* probe({
    probeTimeoutMs,
    binaryPath: codexSettings.binaryPath,
    homePath: codexSettings.homePath,
    launchArgs: resolveCodexLaunchArgs(codexSettings.launchArgs, resolvedEnvironment),
    cwd: process.cwd(),
    environment: resolvedEnvironment,
    ...(managedAuth ? { skipNativeUsage: true } : {}),
  }).pipe(
    // Process teardown can outlast the work budget without discarding a completed snapshot.
    Effect.timeoutOption(Duration.millis(probeTimeoutMs)),
    Effect.scoped,
    Effect.result,
  );

  if (Result.isFailure(probeResult)) {
    const error = probeResult.failure;
    const installed = !isCodexAppServerSpawnError(error);
    const version = installed
      ? yield* probeCodexCliVersion({
          binaryPath: codexSettings.binaryPath,
          homePath: codexSettings.homePath,
          cwd: process.cwd(),
          environment: resolvedEnvironment,
        })
      : null;
    return buildServerProvider({
      presentation: CODEX_PRESENTATION,
      enabled: codexSettings.enabled,
      checkedAt,
      models: emptyModels,
      skills: [],
      probe: {
        installed,
        version,
        status: "error",
        auth: { status: "unknown" },
        message: installed
          ? `Codex app-server provider probe failed: ${error.message}.`
          : `Could not start Codex CLI (\`${codexSettings.binaryPath}\`). Check Settings → Providers → Codex → Binary path on the server.` +
            (codexSettings.binaryPath === "codex"
              ? " Installing ChatGPT or Codex desktop may not add codex to PATH."
              : " Make sure the configured executable exists and can be run."),
      },
    });
  }

  if (Option.isNone(probeResult.success)) {
    return buildServerProvider({
      presentation: CODEX_PRESENTATION,
      enabled: codexSettings.enabled,
      checkedAt,
      models: emptyModels,
      skills: [],
      probe: {
        installed: true,
        version: null,
        status: "error",
        auth: { status: "unknown" },
        message: "Timed out while checking Codex app-server provider status.",
      },
    });
  }

  const snapshot = probeResult.success.value;
  const accountStatus = managedAuth
    ? { status: "ready" as const, auth: managedAuth, message: undefined }
    : accountProbeStatus(
        snapshot,
        codexSettings.homePath
          ? expandHomePath(codexSettings.homePath, yield* HostProcess.HomeDirectory)
          : undefined,
      );
  // Sign-in guidance still applies when Codex itself says it needs an OpenAI login.
  const usageLimits =
    !snapshot.nativeUsage && !accountStatus.message
      ? makeUnavailableUsageLimits({ checkedAt, reason: "unsupported" })
      : snapshot.rateLimits === undefined || "failure" in snapshot.rateLimits
        ? makeUnavailableUsageLimits({
            checkedAt,
            reason: "probeFailed",
            ...(accountStatus.message ? { message: accountStatus.message } : {}),
            ...(snapshot.rateLimits ? { message: snapshot.rateLimits.failure } : {}),
          })
        : codexRateLimitsToLimits({
```

## apps/server/src/provider/Drivers/AntigravityDriver.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/AntigravityDriver.ts:466–523](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/AntigravityDriver.ts#L466-L523) · SHA-256 `37373ee4d1dc57ed575d63bae735f2991a0d9cd1796616c7ec58cad5afcd84c6`

```typescript
                sessionId = started.sessionId;
              }),
            ),
          ),
      };
    });

    // The agy CLI ignores T3's browser helper during ACP `authenticate`, so Google sign-in runs its
    // remote-friendly `--login`, which stores the sign-in where the ACP process reads it.
    const codeLogin = Effect.fn("AntigravityDriver.codeLogin")(function* (input: {
      readonly onAuthorizationUrl: (url: string) => Effect.Effect<void, AcpErrors.AcpError>;
    }) {
      if (auth.authMethod !== "oauth-personal") return undefined;
      const cwd = yield* fileSystem
        .makeTempDirectoryScoped({ prefix: "t3-antigravity-login-" })
        .pipe(
          Effect.mapError(
            () =>
              new ProviderSetupError({
                instanceId,
                operation: "start",
                detail: "Could not create an Antigravity setup workspace.",
              }),
          ),
        );
      const { spawn } = yield* prepareSpawn(cwd, processEnvironment);
      const failed = (detail: string, cause?: unknown) =>
        new ProviderSetupError({ instanceId, operation: "start", detail, cause });
      // Without a display it prints the link only, instead of opening a browser on this machine.
      const { DISPLAY: _display, WAYLAND_DISPLAY: _wayland, ...env } = spawn.env ?? {};
      const child = yield* spawner
        .spawn(
          ChildProcess.make(spawn.command, [...spawn.args, "--login"], {
            cwd,
            env,
            extendEnv: false,
            shell: false,
          }),
        )
        .pipe(Effect.mapError((cause) => failed("Could not start Antigravity sign-in.", cause)));
      const code = yield* Deferred.make<string>();
      yield* Stream.fromEffect(Deferred.await(code)).pipe(
        Stream.map((response) => `${response}\n`),
        Stream.encodeText,
        Stream.run(child.stdin),
        Effect.ignore,
        Effect.forkScoped,
      );
      const output = yield* child.stdout.pipe(
        Stream.decodeText(),
        Stream.splitLines,
        Stream.map((line) => line.trim()),
        Stream.runForEach((line) =>
          line.startsWith("https://accounts.google.com/")
            ? input.onAuthorizationUrl(line)
            : Effect.void,
        ),
        Effect.forkScoped,
```

## apps/server/src/provider/Drivers/AntigravityDriver.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/AntigravityDriver.ts:646–679](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/AntigravityDriver.ts#L646-L679) · SHA-256 `6dd6eff9da00449e4edc9abfe863a860864bc6b0450f4a8a86e304ac0ce61cd6`

```typescript
          name: "antigravity-acp",
          title: "Google Antigravity",
          version: version ?? "unknown",
        },
      };
    });

    const provider = yield* makeAntigravityProvider(settings, {
      environment: processEnvironment,
      stampIdentity: classifyModels,
      probe,
      auth: { type: auth.authMethod, label: antigravityAuthLabel(auth.authMethod) },
      ...(rememberedRuntimeModes ? { rememberedRuntimeModes } : {}),
      rememberRuntimeModes: (modes) =>
        writeFileStringAtomically({
          filePath: runtimeModesPath,
          contents: encodeRememberedRuntimeModes({ authMethod: auth.authMethod, modes }),
        }).pipe(
          Effect.provideService(FileSystem.FileSystem, fileSystem),
          Effect.provideService(Path.Path, path),
          Effect.catch(() => Effect.logWarning("Could not save Antigravity permission modes.")),
        ),
      supportsTextGeneration: isAntigravityTextGenerationAvailable(profileDirectory).pipe(
        Effect.provideService(FileSystem.FileSystem, fileSystem),
        Effect.provideService(Path.Path, path),
        Effect.orElseSucceed(() => false),
      ),
    }).pipe(
      Effect.mapError(
        (cause) =>
          new ProviderDriverError({
            driver: DRIVER,
            instanceId,
            detail: "Could not prepare the Antigravity provider status.",
```

## apps/server/src/provider/Drivers/AntigravitySkills.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/AntigravitySkills.ts:5–38](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/AntigravitySkills.ts#L5-L38) · SHA-256 `a22be36098ca0994bcbdd5aefb0f3f9c847cdc4a51d0d4ddf1af803445830b7f`

```typescript
import type * as PlatformError from "effect/PlatformError";
import * as Schema from "effect/Schema";
import * as Stream from "effect/Stream";
import { parse as parseYamlDocument } from "yaml";

/** Match Python os.path.expanduser: USERPROFILE, then HOMEDRIVE+HOMEPATH on Windows; HOME elsewhere. */
export function resolveAntigravityUserHome(
  platform: NodeJS.Platform,
  environment: NodeJS.ProcessEnv,
  home: string,
): string {
  if (platform === "win32") {
    if (environment.USERPROFILE) return environment.USERPROFILE;
    if (environment.HOMEDRIVE && environment.HOMEPATH) {
      return `${environment.HOMEDRIVE}${environment.HOMEPATH}`;
    }
    return home;
  }
  return environment.HOME || home;
}

/** Link private GEMINI_HOME skills to ~/.gemini; ~/.agents/skills is ignored because .agents/skills is project-only. */
export function antigravityUserSkillDirectories(
  path: Path.Path,
  geminiHome: string,
): readonly [configSkills: string, cliSkills: string] {
  return [
    path.join(geminiHome, "config", "skills"),
    path.join(geminiHome, "antigravity-cli", "skills"),
  ];
}

const MAX_SKILL_BYTES = 1_000_000;
const MAX_SCAN_BYTES = 8_000_000;
```

## apps/server/src/provider/Drivers/AntigravityUsage.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/AntigravityUsage.ts:34–67](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/AntigravityUsage.ts#L34-L67) · SHA-256 `e619672038352d209e221bcaafd51a1082705cc70dcc36a2e1b26c24affd7e1f`

```typescript
const make = Effect.gen(function* () {
  const digest = yield* Digest.Digest;
  const fileSystem = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const host = yield* ProviderHost.ProviderHost;
  const cache = makeAntigravityUsageCache();

  const dataRoots = Effect.fn("AntigravityUsage.dataRoots")(function* (
    environment: NodeJS.ProcessEnv,
  ) {
    const home = yield* HostProcess.HomeDirectory;
    const configured = environment["ANTIGRAVITY_DATA_DIR"]
      ?.split(",")
      .map((value) => value.trim())
      .filter(Boolean);
    const defaults = [
      ...["antigravity", "antigravity-cli", "antigravity-ide", "antigravity-backup"].map((name) =>
        path.join(home, ".gemini", name),
      ),
      path.join(home, ".config", "antigravity"),
    ];
    const canonical = new Set<string>();
    for (const root of configured?.length ? configured : defaults) {
      const resolved = path.resolve(expandHomePath(root, home));
      canonical.add(
        yield* fileSystem.realPath(resolved).pipe(Effect.orElseSucceed(() => resolved)),
      );
    }
    return [...canonical];
  });

  const scan: AntigravityUsage["Service"]["scan"] = Effect.fn("AntigravityUsage.scan")(function* ({
    instances,
    windowStartMs,
```

## apps/server/src/provider/Drivers/ClaudeDriver.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/ClaudeDriver.ts:131–164](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/ClaudeDriver.ts#L131-L164) · SHA-256 `b60c1335c5d9f341d1568aa792e1f3598a751daa9e62aad4d80f3d9dc9ae5a51`

```typescript
    const homeDirectory = yield* HostProcess.HomeDirectory;
    const effectiveConfig = {
      ...config,
      enabled,
      binaryPath: expandHomePath(config.binaryPath, homeDirectory),
    } satisfies ClaudeSettings;
    const resolveMaintenance = yield* makeClaudeMaintenanceResolution({
      binaryPath: effectiveConfig.binaryPath,
      env: processEnv,
      npmCacheDir: path.join(host.paths.providerStatusCacheDir, "npm"),
    }).pipe(
      Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
      Effect.provideService(FileSystem.FileSystem, fileSystem),
      Effect.provideService(Path.Path, path),
      Effect.provideService(HttpClient.HttpClient, httpClient),
    );
    const continuationGroupKey = yield* makeClaudeContinuationGroupKey(effectiveConfig, processEnv);
    const configDir = yield* resolveClaudeHomePath(effectiveConfig, processEnv);
    const accountConfigPath = yield* ClaudeResetCredits.claudeAccountConfigPath(
      effectiveConfig.homePath.trim() || processEnv.CLAUDE_CONFIG_DIR?.trim()
        ? configDir
        : undefined,
    );
    const stampIdentity = withInstanceIdentity({
      instanceId,
      driverKind: DRIVER_KIND,
      displayName,
      accentColor,
      continuationGroupKey,
    });

    const scopedLimitNames = yield* makeClaudeScopedLimitNames;
    // The SDK's user source is the host's home, not a custom one; same rule as the adapter.
    const customHome =
```

## apps/server/src/provider/Drivers/ClaudeExecutable.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/ClaudeExecutable.ts:37–70](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/ClaudeExecutable.ts#L37-L70) · SHA-256 `99e7eeead5c7f0b68a3d6828fa1dc1b05e8f9cc061749dde3da878cfef40ddd3`

```typescript
  "server/provider/Drivers/ClaudeExecutableFileCheck",
  {
    defaultValue: () => isExistingFile,
  },
);

/** On Windows the SDK skips shell and PATH/PATHEXT lookup: bare names and .cmd shims fail. */
export const resolveClaudeSdkExecutablePath = Effect.fn("resolveClaudeSdkExecutablePath")(
  function* (binaryPath: string, environment: NodeJS.ProcessEnv): Effect.fn.Return<string> {
    const platform = yield* HostProcess.Platform;
    if (platform !== "win32") {
      return binaryPath;
    }

    const resolveExecutable = yield* SpawnExecutableResolution;
    const isFile = yield* ClaudeExecutableFileCheck;
    const resolved =
      (yield* Effect.promise(async () => resolveExecutable(binaryPath, platform, environment))) ??
      binaryPath;
    const extension = NodePath.win32.extname(resolved).toLowerCase();
    if (!WINDOWS_SHIM_EXTENSIONS.has(extension)) {
      return resolved;
    }

    const shimDirectory = NodePath.win32.dirname(resolved);
    for (const entrySegments of PACKAGE_ENTRY_CANDIDATES) {
      const candidate = NodePath.win32.join(shimDirectory, ...entrySegments);
      if (isFile(candidate)) {
        return candidate;
      }
    }

    yield* Effect.logWarning(
      "Claude launcher shim resolved but no known package entry was found next to it; the Claude Agent SDK cannot spawn launcher scripts directly.",
```

## apps/server/src/provider/Drivers/ClaudeExecutable.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/ClaudeExecutable.ts:76–105](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/ClaudeExecutable.ts#L76-L105) · SHA-256 `0e90806e43d38fa7849ca35424af23c146c15c726e18a28b85ea726cfc987b08`

```typescript

/**
 * Returns an effect reading the real path of the installed Claude binary.
 * Updates repoint the installed link to a new version file, so comparing this
 * detects when a live CLI process was started from an older version.
 */
export const claudeProgramReader = Effect.fn("claudeProgramReader")(function* (
  binaryPath: string,
  environment: NodeJS.ProcessEnv,
): Effect.fn.Return<Effect.Effect<string | undefined>> {
  const platform = yield* HostProcess.Platform;
  const resolveExecutable = yield* SpawnExecutableResolution;
  return Effect.promise(async () => {
    try {
      const resolved = await resolveExecutable(binaryPath, platform, environment);
      return resolved === undefined ? undefined : await NodeFS.promises.realpath(resolved);
    } catch {
      return undefined;
    }
  });
});

/**
 * Reports whether an update replaced the program a live CLI process started
 * from. An unreadable path on either side reports no update.
 */
export const claudeProgramWasReplaced = (
  startedFrom: string | undefined,
  now: string | undefined,
): boolean => startedFrom !== undefined && now !== undefined && startedFrom !== now;
```

## apps/server/src/provider/Drivers/ClaudeHome.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/ClaudeHome.ts:25–115](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/ClaudeHome.ts#L25-L115) · SHA-256 `75e574659642b4fd91f28484299d82b52e340fc01b4c0c9faab591b5edea2ca8`

```typescript
  // Inherited env vars are not shell-expanded, so a literal `~` stays literal.
  const inherited = environment?.CLAUDE_CONFIG_DIR?.trim() ?? "";
  if (inherited.length > 0) {
    return path.resolve(inherited);
  }
  return path.resolve(path.join(home, ".claude"));
});

export const makeClaudeEnvironment = Effect.fn("makeClaudeEnvironment")(function* (
  config: Pick<ClaudeSettings, "homePath">,
  baseEnv?: NodeJS.ProcessEnv,
): Effect.fn.Return<NodeJS.ProcessEnv, never, Path.Path> {
  const resolvedBaseEnv = baseEnv ?? process.env;
  const homePath = config.homePath.trim();
  if (homePath.length === 0) return resolvedBaseEnv;
  const resolvedHomePath = yield* resolveClaudeHomePath(config);
  return {
    ...resolvedBaseEnv,
    // Changing HOME hides macOS Keychain credentials; use CLAUDE_CONFIG_DIR to keep login access.
    CLAUDE_CONFIG_DIR: resolvedHomePath,
  };
});

// A Claude Code session that launched T3 exports these. A claude spawned with them acts as part of
// that session: its session id, messaging socket and token, and effort.
const CLAUDE_HOST_SESSION_VARIABLES = [
  "CLAUDECODE",
  "CLAUDE_CODE_SESSION_ID",
  "CLAUDE_CODE_HOST_SESSION_ID",
  "CLAUDE_CODE_CHILD_SESSION",
  "CLAUDE_CODE_SESSION_ATTENDED",
  "CLAUDE_CODE_MESSAGING_SOCKET",
  "CLAUDE_CODE_MESSAGING_TOKEN",
  "CLAUDE_CODE_EXECPATH",
  "CLAUDE_CODE_DESKTOP_APP_VERSION",
  "CLAUDE_EFFORT",
  "CLAUDE_PID",
  "CLAUDE_AGENT_SDK_VERSION",
];

/**
 * Base env for the Claude processes T3 Code runs, before `makeClaudeEnvironment`.
 * Claude Code reads its entrypoint from the process env, not its settings `env`, so T3 Code applies that override itself.
 */
export const mergeClaudeProcessEnvironment = Effect.fn("mergeClaudeProcessEnvironment")(function* (
  config: Pick<ClaudeSettings, "homePath">,
  instanceEnvironment: ProviderInstanceEnvironment | undefined,
  hostEnvironment: NodeJS.ProcessEnv,
) {
  const baseEnvironment: NodeJS.ProcessEnv = {
    ...hostEnvironment,
    CLAUDE_CODE_ENTRYPOINT: "t3-code",
  };
  for (const name of CLAUDE_HOST_SESSION_VARIABLES) delete baseEnvironment[name];
  // The desktop runs the server as Node through Electron. Commands Claude runs inherit its env, so
  // an Electron app they start (T3 Code itself, VS Code) would run as Node and exit.
  delete baseEnvironment.ELECTRON_RUN_AS_NODE;
  const environment = yield* mergeProviderInstanceEnvironment(instanceEnvironment, baseEnvironment);
  const settingsEntrypoint = (yield* readClaudeSettingsEnv(config, undefined, environment))
    .CLAUDE_CODE_ENTRYPOINT;
  return settingsEntrypoint
    ? { ...environment, CLAUDE_CODE_ENTRYPOINT: settingsEntrypoint }
    : environment;
});

/** managed-mcp.json excludes other MCP config and forbids --strict-mcp-config; omit the flag when present. */
export const hasClaudeManagedMcpConfig = Effect.fn("hasClaudeManagedMcpConfig")(function* () {
  const fileSystem = yield* FileSystem.FileSystem;
  const platform = yield* HostProcess.Platform;
  const managedMcpConfigPath =
    platform === "darwin"
      ? "/Library/Application Support/ClaudeCode/managed-mcp.json"
      : platform === "win32"
        ? "C:\\Program Files\\ClaudeCode\\managed-mcp.json"
        : "/etc/claude-code/managed-mcp.json";
  return yield* fileSystem.exists(managedMcpConfigPath).pipe(Effect.orElseSucceed(() => false));
});

// A worktree's .git file points at <main>/.git/worktrees/<name>, whose commondir leads back to
// <main>/.git. A bare repository has no main checkout, so its worktree keeps its own file.
// Untraced because claudeLocalSettingsDirectory already owns the span.
const mainCheckoutRoot = Effect.fnUntraced(function* (checkout: string) {
  const fileSystem = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  return yield* fileSystem.readFileString(path.join(checkout, ".git")).pipe(
    Effect.flatMap((pointer) => {
      const gitDir = /^gitdir:\s*(.+)$/m.exec(pointer)?.[1]?.trim();
      if (gitDir === undefined) return Effect.succeed(checkout);
      const worktreeGitDir = path.resolve(checkout, gitDir);
      return fileSystem.readFileString(path.join(worktreeGitDir, "commondir")).pipe(
        Effect.map((commonDir) => {
```

## apps/server/src/provider/Drivers/ClaudeMaintenance.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/ClaudeMaintenance.ts:24–57](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/ClaudeMaintenance.ts#L24-L57) · SHA-256 `ff15aeeb92a399466323fd6e2f43eb21584612ccbc905d104b48dade259d4ef4`

```typescript
);
const NativeVersion = Schema.String.check(Schema.isPattern(/^\d+\.\d+\.\d+$/));

const update = makePackageManagedProviderMaintenanceResolver({
  provider: ProviderDriverKind.make("claudeAgent"),
  npmPackageName: "@anthropic-ai/claude-code",
  mise: { tool: "claude" },
  nativeUpdate: {
    args: ["update"],
    // On Unix the native launcher links into ${XDG_DATA_HOME:-~/.local/share}/claude/versions; a
    // plain file at ~/.local/bin/claude is a wrapper whose owner `claude update` cannot see.
    isCommandPath: (commandPath) => {
      const normalized = normalizeCommandPath(commandPath);
      return (
        normalized.endsWith("/.local/bin/claude.exe") ||
        normalized.includes("/.local/share/claude/") ||
        normalized.includes("/claude/versions/")
      );
    },
    requiresCommandPath: true,
  },
});

const readUpdateChannel = Effect.fn("ClaudeMaintenance.readUpdateChannel")(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const environment = yield* HostProcess.Environment;
  const platform = yield* HostProcess.Platform;
  const managedDirectory =
    platform === "darwin"
      ? "/Library/Application Support/ClaudeCode"
      : platform === "win32"
        ? path.join(environment.PROGRAMFILES || "C:\\Program Files", "ClaudeCode")
        : "/etc/claude-code";
```

## apps/server/src/provider/Drivers/ClaudeSkills.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/ClaudeSkills.ts:102–177](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/ClaudeSkills.ts#L102-L177) · SHA-256 `7e6534a9d18ee5878eabac38fbb7532b60e3020f468a6267458537376057d285`

```typescript
      : {}),
    ...(parseFrontmatterBoolean(record["user-invocable"]) === false
      ? { userInvocable: false }
      : {}),
  };
}

// A caller-supplied environment is a plain object, without Windows' case-insensitive keys.
function windowsEnvironmentValue(environment: NodeJS.ProcessEnv, name: string) {
  const key = name.toLowerCase();
  return Object.entries(environment)
    .find(([candidate]) => candidate.toLowerCase() === key)?.[1]
    ?.trim();
}

function claudeManagedDirectory(
  path: Path.Path,
  platform: NodeJS.Platform,
  environment: NodeJS.ProcessEnv,
): string | undefined {
  if (platform === "darwin") {
    return "/Library/Application Support/ClaudeCode";
  }
  if (platform === "win32") {
    const programFiles = windowsEnvironmentValue(environment, "ProgramFiles");
    return programFiles ? path.join(programFiles, "ClaudeCode") : undefined;
  }
  return "/etc/claude-code";
}

function claudeManagedSettingsPaths(
  path: Path.Path,
  platform: NodeJS.Platform,
  environment: NodeJS.ProcessEnv,
): ReadonlyArray<string> {
  const managedDirectory = claudeManagedDirectory(path, platform, environment);
  const programData =
    platform === "win32" ? windowsEnvironmentValue(environment, "ProgramData") : undefined;
  return [
    ...(programData ? [path.join(programData, "ClaudeCode", "managed-settings.json")] : []),
    ...(managedDirectory ? [path.join(managedDirectory, "managed-settings.json")] : []),
  ];
}

/** Claude Code settings files, lowest precedence first. */
function claudeSettingsPaths(
  path: Path.Path,
  configDirPath: string,
  cwd: string | undefined,
  platform: NodeJS.Platform,
  environment: NodeJS.ProcessEnv,
  repositoryRoot?: string,
): ReadonlyArray<string> {
  const root = repositoryRoot !== undefined && repositoryRoot !== cwd ? repositoryRoot : undefined;
  return [
    path.join(configDirPath, "settings.json"),
    ...(cwd
      ? [
          path.join(cwd, ".claude", "settings.json"),
          path.join(cwd, ".claude", "settings.local.json"),
        ]
      : []),
    ...(root ? [path.join(root, ".claude", "settings.local.json")] : []),
    ...claudeManagedSettingsPaths(path, platform, environment),
  ];
}

// Untraced: skill discovery resolves every distinct plugin project path, too often for spans.
const findRepositoryRoot = Effect.fnUntraced(function* (
  cwd: string,
): Effect.fn.Return<string | undefined, never, FileSystem.FileSystem | Path.Path> {
  const fileSystem = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  let current = path.resolve(cwd);
  while (true) {
    const isRoot = yield* fileSystem
```

## apps/server/src/provider/Drivers/ClaudeSkills.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/ClaudeSkills.ts:259–292](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/ClaudeSkills.ts#L259-L292) · SHA-256 `03907639f2b02a81043aeffb58f83654b8d9282cf69d9bfde8e356a2f67ed738`

```typescript
    case "name-only":
      return { enabled: true, userInvocationOnly: false };
  }
}

const readSkillSettings = Effect.fn("readSkillSettings")(function* (
  configDirPath: string,
  cwd: string | undefined,
  environment: NodeJS.ProcessEnv,
) {
  const fileSystem = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const platform = yield* HostProcess.Platform;
  const overridesByName = new Map<string, SkillOverride>();
  const enabledPlugins = new Map<string, boolean>();
  const managedPluginNames = new Set<string>();
  const managedPaths = new Set(claudeManagedSettingsPaths(path, platform, environment));
  let syncedPluginsHidden = false;
  const repositoryRoot = cwd === undefined ? undefined : yield* findRepositoryRoot(cwd);
  const projectSettingsPath =
    cwd === undefined ? undefined : path.join(cwd, ".claude", "settings.json");

  for (const settingsPath of claudeSettingsPaths(
    path,
    configDirPath,
    cwd,
    platform,
    environment,
    repositoryRoot,
  )) {
    const contents = yield* fileSystem
      .readFileString(settingsPath)
      .pipe(Effect.orElseSucceed(() => undefined));
    if (contents === undefined) {
```

## apps/server/src/provider/Drivers/ClaudeSkills.ts · launch 3

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/ClaudeSkills.ts:471–504](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/ClaudeSkills.ts#L471-L504) · SHA-256 `29c80858da54ebf72a7b3ec2256c511e09f9c2d1adf38357c86d3b30bde589ae`

```typescript
  for (const directory of declaredDirectories) roots.push({ directory, scope, prefix });
  return roots;
});

/** The `<org>_<account>` folder Claude syncs the signed-in account's claude.ai plugins into. */
const resolveSyncedPluginBucket = Effect.fn("resolveSyncedPluginBucket")(function* (
  config: Pick<ClaudeSettings, "homePath">,
  configDirPath: string,
  environment: NodeJS.ProcessEnv,
) {
  const accountConfigPath = yield* claudeAccountConfigPath(
    config.homePath.trim() || environment.CLAUDE_CONFIG_DIR?.trim() ? configDirPath : undefined,
  );
  const account = yield* readClaudeOauthAccount(accountConfigPath);
  const organizationId = environment.CLAUDE_CODE_ORGANIZATION_UUID ?? account?.organizationUuid;
  // A stored claude.ai login names its own account; an injected token uses the env account.
  const environmentAccountId = environment.CLAUDE_CODE_ACCOUNT_UUID;
  const accountId =
    account !== undefined && !environment.CLAUDE_CODE_OAUTH_TOKEN
      ? typeof account.accountUuid === "string"
        ? account.accountUuid
        : undefined
      : environmentAccountId && ACCOUNT_UUID_PATTERN.test(environmentAccountId)
        ? environmentAccountId
        : "unbound";
  if (
    !organizationId ||
    !accountId ||
    !ACCOUNT_UUID_PATTERN.test(organizationId) ||
    (accountId !== "unbound" && !ACCOUNT_UUID_PATTERN.test(accountId))
  ) {
    return undefined;
  }
  return `${organizationId.toLowerCase()}_${accountId.toLowerCase()}`;
```

## apps/server/src/provider/Drivers/ClaudeSkills.ts · launch 4

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/ClaudeSkills.ts:520–570](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/ClaudeSkills.ts#L520-L570) · SHA-256 `580d1ba24c33089b285bb41d4c001499b9f20302c8d90c047582a417cf15eb56`

```typescript
    .pipe(Effect.orElseSucceed((): ReadonlyArray<string> => []));
  return yield* Effect.filter(
    [...children].sort().map((child) => path.join(directory, child)),
    (child) => exists(path.join(child, ".claude-plugin", "plugin.json")),
  );
});

/**
 * Plugin folders Claude Code loads inline, from --plugin-dir launch arguments and then
 * CLAUDE_CODE_PLUGIN_DIRS, and their plugin names.
 */
const discoverInlinePluginSkillRoots = Effect.fn("discoverInlinePluginSkillRoots")(function* (
  launchArgPluginDirectories: ReadonlyArray<string>,
  environmentPluginDirectories: string | undefined,
  cwd: string | undefined,
  enabledPlugins: ReadonlyMap<string, boolean>,
  managedPluginNames: ReadonlySet<string>,
) {
  const path = yield* Path.Path;
  const home = yield* HostProcess.HomeDirectory;
  const platform = yield* HostProcess.Platform;
  const roots: Array<ClaudeSkillRoot> = [];
  const names = new Set<string>();
  const seen = new Set<string>();
  const directories = [
    // Claude resolves a relative --plugin-dir against its cwd and expands no `~` in it.
    ...launchArgPluginDirectories
      .filter((directory) => directory && (cwd || path.isAbsolute(directory)))
      .map((directory) => path.resolve(cwd ?? ".", directory)),
    // Claude skips relative CLAUDE_CODE_PLUGIN_DIRS entries rather than resolving them.
    ...(environmentPluginDirectories ?? "")
      .split(platform === "win32" ? ";" : ":")
      .map((entry) => expandHomePath(entry.trim(), home))
      .filter((directory) => directory && path.isAbsolute(directory))
      .map((directory) => path.resolve(directory)),
  ];
  for (const directory of directories) {
    for (const installPath of yield* expandInlinePluginDirectory(directory)) {
      if (seen.has(installPath)) continue;
      seen.add(installPath);
      const manifest = yield* readPluginManifest(installPath);
      const prefix = manifest?.name ?? path.basename(installPath);
      // A `<name>@inline` setting wins; otherwise the manifest's `defaultEnabled` decides.
      const setting = enabledPlugins.get(`${prefix}@inline`);
      if (setting === false || (setting === undefined && manifest?.defaultEnabled === false)) {
        continue;
      }
      // Managed enabledPlugins entries, true or false, lock the name against inline copies.
      if (managedPluginNames.has(pluginNameKey(prefix))) continue;
      names.add(pluginNameKey(prefix));
      roots.push(...(yield* pluginSkillRoots(installPath, "user", prefix, manifest)));
```

## apps/server/src/provider/Drivers/ClaudeSkills.ts · launch 5

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/ClaudeSkills.ts:574–607](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/ClaudeSkills.ts#L574-L607) · SHA-256 `dc26dabdb4f5019275bc62f81b40bd0d17e74afb6688658bc0bf7362a9f10630`

```typescript
});

const discoverPluginSkillRoots = Effect.fn("discoverPluginSkillRoots")(function* (
  configDirPath: string,
  cwd: string | undefined,
  enabledPlugins: ReadonlyMap<string, boolean>,
  inlinePluginNames: ReadonlySet<string>,
  syncedBucket: string | undefined,
  environment: NodeJS.ProcessEnv,
) {
  const fileSystem = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const home = yield* HostProcess.HomeDirectory;
  const pluginDirectory = environment.CLAUDE_CODE_PLUGIN_CACHE_DIR;
  const pluginsPath = pluginDirectory
    ? path.resolve(cwd ?? ".", expandHomePath(pluginDirectory, home))
    : path.join(configDirPath, "plugins");
  const installed = yield* fileSystem
    .readFileString(path.join(pluginsPath, "installed_plugins.json"))
    .pipe(
      Effect.flatMap(Schema.decodeUnknownEffect(InstalledPlugins)),
      Effect.orElseSucceed(() => undefined),
    );
  const roots: Array<ClaudeSkillRoot> = [];
  // An enabled inline plugin replaces installed and synced plugins of the same name.
  const claimedPluginNames = new Set(inlinePluginNames);
  // The CLI's process.cwd() resolves symlinks; registry projectPath values remain lexical.
  const workspace =
    cwd === undefined
      ? undefined
      : yield* fileSystem.realPath(cwd).pipe(Effect.orElseSucceed(() => path.resolve(cwd)));
  // Install records repeat project paths, often hundreds of times per discovery.
  const projectRepositoryRoots = new Map<string, string | undefined>();
  const repositoryRoot =
```

## apps/server/src/provider/Drivers/ClaudeSkills.ts · launch 6

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/ClaudeSkills.ts:718–876](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/ClaudeSkills.ts#L718-L876) · SHA-256 `6452fe1103d93fa4a0783045b8c21765b8d30f62f621979860e97195ca699a5d`

```typescript
    claimedPluginNames.add(key);
    roots.push(...(yield* pluginSkillRoots(pluginPath, "user", prefix, manifest)));
  }
  return roots;
});

const resolveClaudeConfigDirPath = Effect.fn("resolveClaudeConfigDirPath")(function* (
  config: Pick<ClaudeSettings, "homePath">,
  environment: NodeJS.ProcessEnv,
  cwd?: string,
): Effect.fn.Return<string, never, Path.Path> {
  const path = yield* Path.Path;
  const home = yield* HostProcess.HomeDirectory;
  const homePath = config.homePath.trim();
  if (homePath.length > 0) {
    return path.resolve(expandHomePath(homePath, home));
  }
  // Match the spawned CLI: preserve a literal ~ and resolve relative config against workspace cwd.
  const environmentConfigDir = environment.CLAUDE_CONFIG_DIR?.trim() ?? "";
  if (environmentConfigDir.length > 0) {
    return cwd ? path.resolve(cwd, environmentConfigDir) : path.resolve(environmentConfigDir);
  }
  return path.join(home, ".claude");
});

const SettingsEnv = Schema.Struct({
  ANTHROPIC_BASE_URL: Schema.optional(Schema.String),
  CLAUDE_CODE_ENTRYPOINT: Schema.optional(Schema.String),
  CLAUDE_CODE_PLUGIN_DIRS: Schema.optional(Schema.String),
  // Unquoted JSON values must not fail the decode and drop ANTHROPIC_BASE_URL with them.
  CLAUDE_CODE_ENABLE_GATEWAY_MODEL_DISCOVERY: Schema.optional(Schema.Unknown),
  CLAUDE_CODE_GATEWAY_MODEL_DISCOVERY_TIMEOUT_MS: Schema.optional(Schema.Unknown),
});
const decodeSettingsEnv = Schema.decodeUnknownEffect(
  fromLenientJson(Schema.Struct({ env: Schema.optional(SettingsEnv) })),
);

/** The `env` values T3 Code reads from Claude's user and managed settings; later files win. */
export const readClaudeSettingsEnv = Effect.fn("readClaudeSettingsEnv")(function* (
  config: Pick<ClaudeSettings, "homePath">,
  cwd: string | undefined,
  environment: NodeJS.ProcessEnv,
): Effect.fn.Return<typeof SettingsEnv.Type, never, FileSystem.FileSystem | Path.Path> {
  const fileSystem = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const platform = yield* HostProcess.Platform;
  const configDirPath = yield* resolveClaudeConfigDirPath(config, environment, cwd);
  const settingsEnv: typeof SettingsEnv.Type = {};
  for (const settingsPath of claudeSettingsPaths(
    path,
    configDirPath,
    undefined,
    platform,
    environment,
  )) {
    const contents = yield* fileSystem
      .readFileString(settingsPath)
      .pipe(Effect.orElseSucceed(() => undefined));
    if (contents === undefined) continue;
    const parsed = yield* decodeSettingsEnv(contents).pipe(Effect.orElseSucceed(() => undefined));
    Object.assign(settingsEnv, parsed?.env);
  }
  return settingsEnv;
});

const decodeSettingsRecord = Schema.decodeUnknownEffect(
  fromLenientJson(Schema.Record(Schema.String, Schema.Unknown)),
);

/** Claude's user settings file as written; undefined when it is missing or not a JSON object. */
export const readClaudeUserSettings = Effect.fn("readClaudeUserSettings")(function* (
  config: Pick<ClaudeSettings, "homePath">,
  cwd: string | undefined,
  environment: NodeJS.ProcessEnv,
): Effect.fn.Return<Record<string, unknown> | undefined, never, FileSystem.FileSystem | Path.Path> {
  const fileSystem = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const configDirPath = yield* resolveClaudeConfigDirPath(config, environment, cwd);
  return yield* fileSystem.readFileString(path.join(configDirPath, "settings.json")).pipe(
    Effect.flatMap(decodeSettingsRecord),
    Effect.orElseSucceed(() => undefined),
  );
});

/** The host of an `ANTHROPIC_BASE_URL` that is not Anthropic's own API. */
export function customClaudeApiEndpointHost(baseUrl: string | undefined): string | undefined {
  const endpoint = URL.parse(baseUrl?.trim() ?? "");
  return endpoint !== null &&
    (endpoint.protocol === "http:" || endpoint.protocol === "https:") &&
    endpoint.hostname !== "" &&
    endpoint.hostname !== "api.anthropic.com"
    ? endpoint.hostname
    : undefined;
}

// Claude's --add-dir is repeatable and variadic; parseCliArgs keeps only one value.
export function claudeLaunchArgDirectories(launchArgs?: string): ReadonlyArray<string> {
  const directories: string[] = [];
  let collecting = false;
  for (const token of tokenizeCliArgs(launchArgs)) {
    if (token === "--") break;
    if (token === "--add-dir") {
      collecting = true;
    } else if (token.startsWith("--add-dir=")) {
      directories.push(token.slice("--add-dir=".length));
      collecting = false;
    } else if (token.startsWith("-")) {
      collecting = false;
    } else if (collecting) {
      directories.push(token);
    }
  }
  return directories;
}

// The Claude CLI takes the next token as this flag's value even when it starts with `--`.
export const claudeLaunchArgParseOptions = { valueFlags: ["append-system-prompt"] };

// Claude's --plugin-dir is repeatable; parseCliArgs keeps only the last one.
export function claudeLaunchArgPluginDirectories(launchArgs?: string): ReadonlyArray<string> {
  const tokens = tokenizeCliArgs(launchArgs);
  const directories: string[] = [];
  for (let index = 0; index < tokens.length && tokens[index] !== "--"; index++) {
    const token = tokens[index]!;
    if (!token.startsWith("--") || token.includes("=")) {
      if (token.startsWith("--plugin-dir=")) directories.push(token.slice("--plugin-dir=".length));
      continue;
    }
    const next = tokens[index + 1];
    const takesNext =
      next !== undefined &&
      (!next.startsWith("--") || claudeLaunchArgParseOptions.valueFlags.includes(token.slice(2)));
    if (!takesNext) continue;
    if (token === "--plugin-dir") directories.push(next);
    index++;
  }
  return directories;
}

/** First name wins: managed skills, then user skills, then project skills. */
export const discoverClaudeSkills = Effect.fn("discoverClaudeSkills")(function* (
  config: Pick<ClaudeSettings, "homePath"> & Partial<Pick<ClaudeSettings, "launchArgs">>,
  cwd?: string,
  environment?: NodeJS.ProcessEnv,
): Effect.fn.Return<ReadonlyArray<ServerProviderSkill>, never, FileSystem.FileSystem | Path.Path> {
  const fileSystem = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const env = environment ?? process.env;
  const configDirPath = yield* resolveClaudeConfigDirPath(config, env, cwd);
  const { skillOverrides, enabledPlugins, managedPluginNames, syncedPluginsHidden } =
    yield* readSkillSettings(configDirPath, cwd, env);
  const managedDirectory = claudeManagedDirectory(path, yield* HostProcess.Platform, env);
  // Most installs have no synced folder; skip reading `.claude.json` for them.
  const hasSyncedPlugins =
    !syncedPluginsHidden &&
    (yield* fileSystem
      .exists(path.join(configDirPath, "plugins", "synced"))
      .pipe(Effect.orElseSucceed(() => false)));
  const syncedBucket = hasSyncedPlugins
```

## apps/server/src/provider/Drivers/CodexDriver.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/CodexDriver.ts:84–120](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/CodexDriver.ts#L84-L120) · SHA-256 `88ae5059a3d996006762dc2f012f6f9ff00e678473481c090c8c40842acfb112`

```typescript
// Standalone updates locate their install through CODEX_HOME. Account and auth-overlay
// homes can share an executable, so only the updater uses the executable's owning home.
function makeCodexMaintenanceResolver(sharedHomePath: string) {
  return makePackageManagedProviderMaintenanceResolver({
    provider: DRIVER_KIND,
    npmPackageName: "@openai/codex",
    mise: { tool: "codex" },
    nativeUpdate: {
      args: ["update"],
      isCommandPath: (commandPath) => codexStandaloneHome(commandPath) !== null,
      requiresCommandPath: true,
      env: (context) => ({
        CODEX_HOME:
          codexStandaloneHome(context.realCommandPath) ??
          codexStandaloneHome(context.resolvedCommandPath) ??
          sharedHomePath,
      }),
    },
  });
}

// `codex update` installs this channel's release, which can lag npm's latest tag.
const CODEX_NATIVE_CHANNEL = "https://releases.openai.com/codex/channels/latest";
const CodexNativeRelease = Schema.Struct({ tag_name: Schema.String });

function withCodexNativeLatestVersion(
  capabilities: ProviderMaintenanceCapabilities,
  http: HttpClient.HttpClient,
): ProviderMaintenanceCapabilities {
  if (capabilities.update?.lockKey !== `${DRIVER_KIND}-native`) return capabilities;
  return {
    ...capabilities,
    latestVersion: null,
    latestVersionCacheKey: CODEX_NATIVE_CHANNEL,
    lookupLatestVersion: http.get(CODEX_NATIVE_CHANNEL).pipe(
      Effect.flatMap(HttpClientResponse.filterStatusOk),
      Effect.flatMap((response) => response.json),
```

## apps/server/src/provider/Drivers/CodexDriver.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/CodexDriver.ts:223–256](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/CodexDriver.ts#L223-L256) · SHA-256 `9f4227c81c9a8d6301f20b710cc3a4dd634240d13426a6bc4e3bf72c0d4d7157`

```typescript
      homePath: homeLayout.effectiveHomePath ?? "",
      launchArgs: codexHomeLaunchArgs(pathService, homeLayout, config.launchArgs),
    } satisfies CodexSettings;
    const resolveInstallation = yield* makeCachedProviderMaintenanceResolution(
      resolveProviderMaintenanceCapabilitiesEffect(
        makeCodexMaintenanceResolver(homeLayout.sharedHomePath),
        {
          binaryPath: effectiveConfig.binaryPath,
          env: processEnv,
          npmCacheDir: pathService.join(host.paths.providerStatusCacheDir, "npm"),
        },
      ).pipe(
        Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
        Effect.provideService(FileSystem.FileSystem, fileSystem),
        Effect.provideService(Path.Path, pathService),
      ),
    );
    const resolveMaintenance: typeof resolveInstallation = (options) =>
      resolveInstallation(options).pipe(
        Effect.map((capabilities) => withCodexNativeLatestVersion(capabilities, httpClient)),
      );

    const orchestrationAdapter = yield* createCodexAdapterV2(
      {
        instanceId,
        displayName,
        accentColor,
        environment,
        enabled,
        config: homeConfig,
      },
      {
        onUsageLimits: (update) => snapshot.applyUsageLimits(update),
        models: Effect.suspend(() => snapshot.getSnapshot).pipe(
```

## apps/server/src/provider/Drivers/CodexDriver.ts · launch 3

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/CodexDriver.ts:333–394](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/CodexDriver.ts#L333-L394) · SHA-256 `63df44912a1f8a7065c19078ce6dbe2aea27ec5c7040ee4f9d3bf08a348b87eb`

```typescript
        ? snapshot.getSnapshot
        : Effect.all([
            snapshot.getSnapshot,
            probeSkills({
              binaryPath: effectiveConfig.binaryPath,
              homePath: effectiveConfig.homePath,
              launchArgs: resolveCodexLaunchArgs(effectiveConfig.launchArgs, processEnv),
              cwd,
              environment: processEnv,
            }).pipe(Effect.timeout(resolveProviderProbeTimeoutMs("codex", 20_000, processEnv))),
          ]).pipe(
            Effect.map(([machineSnapshot, skills]) => ({ ...machineSnapshot, skills })),
            Effect.mapError(
              (cause) =>
                new ProviderDriverError({
                  driver: DRIVER_KIND,
                  instanceId,
                  detail: `Failed to probe Codex skills for '${cwd}'`,
                  cause,
                }),
            ),
          );

    // Redemption spends account credit; serialize by the auth.json directory, keep one idempotency key
    // until the outcome, and bound the wait so a hung app-server cannot hold the account lock.
    // Auth overlays use effectiveHomePath; the continuation key would conflate them with shared homes.
    const accountKey = homeLayout.effectiveHomePath ?? homeLayout.sharedHomePath;
    const consumeResetCredit: NonNullable<ProviderInstance["consumeResetCredit"]> = () =>
      resetCreditCoordinator
        .redeem(accountKey, (idempotencyKey) =>
          Effect.gen(function* () {
            const { client } = yield* withCodexAppServerClient({
              binaryPath: effectiveConfig.binaryPath,
              homePath: effectiveConfig.homePath,
              launchArgs: resolveCodexLaunchArgs(effectiveConfig.launchArgs, processEnv),
              cwd: process.cwd(),
              environment: processEnv,
            });
            const response = yield* client.request("account/rateLimitResetCredit/consume", {
              idempotencyKey,
            });
            return response.outcome;
          }).pipe(Effect.scoped, Effect.timeout("20 seconds")),
        )
        .pipe(
          Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
          Effect.mapError(
            (cause) =>
              new ProviderDriverError({
                driver: DRIVER_KIND,
                instanceId,
                detail: "Codex could not redeem the reset credit.",
                cause,
              }),
          ),
          Effect.tap((outcome) =>
            ResetCreditCoordinator.refreshAfterRedemption({
              outcome,
              getSnapshot: snapshot.getSnapshot,
              refresh: snapshot.refresh,
            }).pipe(
              Effect.filterOrFail(
```

## apps/server/src/provider/Drivers/CodexManagedProvider.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/CodexManagedProvider.ts:40–73](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/CodexManagedProvider.ts#L40-L73) · SHA-256 `7055b4dc59bedbea5e57bea986b004096e1777114ba35552dde8095880870ff4`

```typescript
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const fileSystem = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const host = yield* ProviderHost.ProviderHost;
  const runtime = yield* makeCodexManagedRuntime({
    instanceId,
    enabled,
    config,
    environment: yield* mergeProviderInstanceEnvironment(input.environment),
  });
  const continuationIdentity = codexContinuationIdentity(runtime.homeLayout);
  const stamp = withInstanceIdentity({
    instanceId,
    driverKind: DRIVER,
    displayName,
    accentColor,
    continuationGroupKey: continuationIdentity.continuationKey,
  });
  const setup = { canAuthenticate: true, canInstall: true };
  const runtimePaths = {
    homePath: runtime.homeLayout.sharedHomePath,
    shadowHomePath: runtime.homeLayout.mode === "authOverlay" ? runtime.homePath : null,
  };
  const pending = makePendingCodexProvider({ ...config, enabled, customModels: [] }).pipe(
    Effect.map((draft) =>
      stamp({
        ...draft,
        models: [],
        setup,
        runtimePaths,
      }),
    ),
  );
  const check = Effect.gen(function* () {
```

## apps/server/src/provider/Drivers/CodexManagedProvider.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[apps/server/src/provider/Drivers/CodexManagedProvider.ts:316–346](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/Drivers/CodexManagedProvider.ts#L316-L346) · SHA-256 `257739eaf9ebb94eac04c314505368e85811b0da0c2cc1150aa33f2716eced05`

```typescript
                  ),
                ),
              onSuccess: (effective) =>
                probeCodexSkillsForCwd({
                  binaryPath: effective.config.binaryPath,
                  homePath: effective.config.homePath,
                  launchArgs: effective.config.launchArgs,
                  cwd,
                  environment: effective.environment,
                }).pipe(
                  Effect.flatMap((skills) =>
                    snapshot.getSnapshot.pipe(Effect.map((draft) => ({ ...draft, skills }))),
                  ),
                ),
            }),
            Effect.scoped,
            Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
            // Fail instead of returning machine inventory, which the registry would publish as workspace inventory.
            Effect.mapError(
              (cause) =>
                new ProviderDriverError({
                  driver: DRIVER,
                  instanceId,
                  detail: `Failed to probe Codex skills for '${cwd}'`,
                  cause,
                }),
            ),
          )
        : snapshot.getSnapshot,
  } satisfies ProviderInstance;
});
```

## packages/provider-acp-registry/src/server/adapter.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-acp-registry/src/server/adapter.ts:71–104](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-acp-registry/src/server/adapter.ts#L71-L104) · SHA-256 `e3d4c70ec4ed706b05e8d9136e7032f97cf14de055474e65fda7f703918b8751`

```typescript
export const ACP_REGISTRY_DEFAULT_INSTANCE_ID = defaultInstanceIdForDriver(ACP_REGISTRY_PROVIDER);

const DEFAULT_ACP_REGISTRY_SETTINGS = Schema.decodeSync(AcpRegistrySettings)({});
const isAcpRequestError = Schema.is(EffectAcpErrors.AcpRequestError);

export interface AcpRegistryAdapterV2Options {
  readonly instanceId: Parameters<typeof makeAcpAdapterV2>[0]["instanceId"];
  readonly settings: AcpRegistrySettings;
  readonly environment: NodeJS.ProcessEnv;
  readonly selfInvocation: SelfInvocation;
  readonly nativeLogging?: Parameters<typeof makeAcpAdapterV2>[0]["nativeLogging"];
  readonly makeRuntime?: (
    input: AcpAdapterV2RuntimeInput,
  ) => Effect.Effect<
    AcpSessionRuntime.AcpSessionRuntime["Service"],
    EffectAcpErrors.AcpError,
    ChildProcessSpawner.ChildProcessSpawner | SecureRandom.SecureRandom | Scope.Scope
  >;
  readonly continuationRequests?: Parameters<typeof makeAcpAdapterV2>[0]["continuationRequests"];
  readonly assertComplete?: Effect.Effect<void, EffectAcpErrors.AcpError>;
}

// Mistral Vibe's application rate-limit code, outside ACP.
const MISTRAL_VIBE_RATE_LIMITED = -31001;

const MistralVibeSessionRetrying = Schema.Struct({
  sessionId: Schema.String,
  category: Schema.Literals(["rate_limited", "server_error", "timed_out", "connection", "unknown"]),
  detail: Schema.String,
});

/** Mistral Vibe (v2.25.5) reports SDK backoff through this ACP extension. */
export function registerMistralVibeAcpExtensions(context: AcpAdapterV2ExtensionContext) {
  return context.runtime.handleExtNotification(
```

## packages/provider-acp-registry/src/server/adapter.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-acp-registry/src/server/adapter.ts:164–197](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-acp-registry/src/server/adapter.ts#L164-L197) · SHA-256 `2108f7aa7c51b5200a10cb942a4ce8f694e05cf67609d5f91564659eb311bb95`

```typescript
      const context = yield* Layer.build(
        AcpSessionRuntime.layer({
          ...runtimeInput,
          spawn:
            processEnvironment === undefined
              ? resolved.spawn
              : {
                  ...resolved.spawn,
                  env: { ...resolved.spawn.env, ...processEnvironment },
                },
          ...(options.settings.authMethodId ? { authMethodId: options.settings.authMethodId } : {}),
          customModels: readCustomModelEntries(options.settings.customModels).map(
            (entry) => entry.slug,
          ),
        }),
      );
      return yield* Effect.service(AcpSessionRuntime.AcpSessionRuntime).pipe(
        Effect.provide(context),
      );
    });
}

const isHermes = (
  initializeResult: AcpSessionRuntime.AcpSessionRuntimeStartResult["initializeResult"],
) => initializeResult.agentInfo?.name === "hermes-agent";

export const makeAcpRegistryAdapterV2 = Effect.fn("makeAcpRegistryAdapterV2")(function* (
  options: AcpRegistryAdapterV2Options,
) {
  const catalog = yield* AcpRegistrySupport.AcpRegistryCatalog;
  const runtimeCoordinator = Option.getOrUndefined(
    yield* Effect.serviceOption(AcpRegistryRuntimeCoordinator.AcpRegistryRuntimeCoordinator),
  );
  const registryAgentId = options.settings.source === "local" ? "" : options.settings.agentId;
```

## packages/provider-acp-registry/src/server/adapter.ts · launch 3

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-acp-registry/src/server/adapter.ts:244–277](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-acp-registry/src/server/adapter.ts#L244-L277) · SHA-256 `69d678e53dabe85405347180d99d473c8665d75eee5587e3abcce2c3db95febb`

```typescript
    registryAgentId === "mistral-vibe" ||
    (options.settings.source === "local" &&
      /^(?:mistral-)?vibe(?:-acp)?(\.exe|\.cmd)?$/i.test(
        options.settings.commandPath.split(/[\\/]/).pop() ?? "",
      ));
  const runtimeOptions = isClaude
    ? {
        ...options,
        environment: {
          ...options.environment,
          CLAUDE_AGENT_ACP_EXPERIMENTAL_V2:
            options.environment.CLAUDE_AGENT_ACP_EXPERIMENTAL_V2 ?? "1",
        },
      }
    : options;
  const watchKimiPromptOutcome = isKimi
    ? yield* makeKimiPromptOutcomeWatch(options.environment.KIMI_CODE_HOME)
    : undefined;
  const copilotRouting = isCopilot ? makeCopilotSubagentRouting() : undefined;
  // Copilot CLI 1.0.105 rejects stdio MCP servers from the client, and Command Code cannot
  // start the stdio bridge on Windows (it spawns MCP commands through cmd.exe, which splits
  // the unquoted "T3 Code (Beta).exe" path). Both take T3's MCP endpoint over ACP HTTP.
  const useHttpMcpServers =
    copilotRouting !== undefined || prefersHttpMcpTransport(options.settings);
  const flavor: AcpAdapterV2Flavor = {
    driver: ACP_REGISTRY_PROVIDER,
    // Cancelling a Copilot prompt also kills the background agents it started.
    capabilities: isCopilot
      ? {
          ...AcpProviderCapabilitiesV2,
          turns: { ...AcpProviderCapabilitiesV2.turns, supportsSteeringByInterruptRestart: false },
        }
      : AcpProviderCapabilitiesV2,
    customModels: readCustomModelEntries(options.settings.customModels).map((entry) => entry.slug),
```

## packages/provider-acp-registry/src/server/adapter.ts · launch 4

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-acp-registry/src/server/adapter.ts:419–452](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-acp-registry/src/server/adapter.ts#L419-L452) · SHA-256 `683a637df3bc5debf8d8bb7f04275445ebb5d2a5c7dd99456d721f18c855019c`

```typescript
    selfInvocation: options.selfInvocation,
    ...(options.continuationRequests === undefined
      ? {}
      : { continuationRequests: options.continuationRequests }),
    // Devin runs commands through client terminals and has no ask mode over ACP to fall back on.
    ...(isDevin
      ? {
          clientTerminals: {
            environment: options.environment,
            shellCommands: true,
          },
        }
      : {}),
    ...(options.nativeLogging === undefined ? {} : { nativeLogging: options.nativeLogging }),
  });
});

export type AcpRegistryAdapterV2DriverEnv =
  | ChildProcessSpawner.ChildProcessSpawner
  | SecureRandom.SecureRandom
  | FileSystem.FileSystem
  | AcpRegistrySupport.AcpRegistryCatalog
  | IdAllocator.IdAllocatorV2
  | Path.Path
  | McpProviderSessions.McpProviderSessions
  | ProviderEventLoggers.ProviderEventLoggers
  | ProviderHost.ProviderHost;

export const AcpRegistryAdapterV2Driver: ProviderAdapterDriver<
  AcpRegistrySettings,
  AcpRegistryAdapterV2DriverEnv
> = {
  driverKind: ACP_REGISTRY_PROVIDER,
  configSchema: AcpRegistrySettings,
```

## packages/provider-acp-registry/src/server/adapter.ts · launch 5

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-acp-registry/src/server/adapter.ts:455–487](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-acp-registry/src/server/adapter.ts#L455-L487) · SHA-256 `6c316f26575539d6f08fc821b0bfc4517b5e55f2be689ab2d1086ef9d6bf095d`

```typescript
    function* (input: ProviderAdapterDriverCreateInput<AcpRegistrySettings>) {
      const hostEnvironment = yield* HostProcess.Environment;
      const selfInvocation = yield* resolveSelfInvocation();
      const providerEventLoggers = yield* ProviderEventLoggers.ProviderEventLoggers;
      const makeNativeLogger = yield* makeAcpNativeLoggerFactory();
      return yield* makeAcpRegistryAdapterV2({
        instanceId: input.instanceId,
        settings: { ...input.config, enabled: input.enabled },
        environment: yield* mergeProviderInstanceEnvironment(input.environment, hostEnvironment),
        selfInvocation,
        continuationRequests: yield* ProviderContinuationRequests.ProviderContinuationRequests,
        nativeLogging: (threadId) =>
          makeNativeLogger({
            nativeEventLogger: providerEventLoggers.native,
            provider: ACP_REGISTRY_PROVIDER,
            threadId,
          }),
      });
    },
    (effect, input) =>
      effect.pipe(
        Effect.mapError(
          (cause) =>
            new ProviderAdapterDriverCreateError({
              driver: ACP_REGISTRY_PROVIDER,
              instanceId: input.instanceId,
              detail: "Failed to create ACP Registry adapter.",
              cause,
            }),
        ),
      ),
  ),
};
```

## packages/provider-acp-registry/src/server/driver.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-acp-registry/src/server/driver.ts:503–536](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-acp-registry/src/server/driver.ts#L503-L536) · SHA-256 `6d639542957506ff62701ca116c9ceb45f39c4609ad27c6985f34637194027b2`

```typescript
  });
}

export const checkAcpRegistryProviderStatus = Effect.fn("AcpRegistryDriver.checkProviderStatus")(
  function* <Requirements>(
    input: SnapshotIdentity & {
      readonly settings: AcpRegistrySettings;
      readonly cwd: string;
      readonly environment: NodeJS.ProcessEnv;
      readonly modelDiscovery?: Omit<AcpRegistryModelDiscovery, "onProbed"> & {
        readonly onProbed: (provider: ServerProvider) => Effect.Effect<ReadonlyArray<string>>;
      };
    },
    probeConfiguration: AcpRegistryConfigurationProbe<Requirements>,
  ): Effect.fn.Return<ServerProvider, never, AcpRegistrySupport.AcpRegistryCatalog | Requirements> {
    const checkedAt = DateTime.formatIso(yield* DateTime.now);
    if (!input.settings.enabled) {
      return yield* buildInitialAcpRegistrySnapshot(input);
    }
    const catalog = yield* AcpRegistrySupport.AcpRegistryCatalog;
    const inspected = yield* Effect.result(catalog.inspect(input.settings, input.environment));
    if (Result.isFailure(inspected)) {
      return buildCheckedAcpRegistrySnapshot({
        ...input,
        checkedAt,
        inspection: {
          status: "failed",
          message: `Could not inspect ACP Registry agent: ${inspected.failure.message}`,
        },
      });
    }
    if (inspected.success.status !== "ready") {
      return buildCheckedAcpRegistrySnapshot({
        ...input,
```

## packages/provider-acp-registry/src/server/driver.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-acp-registry/src/server/driver.ts:538–573](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-acp-registry/src/server/driver.ts#L538-L573) · SHA-256 `e493f5f9a70e0c279cc5baeae5bbde23e1d0d58482ee51de79293ed3fea416d6`

```typescript
        inspection: inspected.success,
      });
    }
    const inspection = inspected.success;
    const modelDiscovery = input.modelDiscovery;
    const probed = yield* Effect.result(
      probeConfiguration({
        instanceId: input.instanceId,
        settings: input.settings,
        cwd: input.cwd,
        environment: providerProbeEnvironment(input.environment),
        ...(modelDiscovery === undefined
          ? {}
          : {
              modelDiscovery: {
                onProbed: (probe) =>
                  modelDiscovery.onProbed(
                    buildCheckedAcpRegistrySnapshot({ ...input, checkedAt, inspection, probe }),
                  ),
                onDiscovered: modelDiscovery.onDiscovered,
              },
            }),
      }),
    );
    return Result.isFailure(probed)
      ? buildCheckedAcpRegistrySnapshot({
          ...input,
          checkedAt,
          inspection: inspected.success,
          probeError: probed.failure,
        })
      : buildCheckedAcpRegistrySnapshot({
          ...input,
          checkedAt,
          inspection: inspected.success,
          probe: probed.success,
```

## packages/provider-acp-registry/src/server/driver.ts · launch 3

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-acp-registry/src/server/driver.ts:575–608](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-acp-registry/src/server/driver.ts#L575-L608) · SHA-256 `27ed7404be0a0ccb5cf7f6d50eaad4ee2e0c99b23ab8dcdc9e4789b218618453`

```typescript
  },
);

export const checkAcpRegistryProviderReadiness = Effect.fn(
  "AcpRegistryDriver.checkProviderReadiness",
)(function* (
  input: SnapshotIdentity & {
    readonly settings: AcpRegistrySettings;
    readonly environment: NodeJS.ProcessEnv;
  },
): Effect.fn.Return<ServerProvider, never, AcpRegistrySupport.AcpRegistryCatalog> {
  const checkedAt = DateTime.formatIso(yield* DateTime.now);
  if (!input.settings.enabled) {
    return yield* buildInitialAcpRegistrySnapshot(input);
  }
  const catalog = yield* AcpRegistrySupport.AcpRegistryCatalog;
  const inspected = yield* Effect.result(catalog.inspect(input.settings, input.environment));
  const snapshot = buildCheckedAcpRegistrySnapshot({
    ...input,
    checkedAt,
    inspection: Result.isFailure(inspected)
      ? {
          status: "failed",
          message: `Could not inspect ACP Registry agent: ${inspected.failure.message}`,
        }
      : inspected.success,
  });
  return inspected._tag === "Success" && inspected.success.status === "ready"
    ? {
        ...snapshot,
        message: "Checking ACP authentication, models, and commands in the background...",
      }
    : snapshot;
});
```

## packages/provider-acp-registry/src/server/driver.ts · launch 4

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-acp-registry/src/server/driver.ts:680–713](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-acp-registry/src/server/driver.ts#L680-L713) · SHA-256 `32e349a04f57ed9f5dbc3e2df484f7454cd354bb7361497e1f32a26500e65571`

```typescript
            detail: "Failed to build ACP Registry orchestration adapter.",
            cause,
          }),
      ),
    );
    const readinessInput = {
      ...identity,
      settings: effectiveConfig,
      environment: processEnvironment,
    };
    const confirmedAuthentication =
      yield* AcpRegistryAuthenticationState.makeAcpRegistryAuthenticationState({
        cacheDir: host.paths.providerStatusCacheDir,
        instanceId,
        settings: effectiveConfig,
        environment,
        processEnvironment,
      });
    // Refreshes rebuild the snapshot from the probe, so per-model options
    // reported by sessions and probe discovery are kept here and on disk.
    const learnedModelOptions = yield* makeAcpRegistryLearnedModelOptionsStore({
      cacheDir: host.paths.providerStatusCacheDir,
      instanceId,
      settings: effectiveConfig,
    });
    const applyLiveConfiguration = Effect.fn("AcpRegistryDriver.applyLiveConfiguration")(function* (
      provider: ServerProvider,
      configuration: AcpRegistryLiveConfiguration,
    ) {
      const reported = acpRegistryCurrentModelOptions(configuration);
      if (reported !== undefined) {
        yield* learnedModelOptions.learn(reported.modelId, reported.options, "live");
      }
      return withAcpRegistryLearnedModelOptions(
```

## packages/provider-acp-registry/src/server/driver.ts · launch 5

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-acp-registry/src/server/driver.ts:1195–1228](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-acp-registry/src/server/driver.ts#L1195-L1228) · SHA-256 `7c8a04398e77f1b435a5e71b0006b3063893b39b06c4e6e349afc30deb56d07a`

```typescript
          )
        : provided;
    };

    const controller = yield* AcpRegistryAuth.makeAcpRegistryAuth({
      instanceId,
      settings: effectiveConfig,
      cwd: host.paths.cwd,
      environment: processEnvironment,
      onChanged: (authenticated) =>
        confirmedAuthentication
          .set(authenticated)
          .pipe(
            Effect.andThen(authenticated ? Effect.void : clearLiveState),
            Effect.andThen(liveSnapshotSemaphore.withPermit(invalidateEnrichmentCache)),
            Effect.andThen(snapshot.refresh),
            Effect.asVoid,
          ),
    }).pipe(
      Effect.provideService(AcpRegistrySupport.AcpRegistryCatalog, catalog),
      Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
      Effect.provideService(SecureRandom.SecureRandom, random),
    );
    const auth = {
      ...controller,
      invalidate: (controller.invalidate ?? Effect.void).pipe(
        Effect.andThen(confirmedAuthentication.set(false)),
        Effect.andThen(clearLiveState),
        Effect.andThen(liveSnapshotSemaphore.withPermit(invalidateEnrichmentCache)),
        Effect.andThen(snapshot.refresh),
        Effect.asVoid,
      ),
    };

```

## packages/provider-acp-registry/src/server/driver.ts · launch 6

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-acp-registry/src/server/driver.ts:1249–1366](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-acp-registry/src/server/driver.ts#L1249-L1366) · SHA-256 `d78efcdc49dac281bbfc4d68fa738919cd017346fdefe12608f8701edd5e2b5c`

```typescript
            Effect.andThen(invalidateEnrichmentCache),
          ),
        )
        .pipe(Effect.andThen(hasRegistryAgent ? catalog.invalidateIndex() : Effect.void)),
      orchestrationAdapter,
      textGeneration: yield* makeAcpRegistryTextGeneration({
        instanceId,
        settings: effectiveConfig,
        environment: processEnvironment,
      }),
      acpSessionManagement: {
        listSessions: ({ cwd, cursor }) =>
          provideAcpManagementServices(
            listAcpRegistrySessions({
              instanceId,
              settings: effectiveConfig,
              cwd,
              environment: processEnvironment,
              ...(cursor === undefined ? {} : { cursor }),
            }),
          ),
        deleteSession: ({ cwd, sessionId }) =>
          provideAcpManagementServices(
            deleteAcpRegistrySession({
              instanceId,
              settings: effectiveConfig,
              cwd,
              environment: processEnvironment,
              sessionId,
            }),
          ),
        listProviders: (cwd) =>
          provideAcpManagementServices(
            listAcpRegistryProviders({
              instanceId,
              settings: effectiveConfig,
              cwd,
              environment: processEnvironment,
            }),
          ),
        setProvider: ({ cwd, providerId, apiType, baseUrl, headers }) =>
          provideAcpManagementServices(
            setAcpRegistryProvider({
              instanceId,
              settings: effectiveConfig,
              cwd,
              environment: processEnvironment,
              providerId,
              apiType,
              baseUrl,
              ...(headers === undefined ? {} : { headers }),
            }),
          ).pipe(
            Effect.tap(() =>
              liveSnapshotSemaphore.withPermit(
                (Option.isSome(runtimeCoordinator)
                  ? runtimeCoordinator.value.clearLiveConfiguration(instanceId)
                  : Effect.void
                ).pipe(
                  Effect.andThen(Ref.set(lastAcceptedCatalog, null)),
                  Effect.andThen(invalidateEnrichmentCache),
                ),
              ),
            ),
          ),
        disableProvider: ({ cwd, providerId }) =>
          provideAcpManagementServices(
            disableAcpRegistryProvider({
              instanceId,
              settings: effectiveConfig,
              cwd,
              environment: processEnvironment,
              providerId,
            }),
          ).pipe(
            Effect.tap(() =>
              liveSnapshotSemaphore.withPermit(
                (Option.isSome(runtimeCoordinator)
                  ? runtimeCoordinator.value.clearLiveConfiguration(instanceId)
                  : Effect.void
                ).pipe(
                  Effect.andThen(Ref.set(lastAcceptedCatalog, null)),
                  Effect.andThen(invalidateEnrichmentCache),
                ),
              ),
            ),
          ),
        logout: (cwd) => {
          const logout = logoutAcpRegistry({
            instanceId,
            settings: effectiveConfig,
            cwd,
            environment: processEnvironment,
          }).pipe(
            Effect.provideService(AcpRegistrySupport.AcpRegistryCatalog, catalog),
            Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
            Effect.provideService(SecureRandom.SecureRandom, random),
            Effect.tap(() => confirmedAuthentication.set(false)),
            Effect.tap(() =>
              liveSnapshotSemaphore.withPermit(
                invalidateEnrichmentCache.pipe(
                  Effect.andThen(Ref.set(lastAcceptedCatalog, null)),
                  Effect.andThen(clearLearnedModels),
                  Effect.andThen(
                    Option.isSome(runtimeCoordinator)
                      ? Effect.all(
                          [
                            runtimeCoordinator.value.clearAvailableCommands(instanceId),
                            runtimeCoordinator.value.clearLiveConfiguration(instanceId),
                          ],
                          { concurrency: "unbounded", discard: true },
                        )
                      : Effect.void,
                  ),
                ),
              ),
            ),
          );
```

## packages/provider-acp/src/server/adapter.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-acp/src/server/adapter.ts:1155–1192](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-acp/src/server/adapter.ts#L1155-L1192) · SHA-256 `a2d13e90a1f3f37aa1ee56fdcf0767a89645dc4168d2439d9ede67853d864330`

```typescript

// A GUI-subsystem executable (packaged Windows desktop) does not hold the console, so PowerShell
// neither waits for it nor captures its output or exit code; cmd.exe running a batch file does.
// cmd.exe decodes batch files with the console code page, so paths come from the (UTF-16) environment.
const ACP_MCP_CALL_LAUNCHER = [
  "@echo off",
  "setlocal EnableExtensions DisableDelayedExpansion",
  'set "ELECTRON_RUN_AS_NODE=1"',
  "if not defined T3_ACP_MCP_ENTRYPOINT goto packaged",
  '"%T3_ACP_MCP_NODE%" "%T3_ACP_MCP_ENTRYPOINT%" acp-mcp-call %*',
  "exit /b %errorlevel%",
  ":packaged",
  '"%T3_ACP_MCP_NODE%" acp-mcp-call %*',
  "",
].join("\r\n");

const writeAcpMcpCallLauncher = Effect.fn("AcpAdapterV2.writeAcpMcpCallLauncher")(function* (
  stateDir: string,
) {
  if (!(yield* HostProcess.isWindows)) return undefined;
  const fileSystem = yield* FileSystem.FileSystem;
  const dir = `${stateDir}\\acp`;
  const launcherPath = `${dir}\\acp-mcp-call.cmd`;
  return yield* fileSystem.makeDirectory(dir, { recursive: true }).pipe(
    Effect.andThen(fileSystem.writeFileString(launcherPath, ACP_MCP_CALL_LAUNCHER)),
    Effect.as(launcherPath),
    Effect.catch((error) =>
      Effect.logWarning("Could not write the ACP terminal tool launcher.", error).pipe(
        Effect.as(undefined),
      ),
    ),
  );
});

function acpMcpContext(
  session: McpProviderSession.McpProviderSessionConfig | undefined,
  self: SelfInvocation,
  mcpOverHttp: boolean | undefined,
```

## packages/provider-acp/src/server/adapter.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-acp/src/server/adapter.ts:1199–1273](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-acp/src/server/adapter.ts#L1199-L1273) · SHA-256 `ced1eaa1c5c085de104b52afa6ad068ca99ec9f89e1cdb57ce6347841ab5a9b8`

```typescript
  const exposure = mcpToolExposureMode(deferMcpTools);
  const bridgeToolExposure = exposure === "deferred-proxy" ? exposure : undefined;
  // codex-acp 1.2.0 and pi-acp drop injected HTTP servers, so HTTP is opt-in per flavor.
  return {
    servers: [
      {
        name: "t3-code",
        command: self.command,
        args: [...selfInvocationArgs(self, ["acp-mcp-bridge"])],
        env: [
          { name: "ELECTRON_RUN_AS_NODE", value: "1" },
          { name: "T3_ACP_MCP_ENDPOINT", value: session.endpoint },
          { name: "T3_ACP_MCP_AUTHORIZATION", value: session.authorizationHeader },
          ...(bridgeToolExposure === undefined
            ? []
            : [{ name: "T3_ACP_MCP_TOOL_EXPOSURE", value: bridgeToolExposure }]),
        ],
      },
    ],
    acpServers: [{ type: "acp", name: "t3-code", serverId: "t3-code" }],
    httpServers:
      mcpOverHttp === true
        ? [
            {
              type: "http",
              name: "t3-code",
              url: session.endpoint,
              headers: [
                { name: "Authorization", value: session.authorizationHeader },
                ...(exposure === undefined
                  ? []
                  : [{ name: McpProviderSession.MCP_TOOL_EXPOSURE_HEADER, value: exposure }]),
              ],
            },
          ]
        : [],
    endpoint: session.endpoint,
    authorization: session.authorizationHeader,
    ...(bridgeToolExposure === undefined ? {} : { bridgeToolExposure }),
    processEnvironment: {
      // The thread id every process the agent starts inherits, so a tool run
      // from its shell can find its T3 thread. Claude and Codex sessions set
      // the same variable (PortScanner.AGENT_THREAD_ENV; a string literal here
      // because this package cannot reach apps/server).
      T3CODE_THREAD_ID: session.threadId,
      T3_ACP_MCP_ENDPOINT: session.endpoint,
      T3_ACP_MCP_AUTHORIZATION: session.authorizationHeader,
      T3_ACP_MCP_NODE: self.command,
      ...(self.entrypoint === undefined ? {} : { T3_ACP_MCP_ENTRYPOINT: self.entrypoint }),
      ...(callLauncher === undefined ? {} : { T3_ACP_MCP_CALL: callLauncher }),
    },
  };
}

function acpMcpActivation(context: AcpMcpContext) {
  return {
    mcpServers: context.servers,
    acpMcpServers: context.acpServers,
    httpMcpServers: context.httpServers,
  };
}

function nativeThreadId(
  driver: ProviderDriverKind,
  thread: OrchestrationV2ProviderThread,
): Effect.Effect<string, ProviderAdapter.ProviderAdapterProtocolError> {
  const id = thread.nativeThreadRef?.nativeId;
  if (id === null || id === undefined || id.trim().length === 0) {
    return Effect.fail(
      new ProviderAdapter.ProviderAdapterProtocolError({
        driver,
        detail: `Provider thread ${thread.id} is missing its ACP session id`,
      }),
    );
  }
```

## packages/provider-acp/src/server/adapter.ts · launch 3

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-acp/src/server/adapter.ts:1561–1625](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-acp/src/server/adapter.ts#L1561-L1625) · SHA-256 `e45080028a72edb59cefdb30de2ac56fbc1eb197d6fda5bf7a42229ddb859280`

```typescript
        typeof change?.path === "string"
      ) {
        const oldPath = typeof change.oldPath === "string" ? change.oldPath : change.path;
        const before = change.operation === "add" ? "/dev/null" : JSON.stringify(`a/${oldPath}`);
        const after =
          change.operation === "delete" ? "/dev/null" : JSON.stringify(`b/${change.path}`);
        return [
          {
            text: `diff --git ${JSON.stringify(`a/${oldPath}`)} ${JSON.stringify(`b/${change.path}`)}\n--- ${before}\n+++ ${after}\n${patch.text.trimStart()}`,
          },
        ];
      }
      return [{ text: patch.text }];
    }
    if (typeof diff.path !== "string" || typeof diff.newText !== "string") return [];
    const oldText = typeof diff.oldText === "string" ? diff.oldText : undefined;
    const structured = structuredPatch(
      oldText === undefined ? "/dev/null" : diff.path,
      diff.path,
      oldText ?? "",
      diff.newText,
      undefined,
      undefined,
      {
        context: 3,
        maxEditLength: oldText && diff.newText ? ACP_V1_DIFF_MAX_EDITS : Number.POSITIVE_INFINITY,
      },
    );
    return structured === undefined || structured.hunks.length === 0
      ? []
      : [{ text: formatPatch(structured, FILE_HEADERS_ONLY), path: diff.path }];
  });
  // Diff parsers split at Git headers once one exists, so every section then needs its own.
  const hasGitHeader = patches.some(({ text }) => /^diff --git /m.test(text));
  return patches.length === 0
    ? undefined
    : patches
        .map(({ text, path }) =>
          hasGitHeader && path !== undefined
            ? `diff --git ${JSON.stringify(`a/${path}`)} ${JSON.stringify(`b/${path}`)}\n${text}`
            : text,
        )
        .join("\n");
}

function resolvedPathInfo(
  toolCall: AcpToolCallState,
): { readonly path: string; readonly fromQuery: boolean } | undefined {
  const locations = toolCall.data.locations;
  if (Array.isArray(locations)) {
    for (const location of locations) {
      const path = unknownRecord(location)?.path;
      if (typeof path === "string" && path.trim().length > 0) {
        return { path: path.trim(), fromQuery: false };
      }
    }
  }
  const rawInput = unknownRecord(toolCall.data.rawInput);
  for (const key of ["path", "filePath", "file_path", "url"]) {
    const candidate = rawInput?.[key];
    if (typeof candidate === "string" && candidate.trim().length > 0) {
      return { path: candidate.trim(), fromQuery: false };
    }
  }
  for (const key of ["query", "pattern"]) {
```

## packages/provider-acp/src/server/adapter.ts · launch 4

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-acp/src/server/adapter.ts:1654–1692](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-acp/src/server/adapter.ts#L1654-L1692) · SHA-256 `b5c83730c25ac8a8e6f7e8da8026286a751c4738395f4f509fbcf2b070d57f75`

```typescript
    "websearch",
    "web_search",
    "search_web",
    "web-search",
  ].includes(variant);
  if (!isWebSearchVariant && action?.type !== "search" && !isWebSearchTitle) {
    return undefined;
  }
  let args: Record<string, unknown> | undefined;
  if (typeof rawOutputRecord?.input === "string") {
    try {
      args = unknownRecord(JSON.parse(rawOutputRecord.input));
    } catch {
      args = undefined;
    }
  }
  const argsText = Object.entries(args ?? {})
    .filter(([, value]) => typeof value === "string" || typeof value === "number")
    .map(([key, value]) => `${key}: ${value}`)
    .join(", ");
  const query = [
    action?.query,
    args?.query,
    rawInput?.query,
    rawInput?.search_query,
    rawInput?.q,
    argsText,
  ]
    .find((value): value is string => typeof value === "string" && value.trim().length > 0)
    ?.trim();
  const urls = new Set<string>();
  for (const source of Array.isArray(action?.sources) ? action.sources : []) {
    const url = unknownRecord(source)?.url;
    if (typeof url === "string" && url.trim().length > 0) urls.add(url.trim());
  }
  if (urls.size === 0) {
    for (const match of textFromUnknown(rawOutput)?.matchAll(/https?:\/\/[^\s<>"]+/gu) ?? []) {
      urls.add(trimCitationUrl(match[0]));
    }
```

## packages/provider-acp/src/server/adapter.ts · launch 5

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-acp/src/server/adapter.ts:2517–2593](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-acp/src/server/adapter.ts#L2517-L2593) · SHA-256 `ed3b78c091d0172b71dcc6a42420dd250a25d2b9d51521d7a90ef3a4f2a4136b`

```typescript
            driver,
            nativeTurnId: providerNativeId(nativeTurnId),
          });
        const useProviderThreadIdentity = (thread: OrchestrationV2ProviderThread): void => {
          itemIdentityVersion = thread.nativeMetadata?.itemIdentityVersion;
        };
        const terminalEnvironmentBySessionId = new Map<string, NodeJS.ProcessEnv>();
        interface PendingTerminalEnvironment {
          readonly environment: NodeJS.ProcessEnv | undefined;
          readonly claimUnknownSession: boolean;
          readonly sessionId: string | null;
        }
        let pendingTerminalEnvironment: PendingTerminalEnvironment | null = {
          environment: (yield* readMcpContext(input.threadId)).processEnvironment,
          claimUnknownSession: input.initialNativeThreadId === undefined,
          sessionId: input.initialNativeThreadId ?? null,
        };
        const prepareTerminalEnvironment = (
          mcpContext: AcpMcpContext,
          sessionId?: string,
        ): void => {
          pendingTerminalEnvironment = {
            environment: mcpContext.processEnvironment,
            claimUnknownSession: false,
            sessionId: sessionId ?? null,
          };
        };
        const prepareClaimableTerminalEnvironment = (mcpContext: AcpMcpContext): void => {
          pendingTerminalEnvironment = {
            environment: mcpContext.processEnvironment,
            claimUnknownSession: true,
            sessionId: null,
          };
        };
        const rememberTerminalEnvironment = (
          sessionId: string,
          mcpContext: AcpMcpContext,
        ): void => {
          const environment = mcpContext.processEnvironment;
          pendingTerminalEnvironment = null;
          if (environment === undefined) {
            terminalEnvironmentBySessionId.delete(sessionId);
          } else {
            terminalEnvironmentBySessionId.set(sessionId, environment);
          }
        };
        const clientTerminals: AcpClientTerminals | undefined =
          options.clientTerminals === undefined
            ? undefined
            : yield* makeAcpClientTerminals({
                defaultCwd: input.runtimePolicy.cwd ?? process.cwd(),
                environment: options.clientTerminals.environment,
                shellCommands: options.clientTerminals.shellCommands,
                environmentForSession: (sessionId) => {
                  const remembered = terminalEnvironmentBySessionId.get(sessionId);
                  if (remembered !== undefined) return remembered;
                  if (pendingTerminalEnvironment === null) return undefined;
                  if (
                    pendingTerminalEnvironment.sessionId === null &&
                    pendingTerminalEnvironment.claimUnknownSession
                  ) {
                    pendingTerminalEnvironment = {
                      ...pendingTerminalEnvironment,
                      sessionId,
                    };
                  }
                  return pendingTerminalEnvironment.sessionId === sessionId
                    ? pendingTerminalEnvironment.environment
                    : undefined;
                },
              }).pipe(
                Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, childProcessSpawner),
              );
        if (clientTerminals !== undefined) {
          yield* Scope.addFinalizer(sessionScope, clientTerminals.disposeAll);
        }
        const sessionScopedId = (sessionId: string, nativeId: string): string =>
```

## packages/provider-core/src/server/driver.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-core/src/server/driver.ts:113–143](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/driver.ts#L113-L143) · SHA-256 `08fb633a33ca8bd0e778fb3c3fdbffc18ead8c274316cbe6fd885d3127e6a6ff`

```typescript
    continuationKey: `${input.driverKind}:instance:${input.instanceId}`,
  };
}

export interface ProviderDriverCreateInput<Config> {
  readonly instanceId: ProviderInstanceId;
  readonly displayName: string | undefined;
  readonly accentColor?: string | undefined;
  readonly environment: ResolvedProviderInstanceEnvironment;
  readonly enabled: boolean;
  readonly config: Config;
}

/** create calls with different instanceId/config must share no mutable state. */
export interface ProviderDriver<Config, R = never, UsageR = never> {
  readonly driverKind: ProviderDriverKind;
  readonly metadata: ProviderDriverMetadata;
  // Codec keeps DecodingServices = never; Schema would widen it through AnyProviderDriver.
  readonly configSchema: Schema.Codec<Config, unknown>;
  readonly defaultConfig: () => Config;
  /** Failures become unavailable snapshots; never throw defects. */
  readonly create: (
    input: ProviderDriverCreateInput<Config>,
  ) => Effect.Effect<ProviderInstance, ProviderDriverError, R | Scope.Scope>;
  readonly usage?: ProviderUsageReader<Config, UsageR>;
}

export type AnyProviderDriver<R = never, UsageR = unknown> = ProviderDriver<any, R, UsageR>;

export type ProviderUsageReaderEnv<Driver> =
  Driver extends ProviderDriver<any, any, infer UsageR> ? UsageR : never;
```

## packages/provider-core/src/server/instanceEnvironment.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-core/src/server/instanceEnvironment.ts:1–34](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-core/src/server/instanceEnvironment.ts#L1-L34) · SHA-256 `fee8c4ea14243ca653318626c19450bbdc73139f6042d11bee0a125366d875d9`

```typescript
import type { ProviderInstanceEnvironment } from "@t3tools/contracts";
import { stripAppImageRuntimeEnv } from "@t3tools/shared/appImageRuntimeEnv";
import * as HostProcess from "@t3tools/shared/HostProcess";
import * as Effect from "effect/Effect";

import { expandHomeVariable } from "./pathExpansion.ts";

export const mergeProviderInstanceEnvironment = Effect.fn(function* (
  environment: ProviderInstanceEnvironment | undefined,
  baseEnv: NodeJS.ProcessEnv = process.env,
) {
  // Commands the agent runs inherit this env; the AppImage mount's libraries would shadow the system's.
  const hostEnv = stripAppImageRuntimeEnv(baseEnv);
  if (!environment || environment.length === 0) {
    return hostEnv;
  }

  const home = yield* HostProcess.HomeDirectory;
  const windows = (yield* HostProcess.Platform) === "win32";
  const next: NodeJS.ProcessEnv = { ...hostEnv };
  for (const variable of environment) {
    // An unresolved secret reference carries no value; the registry resolves it for the provider.
    if (typeof variable.value !== "string") continue;
    // Windows reads names without regard to case, and a child gets the first spelling in sort
    // order. Upper case sorts first, so the configured value wins even where a spawn merges the
    // parent environment back in.
    const name = windows ? variable.name.toUpperCase() : variable.name;
    if (windows) {
      for (const inherited of Object.keys(next)) {
        if (inherited.toUpperCase() === name) delete next[inherited];
      }
    }
    next[name] = expandHomeVariable(name, variable.value, home);
  }
```

## packages/provider-cursor/src/server/adapter.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-cursor/src/server/adapter.ts:705–846](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-cursor/src/server/adapter.ts#L705-L846) · SHA-256 `431ef0419b9d89466c39da3cd98cd7714fced1a242aac4ecabb1019ed3625392`

```typescript
  if (wrapperEntry === undefined) {
    return undefined;
  }
  const [wrapperName, rawCall] = wrapperEntry;
  const call = unknownRecord(rawCall);
  if (call === undefined) {
    return undefined;
  }
  const args = unknownRecord(call.args) ?? {};
  const fallbackCallId = `nested-${wrapperName}`;
  const nestedCallId = callId ?? fallbackCallId;

  switch (wrapperName) {
    case "readToolCall": {
      const success = unknownRecord(unknownRecord(call.result)?.success);
      const path =
        typeof args.path === "string"
          ? args.path
          : typeof success?.path === "string"
            ? success.path
            : "<unknown path>";
      return {
        callId: nestedCallId,
        toolCall: {
          type: "read",
          args: { path },
          result: nestedToolResult(call.result, (value) => ({
            content: typeof value.content === "string" ? value.content : "",
            totalLines: typeof value.totalLines === "number" ? value.totalLines : 0,
            fileSize: typeof value.fileSize === "number" ? value.fileSize : 0,
          })),
        } as unknown as ToolCall,
      };
    }
    case "globToolCall":
      return {
        callId: nestedCallId,
        toolCall: {
          type: "glob",
          args: {
            globPattern: typeof args.globPattern === "string" ? args.globPattern : "**/*",
            ...(typeof args.targetDirectory === "string"
              ? { targetDirectory: args.targetDirectory }
              : {}),
          },
          result: nestedToolResult(call.result, (value) => ({
            files: Array.isArray(value.files)
              ? value.files.filter((file): file is string => typeof file === "string")
              : [],
            totalFiles: typeof value.totalFiles === "number" ? value.totalFiles : 0,
            clientTruncated: false,
            ripgrepTruncated: false,
          })),
        } as unknown as ToolCall,
      };
    case "grepToolCall":
      return {
        callId: nestedCallId,
        toolCall: {
          type: "grep",
          args: {
            pattern: typeof args.pattern === "string" ? args.pattern : "",
            ...(typeof args.path === "string" ? { path: args.path } : {}),
            ...(typeof args.glob === "string" ? { glob: args.glob } : {}),
            ...(typeof args.outputMode === "string" ? { outputMode: args.outputMode } : {}),
            ...(typeof args.caseInsensitive === "boolean"
              ? { caseInsensitive: args.caseInsensitive }
              : {}),
            ...(typeof args.offset === "number" ? { offset: args.offset } : {}),
            ...(typeof args.multiline === "boolean" ? { multiline: args.multiline } : {}),
          },
          result: nestedToolResult(call.result, (value) => ({
            workspaceResults: nestedGrepWorkspaceResults(value),
          })),
        } as unknown as ToolCall,
      };
    case "shellToolCall": {
      const rawResult = unknownRecord(call.result);
      const permissionDenied = unknownRecord(rawResult?.permissionDenied);
      const command =
        typeof args.command === "string"
          ? args.command
          : typeof permissionDenied?.command === "string"
            ? permissionDenied.command
            : "<unknown command>";
      return {
        callId: nestedCallId,
        toolCall: {
          type: "shell",
          args: { command },
          result: nestedToolResult(call.result, (value) => ({
            stdout: typeof value.stdout === "string" ? value.stdout : "",
            stderr: typeof value.stderr === "string" ? value.stderr : "",
            exitCode: typeof value.exitCode === "number" ? value.exitCode : 0,
            signal: typeof value.signal === "string" ? value.signal : "",
            executionTime: typeof value.executionTime === "number" ? value.executionTime : 0,
          })),
        } as unknown as ToolCall,
      };
    }
    case "lsToolCall":
      return {
        callId: nestedCallId,
        toolCall: {
          type: "ls",
          args: { path: typeof args.path === "string" ? args.path : "" },
          result: nestedToolResult(call.result, (value) => ({
            directoryTreeRoot: nestedLsDirectory(value.directoryTreeRoot),
          })),
        } as unknown as ToolCall,
      };
    case "readLintsToolCall":
      return {
        callId: nestedCallId,
        toolCall: {
          type: "readLints",
          args: {
            paths: nestedArray(args.paths).filter(
              (path): path is string => typeof path === "string",
            ),
          },
          result: nestedToolResult(call.result, (value) => ({
            fileDiagnostics: nestedArray(value.fileDiagnostics).map((rawFile) => {
              const file = unknownRecord(rawFile);
              return {
                path: typeof file?.path === "string" ? file.path : "",
                diagnostics: nestedArray(file?.diagnostics).flatMap((rawDiagnostic) => {
                  const diagnostic = unknownRecord(rawDiagnostic);
                  return diagnostic === undefined
                    ? []
                    : [
                        {
                          ...diagnostic,
                          message: typeof diagnostic.message === "string" ? diagnostic.message : "",
                        },
                      ];
                }),
              };
            }),
            totalFiles: typeof value.totalFiles === "number" ? value.totalFiles : 0,
            totalDiagnostics:
              typeof value.totalDiagnostics === "number" ? value.totalDiagnostics : 0,
```

## packages/provider-cursor/src/server/adapter.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-cursor/src/server/adapter.ts:1050–1083](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-cursor/src/server/adapter.ts#L1050-L1083) · SHA-256 `b87fcd14b8420e1717fc0400e861ef4eaa555188fbdb12f85de88f49a7241bcd`

```typescript
interface CursorLiveAgent {
  readonly nativeThreadId: string;
  readonly storeCwd: string;
  readonly session: CursorAgentSdk.CursorAgentSdkSession;
}

export interface CursorAdapterV2Options {
  readonly instanceId: ProviderInstanceId;
  readonly environment: NodeJS.ProcessEnv;
  readonly getModels?: () => ReadonlyArray<ServerProviderModel>;
  readonly getSdkModels?: () => ReadonlyArray<SDKModel>;
}

export const makeCursorAdapterV2 = Effect.fn("makeCursorAdapterV2")(function* (
  options: CursorAdapterV2Options,
) {
  const fileSystem = yield* FileSystem.FileSystem;
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const path = yield* Path.Path;
  const idAllocator = yield* IdAllocator.IdAllocatorV2;
  const runner = yield* CursorAgentSdk.CursorAgentSdkRunner;
  const platform = yield* HostProcess.Platform;
  const host = yield* ProviderHost.ProviderHost;
  const mcpSessions = yield* McpProviderSessions.McpProviderSessions;
  const continuationRequests = yield* ProviderContinuationRequests.ProviderContinuationRequests;
  const adapterOptions = options;
  const apiKey = adapterOptions.environment.CURSOR_API_KEY?.trim() || undefined;

  return ProviderAdapter.ProviderAdapterV2.of({
    instanceId: adapterOptions.instanceId,
    driver: CursorAgentSdk.CURSOR_PROVIDER,
    getCapabilities: Effect.fn("CursorAdapter.getCapabilities")(function () {
      return Effect.succeed(CursorProviderCapabilitiesV2);
    }),
```

## packages/provider-cursor/src/server/adapter.ts · launch 3

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-cursor/src/server/adapter.ts:1908–1941](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-cursor/src/server/adapter.ts#L1908-L1941) · SHA-256 `62f83691fff2f5f4d5a60ffd2c7ac0583bf44d90d26d1ec2c9b47021dd7c6eeb`

```typescript

        const emitSubagent = Effect.fnUntraced(function* (input: {
          readonly context: ActiveCursorTurn;
          readonly callId: string;
          readonly toolCall: Extract<ToolCall, { readonly type: "task" }>;
          readonly completed: boolean;
          readonly status?: OrchestrationV2Subagent["status"];
        }) {
          const args = input.toolCall.args;
          const result =
            input.toolCall.result?.status === "success" ? input.toolCall.result.value : undefined;
          const existing = input.context.subagents.get(input.callId);
          if (
            existing !== undefined &&
            !isOrchestrationV2WorkActive(existing.task.status) &&
            !input.completed
          )
            return;
          const now = yield* DateTime.now;
          const status: OrchestrationV2Subagent["status"] =
            input.status ??
            (input.completed
              ? cursorToolFailed(input.toolCall)
                ? "failed"
                : "completed"
              : "running");
          const resultParts = [
            ...assistantTextsFromConversationSteps(result?.conversationSteps ?? []),
            ...(result?.resultSuffix === undefined ? [] : [result.resultSuffix]),
          ].filter((part) => part.trim().length > 0);
          const resultText = resultParts.join("\n");
          const nativeItemId = input.callId;
          const nodeId =
            existing?.task.id ??
```

## packages/provider-cursor/src/server/CursorSdk.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-cursor/src/server/CursorSdk.ts:17–50](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-cursor/src/server/CursorSdk.ts#L17-L50) · SHA-256 `6b7b4efd51e862e389eec50717016ed9c8a77b8e5466662e9008cc30d49a827e`

```typescript
] as const;

function isCursorShellSpawnFailure(reason: unknown): boolean {
  if (typeof reason !== "object" || reason === null) {
    return false;
  }
  const syscall = Reflect.get(reason, "syscall");
  const code = Reflect.get(reason, "code");
  const spawnargs = Reflect.get(reason, "spawnargs");
  if (typeof syscall !== "string" || !syscall.startsWith("spawn") || typeof code !== "string") {
    return false;
  }
  if (!Array.isArray(spawnargs)) {
    return false;
  }
  return spawnargs.some(
    (arg) =>
      typeof arg === "string" && CURSOR_SHELL_SPAWN_MARKERS.some((marker) => arg.includes(marker)),
  );
}

/**
 * The SDK writes final frames from promises nothing awaits. A closed stream rejects them
 * with WriteIterableClosedError; an ended request body rejects them with the Aborted
 * ConnectError its connect-node pump wraps around ERR_STREAM_WRITE_AFTER_END. The classes
 * are minified, so only `name` identifies them.
 */
function isCursorClosedStreamWrite(reason: unknown): boolean {
  if (!(reason instanceof Error)) {
    return false;
  }
  if (reason.name === "WriteIterableClosedError") {
    return true;
  }
```

## packages/provider-cursor/src/server/driver.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-cursor/src/server/driver.ts:163–196](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-cursor/src/server/driver.ts#L163-L196) · SHA-256 `17bd2db03f8a836a58d5d38d6a873653bf47920d547e3680fbfeb844b149c365`

```typescript
          canLogout: !auth.usesApiKey,
        },
      });

    let catalogModels: ReadonlyArray<ServerProviderModel> = [];
    let catalogSdkModels: ReadonlyArray<SDKModel> = [];
    const orchestrationAdapter = yield* makeCursorAdapterV2({
      instanceId,
      environment: processEnv,
      getModels: () => catalogModels,
      getSdkModels: () => catalogSdkModels,
    }).pipe(
      Effect.provideService(CursorAgentSdk.CursorAgentSdkRunner, {
        ...sdkRunner,
        open: (input) =>
          auth.requireApiKey.pipe(
            Effect.flatMap((apiKey) =>
              Effect.acquireRelease(
                sdkRunner
                  .open({ ...input, options: { ...input.options, apiKey } })
                  .pipe(
                    Effect.flatMap((session) =>
                      Effect.cached(session.close).pipe(
                        Effect.map((close) => ({ ...session, close })),
                      ),
                    ),
                  ),
                (session) => session.close.pipe(Effect.ignore),
              ),
            ),
            auth.withAccess,
            Effect.mapError((cause) =>
              isSdkRunnerError(cause)
                ? cause
```

## packages/provider-cursor/src/server/sdk.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-cursor/src/server/sdk.ts:5–48](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-cursor/src/server/sdk.ts#L5-L48) · SHA-256 `8c7b682a654f1dc411435c24d389fb01d76581173e3e61bb9d69a6c7d3fd6055`

```typescript
const requireCursorSdk = NodeModule.createRequire(import.meta.url);
let sdk: typeof import("@cursor/sdk") | undefined;
let sqlite: typeof import("@cursor/sdk/sqlite") | undefined;

export function loadCursorSdk(): typeof import("@cursor/sdk") {
  if (sdk !== undefined) return sdk;
  const start = performance.now();
  sdk = requireCursorSdk("@cursor/sdk") as typeof import("@cursor/sdk");
  if (process.env.T3CODE_STARTUP_PROFILE_DIR) {
    performance.measure("provider.cursor.importSdk", { start });
  }
  return sdk;
}

export function loadCursorSqlite(): typeof import("@cursor/sdk/sqlite") {
  if (sqlite !== undefined) return sqlite;
  const start = performance.now();
  sqlite = requireCursorSdk("@cursor/sdk/sqlite") as typeof import("@cursor/sdk/sqlite");
  if (process.env.T3CODE_STARTUP_PROFILE_DIR) {
    performance.measure("provider.cursor.importSqliteStore", { start });
  }
  return sqlite;
}

export type CursorSdkErrorKind = "AuthenticationError" | "ConfigurationError" | "CursorSdkError";

const CURSOR_SDK_ERROR_KIND = Symbol.for("@t3tools/provider-cursor/sdkErrorKind");

export function tagCursorSdkError(error: Error, kind: CursorSdkErrorKind): Error {
  Reflect.set(error, CURSOR_SDK_ERROR_KIND, kind);
  return error;
}

export function getCursorSdkErrorKind(cause: unknown): CursorSdkErrorKind | undefined {
  if (typeof cause !== "object" || cause === null) return undefined;
  const tagged = Reflect.get(cause, CURSOR_SDK_ERROR_KIND);
  if (
    tagged === "AuthenticationError" ||
    tagged === "ConfigurationError" ||
    tagged === "CursorSdkError"
  ) {
    return tagged;
  }
  if (isCursorSdkError(cause, "AuthenticationError")) return "AuthenticationError";
```

## packages/provider-fx/src/server/adapter.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-fx/src/server/adapter.ts:172–229](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-fx/src/server/adapter.ts#L172-L229) · SHA-256 `137c85429592ef40ecdce8f0103f2dd35f5f9753f446258036f87cf9cec48d66`

```typescript
          text ??
          null),
  };
}

export interface FxAdapterV2Options {
  readonly instanceId: Parameters<typeof makeAcpAdapterV2>[0]["instanceId"];
  readonly settings: FxSettings;
  readonly environment: NodeJS.ProcessEnv;
  readonly selfInvocation: SelfInvocation;
  /** The backend and model "Default" runs in a folder, which `fx status` reports there. */
  readonly defaultChoice?: (cwd: string) => Effect.Effect<FxModelChoice | undefined>;
  readonly nativeLogging?: Parameters<typeof makeAcpAdapterV2>[0]["nativeLogging"];
  readonly testHooks?: Parameters<typeof makeAcpAdapterV2>[0]["testHooks"];
  /** Replaces the `fx acp` launch (replay tests). fx's session setup still applies. */
  readonly makeRuntime?: (
    input: AcpAdapterV2RuntimeInput,
  ) => Effect.Effect<
    AcpSessionRuntime.AcpSessionRuntime["Service"],
    EffectAcpErrors.AcpError,
    ChildProcessSpawner.ChildProcessSpawner | SecureRandom.SecureRandom | Scope.Scope
  >;
  readonly assertComplete?: Effect.Effect<void, EffectAcpErrors.AcpError>;
}

function makeFxAcpAdapterFlavor(options: FxAdapterV2Options): AcpAdapterV2Flavor {
  const makeRuntime =
    options.makeRuntime ??
    (({ runtimePolicy: _runtimePolicy, processEnvironment, ...input }: AcpAdapterV2RuntimeInput) =>
      makeFxAcpRuntime({
        ...input,
        fxSettings: options.settings,
        environment: { ...options.environment, ...processEnvironment },
      }));
  // A runtime serves one folder; "Default" resolves there.
  const runtimeCwds = new WeakMap<AcpSessionRuntime.AcpSessionRuntime["Service"], string>();
  return {
    driver: FX_DRIVER_KIND,
    runtimeHarness: "fx",
    capabilities: FxProviderCapabilitiesV2,
    makeRuntime: (input) =>
      makeRuntime({ ...input, sessionMeta: () => FX_SESSION_META }).pipe(
        Effect.map(withFxSessionMode),
        Effect.tap((runtime) => Effect.sync(() => runtimeCwds.set(runtime, input.cwd))),
      ),
    applyModelSelection: ({ runtime, modelSelection }) => {
      const cwd = runtimeCwds.get(runtime);
      return applyFxModelSelection(
        runtime,
        modelSelection,
        cwd === undefined ? undefined : options.defaultChoice?.(cwd),
      ).pipe(Effect.tap(() => applyFxEffortDefault(runtime, modelSelection)));
    },
    ownedModelOptionIds: [FX_MODE_CONFIG_ID],
    lockSessionModeToPolicy: true,
    sessionModeForPolicy: fxSessionModeForPolicy,
    permissionDisposition: fxPermissionDisposition,
    extractSubagentUpdate: extractFxSubagentUpdate,
```

## packages/provider-fx/src/server/adapter.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-fx/src/server/adapter.ts:264–296](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-fx/src/server/adapter.ts#L264-L296) · SHA-256 `4d6d622ed1c89380ee0bced5966fee34d9068207a5e2c43deee82073761675d9`

```typescript
    function* (input: ProviderAdapterDriverCreateInput<FxSettings>) {
      const hostEnvironment = yield* HostProcess.Environment;
      const selfInvocation = yield* resolveSelfInvocation();
      const providerEventLoggers = yield* ProviderEventLoggers.ProviderEventLoggers;
      const makeNativeLogger = yield* makeAcpNativeLoggerFactory();
      return yield* makeFxAdapterV2({
        instanceId: input.instanceId,
        settings: { ...input.config, enabled: input.enabled },
        environment: yield* mergeProviderInstanceEnvironment(input.environment, hostEnvironment),
        selfInvocation,
        defaultChoice,
        nativeLogging: (threadId) =>
          makeNativeLogger({
            nativeEventLogger: providerEventLoggers.native,
            provider: FX_DRIVER_KIND,
            threadId,
          }),
      });
    },
    (effect, input) =>
      effect.pipe(
        Effect.mapError(
          (cause) =>
            new ProviderAdapterDriverCreateError({
              driver: FX_DRIVER_KIND,
              instanceId: input.instanceId,
              detail: "Failed to create the fx ACP adapter.",
              cause,
            }),
        ),
      ),
  ),
});
```

## packages/provider-fx/src/server/driver.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-fx/src/server/driver.ts:117–150](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-fx/src/server/driver.ts#L117-L150) · SHA-256 `bc8432a7b06a434bd37d37e5acdd204744c5dcb389b6e77aea9034927e23fea5`

```typescript
    } satisfies FxSettings;
    const resolveMaintenance = yield* makeCachedProviderMaintenanceResolution(
      resolveProviderMaintenanceCapabilitiesEffect(
        makeFxMaintenance(
          fetchLatestFxVersion().pipe(Effect.provideService(HttpClient.HttpClient, httpClient)),
        ),
        {
          binaryPath: effectiveConfig.binaryPath,
          env: processEnv,
          npmCacheDir: path.join(host.paths.providerStatusCacheDir, "npm"),
        },
      ).pipe(
        Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
        Effect.provideService(FileSystem.FileSystem, fileSystem),
        Effect.provideService(Path.Path, path),
      ),
    );
    const snapshotSettings = yield* makeProviderSnapshotSettingsSource(effectiveConfig);
    const snapshot = yield* makeManagedServerProvider<ProviderSnapshotSettings<FxSettings>>({
      resolveMaintenance,
      getSettings: snapshotSettings.getSettings,
      streamSettings: snapshotSettings.streamSettings,
      haveSettingsChanged: haveProviderSnapshotSettingsChanged,
      initialSnapshot: (settings) =>
        buildInitialFxProviderSnapshot(settings.provider).pipe(Effect.map(stampIdentity)),
      checkProvider: checkFxProviderStatus(effectiveConfig, processEnv).pipe(
        Effect.map(stampIdentity),
        Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
        Effect.provideService(FileSystem.FileSystem, fileSystem),
        Effect.provideService(Path.Path, path),
      ),
      enrichSnapshot: ({ settings, snapshot: currentSnapshot, publishSnapshot }) =>
        resolveMaintenance().pipe(
          Effect.flatMap((maintenanceCapabilities) =>
```

## packages/provider-fx/src/server/driver.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-fx/src/server/driver.ts:201–218](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-fx/src/server/driver.ts#L201-L218) · SHA-256 `a04a35994c7638ef65defb76913be348c46b8cc5022a81c8ecf370b4191c215e`

```typescript
      accentColor,
      enabled,
      snapshot,
      snapshotForCwd: (cwd) =>
        !effectiveConfig.enabled
          ? snapshot.getSnapshot
          : Effect.all([
              snapshot.getSnapshot,
              discoverFxSkills({ cwd, environment: processEnv }).pipe(
                Effect.provideService(FileSystem.FileSystem, fileSystem),
                Effect.provideService(Path.Path, path),
              ),
            ]).pipe(Effect.map(([machineSnapshot, skills]) => ({ ...machineSnapshot, skills }))),
      orchestrationAdapter,
      textGeneration: unsupportedTextGeneration,
    } satisfies ProviderInstance;
  }),
};
```

## packages/provider-grok/src/server/adapter.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-grok/src/server/adapter.ts:159–192](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-grok/src/server/adapter.ts#L159-L192) · SHA-256 `23be17ffdc18d0b027e7c45d79778410c17fa8143fb95df42e7d7fd655a87360`

```typescript
              ),
        ),
      ),
};

export interface GrokAdapterV2Options {
  readonly instanceId: Parameters<typeof makeAcpAdapterV2>[0]["instanceId"];
  readonly settings: GrokSettings;
  readonly environment: NodeJS.ProcessEnv;
  readonly hostPlatform: NodeJS.Platform;
  readonly selfInvocation: SelfInvocation;
  readonly nativeLogging?: Parameters<typeof makeAcpAdapterV2>[0]["nativeLogging"];
  readonly continuationRequests?: Parameters<typeof makeAcpAdapterV2>[0]["continuationRequests"];
  readonly testHooks?: Parameters<typeof makeAcpAdapterV2>[0]["testHooks"];
  readonly makeRuntime?: (
    input: AcpAdapterV2RuntimeInput,
  ) => Effect.Effect<
    AcpSessionRuntime.AcpSessionRuntime["Service"],
    EffectAcpErrors.AcpError,
    ChildProcessSpawner.ChildProcessSpawner | SecureRandom.SecureRandom | Scope.Scope
  >;
  readonly assertComplete?: Effect.Effect<void, EffectAcpErrors.AcpError>;
}

const registerGrokAcpExtensions: NonNullable<AcpAdapterV2Flavor["registerExtensions"]> = ({
  runtime,
  requestUserInput,
  applyBackgroundTaskMutation,
  finishSubagent,
  captureProposedPlan,
  lastProposedPlanMarkdown,
}) =>
  registerXAiBackgroundTaskTracking(runtime, applyBackgroundTaskMutation).pipe(
    Effect.andThen(registerXAiSubagentFinished(runtime, finishSubagent)),
```

## packages/provider-grok/src/server/adapter.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-grok/src/server/adapter.ts:418–478](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-grok/src/server/adapter.ts#L418-L478) · SHA-256 `d2c258cd5278be75955a6c32af0ec964a96fccb880a21b1129d6ed291c91b65d`

```typescript
    ownedModelOptionIds: [GROK_REASONING_EFFORT_OPTION_ID],
    makeRuntime:
      options.makeRuntime ??
      (({ runtimePolicy, ...input }) =>
        makeGrokAcpRuntime({
          ...input,
          interruptPromptOnCancel: input.interruptPromptOnCancel ?? false,
          grokSettings: options.settings,
          environment: options.environment,
          runtimeMode: grokLaunchRuntimeMode(runtimePolicy),
        })),
    // Auto prompts represent classifier refusals and must reach the user.
    permissionDisposition: (policy, request) =>
      grokLaunchRuntimeMode(policy) === "auto" ? "ask" : acpPermissionDisposition(policy, request),
    approvalOptions: grokApprovalOptions,
    promptFailure: (cause) =>
      makeProviderFailure({
        cause,
        ...(isAcpRequestError(cause)
          ? {
              message: isXAiPromptFailureText(cause.cause)
                ? cause.cause.message
                : cause.errorMessage,
              code: String(cause.code),
              class: cause.code === xAiRateLimitedErrorCode ? "usage_limit" : "provider_error",
            }
          : { class: "provider_error" }),
      }),
    registerExtensions: registerGrokAcpExtensions,
    extractSubagentUpdate: extractXAiAcpSubagentUpdate,
    extractSubagentEndNotice: extractXAiAcpSubagentEndNotice,
    normalizeToolCall: normalizeXAiAcpToolCallState,
    extractProposedPlanMarkdown: (toolCall) =>
      extractGrokPlanMarkdownFromToolCallData(toolCall.data, {
        platform: options.hostPlatform,
        environment: options.environment,
        homeDirectory,
      }),
    extractBackgroundTaskId: extractXAiMonitorTaskId,
    isBackgroundCommandTool: (toolCall) => xAiBackgroundShellTaskId(toolCall) !== undefined,
    extractBackgroundToolMutation: extractXAiAcpBackgroundToolMutation,
    extractBackgroundTaskCompletion: (toolCall) => [
      ...extractXAiBackgroundTaskCompletion(toolCall),
      ...extractXAiKilledBackgroundTasks(toolCall),
    ],
    isPersistentBackgroundTool: isXAiPersistentMonitor,
    isProviderWakeNotification: isXAiTaskCompletedWakeNotification,
    deferFinalizeForBackgroundWork: true,
    enablePostSettleContinuation: true,
    ...(options.assertComplete === undefined ? {} : { assertComplete: options.assertComplete }),
  };
}

export const makeGrokAdapterV2 = Effect.fn("makeGrokAdapterV2")(function* (
  options: GrokAdapterV2Options,
) {
  return yield* makeAcpAdapterV2({
    instanceId: options.instanceId,
    flavor: makeGrokAcpAdapterFlavor(options, yield* HostProcess.HomeDirectory),
    selfInvocation: options.selfInvocation,
    ...(options.nativeLogging === undefined ? {} : { nativeLogging: options.nativeLogging }),
```

## packages/provider-grok/src/server/adapter.ts · launch 3

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-grok/src/server/adapter.ts:503–536](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-grok/src/server/adapter.ts#L503-L536) · SHA-256 `2f7675f179f5ffb585e9d40fe7880ebe29c59befc3fd2ee24d985dbf98c0a0ef`

```typescript
      const hostPlatform = yield* HostProcess.Platform;
      const selfInvocation = yield* resolveSelfInvocation();
      const providerEventLoggers = yield* ProviderEventLoggers.ProviderEventLoggers;
      const continuationRequests = yield* ProviderContinuationRequests.ProviderContinuationRequests;
      const makeNativeLogger = yield* makeAcpNativeLoggerFactory();
      return yield* makeGrokAdapterV2({
        instanceId: input.instanceId,
        settings: { ...input.config, enabled: input.enabled },
        environment: yield* mergeProviderInstanceEnvironment(input.environment, hostEnvironment),
        hostPlatform,
        selfInvocation,
        continuationRequests,
        nativeLogging: (threadId) =>
          makeNativeLogger({
            nativeEventLogger: providerEventLoggers.native,
            provider: GROK_PROVIDER,
            threadId,
          }),
      });
    },
    (effect, input) =>
      effect.pipe(
        Effect.mapError(
          (cause) =>
            new ProviderAdapterDriverCreateError({
              driver: GROK_DRIVER_KIND,
              instanceId: input.instanceId,
              detail: "Failed to create Grok ACP adapter.",
              cause,
            }),
        ),
      ),
  ),
};
```

## packages/provider-grok/src/server/driver.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-grok/src/server/driver.ts:111–144](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-grok/src/server/driver.ts#L111-L144) · SHA-256 `d7b8f25ed2a71489e5454709365be9333d39189e2bae5b1c700a1804553d16f4`

```typescript
    const scriptHome = isScriptInstall ? { GROK_HOME: home } : {};
    return makeProviderMaintenanceCapabilities({
      provider: DRIVER_KIND,
      packageName: GROK_NPM_PACKAGE,
      updateExecutable: context.resolvedCommandPath,
      updateArgs: ["update"],
      updateLockKey: "grok",
      platform: context.platform,
      env: {
        ...context.env,
        ...scriptHome,
        npm_config_allow_scripts: GROK_NPM_PACKAGE,
        // An npx-launched server's npm_config_user_agent outranks Grok's `[cli] installer`, steering
        // a script install to npm. The runner extends process.env; only undefined removes a key.
        npm_config_user_agent: undefined,
      },
    });
  }),
};

export type GrokDriverEnv =
  | GrokAdapterV2DriverEnv
  | ProviderHost.ProviderHost
  | ChildProcessSpawner.ChildProcessSpawner
  | SecureRandom.SecureRandom
  | FileSystem.FileSystem
  | HttpClient.HttpClient
  | ProviderLatestVersions.ProviderLatestVersions
  | Path.Path
  | ProviderEventLoggers.ProviderEventLoggers;

export const GrokDriver: ProviderDriver<GrokSettings, GrokDriverEnv, Path.Path> = {
  driverKind: DRIVER_KIND,
  metadata: {
```

## packages/provider-grok/src/server/driver.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-grok/src/server/driver.ts:175–208](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-grok/src/server/driver.ts#L175-L208) · SHA-256 `2ed2d2d2d69629f0d7c799e4624906bcca79c12c0b436abd5d729d9914b37fe3`

```typescript
      displayName,
      accentColor,
      continuationGroupKey: continuationIdentity.continuationKey,
    });
    const effectiveConfig = { ...config, enabled } satisfies GrokSettings;
    const resolveMaintenance = yield* makeCachedProviderMaintenanceResolution(
      resolveProviderMaintenanceCapabilitiesEffect(UPDATE, {
        binaryPath: effectiveConfig.binaryPath,
        env: processEnv,
        npmCacheDir: path.join(host.paths.providerStatusCacheDir, "npm"),
      }).pipe(
        Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
        Effect.provideService(FileSystem.FileSystem, fileSystem),
        Effect.provideService(Path.Path, path),
      ),
    );
    const orchestrationAdapter = yield* GrokAdapterV2Driver.create({
      instanceId,
      displayName,
      accentColor,
      environment,
      enabled,
      config,
    }).pipe(
      Effect.mapError(
        (cause) =>
          new ProviderDriverError({
            driver: DRIVER_KIND,
            instanceId,
            detail: "Failed to build Grok orchestration adapter.",
            cause,
          }),
      ),
    );
```

## packages/provider-grok/src/server/probeEnvironment.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-grok/src/server/probeEnvironment.ts:1–6](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-grok/src/server/probeEnvironment.ts#L1-L6) · SHA-256 `e157115879b4c0eb73ec68619f408bbaf4441043f6d9f838caf26a492e540210`

```typescript
import { providerProbeEnvironment } from "@t3tools/provider-core/server/snapshotProbe";

/** Suppress probe-time updater consoles on Windows; preserve update settings for other invocations. */
export function grokProbeEnvironment(environment: NodeJS.ProcessEnv): NodeJS.ProcessEnv {
  return { ...providerProbeEnvironment(environment), GROK_DISABLE_AUTOUPDATER: "1" };
}
```

## packages/provider-kiro/src/server/adapter.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-kiro/src/server/adapter.ts:192–229](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-kiro/src/server/adapter.ts#L192-L229) · SHA-256 `156bb7af7303e354cc1d8a6d0af5bc1d7f32dff9c1438e3bef17676b0cb3f4f5`

```typescript
          .userMessageId
      : undefined,
  forkMeta: (messageId: string) => ({ kiro: { messageId } }),
};

export interface KiroAdapterV2Options {
  readonly instanceId: Parameters<typeof makeAcpAdapterV2>[0]["instanceId"];
  readonly settings: KiroSettings;
  readonly environment: NodeJS.ProcessEnv;
  readonly selfInvocation: SelfInvocation;
  readonly nativeLogging?: Parameters<typeof makeAcpAdapterV2>[0]["nativeLogging"];
  /**
   * Kiro's id for "Kiro default" (the provider snapshot's `--list-models`
   * default). Absent, it is `auto`.
   */
  readonly defaultModel?: Effect.Effect<string>;
  /** Replaces the `kiro-cli` launch (replay tests). Kiro's session setup still applies. */
  readonly makeRuntime?: (
    input: AcpAdapterV2RuntimeInput,
  ) => Effect.Effect<
    AcpSessionRuntime.AcpSessionRuntime["Service"],
    EffectAcpErrors.AcpError,
    ChildProcessSpawner.ChildProcessSpawner | SecureRandom.SecureRandom | Scope.Scope
  >;
  readonly assertComplete?: Effect.Effect<void, EffectAcpErrors.AcpError>;
  readonly testHooks?: Parameters<typeof makeAcpAdapterV2>[0]["testHooks"];
}

/** Kiro's `model` option once it advertises one. */
const findKiroModelOption = (configOptions: ReadonlyArray<EffectAcpSchema.SessionConfigOption>) =>
  configOptions.find((option) => option.id === KIRO_MODEL_CONFIG_ID || option.category === "model");

/**
 * Kiro selects models only through its `model` config option; "default" is
 * Kiro's own default. The write goes to `model` even before Kiro advertises it,
 * and for unlisted ids: Kiro fails the next prompt on a model it can't use.
 */
const applyKiroModel = Effect.fn("KiroAdapterV2.applyKiroModel")(function* (
```

## packages/provider-kiro/src/server/adapter.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-kiro/src/server/adapter.ts:538–571](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-kiro/src/server/adapter.ts#L538-L571) · SHA-256 `eee8da5ce01430f08558e663f90b9f95053e307066456a3ca69164891d28f540`

```typescript
function makeKiroAcpAdapterFlavor(options: KiroAdapterV2Options): AcpAdapterV2Flavor {
  const makeRuntime =
    options.makeRuntime ??
    ((input: AcpAdapterV2RuntimeInput) => {
      const { runtimePolicy: _runtimePolicy, processEnvironment, ...runtimeInput } = input;
      return makeKiroAcpRuntime({
        ...runtimeInput,
        settings: options.settings,
        environment: { ...options.environment, ...processEnvironment },
      });
    });
  const stripSteeringNote = makeKiroSteeringNoteFilter();
  return {
    driver: KIRO_PROVIDER,
    runtimeHarness: "Kiro",
    capabilities: KiroProviderCapabilitiesV2,
    // Kiro V3 loads the user's hooks only when the client opts in. `v2` makes
    // Kiro run them itself; `enabled` alone hands them to the client as
    // `_kiro/hooks/*` requests, which T3 does not answer.
    clientCapabilitiesMeta: { kiro: { hooks: { enabled: true, v2: true } } },
    makeRuntime,
    promptFailure: kiroPromptFailure,
    ignoreSessionUpdate: makeKiroCloudConfigFilter(),
    normalizeSessionUpdate: (notification) =>
      stripSteeringNote(normalizeKiroSessionUpdate(notification)),
    extractSubagentUpdate: extractKiroSubagentUpdate,
    // See applyKiroModelSelection: `model` arrives after session/new.
    modelOptionArrivesLate: true,
    applyModelSelection: applyKiroModelSelection(
      options.defaultModel ?? Effect.succeed(KIRO_FALLBACK_DEFAULT_MODEL),
    ),
    // The generic option loop runs after the model write, and an agent write
    // there would put the agent's own model back.
    ownedModelOptionIds: ["reasoningEffort", KIRO_AGENT_CONFIG_ID],
```

## packages/provider-kiro/src/server/adapter.ts · launch 3

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-kiro/src/server/adapter.ts:621–653](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-kiro/src/server/adapter.ts#L621-L653) · SHA-256 `45f97291c30df9710bbb30f45d7b49fd9cedc05f70cfe5c1e41b3b8fcf5b9cfd`

```typescript
    function* (input: ProviderAdapterDriverCreateInput<KiroSettings>) {
      const hostEnvironment = yield* HostProcess.Environment;
      const selfInvocation = yield* resolveSelfInvocation();
      const providerEventLoggers = yield* ProviderEventLoggers.ProviderEventLoggers;
      const makeNativeLogger = yield* makeAcpNativeLoggerFactory();
      return yield* makeKiroAdapterV2({
        instanceId: input.instanceId,
        settings: { ...input.config, enabled: input.enabled },
        environment: yield* mergeProviderInstanceEnvironment(input.environment, hostEnvironment),
        selfInvocation,
        defaultModel,
        nativeLogging: (threadId) =>
          makeNativeLogger({
            nativeEventLogger: providerEventLoggers.native,
            provider: KIRO_PROVIDER,
            threadId,
          }),
      });
    },
    (effect, input) =>
      effect.pipe(
        Effect.mapError(
          (cause) =>
            new ProviderAdapterDriverCreateError({
              driver: KIRO_PROVIDER,
              instanceId: input.instanceId,
              detail: "Failed to create Kiro ACP adapter.",
              cause,
            }),
        ),
      ),
  ),
});
```

## packages/provider-muse/src/server/adapter.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-muse/src/server/adapter.ts:198–231](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-muse/src/server/adapter.ts#L198-L231) · SHA-256 `b32c5d15094b8db0651a0d9d3421318b660b36e43704095ad30963c41723226e`

```typescript
    nativeItemIds: "strong",
    nativeRequestIds: "strong",
  },
} satisfies OrchestrationV2ProviderCapabilities;

export interface MuseAdapterV2Options {
  readonly instanceId: ProviderInstanceId;
  readonly settings: MuseSettings;
  readonly environment: NodeJS.ProcessEnv;
  readonly modelCatalog?: Effect.Effect<ReadonlyArray<ServerProviderModel>>;
  readonly createHost?: typeof createMuseSdkHost;
  readonly requestTimeoutMs?: number;
  readonly nativeEventLogger?: ProviderEventLoggers.EventNdjsonLogger;
  /** Receives every account-wide usage report, whichever session's host sent it. */
  readonly onUsageLimits?: ManagedServerProvider["applyUsageLimits"];
  readonly continuationRequests?: {
    readonly offer: (
      request: ProviderContinuationRequests.ProviderContinuationRequest,
    ) => Effect.Effect<void>;
  };
}

interface ActiveTurn {
  readonly input: ProviderAdapter.ProviderAdapterV2TurnInput;
  providerTurn: OrchestrationV2ProviderTurn;
  readonly nativeId: string;
  readonly joined: Set<string>;
  readonly items: Map<string, MuseItem>;
  readonly ordinals: Map<string, number>;
  readonly started: Map<string, DateTime.Utc>;
  readonly dirty: Set<string>;
  readonly settledRequests: Set<string>;
  readonly retries: Array<MuseRetryRow>;
  readonly done: Deferred.Deferred<void>;
```

## packages/provider-muse/src/server/adapter.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-muse/src/server/adapter.ts:1794–1830](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-muse/src/server/adapter.ts#L1794-L1830) · SHA-256 `e4915f7467975fcc8efbf2a66350eb3688a6e2b48e3ba0602cbd65e5dc3e19f6`

```typescript
        const epoch = ++hostEpoch;
        const mcpSession = yield* mcpSessions.read(input.threadId);
        const environment = McpProviderSession.withAgentDeviceEnvironment(
          options.environment,
          mcpSession,
        );
        const launch = yield* agentScope.wrap({
          command: options.settings.binaryPath || "muse",
          args: [],
          name: "muse",
          threadId: input.threadId,
          env: environment,
        });
        // Finalizers run in reverse order: reap detached work after closing the host.
        const scopeUnit = launch.unit;
        const stopScope =
          scopeUnit === undefined ? Effect.void : yield* Effect.cached(agentScope.stop(scopeUnit));
        yield* Scope.addFinalizer(scope, stopScope);
        const processExited = yield* Deferred.make<ProcessExit>();
        // Observe raw exit before acquisition: inherited stdout can also block startup cleanup.
        yield* Deferred.await(processExited).pipe(Effect.andThen(stopScope), Effect.forkIn(scope));
        const created = yield* Effect.acquireRelease(
          createMuseSdkHostEffect(
            {
              binaryPath: launch.command,
              launchArgs: launch.args,
              cwd,
              environment,
              runtimeMode: input.runtimePolicy.runtimeMode,
              onProcessExit: (exit) => {
                Deferred.doneUnsafe(processExited, Effect.succeed(exit));
              },
            },
            options.createHost,
          ).pipe(
            Effect.mapError(
              (error) =>
```

## packages/provider-muse/src/server/adapter.ts · launch 3

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-muse/src/server/adapter.ts:1909–1942](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-muse/src/server/adapter.ts#L1909-L1942) · SHA-256 `3e2718dc8df7d88dabb055cd3536f523efa4a60429b9d16c8f5099c761006264`

```typescript
          yield* settleObservedChildren("cancelled");
          yield* Queue.shutdown(inbox);
          yield* Queue.shutdown(events);
        }).pipe(eventPermit.withPermits(1)),
      );
      yield* launchHost();

      const register = Effect.fnUntraced(function* (
        args: ProviderAdapter.ProviderAdapterV2EnsureThreadInput,
      ) {
        if (closed || (broken && !relaunchable))
          return yield* protocolError("Muse host is unavailable; reopen the session");
        if (broken) {
          yield* Effect.logWarning("Relaunching the Muse host after a failure");
          yield* launchHost();
          broken = false;
          relaunchable = false;
          thread = undefined;
          nativeSessionId = undefined;
          yield* updateSession("ready", null);
        }
        if (active)
          return yield* protocolError("Cannot change Muse sessions during an active turn");
        const existing = args.existingProviderThread;
        if (
          existing &&
          (existing.driver !== MUSE_PROVIDER || existing.providerInstanceId !== options.instanceId)
        )
          return yield* protocolError("Muse thread belongs to another provider instance");
        const requestedId = existing
          ? (existing.nativeThreadRef?.nativeId ?? undefined)
          : input.initialNativeThreadId;
        if (
          thread &&
```

## packages/provider-muse/src/server/driver.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-muse/src/server/driver.ts:127–160](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-muse/src/server/driver.ts#L127-L160) · SHA-256 `01a66fde1218eaedf91ff5bcf0d8727629e7e0a83ec2ae37265b747540213da8`

```typescript
              }
            : provider,
        ),
      );
    const snapshotSettings = yield* makeProviderSnapshotSettingsSource(effectiveConfig);
    const resolveInstallation = yield* makeCachedProviderMaintenanceResolution(
      resolveProviderMaintenanceCapabilitiesEffect(museMaintenance, {
        binaryPath: effectiveConfig.binaryPath,
        env: processEnvironment,
        npmCacheDir: path.join(host.paths.providerStatusCacheDir, "npm"),
      }).pipe(
        Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
        Effect.provideService(FileSystem.FileSystem, fileSystem),
        Effect.provideService(Path.Path, path),
      ),
    );
    const resolveMaintenance = Effect.fn("MuseDriver.resolveMaintenance")(function* (options?: {
      readonly fresh?: boolean;
    }) {
      const capabilities = yield* resolveInstallation(options);
      // The maintenance runner requests fresh capabilities around an explicit update
      // and needs the native target version to verify that the command actually upgraded.
      const latestVersion =
        options?.fresh && !capabilities.lookupLatestVersion
          ? yield* latestMuseVersion(processEnvironment, { fresh: true }).pipe(
              Effect.provideService(HttpClient.HttpClient, httpClient),
              Effect.provideService(ProviderLatestVersions.ProviderLatestVersions, latestVersions),
            )
          : undefined;
      return latestVersion !== undefined ? { ...capabilities, latestVersion } : capabilities;
    });
    const snapshot = yield* makeManagedServerProvider<ProviderSnapshotSettings<MuseSettings>>({
      // Status refresh respects update checks; explicit updates use the resolver below.
      resolveMaintenance: (options) =>
```

## packages/provider-muse/src/server/driver.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-muse/src/server/driver.ts:180–240](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-muse/src/server/driver.ts#L180-L240) · SHA-256 `e2dfb49e808ebd4be912b4309e73d7ab4bf01fb8044f26b0ba53c049dc70e646`

```typescript
      ),
      enrichSnapshot: ({ settings, snapshot: currentSnapshot, publishSnapshot }) =>
        resolveMaintenance().pipe(
          Effect.flatMap((maintenanceCapabilities) =>
            enrichMuseSnapshot({
              snapshot: currentSnapshot,
              maintenanceCapabilities,
              enableProviderUpdateChecks: settings.enableProviderUpdateChecks,
              environment: processEnvironment,
            }),
          ),
          Effect.provideService(HttpClient.HttpClient, httpClient),
          Effect.provideService(ProviderLatestVersions.ProviderLatestVersions, latestVersions),
          Effect.flatMap(publishSnapshot),
        ),
    }).pipe(
      Effect.mapError(
        (cause) =>
          new ProviderDriverError({
            driver: DRIVER_KIND,
            instanceId,
            detail: "Failed to build Muse Code snapshot.",
            cause,
          }),
      ),
    );
    const modelCatalog = snapshot.getSnapshot.pipe(Effect.map((current) => current.models));
    const orchestrationAdapter = yield* makeMuseAdapterV2({
      instanceId,
      settings: effectiveConfig,
      environment: processEnvironment,
      modelCatalog,
      ...(eventLoggers.native ? { nativeEventLogger: eventLoggers.native } : {}),
      continuationRequests,
      onUsageLimits: (report) =>
        usagePermit.withPermits(1)(
          Effect.gen(function* () {
            const previous = yield* Ref.get(latestUsage);
            if (previous && Date.parse(report.checkedAt) < Date.parse(previous.checkedAt)) return;
            yield* Ref.set(latestUsage, report);
            yield* snapshot.applyUsageLimits({ ...report, complete: true });
          }),
        ),
    });
    const textGeneration = yield* makeMuseTextGeneration(effectiveConfig, {
      environment: processEnvironment,
      modelCatalog,
    });
    return {
      instanceId,
      driverKind: DRIVER_KIND,
      continuationIdentity,
      displayName,
      accentColor,
      enabled,
      snapshot: { ...snapshot, resolveMaintenance, refreshUsage: Effect.void },
      orchestrationAdapter,
      textGeneration,
    } satisfies ProviderInstance;
  }),
};
```

## packages/provider-muse/src/server/sdk.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-muse/src/server/sdk.ts:40–92](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-muse/src/server/sdk.ts#L40-L92) · SHA-256 `0a68927685e9da340b27f419fdfae8dd3375c81e5d107be16635b94924f788b3`

```typescript
    Partial<Pick<SpawnedMspConnection["initializeResult"], "museHome">>;
  readonly exited: Promise<ProcessExit>;
  readonly stderrTail?: () => ReadonlyArray<string>;
  readonly close: () => Promise<void>;
}

export interface MuseLaunch {
  readonly command: string;
  readonly args: ReadonlyArray<string>;
}

export interface MuseSdkHostOptions {
  readonly binaryPath: string;
  readonly launchArgs?: ReadonlyArray<string>;
  readonly launch?: MuseLaunch;
  readonly cwd?: string;
  readonly environment?: NodeJS.ProcessEnv;
  readonly runtimeMode?: RuntimeMode;
  readonly readOnly?: boolean;
  /** Read-only generation needs session logging for turn/item notifications. */
  readonly sessionLogging?: boolean;
  readonly signal?: AbortSignal;
  readonly startupTimeoutMs?: number;
  readonly onProcessExit?: (exit: ProcessExit) => void;
}

export function makeMuseEnvironment(
  environment: NodeJS.ProcessEnv = process.env,
): NodeJS.ProcessEnv {
  return {
    ...Object.fromEntries(
      Object.keys(environment)
        .filter((key) => key.toUpperCase() !== "META_API_KEY")
        .map((key) => [key, environment[key]]),
    ),
    MUSE_NO_AUTO_UPDATE: "1",
  };
}

export function museVerbatimPath(path: string): string {
  if (path.startsWith("\\\\?\\")) return path;
  return path.startsWith("\\\\") ? `\\\\?\\UNC\\${path.slice(2)}` : `\\\\?\\${path}`;
}

// Native realpath corrects filesystem case as well as resolving symlinks.
export const museCanonicalPath = Effect.fn("museCanonicalPath")(function* (path: string) {
  return yield* Effect.tryPromise({
    try: () => NodeFSP.realpath(path),
    catch: (cause) => new MuseSdkError({ operation: "realpath", cause }),
  }).pipe(Effect.orElseSucceed(() => path));
});

// Windows turn roots need verbatim form; launch cmd.exe with the plain canonical path.
```

## packages/provider-muse/src/server/sdk.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-muse/src/server/sdk.ts:97–203](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-muse/src/server/sdk.ts#L97-L203) · SHA-256 `d4a2b9f251303535b6ee022960e56d18fa251d3d947297d675a7c787ec5cda71`

```typescript
    catch: (cause) => new MuseSdkError({ operation: "realpath", cause }),
  }).pipe(
    // A verbatim path takes `/` literally, so an unresolved root needs Windows separators.
    Effect.orElseSucceed(() => path.replaceAll("/", "\\")),
  );
  return museVerbatimPath(canonical);
});

function windowsEnvironmentValue(environment: NodeJS.ProcessEnv, name: string) {
  const key = Object.keys(environment).find(
    (candidate) => candidate.toUpperCase() === name.toUpperCase(),
  );
  return key === undefined ? undefined : environment[key];
}

/** Resolve Windows launchers with PATHEXT and run .cmd/.bat under cmd.exe; SDK spawn has no shell. */
export const museLaunch = Effect.fn("museLaunch")(function* (
  binaryPath: string,
  environment?: NodeJS.ProcessEnv,
): Effect.fn.Return<MuseLaunch> {
  if ((yield* HostProcess.Platform) !== "win32") return { command: binaryPath, args: [] };
  const env = environment ?? (yield* HostProcess.Environment);
  const resolveExecutable = yield* SpawnExecutableResolution;
  const resolved =
    (yield* Effect.promise(async () => resolveExecutable(binaryPath, "win32", env))) ?? binaryPath;
  if (!/\.(?:cmd|bat)$/i.test(resolved)) return { command: resolved, args: [] };
  const systemRoot = windowsEnvironmentValue(env, "SystemRoot");
  return {
    command:
      windowsEnvironmentValue(env, "ComSpec") ??
      (systemRoot ? `${systemRoot}\\System32\\cmd.exe` : "cmd.exe"),
    // /d prevents AutoRun stdout; bare @ preserves quoted paths that cmd /c would unquote.
    args: [
      "/d",
      "/c",
      ...(/\s/.test(resolved) ? ["@", resolved] : [resolved.replace(/[()&<>@^|]/g, "^$&")]),
    ],
  };
});

export function museApprovalMode(runtimeMode: RuntimeMode) {
  return runtimeMode === "full-access" ? "allowAll" : "promptUnmatched";
}

// Select explicitly; Muse defaults may let an AI reviewer decide approvals.
export function musePermissionProfile(runtimeMode: RuntimeMode) {
  return runtimeMode === "full-access" ? ":unrestricted" : ":ask-me";
}

export function museServeArgs(
  options: Pick<MuseSdkHostOptions, "readOnly" | "sessionLogging" | "runtimeMode">,
) {
  const args = ["serve"];
  if (options.readOnly) {
    args.push("--disable-shell", "--disable-write");
    if (options.sessionLogging !== true) args.push("--no-session-log");
  } else {
    args.push("--trust-workspace");
    if (options.runtimeMode === "full-access") args.push("--disable-sandbox");
  }
  return args;
}

export function museInitializeParams(readOnly = false) {
  return {
    clientInfo: { name: "t3_code", title: "T3 Code", version: "1" },
    capabilities: { requestedCapabilities: readOnly ? [] : ["sessionMcp"] },
  };
}

/** Owns cleanup before the handshake, even if initialize never replies. */
export async function createMuseSdkHost(
  options: MuseSdkHostOptions,
  spawn: typeof spawnMspConnection = spawnMspConnection,
): Promise<MuseSdkHost> {
  options.signal?.throwIfAborted();
  const launch = options.launch ?? { command: options.binaryPath, args: [] };
  const handshake = spawn({
    command: launch.command,
    args: [...launch.args, ...(options.launchArgs ?? []), ...museServeArgs(options)],
    ...(options.cwd ? { cwd: options.cwd } : {}),
    env: options.environment ?? makeMuseEnvironment(),
    shutdownTimeoutMs: 10_000,
    ...(options.onProcessExit ? { onProcessExit: options.onProcessExit } : {}),
  });
  let closePromise: Promise<void> | undefined;
  const close = () => {
    options.signal?.removeEventListener("abort", onAbort);
    return (closePromise ??= handshake.close().then(() => undefined));
  };
  let rejectStartup: (reason: unknown) => void = () => {};
  const onAbort = () => {
    rejectStartup(options.signal?.reason ?? new Error("Muse SDK startup aborted."));
    void close().catch(() => {});
  };
  const interrupted = new Promise<never>((_resolve, reject) => {
    rejectStartup = reject;
  });
  options.signal?.addEventListener("abort", onAbort, { once: true });
  if (options.signal?.aborted) onAbort();
  const timer = setTimeout(
    () => rejectStartup(new Error("Muse SDK initialization timed out.")),
    options.startupTimeoutMs ?? 20_000,
  );
  timer.unref();
  try {
    const host = await Promise.race([
```

## packages/provider-opencode/src/server/adapter.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-opencode/src/server/adapter.ts:469–502](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-opencode/src/server/adapter.ts#L469-L502) · SHA-256 `7294e248c093b396988d88746fcfae42976ba6adeefe18a4b9e5e6e06e05364b`

```typescript
  readonly createdAt: DateTime.Utc;
  readonly permission?: PermissionRequest;
  readonly question?: QuestionRequest;
}

export interface OpenCodeAdapterV2Options {
  readonly instanceId: ProviderInstanceId;
  readonly settings: OpenCodeSettings;
  readonly environment: NodeJS.ProcessEnv;
  readonly nativeEventLogger?: ProviderEventLoggers.EventNdjsonLogger;
}

export interface OpenCodeProtocolLogEvent {
  readonly direction: "incoming" | "outgoing";
  readonly messageKind: "request" | "response" | "notification" | "error";
  readonly method: string;
  readonly payload: unknown;
}

function formatOpenCodeProtocolLogPayload(event: OpenCodeProtocolLogEvent) {
  return {
    direction: event.direction,
    messageKind: event.messageKind,
    method: structuralProtocolMethod(event.method),
    payload: summarizeNativeProtocolPayload(event.payload),
  };
}

export function makeOpenCodeProtocolLogger(input: {
  readonly nativeEventLogger: ProviderEventLoggers.EventNdjsonLogger | undefined;
  readonly idAllocator: IdAllocator.IdAllocatorV2["Service"];
  readonly providerInstanceId: ProviderInstanceId;
  readonly providerSessionId: ProviderSessionId;
  readonly threadId: ThreadId;
```

## packages/provider-opencode/src/server/adapter.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-opencode/src/server/adapter.ts:1066–1099](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-opencode/src/server/adapter.ts#L1066-L1099) · SHA-256 `011f9ee9132c6570bf8fde7a1b38a4e0c08d964ae89d8f2300dd26a12295b655`

```typescript
        const cwd = input.runtimePolicy.cwd ?? host.paths.cwd;
        const connection = yield* runtime.connectToOpenCodeServer({
          binaryPath: options.settings.binaryPath,
          directory: cwd,
          serverUrl: options.settings.serverUrl,
          ...(settingsSecretLiteral(options.settings.serverPassword)
            ? { serverPassword: settingsSecretLiteral(options.settings.serverPassword) }
            : {}),
          environment: options.environment,
        });
        const broken = brokenVersionDetail({
          name: "OpenCode",
          version: connection.version,
          advisory: yield* host.compatibility(OPENCODE_PROVIDER, connection.version),
        });
        if (broken !== undefined) {
          return yield* new ProviderSetupError({
            instanceId: options.instanceId,
            operation: "runtime",
            detail: broken,
          });
        }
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
```

## packages/provider-opencode/src/server/adapter.ts · launch 3

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-opencode/src/server/adapter.ts:4540–4567](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-opencode/src/server/adapter.ts#L4540-L4567) · SHA-256 `5f9bd65e8e2688e75b01bcfcfa7f33dc7679c1c621be5a7acd5d9b30d85c1deb`

```typescript
  defaultConfig: (): OpenCodeSettings => DEFAULT_OPENCODE_SETTINGS,
  create: Effect.fn("OpenCodeAdapterV2Driver.create")(
    function* (input: ProviderAdapterDriverCreateInput<OpenCodeSettings>) {
      const hostEnvironment = yield* HostProcess.Environment;
      const providerEventLoggers = yield* ProviderEventLoggers.ProviderEventLoggers;
      return yield* makeOpenCodeAdapterV2({
        instanceId: input.instanceId,
        settings: { ...input.config, enabled: input.enabled },
        environment: yield* mergeProviderInstanceEnvironment(input.environment, hostEnvironment),
        ...(providerEventLoggers.native === undefined
          ? {}
          : { nativeEventLogger: providerEventLoggers.native }),
      });
    },
    (effect, input) =>
      effect.pipe(
        Effect.mapError(
          (cause) =>
            new ProviderAdapterDriverCreateError({
              driver: OPENCODE_PROVIDER,
              instanceId: input.instanceId,
              detail: "Failed to create OpenCode v2 adapter.",
              cause,
            }),
        ),
      ),
  ),
};
```

## packages/provider-opencode/src/server/driver.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-opencode/src/server/driver.ts:125–162](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-opencode/src/server/driver.ts#L125-L162) · SHA-256 `6f638cca2c5d95c72a0203d93a76ca8623aaf9f3a079d2866cd9085f37103407`

```typescript
export const openCodeUpdateFor = (generation: ProbedOpenCode["generation"]) =>
  makePackageManagedProviderMaintenanceResolver({
    provider: DRIVER_KIND,
    npmPackageName: generation === "v2" ? "@opencode/cli" : "opencode-ai",
    nativeUpdate: {
      // `isOpenCodeNativeCommandPath` is the curl installer's own binary. Name the
      // method so OpenCode does not have to infer it from `process.execPath`, which
      // fails when the binary is launched through a wrapper or shim.
      args: ["upgrade", "--method", "curl"],
      isCommandPath: isOpenCodeNativeCommandPath,
      requiresCommandPath: true,
      // The curl installer writes to `$HOME/.opencode/bin`, so point HOME at the install it replaces.
      env: (context) => {
        const home =
          openCodeNativeHome(context.realCommandPath) ??
          openCodeNativeHome(context.resolvedCommandPath);
        return home ? { HOME: home } : {};
      },
    },
    // mise's `opencode` follows releases into 2.x, so it would upgrade 1.x across that line.
    mise: { tool: "opencode", upgrade: generation === "v2" },
  });

type OpenCodeRuntimeProbe = Effect.Success<
  ReturnType<typeof makeOpenCodeRuntimeProbe<OpenCodeRuntime.OpenCodeRuntimeError>>
>;

function byOpenCodeRuntime<A, E, R, PE>(
  probed: Effect.Effect<ProbedOpenCode | undefined, PE>,
  paths: { readonly v1: Effect.Effect<A, E, R>; readonly v2: Effect.Effect<A, E, R> },
): Effect.Effect<A, E, R> {
  return probed.pipe(
    Effect.orElseSucceed(() => undefined),
    Effect.flatMap((result) => (result?.generation === "v2" ? paths.v2 : paths.v1)),
  );
}

// An unread catalog keeps what the registry found before rather than the machine catalog.
```

## packages/provider-opencode/src/server/driver.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-opencode/src/server/driver.ts:333–366](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-opencode/src/server/driver.ts#L333-L366) · SHA-256 `8a9c199de07fd1f5caa8171e246212cf7d22522a87bdfbd3805ae79749609710`

```typescript
      probed.pipe(
        Effect.map((result) => result.generation),
        Effect.option,
        Effect.flatMap((generation) =>
          Option.isNone(generation)
            ? Effect.succeed(noUpdate)
            : resolveProviderMaintenanceCapabilitiesEffect(openCodeUpdateFor(generation.value), {
                binaryPath: effectiveConfig.binaryPath,
                env: processEnv,
                npmCacheDir: pathService.join(host.paths.providerStatusCacheDir, "npm"),
              }),
        ),
        Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
        Effect.provideService(FileSystem.FileSystem, fileSystem),
        Effect.provideService(Path.Path, pathService),
      );
    const cachedMaintenance = yield* makeCachedProviderMaintenanceResolution(
      maintenanceFor(
        isLocalOpenCodeServerUrl(effectiveConfig.serverUrl)
          ? probeOpenCodeBinary(
              effectiveConfig.binaryPath,
              providerProbeEnvironment(processEnv),
            ).pipe(
              Effect.provideService(OpenCodeRuntime.OpenCodeRuntime, openCodeRuntime),
              Effect.catch(() => runtimeProbe.get),
            )
          : runtimeProbe.get,
      ),
    );
    const resolveMaintenance = (options?: { readonly fresh?: boolean }) =>
      !effectiveConfig.enabled
        ? Effect.succeed(noUpdate)
        : options?.fresh === true
          ? runtimeProbe.refresh.pipe(
```

## packages/provider-opencode/src/server/driver.ts · launch 3

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-opencode/src/server/driver.ts:386–419](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-opencode/src/server/driver.ts#L386-L419) · SHA-256 `fcf4dadcbbabfd55c4cf1909bce8dbf35519c41bb965289f367a3cfa0e1fb265`

```typescript
          }),
      ),
    );
    const openCode2Server = yield* OpenCode2Server.make({
      binaryPath: effectiveConfig.binaryPath,
      serverUrl: effectiveConfig.serverUrl,
      serverPassword: effectiveConfig.serverPassword,
      directory: host.paths.cwd,
      environment: processEnv,
    }).pipe(
      Effect.provideService(OpenCodeRuntime.OpenCodeRuntime, openCodeRuntime),
      Effect.provideService(
        OpenCode2Client.OpenCode2Client,
        yield* OpenCode2Client.make.pipe(Effect.provideService(HttpClient.HttpClient, httpClient)),
      ),
    );
    const orchestrationAdapter = selectOpenCodeRuntimeAdapter({
      probe: runtimeProbe,
      resolve: resolveRuntime,
      v1: openCodeV1Adapter,
      v2: yield* OpenCode2AdapterV2.make(instanceId).pipe(
        Effect.provideService(OpenCode2Server.OpenCode2Server, openCode2Server),
      ),
    });
    const catalogWatch = yield* makeOpenCode2CatalogWatch(processEnv);
    // An external server may not have the host's cwd; without a location it uses its own default.
    const machineDirectory = (connection: OpenCode2Server.OpenCode2Connection) =>
      connection.external ? undefined : host.paths.cwd;
    const followMachineCatalog = (connection: OpenCode2Server.OpenCode2Connection) =>
      catalogWatch.follow(
        connection.url,
        connection.events,
        loadOpenCode2DirectoryCatalog(connection.client, machineDirectory(connection)),
      );
```

## packages/provider-opencode/src/server/driver.ts · launch 4

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-opencode/src/server/driver.ts:544–592](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-opencode/src/server/driver.ts#L544-L592) · SHA-256 `a994f4859241e813f53c0c78572f866912f601e4db249766f0c866e5ad21a5ab`

```typescript
          }
          return workspace;
        }).pipe(Effect.scoped),
      );
    const serverOwner = yield* OpenCodeServerOwner.make({
      binaryPath: effectiveConfig.binaryPath,
      directory: host.paths.cwd,
      ...(effectiveConfig.serverPassword ? { serverPassword: effectiveConfig.serverPassword } : {}),
      environment: processEnv,
    });
    const textGeneration = selectOpenCodeRuntimeTextGeneration(
      resolveRuntime,
      yield* makeOpenCodeTextGeneration(effectiveConfig).pipe(
        Effect.provideService(OpenCodeServerOwner.OpenCodeServerOwner, serverOwner),
      ),
      yield* OpenCode2TextGeneration.make().pipe(
        Effect.provideService(OpenCode2Server.OpenCode2Server, openCode2Server),
      ),
    );

    const legacyUsageLimits = readOpenCodeGoUsageLimits({
      enabled: effectiveConfig.enabled,
      serverUrl: effectiveConfig.serverUrl,
      environment: processEnv,
    }).pipe(
      Effect.provideService(FileSystem.FileSystem, fileSystem),
      Effect.provideService(Path.Path, pathService),
      Effect.provideService(HttpClient.HttpClient, httpClient),
      Effect.provideService(Digest.Digest, digest),
    );
    let unsupportedUsageVersion: string | undefined;
    const checkUsageLimits = Effect.gen(function* () {
      if (!effectiveConfig.enabled) return yield* legacyUsageLimits;
      const runtime = yield* runtimeProbe.get;
      if (runtime.generation === "v1" || runtime.version === unsupportedUsageVersion)
        return yield* legacyUsageLimits;
      const limits = yield* openCode2Server.withConnection((connection) =>
        connection.usageLimits(machineDirectory(connection)),
      );
      if (limits === undefined) unsupportedUsageVersion = runtime.version;
      if (limits !== undefined && limits.unavailable?.reason !== "unsupported") return limits;
      // Without a Console workspace the server reports nothing, but a local Go key still has usage.
      const legacy = yield* legacyUsageLimits;
      return limits !== undefined && legacy.unavailable?.reason === "unsupported" ? limits : legacy;
    }).pipe(
      Effect.timeout("10 seconds"),
      Effect.catch(() =>
        Effect.map(DateTime.now, (now) => ({
          checkedAt: DateTime.formatIso(now),
```

## packages/provider-opencode/src/server/driver.ts · launch 5

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-opencode/src/server/driver.ts:684–747](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-opencode/src/server/driver.ts#L684-L747) · SHA-256 `a2af38eb3ef490d517255e383fd322d61ebcb3395083b70d297782d833ffdf99`

```typescript
            Effect.gen(function* () {
              const server = yield* openCodeRuntime.connectToOpenCodeServer({
                binaryPath: effectiveConfig.binaryPath,
                directory: cwd,
                serverUrl: effectiveConfig.serverUrl,
                ...(effectiveConfig.serverPassword
                  ? { serverPassword: effectiveConfig.serverPassword }
                  : {}),
                environment: processEnv,
              });
              const client = openCodeRuntime.createOpenCodeSdkClient({
                baseUrl: server.url,
                directory: cwd,
                ...(effectiveConfig.serverPassword
                  ? { serverPassword: effectiveConfig.serverPassword }
                  : {}),
              });
              return yield* loadWorkspaceInventory(client);
            }),
          )
        : serverOwner.withServer((server) =>
            loadWorkspaceInventory(
              openCodeRuntime.createOpenCodeSdkClient({
                baseUrl: server.url,
                directory: cwd,
                ...(server.serverPassword !== undefined
                  ? { serverPassword: server.serverPassword }
                  : {}),
              }),
            ),
          );

    const serverUrl = effectiveConfig.serverUrl.trim();
    const afterUpdate =
      serverUrl.length > 0
        ? replaceOutdatedService({
            binaryPath: effectiveConfig.binaryPath,
            serverUrl,
            environment: processEnv,
          }).pipe(
            Effect.ensuring(openCode2Server.forget),
            Effect.mapError(
              (cause) =>
                new ProviderDriverError({
                  driver: DRIVER_KIND,
                  instanceId,
                  detail: "Failed to replace the OpenCode service after an update.",
                  cause,
                }),
            ),
            Effect.provideService(AgentScope, agentScope),
            Effect.provideService(OpenCodeRuntime.OpenCodeRuntime, openCodeRuntime),
            Effect.provideService(FileSystem.FileSystem, fileSystem),
            Effect.provideService(Path.Path, pathService),
          )
        : Effect.void;

    const snapshotSettings = yield* makeProviderSnapshotSettingsSource(effectiveConfig);
    const snapshot = yield* makeManagedServerProvider<ProviderSnapshotSettings<OpenCodeSettings>>({
      resolveMaintenance,
      getSettings: snapshotSettings.getSettings,
      streamSettings: snapshotSettings.streamSettings,
      haveSettingsChanged: haveProviderSnapshotSettingsChanged,
      checkProviderOnSettingsChange: () => false,
```

## packages/provider-pi/src/server/adapter.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-pi/src/server/adapter.ts:74–107](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-pi/src/server/adapter.ts#L74-L107) · SHA-256 `496ce44ff1bd3340b2dfc92d59e1061d009915489000d4e8550a400efcc7b4dd`

```typescript
  type PiRpcError,
  type PiRpcRecord,
} from "./rpc.ts";
import {
  buildPiRpcLaunch,
  materializePiT3McpExtension,
  resolvePiLaunchArgs,
} from "./mcpInjection.ts";
import { PI_FILE_CHANGE_TOOLS, PI_T3_SERVICE_TIER_COMMAND } from "./mcpExtensionSource.ts";
import { PI_STANDARD_SERVICE_TIER } from "./modelCapabilities.ts";

export const PI_PROVIDER = ProviderDriverKind.make("pi");
const PI_DRIVER_KIND = PI_PROVIDER;
const DEFAULT_PI_SETTINGS = Schema.decodeSync(PiSettings)({});

// Inherit Pi's configured defaultProvider/defaultModel without calling set_model.
const PI_INHERIT_MODEL_SLUG = "default";

const STREAM_FLUSH_MS = 50;
const PI_REQUEST_TIMEOUT_MS = 15_000;
const PI_SUBAGENT_ASYNC_PREFIX = "PI_SUBAGENT_ASYNC_JSON:";
const decodePiJson = Schema.decodeUnknownOption(Schema.fromJsonString(Schema.Unknown));
const PI_SESSION_TIMEOUT_MS = 60_000;
const MAX_EXTENSION_STATUSES = 32;
const MAX_EXTENSION_STATUS_KEY_LENGTH = 256;
const MAX_EXTENSION_STATUS_TEXT_LENGTH = 4096;
const PI_UNSOLICITED_ACTIVITY_ERROR =
  "Pi started agent work outside an active T3 turn. The session was stopped to prevent invisible tool execution.";
const SETTLE_PROBE_MAX_ATTEMPTS = 3;
const SETTLE_PROBE_RETRY_DELAY = Duration.millis(100);

const PiProviderCapabilitiesV2 = {
  runtimePolicy: { enforcement: "client-boundary" },
  sessions: {
```

## packages/provider-pi/src/server/adapter.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-pi/src/server/adapter.ts:195–254](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-pi/src/server/adapter.ts#L195-L254) · SHA-256 `3bd97bf6917d48eca840f54a0c12f573179085d307671cc5cbdf7451aca3ebb7`

```typescript
    nativeItemIds: "strong",
    nativeRequestIds: "strong",
  },
} satisfies OrchestrationV2ProviderCapabilities;

export interface PiAdapterV2Options {
  readonly instanceId: ProviderInstanceId;
  readonly settings: PiSettings;
  readonly environment: NodeJS.ProcessEnv;
  readonly continuationRequests?: {
    readonly offer: (
      request: ProviderContinuationRequests.ProviderContinuationRequest,
    ) => Effect.Effect<void>;
  };
}

function contentText(content: unknown): string {
  if (!Array.isArray(content)) {
    return typeof content === "string" ? content : "";
  }
  return content
    .map((block) => {
      if (recordField(block, "type") === "text") return recordString(block, "text") ?? "";
      return "";
    })
    .join("");
}

const MAX_STRUCTURED_TOOL_OUTPUT_BYTES = 64 * 1024;

function isBoundedStructuredToolValue(value: unknown): boolean {
  let bytes = MAX_STRUCTURED_TOOL_OUTPUT_BYTES;
  let nodes = 4_096;
  const visit = (entry: unknown, depth: number): boolean => {
    if (depth > 32 || --nodes < 0 || bytes < 0) return false;
    if (Array.isArray(entry)) {
      bytes -= 2 + entry.length;
      return entry.every((item) => visit(item, depth + 1));
    }
    if (Predicate.isObject(entry)) {
      bytes -= 2;
      for (const key in entry) {
        if (!Object.hasOwn(entry, key)) continue;
        if (key.length > bytes) return false;
        bytes -= Buffer.byteLength(JSON.stringify(key), "utf8") + 2;
        if (!visit(entry[key], depth + 1)) return false;
      }
      return bytes >= 0;
    }
    if (typeof entry === "string" && entry.length > bytes) return false;
    bytes -= Buffer.byteLength(JSON.stringify(entry) ?? "null", "utf8");
    return bytes >= 0;
  };
  return visit(value, 0);
}

function piToolOutput(result: unknown, toolName: string): unknown {
  const rawContent = recordField(result, "content");
  const content = Array.isArray(rawContent)
    ? rawContent
```

## packages/provider-pi/src/server/adapter.ts · launch 3

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-pi/src/server/adapter.ts:540–599](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-pi/src/server/adapter.ts#L540-L599) · SHA-256 `6ff5859c0bb9625ad6ca124332b44b3cb907c1b74fd944ac8e6f368f87d88079`

```typescript
          ? input.initialNativeThreadId
          : undefined;
      const startConnection = Effect.fnUntraced(function* (sessionPath?: string) {
        const connectionScope = yield* Scope.fork(scope, "sequential");
        return yield* Effect.gen(function* () {
          const launch = buildPiRpcLaunch({
            launchArgs: resolvedLaunchArgs.args,
            // PortScanner.AGENT_THREAD_ENV, as a literal because this package cannot reach apps/server.
            environment: { ...options.environment, T3CODE_THREAD_ID: input.threadId },
            mcpSession,
            extensionPath,
            sessionPath,
            runtimeMode: input.runtimePolicy.runtimeMode,
          });
          const scopedLaunch = yield* agentScope.wrap({
            command: options.settings.binaryPath || "pi",
            args: launch.args,
            name: "pi",
            threadId: input.threadId,
            env: launch.env,
          });
          // Finalizers run in reverse order: reap detached work after terminating Pi.
          const scopeUnit = scopedLaunch.unit;
          const stopScope =
            scopeUnit === undefined
              ? Effect.void
              : yield* Effect.cached(agentScope.stop(scopeUnit));
          yield* Effect.addFinalizer(() => stopScope);
          const connection = yield* makePiRpcConnection({
            command: scopedLaunch.command,
            args: scopedLaunch.args,
            cwd,
            env: launch.env,
          });
          // Its tools carry T3CODE_THREAD_ID, so port discovery must scan while Pi runs.
          const trackAgent = host.trackAgent;
          if (trackAgent !== undefined) {
            yield* Effect.acquireRelease(Effect.sync(trackAgent), (release) =>
              Effect.sync(release),
            );
          }
          // Detached children can keep stdout open after Pi exits.
          if (scopeUnit !== undefined) {
            yield* connection.exited.pipe(
              Effect.matchEffect({ onFailure: () => stopScope, onSuccess: () => stopScope }),
              Effect.forkIn(connectionScope),
            );
          }
          return { connection, scope: connectionScope };
        }).pipe(
          Effect.provideService(Scope.Scope, connectionScope),
          Effect.onExit((exit) =>
            Exit.isFailure(exit) ? Scope.close(connectionScope, exit) : Effect.void,
          ),
        );
      });
      let started = yield* startConnection(initialSessionPath).pipe(
        Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
        Effect.mapError(
          (cause) =>
```

## packages/provider-pi/src/server/adapter.ts · launch 4

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-pi/src/server/adapter.ts:897–930](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-pi/src/server/adapter.ts#L897-L930) · SHA-256 `2a92d880943536056e4ad2c72a8da7e16a45a8c09414ea050584aa3e63ea1056`

```typescript
            PiRpcError: Effect.fn("PiAdapter.recoverSpawnSession")(function* (error: PiRpcError) {
              if (
                closed ||
                stopRequested ||
                unsolicitedActivityDetected ||
                (error.operation !== "read" && error.operation !== "write")
              )
                return yield* error;
              // Pi can exit on an unusable --session before RPC starts.
              // Finish failing its queue before retiring the readers.
              yield* Queue.fail(connection.events, error);
              yield* Scope.close(started.scope, Exit.void);
              yield* sessionEventPermit.withPermits(1)(cancelPendingPrompts(yield* DateTime.now));
              started = yield* startConnection().pipe(
                Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
              );
              connection = started.connection;
              if (closed || stopRequested) {
                yield* connection.terminate;
                return yield* error;
              }
              return yield* connection.request(record, timeoutMs);
            }),
          }),
          Effect.ensuring(
            Effect.gen(function* () {
              initialActivationPending = false;
              yield* Deferred.succeed(initialActivationDone, undefined);
            }),
          ),
        );
      });

      const nonNegativeInteger = (input: unknown, key: string): number | undefined => {
```

## packages/provider-pi/src/server/adapter.ts · launch 5

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-pi/src/server/adapter.ts:1417–1450](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-pi/src/server/adapter.ts#L1417-L1450) · SHA-256 `031e6ff6f7224baf67dc13d7b1b13299c2a38b3d6db588f068238d81891c69ba`

```typescript
        if (toolCallId === undefined) return;
        if (phase === "update" && (toolName === "bash" || toolName === "powershell")) {
          yield* emitCommandOutputDelta(turn, toolCallId, event["partialResult"]);
          return;
        }
        if (phase === "start") {
          turn.toolArgs.set(toolCallId, event["args"]);
        }
        const args = event["args"] ?? turn.toolArgs.get(toolCallId);
        const emittedAt = yield* DateTime.now;
        const startedAt = turn.toolStartedAt.get(toolCallId) ?? emittedAt;
        turn.toolStartedAt.set(toolCallId, startedAt);
        const completed = phase === "end";
        const isError = event["isError"] === true;
        const resultRecord = completed ? event["result"] : event["partialResult"];
        const outputText = contentText(recordField(resultRecord, "content"));
        const status = completed
          ? isError
            ? turn.interrupted
              ? "interrupted"
              : "failed"
            : "completed"
          : "running";
        const base = baseItemFields(turn, toolCallId, startedAt, emittedAt, parentToolCallId);
        yield* emitItemNode(
          turn,
          toolCallId,
          "tool_call",
          status,
          startedAt,
          completed ? emittedAt : null,
          parentToolCallId,
        );
        const shared = {
```

## packages/provider-pi/src/server/adapter.ts · launch 6

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-pi/src/server/adapter.ts:2966–3021](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-pi/src/server/adapter.ts#L2966-L3021) · SHA-256 `2a933cf6fc5f7639cb1216f02cdef73d8d0100fd627d8bc9171d16216bdfa5dc`

```typescript
        );
        const models = recordField(modelsData, "models");
        if (Array.isArray(models)) {
          for (const model of models) rememberModelContextWindow(model);
          discoveredModels = models;
        }
      });

      // CLI --fork uses Pi's own session format and sets the destination cwd. RPC
      // switch_session/clone alone would retain the source cwd.
      const forkSessionIntoCwd = Effect.fnUntraced(function* (
        sourceFile: string,
        boundary: PiForkBoundary,
        providerThreadCreatedAt: DateTime.Utc,
      ) {
        const forkLaunch = buildPiRpcLaunch({
          launchArgs: resolvedLaunchArgs.args,
          environment: options.environment,
          mcpSession: undefined,
          extensionPath: undefined,
          shortLived: true,
          disableExtensions: true,
          disableTools: true,
        });
        return yield* Effect.scoped(
          Effect.gen(function* () {
            const forkConnection = yield* makePiRpcConnection({
              command: options.settings.binaryPath || "pi",
              args: [...forkLaunch.args, "--fork", sourceFile],
              cwd,
              env: forkLaunch.env,
            });
            yield* Stream.fromQueue(forkConnection.events).pipe(
              Stream.runDrain,
              Effect.ignore,
              Effect.forkScoped,
            );
            const beforeEntry =
              boundary.type === "nothing"
                ? null
                : yield* piForkEntry(
                    boundary,
                    providerThreadCreatedAt,
                    forkConnection.request({ type: "get_entries" }),
                  );
            if (beforeEntry !== null) {
              const result = yield* forkConnection.request({
                type: "fork",
                entryId: beforeEntry,
              });
              if (recordField(result, "cancelled") === true) {
                return yield* protocolError("A Pi extension cancelled the session fork");
              }
            }
            const state = yield* forkConnection.request({ type: "get_state" });
            const file = recordString(state, "sessionFile");
```

## packages/provider-pi/src/server/adapter.ts · launch 7

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-pi/src/server/adapter.ts:3390–3423](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-pi/src/server/adapter.ts#L3390-L3423) · SHA-256 `0e2c555f369b8dba548bd095dc47c85dc2393462252416b27b1a5fe9fe09756f`

```typescript
        const serviceTier =
          requestedTier === undefined || requestedTier === PI_STANDARD_SERVICE_TIER
            ? null
            : requestedTier;
        if (serviceTier !== null || serviceTierMayBeSet) {
          serviceTierMayBeSet = true;
          const result = yield* request({
            type: "prompt",
            message: `/${PI_T3_SERVICE_TIER_COMMAND} ${serviceTier ?? ""}`.trimEnd(),
          });
          // Pi before 0.99 acknowledges a handled extension command without a disposition.
          const disposition = recordString(result, "disposition");
          if (disposition !== undefined && disposition !== "handled") {
            return yield* protocolError("T3 Code's Pi extension did not apply the service tier");
          }
          serviceTierMayBeSet = serviceTier !== null;
        }
      });

      const resolvePromptPayload = Effect.fnUntraced(function* (
        text: string,
        attachments: ReadonlyArray<ChatAttachment>,
      ) {
        const images: Array<{ type: "image"; data: string; mimeType: string }> = [];
        const message = yield* providerMessageTextWithAttachmentPaths({
          text,
          attachments,
          resolveAttachmentPath: host.resolveAttachmentPath,
          resolveExtractedTextPath: host.resolveExtractedTextPath,
        });
        for (const attachment of attachments) {
          const path = host.resolveAttachmentPath(attachment);
          if (path === null) continue;
          if (attachment.mimeType.startsWith("image/")) {
```

## packages/provider-pi/src/server/adapter.ts · launch 8

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-pi/src/server/adapter.ts:4948–4973](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-pi/src/server/adapter.ts#L4948-L4973) · SHA-256 `1c9c897f8679f2a7b50447cdb87b963d400e526e581261ed1fbed810307709b3`

```typescript
  defaultConfig: (): PiSettings => DEFAULT_PI_SETTINGS,
  create: Effect.fn("PiAdapterV2Driver.create")(
    function* (input: ProviderAdapterDriverCreateInput<PiSettings>) {
      const hostEnvironment = yield* HostProcess.Environment;
      const continuationRequests = yield* ProviderContinuationRequests.ProviderContinuationRequests;
      return yield* makePiAdapterV2({
        instanceId: input.instanceId,
        settings: { ...input.config, enabled: input.enabled },
        environment: yield* mergeProviderInstanceEnvironment(input.environment, hostEnvironment),
        continuationRequests,
      });
    },
    (effect, input) =>
      effect.pipe(
        Effect.mapError(
          (cause) =>
            new ProviderAdapterDriverCreateError({
              driver: PI_DRIVER_KIND,
              instanceId: input.instanceId,
              detail: "Failed to create Pi adapter.",
              cause,
            }),
        ),
      ),
  ),
};
```

## packages/provider-pi/src/server/driver.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-pi/src/server/driver.ts:41–74](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-pi/src/server/driver.ts#L41-L74) · SHA-256 `f986700874a5b25fec2f22432461ad72a38abb0362a1a813ae010a7f0267c611`

```typescript

const decodePiSettings = Schema.decodeSync(PiSettings);

const DRIVER_KIND = ProviderDriverKind.make("pi");
const UPDATE = makePackageManagedProviderMaintenanceResolver({
  provider: DRIVER_KIND,
  npmPackageName: "@earendil-works/pi-coding-agent",
  mise: { tool: "pi" },
  nativeUpdate: { args: ["update", "--self"] },
});

export type PiDriverEnv =
  | PiAdapterV2DriverEnv
  | ProviderHost.ProviderHost
  | ChildProcessSpawner.ChildProcessSpawner
  | FileSystem.FileSystem
  | HttpClient.HttpClient
  | ProviderLatestVersions.ProviderLatestVersions
  | Path.Path;

const withInstanceIdentity =
  (input: {
    readonly instanceId: ProviderInstance["instanceId"];
    readonly displayName: string | undefined;
    readonly accentColor: string | undefined;
    readonly continuationGroupKey: string;
  }) =>
  (snapshot: ServerProviderDraft): ServerProvider => ({
    ...snapshot,
    instanceId: input.instanceId,
    driver: DRIVER_KIND,
    ...(input.displayName ? { displayName: input.displayName } : {}),
    ...(input.accentColor ? { accentColor: input.accentColor } : {}),
    continuation: { groupKey: input.continuationGroupKey },
```

## packages/provider-pi/src/server/driver.ts · launch 2

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-pi/src/server/driver.ts:109–142](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-pi/src/server/driver.ts#L109-L142) · SHA-256 `c07e156afe6d187ca31d33e4a86e74f72f26c9a5fb28cb5d4597e0e75632f8c0`

```typescript
      displayName,
      accentColor,
      continuationGroupKey: continuationIdentity.continuationKey,
    });
    const effectiveConfig = { ...config, enabled } satisfies PiSettings;
    const resolveMaintenance = yield* makeCachedProviderMaintenanceResolution(
      resolveProviderMaintenanceCapabilitiesEffect(UPDATE, {
        binaryPath: effectiveConfig.binaryPath,
        env: processEnv,
        npmCacheDir: pathService.join(host.paths.providerStatusCacheDir, "npm"),
      }).pipe(
        Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
        Effect.provideService(FileSystem.FileSystem, fileSystem),
        Effect.provideService(Path.Path, pathService),
      ),
    );

    const orchestrationAdapter = yield* PiAdapterV2Driver.create({
      instanceId,
      displayName,
      accentColor,
      environment,
      enabled,
      config,
    }).pipe(
      Effect.mapError(
        (cause) =>
          new ProviderDriverError({
            driver: DRIVER_KIND,
            instanceId,
            detail: "Failed to build Pi orchestration adapter.",
            cause,
          }),
      ),
```

## packages/provider-pi/src/settings.ts · launch 1

Launch/SDK options source window; flags and environment remain unexpanded upstream expressions.

**When:** Selected provider, runtime policy and user launch settings govern this source branch.

[packages/provider-pi/src/settings.ts:20–41](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/provider-pi/src/settings.ts#L20-L41) · SHA-256 `c577b29ddba8766282bd8d96f9ad2944cb85a3bdd9c672735c633da589810758`

```typescript
        description: "Path to the Pi coding agent binary.",
        providerSettingsForm: { placeholder: "pi", clearWhenEmpty: "omit" },
      }),
    ),
    launchArgs: TrimmedString.pipe(
      Schema.withDecodingDefault(Effect.succeed("")),
      Schema.annotateKey({
        title: "Launch arguments",
        description: "Additional CLI arguments passed to pi --mode rpc on session start.",
        providerSettingsForm: { clearWhenEmpty: "omit" },
      }),
    ),
    customModels: Schema.Array(CustomModelSetting).pipe(
      Schema.withDecodingDefault(Effect.succeed([])),
      Schema.annotateKey({ providerSettingsForm: { hidden: true } }),
    ),
  },
  {
    order: ["binaryPath", "launchArgs"],
  },
);
export type PiSettings = typeof PiSettings.Type;
```

## Linux process scope: AgentScope.ts

systemd-run --user --scope and app-t3code-agents slice construction.

**When:** Linux with a usable user systemd manager; fallback and environment requirements remain in the source.

[packages/shared/src/AgentScope.ts:1–122](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/AgentScope.ts#L1-L122) · SHA-256 `e94b3df09369464018dccae38ef644754a74c768e6a12d924d0a68ed32946890`

```typescript
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";

export interface AgentScopeShape {
  readonly wrap: (input: {
    readonly command: string;
    readonly args: ReadonlyArray<string>;
    readonly name: string;
    readonly threadId?: string | undefined;
    readonly env?: NodeJS.ProcessEnv | undefined;
    /** Terminals may survive restarts; agents must remain eligible for orphan cleanup. */
    readonly survivesRestart?: boolean | undefined;
    /**
     * Keep a shared process running after a tool OOM when supported.
     * Falls back to ordinary scope behavior on older systemd.
     */
    readonly shared?: boolean | undefined;
  }) => Effect.Effect<AgentScopeCommand>;
  readonly oomKilled: (threadId: string) => Effect.Effect<boolean>;
  /**
   * Reaps processes left after the owning agent exits, including setsid
   * descendants outside its process group. Preserves systemd OOM diagnosis.
   */
  readonly stop: (unit: string) => Effect.Effect<void>;
  /**
   * SIGKILLs every process in the thread's own scope, which works even while
   * the kernel throttles them. Shared scopes serve other threads and are never
   * killed here. Succeeds with whether a scope was killed.
   */
  readonly kill: (threadId: string) => Effect.Effect<boolean>;
  /**
   * Forgets the thread's scope. The session manager calls it before it opens
   * a provider session, so a scope only answers for the session that launched
   * it, even when the next session runs without one (Cursor, OpenCode).
   */
  readonly clear: (threadId: string) => Effect.Effect<void>;
}

export interface AgentScopeCommand {
  readonly command: string;
  readonly args: ReadonlyArray<string>;
  /** The systemd scope the command runs in, for `stop`. */
  readonly unit?: string | undefined;
}

export const AgentScope = Context.Reference<AgentScopeShape>("@t3tools/shared/AgentScope", {
  defaultValue: () => ({
    wrap: ({ command, args }) => Effect.succeed({ command, args }),
    oomKilled: () => Effect.succeed(false),
    stop: () => Effect.void,
    kill: () => Effect.succeed(false),
    clear: () => Effect.void,
  }),
});

export const AgentScopeThreadId = Context.Reference<string | undefined>(
  "@t3tools/shared/AgentScope/ThreadId",
  { defaultValue: () => undefined },
);

export const AGENT_OOM_SCORE_ADJ = 800;

export const RAISE_OOM_SCORE_LINE = `{ echo ${AGENT_OOM_SCORE_ADJ} >/proc/self/oom_score_adj; } 2>/dev/null`;

const LAUNCH_SCRIPT = [RAISE_OOM_SCORE_LINE, 'exec "$@"'].join("\n");

// systemd-run needs XDG_RUNTIME_DIR to reach this user's manager.
const SCOPED_LAUNCH_SCRIPT = [
  RAISE_OOM_SCORE_LINE,
  ': "${XDG_RUNTIME_DIR:=$1}"',
  "export XDG_RUNTIME_DIR",
  "shift",
  'exec "$@"',
].join("\n");

export interface AgentSystemdScope {
  readonly systemdRun: string;
  readonly slice: string;
  readonly unit: string;
  readonly runtimeDir: string;
  readonly options: ReadonlyArray<string>;
}

const quoteShell = (value: string) => `'${value.replaceAll("'", `'\\''`)}'`;

/** An executable file for launchers that take a path, not a command line, such as Playwright. */
export function agentScopeLauncherScript(launch: AgentScopeCommand): string {
  const command = [launch.command, ...launch.args].map(quoteShell).join(" ");
  return `#!/bin/sh\nexec ${command} "$@"\n`;
}

/** Exec at every step preserves the agent PID, stdio, and signals; systemd-run places it and descendants in the scope. */
export function agentScopeCommand(input: {
  readonly command: string;
  readonly args: ReadonlyArray<string>;
  readonly scope?: AgentSystemdScope | undefined;
  readonly shell?: string | undefined;
}): AgentScopeCommand {
  const { command, args, scope, shell = "/bin/sh" } = input;
  if (scope === undefined) {
    return { command: shell, args: ["-c", LAUNCH_SCRIPT, "t3-agent", command, ...args] };
  }
  return {
    command: shell,
    args: [
      "-c",
      SCOPED_LAUNCH_SCRIPT,
      "t3-agent",
      scope.runtimeDir,
      scope.systemdRun,
      "--user",
      "--scope",
      "--quiet",
      `--slice=${scope.slice}`,
      `--unit=${scope.unit}`,
      ...scope.options,
      "--",
      command,
      ...args,
    ],
  };
}
```

## Linux process scope: agentScope.ts

systemd-run --user --scope and app-t3code-agents slice construction.

**When:** Linux with a usable user systemd manager; fallback and environment requirements remain in the source.

[apps/server/src/process/agentScope.ts:1–487](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/process/agentScope.ts#L1-L487) · SHA-256 `3eb7b083d7fe32071b55508b04166e76b063e94d0be580c376637bfa50b25055`

```typescript
// @effect-diagnostics nodeBuiltinImport:off -- unit names and RAM size come from the host.
import * as NodeCrypto from "node:crypto";
import * as NodeOS from "node:os";

import {
  AgentScope,
  agentScopeCommand,
  type AgentScopeShape,
  type AgentSystemdScope,
} from "@t3tools/shared/AgentScope";
import * as HostProcess from "@t3tools/shared/HostProcess";
import { resolveCommandPath } from "@t3tools/shared/shell";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Layer from "effect/Layer";
import * as Path from "effect/Path";
import * as Semaphore from "effect/Semaphore";

import * as ServerConfig from "../config.ts";
import * as ProcessRunner from "../processRunner.ts";
import * as ProviderProcesses from "./providerProcesses.ts";

const AGENT_SLICE = "app-t3code-agents.slice";
// Owns every agent slice and competes with the server's unit or scope under app.slice.
const AGENTS_PARENT_SLICE = "app-t3code.slice";
// Low weights yield CPU and disk to the server under contention, where the user manager
// has those controllers: current systemd delegates cpu, rarely io. TasksMax keeps agents
// below logind's 33% per-user task limit, leaving forks for the server.
const AGENTS_PARENT_PROPERTIES = ["CPUWeight=10", "IOWeight=10", "TasksMax=25%"];

export function ownedAgentSlice(stateDir: string): string {
  const hash = NodeCrypto.createHash("sha256").update(stateDir).digest("hex").slice(0, 12);
  return `app-t3code-agents-${hash}.slice`;
}

const GiB = 1024 ** 3;

/**
 * Agents leave about 6 GB free before throttling and 4 GB before an OOM kill (at
 * least half and three quarters of RAM go to agents) so the server and sshd keep
 * working. Without swap, MemoryHigh stalls every agent and never reaches the kill.
 */
function agentSliceMemoryLimits(totalBytes: number, hasSwap: boolean) {
  return {
    high: hasSwap ? Math.max(totalBytes - 6 * GiB, Math.floor(totalBytes / 2)) : "infinity",
    max: Math.max(totalBytes - 4 * GiB, Math.floor(totalBytes * 0.75)),
  };
}

export interface ScopeState {
  readonly loadState: string;
  readonly activeState: string;
  readonly result: string;
  readonly oomKills: number | undefined;
  readonly populated: boolean | undefined;
}

/** Pipes can close before systemd records oom-kill; stopping, empty or OOM-counted scopes remain pending. */
export function classifyScope(state: ScopeState): "oom-killed" | "gone" | "running" | "stopping" {
  if (state.result === "oom-kill") return "oom-killed";
  if (
    state.loadState !== "loaded" ||
    state.activeState === "inactive" ||
    state.activeState === "failed"
  ) {
    return "gone";
  }
  if (
    state.activeState === "deactivating" ||
    (state.oomKills ?? 0) > 0 ||
    state.populated === false
  ) {
    return "stopping";
  }
  return "running";
}

function parseKeyValues(text: string): Map<string, string> {
  const values = new Map<string, string>();
  for (const line of text.split("\n")) {
    const index = line.indexOf("=");
    if (index > 0) values.set(line.slice(0, index), line.slice(index + 1).trim());
  }
  return values;
}

function parseCgroupCounter(text: string, key: string): number | undefined {
  const match = new RegExp(`^${key} (\\d+)$`, "m").exec(text);
  return match === null ? undefined : Number(match[1]);
}

// systemd's default 90 s stop timeout would outlast our leftover-agent wait.
// Delegation lets rootless containers (Podman, kind) manage their own cgroups.
const SCOPE_OPTIONS = ["--property=TimeoutStopSec=10s", "--property=Delegate=yes"];
const STOPPING_POLL_INTERVAL = "100 millis";
const STOPPING_POLL_ATTEMPTS = 20;
const CLEAR_FAILED_INTERVAL = "1 second";
const CLEAR_FAILED_ATTEMPTS = 120;
const MAX_TRACKED_THREADS = 500;

export const make = Effect.gen(function* () {
  const platform = yield* HostProcess.Platform;
  if (platform !== "linux") return AgentScope.defaultValue();

  const runner = yield* ProcessRunner.ProcessRunner;
  const fileSystem = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const hostEnvironment = yield* HostProcess.Environment;
  const { stateDir } = yield* ServerConfig.ServerConfig;
  const { hasOtherLiveOwner } = yield* ProviderProcesses.ProviderProcesses;
  const ownedSlice = ownedAgentSlice(stateDir);
  const layerScope = yield* Effect.scope;

  const resolve = (command: string, env: NodeJS.ProcessEnv) =>
    resolveCommandPath(command, { env }).pipe(
      Effect.provideService(FileSystem.FileSystem, fileSystem),
      Effect.provideService(Path.Path, path),
      Effect.provideService(HostProcess.Platform, platform),
    );

  // Termux and similar hosts have no /bin/sh, only an `sh` on PATH.
  const shell = (yield* fileSystem.exists("/bin/sh").pipe(Effect.orElseSucceed(() => false)))
    ? "/bin/sh"
    : ((yield* resolve("sh", hostEnvironment)) ?? "/bin/sh");

  const run = (command: string, args: ReadonlyArray<string>) =>
    runner.run({ command, args, timeout: "5 seconds" }).pipe(Effect.option);

  const readCgroupFile = (controlGroup: string, file: string) =>
    fileSystem
      .readFileString(path.join("/sys/fs/cgroup", controlGroup, file))
      .pipe(Effect.orElseSucceed(() => ""));

  // Old agents keep their scopes when the server is killed, and the restarted
  // server resumes their sessions. Stop them first, so two copies of one
  // session never work in the same worktree.
  const stopLeftoverAgents = Effect.fn("agentScope.stopLeftoverAgents")(function* (
    systemctl: string,
  ) {
    if (hasOtherLiveOwner) return;
    const shown = yield* run(systemctl, [
      "--user",
      "show",
      ownedSlice,
      "--property=ActiveState,ControlGroup",
    ]);
    if (shown._tag === "None") return;
    const values = parseKeyValues(shown.value.stdout);
    if (values.get("ActiveState") !== "active") return;
    const controlGroup = values.get("ControlGroup") ?? "";
    const events = controlGroup ? yield* readCgroupFile(controlGroup, "cgroup.events") : "";
    if (parseCgroupCounter(events, "populated") === 0) return;
    yield* Effect.logWarning("Stopping agents left by a previous server", { slice: ownedSlice });
    const stopped = yield* runner
      .run({ command: systemctl, args: ["--user", "stop", ownedSlice], timeout: "30 seconds" })
      .pipe(Effect.option);
    if (stopped._tag === "None" || stopped.value.code !== 0) {
      yield* Effect.logWarning("Could not stop agents left by a previous server", {
        slice: ownedSlice,
        stderr: stopped._tag === "Some" ? stopped.value.stderr.trim() : undefined,
      });
    }
  });

  const systemd = yield* Effect.cached(
    Effect.gen(function* () {
      const runtimeDir = hostEnvironment.XDG_RUNTIME_DIR;
      if (runtimeDir === undefined || runtimeDir.length === 0) return undefined;
      const systemdRun = yield* resolve("systemd-run", hostEnvironment);
      const systemctl = yield* resolve("systemctl", hostEnvironment);
      if (systemdRun === null || systemctl === null) return undefined;
      yield* stopLeftoverAgents(systemctl);
      const probe = (options: ReadonlyArray<string>) =>
        run(systemdRun, [
          "--user",
          "--scope",
          "--quiet",
          "--collect",
          `--slice=${AGENT_SLICE}`,
          ...options,
          "--",
          "true",
        ]).pipe(Effect.map((result) => result._tag === "Some" && result.value.code === 0));
      // Scopes take OOMPolicy from systemd 253; older managers still get scopes.
      const supportsOomPolicy = yield* probe([...SCOPE_OPTIONS, "--property=OOMPolicy=stop"]);
      if (!supportsOomPolicy && !(yield* probe(SCOPE_OPTIONS))) {
        yield* Effect.logInfo("Agent scopes are off: no systemd user manager");
        return undefined;
      }
      const setProperties = Effect.fn("agentScope.setProperties")(function* (
        slice: string,
        properties: ReadonlyArray<string>,
      ) {
        const result = yield* run(systemctl, [
          "--user",
          "set-property",
          "--runtime",
          slice,
          ...properties,
        ]);
        if (result._tag === "Some" && result.value.code === 0) return true;
        yield* Effect.logWarning("Could not set resource limits on an agents slice", {
          slice,
          properties,
          stderr: result._tag === "Some" ? result.value.stderr.trim() : undefined,
        });
        return false;
      });
      // VMs and containers can resize RAM live, so each launch re-checks the total
      // the limits came from. A failed update is retried by the next launch.
      // An unreadable meminfo keeps the throttle, as before swap was checked.
      const readHasSwap = fileSystem.readFileString("/proc/meminfo").pipe(
        Effect.map((text) => /^SwapTotal:\s*0 kB$/m.exec(text) === null),
        Effect.orElseSucceed(() => true),
      );
      let appliedTotal: number | undefined;
      let appliedHasSwap: boolean | undefined;
      const memoryLimitsLock = yield* Semaphore.make(1);
      const applyMemoryLimits = memoryLimitsLock.withPermits(1)(
        Effect.gen(function* () {
          const total = NodeOS.totalmem();
          const hasSwap = yield* readHasSwap;
          if (total === appliedTotal && hasSwap === appliedHasSwap) return;
          const limits = agentSliceMemoryLimits(total, hasSwap);
          const applied = yield* setProperties(AGENT_SLICE, [
            `MemoryHigh=${limits.high}`,
            `MemoryMax=${limits.max}`,
          ]);
          if (!applied) return;
          if (appliedTotal !== undefined) {
            yield* Effect.logInfo("Agent memory limits follow a memory change", {
              slice: AGENT_SLICE,
              previousTotal: appliedTotal,
              total,
              ...limits,
            });
          }
          appliedTotal = total;
          appliedHasSwap = hasSwap;
        }),
      );
      yield* applyMemoryLimits;
      yield* setProperties(AGENTS_PARENT_SLICE, AGENTS_PARENT_PROPERTIES);
      yield* Effect.logInfo("Agent scopes are on", {
        slice: AGENT_SLICE,
        ...agentSliceMemoryLimits(NodeOS.totalmem(), yield* readHasSwap),
        oomPolicy: supportsOomPolicy,
      });
      return {
        systemdRun,
        systemctl,
        runtimeDir,
        supportsOomPolicy,
        applyMemoryLimits,
      };
    }),
  );

  // Layer acquisition is the startup barrier: recovery must not terminalize or
  // continue old runs while a previous server's providers can still execute.
  yield* systemd;

  // `shared` scopes serve other threads too: tracked only for OOM diagnosis on old systemd.
  const scopeByThread = new Map<string, { unit: string; oomKilled: boolean; shared: boolean }>();

  const readScope = Effect.fn("agentScope.readScope")(function* (systemctl: string, unit: string) {
    const shown = yield* run(systemctl, [
      "--user",
      "show",
      unit,
      "--property=LoadState,ActiveState,Result,ControlGroup",
    ]);
    if (shown._tag === "None" || shown.value.code !== 0) return undefined;
    const values = parseKeyValues(shown.value.stdout);
    const controlGroup = values.get("ControlGroup") ?? "";
    const memoryEvents = controlGroup ? yield* readCgroupFile(controlGroup, "memory.events") : "";
    const cgroupEvents = controlGroup ? yield* readCgroupFile(controlGroup, "cgroup.events") : "";
    const populated = parseCgroupCounter(cgroupEvents, "populated");
    return {
      loadState: values.get("LoadState") ?? "",
      activeState: values.get("ActiveState") ?? "",
      result: values.get("Result") ?? "",
      oomKills: parseCgroupCounter(memoryEvents, "oom_kill"),
      populated: populated === undefined ? undefined : populated === 1,
    } satisfies ScopeState;
  });

  const clearFailed = Effect.fn("agentScope.clearFailed")(function* (
    systemctl: string,
    unit: string,
  ) {
    for (let attempt = 0; attempt < CLEAR_FAILED_ATTEMPTS; attempt++) {
      const state = yield* readScope(systemctl, unit);
      if (state === undefined) return;
      if (state.activeState === "failed") {
        yield* run(systemctl, ["--user", "reset-failed", unit]);
        return;
      }
      if (state.activeState !== "deactivating") return;
      yield* Effect.sleep(CLEAR_FAILED_INTERVAL);
    }
  });

  const forget = (systemctl: string, unit: string) =>
    clearFailed(systemctl, unit).pipe(Effect.forkIn(layerScope), Effect.asVoid);

  const evictOldest = Effect.fn("agentScope.evictOldest")(function* (systemctl: string) {
    const oldest = scopeByThread.entries().next();
    if (oldest.done === true) return;
    const [threadId, tracked] = oldest.value;
    const state = yield* readScope(systemctl, tracked.unit);
    if (scopeByThread.get(threadId) !== tracked) return;
    scopeByThread.delete(threadId);
    const status = state === undefined ? "running" : classifyScope(state);
    if (status === "running" || status === "stopping") {
      scopeByThread.set(threadId, tracked);
      return;
    }
    yield* forget(systemctl, tracked.unit);
  });

  const track = Effect.fn("agentScope.track")(function* (
    systemctl: string,
    threadId: string,
    unit: string | undefined,
    shared = false,
  ) {
    const previous = scopeByThread.get(threadId);
    scopeByThread.delete(threadId);
    if (unit !== undefined) scopeByThread.set(threadId, { unit, oomKilled: false, shared });
    if (previous !== undefined) yield* forget(systemctl, previous.unit);
    if (scopeByThread.size > MAX_TRACKED_THREADS) yield* evictOldest(systemctl);
  });

  const oomKilled: AgentScopeShape["oomKilled"] = Effect.fn("agentScope.oomKilled")(
    function* (threadId) {
      const tracked = scopeByThread.get(threadId);
      if (tracked === undefined) return false;
      if (tracked.oomKilled) return true;
      const scope = yield* systemd;
      if (scope === undefined) return false;
      for (let attempt = 0; attempt < STOPPING_POLL_ATTEMPTS; attempt++) {
        const state = yield* readScope(scope.systemctl, tracked.unit);
        if (state === undefined) return false;
        const status = classifyScope(state);
        if (status === "running") return false;
        if (status === "stopping") {
          yield* Effect.sleep(STOPPING_POLL_INTERVAL);
          continue;
        }
        yield* forget(scope.systemctl, tracked.unit);
        if (status === "gone") return false;
        yield* Effect.logWarning("Agent scope was killed: out of memory", {
          threadId,
          unit: tracked.unit,
        });
        tracked.oomKilled = true;
        return true;
      }
      return false;
    },
  );

  const stop = Effect.fn("AgentScope.stop")(function* (unit: string) {
    if (!unit.startsWith("t3code-") || !unit.endsWith(".scope")) return;
    const scope = yield* systemd;
    if (scope === undefined) return;
    const state = yield* readScope(scope.systemctl, unit);
    if (
      state === undefined ||
      state.loadState !== "loaded" ||
      state.activeState !== "active" ||
      state.result === "oom-kill" ||
      state.populated === false
    )
      return;
    // The kernel counts OOM kills before signaling the victim. Let OOMPolicy
    // record the result before a manual stop can overwrite it; an unreadable
    // counter cannot rule out that race. Older managers need us to stop it.
    if (scope.supportsOomPolicy && (state.oomKills === undefined || state.oomKills > 0)) return;
    const stopped = yield* run(scope.systemctl, ["--user", "stop", "--no-block", unit]);
    if (stopped._tag === "None" || stopped.value.code !== 0) {
      yield* Effect.logWarning("Could not stop an exited agent's scope", {
        unit,
        exitCode: stopped._tag === "Some" ? stopped.value.code : undefined,
      });
    }
  });

  const kill: AgentScopeShape["kill"] = Effect.fn("AgentScope.kill")(function* (threadId) {
    const tracked = scopeByThread.get(threadId);
    if (tracked === undefined || tracked.shared) return false;
    const scope = yield* systemd;
    if (scope === undefined) return false;
    const shown = yield* run(scope.systemctl, [
      "--user",
      "show",
      tracked.unit,
      "--property=ActiveState,ControlGroup",
    ]);
    if (shown._tag === "None" || shown.value.code !== 0) return false;
    const values = parseKeyValues(shown.value.stdout);
    if (values.get("ActiveState") !== "active") return false;
    const controlGroup = values.get("ControlGroup") ?? "";
    // cgroup.kill (Linux 5.14+) kills the whole tree at once; systemd's kill is the fallback.
    const killedByCgroup =
      controlGroup.length > 0 &&
      (yield* fileSystem
        .writeFileString(path.join("/sys/fs/cgroup", controlGroup, "cgroup.kill"), "1")
        .pipe(
          Effect.as(true),
          Effect.orElseSucceed(() => false),
        ));
    if (killedByCgroup) return true;
    const killed = yield* run(scope.systemctl, [
      "--user",
      "kill",
      "--signal=SIGKILL",
      tracked.unit,
    ]);
    return killed._tag === "Some" && killed.value.code === 0;
  });

  const clear: AgentScopeShape["clear"] = Effect.fn("agentScope.clear")(function* (threadId) {
    if (!scopeByThread.has(threadId)) return;
    const scope = yield* systemd;
    if (scope !== undefined) yield* track(scope.systemctl, threadId, undefined);
  });

  return {
    wrap: Effect.fn("AgentScope.wrap")(function* ({
      command,
      args,
      name,
      threadId,
      env,
      survivesRestart,
      shared,
    }) {
      const resolved = yield* resolve(command, env ?? hostEnvironment);
      if (resolved === null) return { command, args };
      const scope = yield* systemd;
      if (scope === undefined) return agentScopeCommand({ command: resolved, args, shell });
      yield* scope.applyMemoryLimits;
      const unit = `t3code-${name}-${NodeCrypto.randomUUID().slice(0, 8)}.scope`;
      // A continuing shared scope cannot attribute a tool's OOM to one thread.
      // Clear the launch thread's previous scope instead.
      const continuing = shared === true && scope.supportsOomPolicy;
      const owned = threadId !== undefined && !continuing;
      if (threadId !== undefined)
        yield* track(scope.systemctl, threadId, owned ? unit : undefined, shared === true);
      const systemdScope: AgentSystemdScope = {
        systemdRun: scope.systemdRun,
        runtimeDir: scope.runtimeDir,
        slice: survivesRestart === true ? AGENT_SLICE : ownedSlice,
        unit,
        // Without an owning thread nothing reads the result, so let systemd
        // unload the unit even when it fails.
        options: [
          ...SCOPE_OPTIONS,
          ...(scope.supportsOomPolicy
            ? [`--property=OOMPolicy=${continuing ? "continue" : "stop"}`]
            : []),
          ...(owned ? [] : ["--collect"]),
        ],
      };
      // systemd-run does not search the caller's cwd, so anchor a relative path to it. Keep ".."
      // as spelled: collapsing it would skip a symlinked parent directory.
      const executable = path.isAbsolute(resolved)
        ? resolved
        : `${process.cwd()}${path.sep}${resolved}`;
      return {
        ...agentScopeCommand({ command: executable, args, scope: systemdScope, shell }),
        unit,
      };
    }),
    oomKilled,
    stop,
    kill,
    clear,
  } satisfies AgentScopeShape;
});

export const layer = Layer.effect(AgentScope, make).pipe(
  Layer.provide(ProcessRunner.layer),
  Layer.provideMerge(ProviderProcesses.layer),
);
```
