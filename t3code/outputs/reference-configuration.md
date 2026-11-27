# T3 Code Injection settings and modes

Release v0.1.14-nightly.20261127.5345, commit `4c72563d949f4aa022c7b10e5c2fea3464e17a9d`. Pinned public source evidence, not observed model delivery. Runtime settings and tool capabilities control activation. Templates retain upstream substitutions; no local values or private sessions are inputs.

## DEFAULT_BROWSER_VIEWPORT (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:308–308](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L308-L308) · SHA-256 `e662548e4fa6f85e687afec4ea336fc61be6a060491b1508b5a5c8bae8e34099`

```typescript
export const DEFAULT_BROWSER_VIEWPORT: PreviewViewportSetting = FILL_PREVIEW_VIEWPORT;
```

## DEFAULT_BROWSER_AUTO_SHOW_FLOATING_PREVIEW (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:309–314](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L309-L314) · SHA-256 `5d54f3881a11e4e8412239daa830099153b86f70f5ec688095bc0d9baf0f4312`

```typescript
export const DEFAULT_BROWSER_AUTO_SHOW_FLOATING_PREVIEW = true;
export {
  BROWSER_RECORDING_FRAME_RATES,
  BrowserRecordingFrameRate,
  DEFAULT_BROWSER_RECORDING_FRAME_RATE,
} from "./preview.ts";
```

## BrowserLinkTarget (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:315–315](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L315-L315) · SHA-256 `146cf5a252413de0bbd12c10114d1cb9f6ee3d413db5d490744f4f6ce5ef2625`

```typescript
export const BrowserLinkTarget = Schema.Literals(["system", "app"]);
```

## DEFAULT_BROWSER_LINK_TARGET (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:317–321](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L317-L321) · SHA-256 `b5e70cf35209ad2ee2876cb77ce866b0b25771ee74b8fa9316d12efabbed70a9`

```typescript
export const DEFAULT_BROWSER_LINK_TARGET: BrowserLinkTarget = "system";
/**
 * Where a plain click opens a subagent, a side chat or a linked environment's thread: beside the
 * thread you are in, or in its place. A modified click opens it in the other one.
 */
```

## DEFAULT_SIDE_THREAD_OPEN_TARGET (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:324–328](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L324-L328) · SHA-256 `82dd258caabdc0d6b27e43a0105ec77db1d3de74407aff01c44f75095b95ed24`

```typescript
const DEFAULT_SIDE_THREAD_OPEN_TARGET: SideThreadOpenTarget = "panel";
/**
 * What the address bar searches with when the input is not an address.
 * "custom" uses `browserCustomSearchUrl`, a template with `%s` for the query.
 */
```

## BrowserSearchEngine (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:329–337](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L329-L337) · SHA-256 `8d51283d470bee57321356a27b8016f77d31cd6da748df7b25a0cc53e12024a0`

```typescript
export const BrowserSearchEngine = Schema.Literals([
  "duckduckgo",
  "google",
  "bing",
  "brave",
  "kagi",
  "ecosia",
  "custom",
]);
```

## DEFAULT_BROWSER_SEARCH_ENGINE (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:339–339](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L339-L339) · SHA-256 `3d44b304b165fdb1391741149a451a1c25ff70bc6a3747d29e4a033678795a01`

```typescript
export const DEFAULT_BROWSER_SEARCH_ENGINE: BrowserSearchEngine = "duckduckgo";
```

## BROWSER_CUSTOM_SEARCH_URL_MAX_LENGTH (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:340–340](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L340-L340) · SHA-256 `3e134aff5ddad67e8e310991ba72f3e1333254dae625c650cb95fb67663211c2`

```typescript
export const BROWSER_CUSTOM_SEARCH_URL_MAX_LENGTH = 2048;
```

## BrowserCustomSearchUrl (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:341–344](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L341-L344) · SHA-256 `ca8b6f6419116daa7efea2491b86884aaf1b21797f0bc2bcf1387aa9ae032896`

```typescript
export const BrowserCustomSearchUrl = Schema.String.check(
  Schema.isMaxLength(BROWSER_CUSTOM_SEARCH_URL_MAX_LENGTH),
);

```

## ToolCallVisibility (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:363–363](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L363-L363) · SHA-256 `baf72153ddff244caf428130fc4f67cad78dbadb48ec1060b93a370fe9795e84`

```typescript
export const ToolCallVisibility = Schema.Literals(["showAll", "hideSuccessful", "hideAll", "zen"]);
```

## VoiceMicrophoneEntry (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:390–393](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L390-L393) · SHA-256 `6b32b7e9d3054fa4665cd8c76d6cfc450b77e7f239e963c500d8190fcf34888e`

```typescript
export const VoiceMicrophoneEntry = Schema.Union([
  Schema.Struct({ kind: Schema.Literal("default") }),
  Schema.Struct({ kind: Schema.Literal("device"), deviceId: Schema.String, label: Schema.String }),
]);
```

## ClientSettingsSchema (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:416–620](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L416-L620) · SHA-256 `af2b42d3023bcb61aede6fb47884397d1a284125bccd42362f78299bbbcd065f`

```typescript
export const ClientSettingsSchema = Schema.Struct({
  notificationMode: NotificationMode.pipe(
    Schema.withDecodingDefault(Effect.succeed("off" as const)),
  ),
  inAppNotificationsEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  diffColorScheme: DiffColorScheme.pipe(
    Schema.withDecodingDefault(Effect.succeed("red-green" as const)),
  ),
  chatWidth: ChatWidth.pipe(Schema.withDecodingDefault(Effect.succeed("comfortable" as const))),
  htmlPreviewWidth: HtmlPreviewWidth.pipe(
    Schema.withDecodingDefault(Effect.succeed("chat" as const)),
  ),
  effortDisplay: EffortDisplay.pipe(Schema.withDecodingDefault(Effect.succeed("label" as const))),
  loadBalancingEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  loadBalancingWeights: LoadBalancingWeights.pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  appearanceContrast: AppearanceContrast.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_APPEARANCE_CONTRAST)),
  ),
  // Zero avoids per-frame layout work from width/height transitions.
  panelAnimationDurationMs: PanelAnimationDurationMs.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_PANEL_ANIMATION_DURATION_MS)),
  ),
  browserDefaultViewport: PreviewViewportSetting.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_BROWSER_VIEWPORT)),
  ),
  browserDefaultZoomFactor: PreviewZoomFactor.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_PREVIEW_ZOOM_FACTOR)),
  ),
  browserDefaultAppearance: PreviewAppearancePreference.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_PREVIEW_APPEARANCE)),
  ),
  browserRecordingFrameRate: BrowserRecordingFrameRate.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_BROWSER_RECORDING_FRAME_RATE)),
  ),
  browserRecordingShowKeyPresses: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  browserRecordingShowMousePresses: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),

  browserLinkTarget: BrowserLinkTarget.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_BROWSER_LINK_TARGET)),
  ),

  browserSearchEngine: BrowserSearchEngine.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_BROWSER_SEARCH_ENGINE)),
  ),

  // Kept when the engine is switched away from "custom" so switching back restores it.
  browserCustomSearchUrl: BrowserCustomSearchUrl.pipe(
    Schema.withDecodingDefault(Effect.succeed("")),
  ),

  browserAutoShowFloatingPreview: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_BROWSER_AUTO_SHOW_FLOATING_PREVIEW)),
  ),

  browserProfiles: Schema.Array(BrowserProfile).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),

  browserDefaultProfileId: BrowserProfileId.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_BROWSER_PROFILE_ID)),
  ),

  confirmQuit: QuitConfirmationModeSetting.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_QUIT_CONFIRMATION_MODE)),
  ),
  confirmThreadArchive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  confirmTerminalClose: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  confirmThreadDelete: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  confirmThreadUnpin: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  diffFilesCollapsed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  diffIgnoreWhitespace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  diffLayout: DiffLayout.pipe(Schema.withDecodingDefault(Effect.succeed(DEFAULT_DIFF_LAYOUT))),
  environmentIdentificationMode: EnvironmentIdentificationMode.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_ENVIRONMENT_IDENTIFICATION_MODE)),
  ),
  glassOpacity: GlassOpacity.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_GLASS_OPACITY)),
  ),
  fontSizeInterface: InterfaceFontSize.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_INTERFACE_FONT_SIZE)),
  ),
  fontSizePrompt: PromptFontSize.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_PROMPT_FONT_SIZE)),
  ),
  fontSizeCode: CodeFontSize.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_CODE_FONT_SIZE)),
  ),
  fontSizeTerminal: TerminalFontSize.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_TERMINAL_FONT_SIZE)),
  ),
  fontFamilyCode: FontFamilyPreference.pipe(Schema.withDecodingDefault(Effect.succeed(""))),
  fontFamilyComposer: FontFamilyPreference.pipe(Schema.withDecodingDefault(Effect.succeed(""))),
  fontFamilySans: FontFamilyPreference.pipe(Schema.withDecodingDefault(Effect.succeed(""))),
  fontFamilyTerminal: FontFamilyPreference.pipe(Schema.withDecodingDefault(Effect.succeed(""))),

  fontSmoothing: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  // Older installs also decode to null; onboarding must additionally require an empty workspace.
  onboardingCompletedAt: Schema.NullOr(Schema.String).pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
  persistComposerContextStrip: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),

  favorites: ModelFavorites.pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  providerModelPreferences: ProviderModelPreferences.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),
  pullRequestMergeMethodOverrides: Schema.Record(
    TrimmedNonEmptyString,
    PullRequestMergeMethod,
  ).pipe(Schema.withDecodingDefault(Effect.succeed({}))),

  pullRequestLinksOpenInApp: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),

  composerRichTextEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  sendShortcut: Schema.Literals(["enter", "mod-enter-multiline", "mod-enter"]).pipe(
    Schema.withDecodingDefault(Effect.succeed("enter")),
  ),
  followUpBehavior: Schema.Literals(["queue", "steer"]).pipe(
    Schema.withDecodingDefault(Effect.succeed("steer")),
  ),
  sideThreadOpenTarget: SideThreadOpenTarget.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_SIDE_THREAD_OPEN_TARGET)),
  ),
  proactivePanelsEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  showSkillsInSlashMenu: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  boringSidebarEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  boringSidebarMultilineRows: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  toolCallVisibility: ToolCallVisibility.pipe(
    Schema.withDecodingDefault(Effect.succeed("showAll" as const)),
  ),
  screenReaderAnnouncements: ScreenReaderAnnouncements.pipe(
    Schema.withDecodingDefault(Effect.succeed("status" as const)),
  ),
  screenReaderWindowTitle: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  // Retired Labs toggle. Still read as the default for the Usage item in threadDetailsItems.
  threadDetailsUsageEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  // Sparse show/hide overrides for thread details card items. Missing ids use the client's
  // default, so new items appear for everyone and unknown ids survive a downgrade.
  threadDetailsItems: Schema.Record(Schema.String, Schema.Boolean).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),
  sidebarWorkingShelfEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  sidebarProjectGroupingMode: SidebarProjectGroupingMode.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_SIDEBAR_PROJECT_GROUPING_MODE)),
  ),
  sidebarProjectGroupingOverrides: Schema.Record(
    TrimmedNonEmptyString,
    SidebarProjectGroupingMode,
  ).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  sidebarProjectSortOrder: SidebarProjectSortOrder.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_SIDEBAR_PROJECT_SORT_ORDER)),
  ),
  sidebarThreadSortOrder: SidebarThreadSortOrder.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_SIDEBAR_THREAD_SORT_ORDER)),
  ),
  timestampFormat: TimestampFormat.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_TIMESTAMP_FORMAT)),
  ),
  // Superseded by voiceMicrophones; read only to seed an empty order.
  voiceMicrophone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(""))),
  // Device-local microphone order. Recording uses the first connected entry.
  voiceMicrophones: Schema.Array(VoiceMicrophoneEntry).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  voiceShortcutMode: VoiceShortcutMode.pipe(Schema.withDecodingDefault(Effect.succeed("auto"))),
  speechLanguage: SpeechLanguage.pipe(Schema.withDecodingDefault(Effect.succeed("auto"))),
  speechTranslateToEnglish: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  speechCustomWords: SpeechCustomWords.pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  speechSilenceFiltering: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  speechStreaming: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  speechRemoveFillerWords: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  speechPostProcessingPrompt: SpeechPostProcessingPromptSettings.pipe(
    Schema.withDecodingDefault(
      Effect.succeed({ mode: "default" as const, customInstructions: "" }),
    ),
  ),
  speechCorrectionWord: SpeechCorrectionCue.pipe(Schema.withDecodingDefault(Effect.succeed(""))),
  // A locale code or "system". Open string so new locales and downgrades need no migration.
  language: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed("en"))),
  snapShotEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  snapShotIncludeAccessibility: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ),
  snapShotShortcut: SnapShotShortcut.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_SNAP_SHOT_SHORTCUT)),
  ),
  snapShotPlaySound: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  snapShotSound: SnapShotSound.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_SNAP_SHOT_SOUND)),
  ),
  snapShotFlash: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  snapShotAnimations: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  wordWrap: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  // Opt-in TeX typesetting in rendered Markdown. Off keeps math parsing and
  // KaTeX out of the render path entirely.
  mathRenderingEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
});
```

## IDLE_COMPACTION_MODES (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:787–791](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L787-L791) · SHA-256 `702994c39065697d60260bf50d1b7117a829e25236197e96744952b0c67e3771`

```typescript
export const IDLE_COMPACTION_MODES = [
  { value: "onReturn", label: "When you return" },
  { value: "beforeCacheExpires", label: "Before the cache expires (beta)" },
  { value: "off", label: "Never" },
] as const;
```

## ANTIGRAVITY_AUTH_METHODS (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:878–883](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L878-L883) · SHA-256 `74fd707b215baf49f3e5ee8c44538d1ab49ea1ee4ac4cc792c8dbafe9322813b`

```typescript
export const ANTIGRAVITY_AUTH_METHODS = [
  { value: "oauth-personal", label: "Google account" },
  { value: "oauth-business", label: "Gemini Enterprise" },
  { value: "gemini-api-key", label: "Gemini API key" },
  { value: "agent-platform", label: "Agent Platform (Vertex AI)" },
] as const satisfies ReadonlyArray<ProviderSettingsFormOption>;
```

## AntigravityAuthMethod (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:884–886](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L884-L886) · SHA-256 `83282c629255d182143ebba86132a36c7a7e2b3bc43ef31dac39b32abdaaa8cc`

```typescript
export const AntigravityAuthMethod = Schema.Literals(
  ANTIGRAVITY_AUTH_METHODS.map((method) => method.value),
);
```

## antigravityGcpFieldVisibility (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:888–892](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L888-L892) · SHA-256 `3cefae13adbf93a68a1ddc17e8284a5da78b6763fa4ee26dd2be5d8f6bd5c734`

```typescript
const antigravityGcpFieldVisibility = {
  field: "authMethod",
  values: ["oauth-business", "agent-platform"],
} satisfies ProviderSettingsFormAnnotation["visibleWhen"];

```

## AntigravitySettings (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:893–965](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L893-L965) · SHA-256 `46c524272b91ec5fec53275b5282ba6870a5cffe48abe3186c835cf458497140`

```typescript
export const AntigravitySettings = makeProviderSettingsSchema(
  {
    enabled: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
      Schema.annotateKey({ providerSettingsForm: { hidden: true } }),
    ),
    authMethod: AntigravityAuthMethod.pipe(
      Schema.withDecodingDefault(Effect.succeed("oauth-personal" as const)),
      Schema.annotateKey({
        title: "Sign-in method",
        description:
          "Google account and Gemini Enterprise use your existing plan. Gemini API key and Agent Platform charge per use to your key or Google Cloud project.",
        providerSettingsForm: {
          control: "select",
          options: ANTIGRAVITY_AUTH_METHODS,
          clearWhenEmpty: "omit",
        },
      }),
    ),
    apiKey: SettingsSecretValue.pipe(
      secretSetting,
      Schema.withDecodingDefault(Effect.succeed("")),
      Schema.annotateKey({
        title: "API key",
        description: "Gemini or Vertex AI express key. Stored separately on the host.",
        providerSettingsForm: {
          control: "password",
          placeholder: "Optional",
          clearWhenEmpty: "omit",
          visibleWhen: { field: "authMethod", values: ["gemini-api-key", "agent-platform"] },
        },
      }),
    ),
    gcpProject: TrimmedString.pipe(
      Schema.withDecodingDefault(Effect.succeed("")),
      Schema.annotateKey({
        title: "GCP project",
        description:
          "Required for Gemini Enterprise. Agent Platform uses it when no API key is set.",
        providerSettingsForm: {
          placeholder: "my-project-id",
          clearWhenEmpty: "omit",
          visibleWhen: antigravityGcpFieldVisibility,
        },
      }),
    ),
    gcpLocation: TrimmedString.pipe(
      Schema.withDecodingDefault(Effect.succeed("")),
      Schema.annotateKey({
        title: "GCP location",
        description: "Region for Gemini Enterprise or Agent Platform.",
        providerSettingsForm: {
          placeholder: "us-central1",
          clearWhenEmpty: "omit",
          visibleWhen: antigravityGcpFieldVisibility,
        },
      }),
    ),
    binaryPath: TrimmedString.pipe(
      Schema.withDecodingDefault(Effect.succeed("")),
      Schema.annotateKey({
        title: "Binary path",
        description: "Custom ACP executable. Leave empty to select automatically.",
        providerSettingsForm: { placeholder: "Automatic", clearWhenEmpty: "persist" },
      }),
    ),
    customModels: Schema.Array(CustomModelSetting).pipe(
      Schema.withDecodingDefault(Effect.succeed([])),
      Schema.annotateKey({ providerSettingsForm: { hidden: true } }),
    ),
  },
  { order: ["authMethod", "apiKey", "gcpProject", "gcpLocation", "binaryPath"] },
);
```

## PROJECT_SCOPED_SERVER_SETTING_KEYS (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:1211–1239](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1211-L1239) · SHA-256 `61f0c5e3835d8e9834d5c9b9ca23335739c193f52f0caf68c78b114ace769fd7`

```typescript
export const PROJECT_SCOPED_SERVER_SETTING_KEYS = [
  "worktreeCleanup",
  "defaultModelSelection",
  "defaultRuntimeMode",
  "defaultThreadEnvMode",
  "newWorktreesStartFromOrigin",
  "worktreeSubmodules",
  "defaultAutoPull",
  "defaultProjectScripts",
  "enableAgentBrowserAccess",
  "enableAgentDeviceAccess",
  "textGenerationModelSelection",
  "threadTitleInstructions",
  "sourceControlWriterModelSelection",
  "reviewGuideModelSelection",
  "reviewGuideInstructions",
  "sourceControlWritingStyle",
  "removeAgentCreditsOnMerge",
  "branchNamingMode",
  "branchNamePrefix",
  "branchNameInstructions",
  "pullRequestMergeMethod",
  "sidebarAutoSettleOnMerge",
  "sidebarAutoSettleAfterDays",
  "sidebarAutoSettleKeepPullRequests",
  "continueThreadsAfterServerUpdate",
  "responseStreamingMode",
  "speechProjectCustomWords",
] as const;
```

## ProjectSettingsOverrides (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:1249–1280](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1249-L1280) · SHA-256 `37514bc35c0ab93516042f4eacdebb48caa477b07d545c03d73f1f0945a931b6`

```typescript
export const ProjectSettingsOverrides = Schema.Struct({
  worktreeCleanup: Schema.optionalKey(WorktreeCleanup),
  defaultModelSelection: Schema.optionalKey(Schema.NullOr(ModelSelection)),
  defaultRuntimeMode: Schema.optionalKey(RuntimeMode),
  defaultThreadEnvMode: Schema.optionalKey(ThreadEnvMode),
  newWorktreesStartFromOrigin: Schema.optionalKey(Schema.Boolean),
  worktreeSubmodules: ForwardCompatibleOptional(WorktreeSubmodules),
  defaultAutoPull: Schema.optionalKey(Schema.Boolean),
  defaultProjectScripts: Schema.optionalKey(Schema.Array(ProjectScript)),
  enableAgentBrowserAccess: Schema.optionalKey(Schema.Boolean),
  enableAgentDeviceAccess: Schema.optionalKey(Schema.Boolean),
  textGenerationModelSelection: Schema.optionalKey(ModelSelection),
  threadTitleInstructions: Schema.optionalKey(TrimmedString),
  sourceControlWriterModelSelection: Schema.optionalKey(Schema.NullOr(ModelSelection)),
  reviewGuideModelSelection: Schema.optionalKey(Schema.NullOr(ModelSelection)),
  reviewGuideInstructions: Schema.optionalKey(TrimmedString),
  sourceControlWritingStyle: Schema.optionalKey(SourceControlWritingStyleSetting),
  removeAgentCreditsOnMerge: Schema.optionalKey(Schema.Boolean),
  branchNamingMode: Schema.optionalKey(BranchNamingMode),
  branchNamePrefix: Schema.optionalKey(TrimmedString),
  branchNameInstructions: Schema.optionalKey(TrimmedString),
  pullRequestMergeMethod: Schema.optionalKey(Schema.NullOr(PullRequestMergeMethod)),
  sidebarAutoSettleOnMerge: Schema.optionalKey(Schema.Boolean),
  sidebarAutoSettleAfterDays: Schema.optionalKey(Schema.NullOr(SidebarAutoSettleAfterDays)),
  sidebarAutoSettleKeepPullRequests: Schema.optionalKey(Schema.Boolean),
  continueThreadsAfterServerUpdate: Schema.optionalKey(Schema.Boolean),
  responseStreamingMode: Schema.optionalKey(ResponseStreamingMode),
  speechProjectCustomWords: Schema.optionalKey(SpeechCustomWords),
  providerInstances: Schema.optionalKey(
    Schema.Record(ProviderInstanceId, ProjectProviderInstanceOverride),
  ),
} satisfies Record<ProjectScopedServerSettingKey | "providerInstances", unknown>);
```

## StorageCleanupReportEntry (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:1349–1359](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1349-L1359) · SHA-256 `6ca7f3010a70597b6bc7bf1f6f61a6bdbef8a648c94016c2ace59780bfa460ad`

```typescript
export const StorageCleanupReportEntry = Schema.Struct({
  kind: Schema.Literals(["worktree", "browser-artifacts", "logs"]),
  outcome: Schema.Literals(["removed", "kept", "failed"]),
  reason: Schema.String,
  path: Schema.NullOr(Schema.String),
  projectPath: Schema.NullOr(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  threadId: Schema.NullOr(ThreadId),
  threadTitle: Schema.NullOr(Schema.String),
  bytes: Schema.NullOr(Schema.Number).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  files: Schema.NullOr(Schema.Number).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
});
```

## StorageCleanupSettings (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:1372–1387](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1372-L1387) · SHA-256 `91bd81d54be8692368ca1ba46e272aa1bba910594147f4275a0ed2e9e808cd8f`

```typescript
export const StorageCleanupSettings = Schema.Struct({
  worktreeKeepWhen: WorktreeKeepWhen.pipe(
    Schema.withDecodingDefault(Effect.succeed("uncommitted-changes")),
  ),
  worktreeAfterDays: StorageRetentionDays.pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  worktreeSettledAfterDays: SettledWorktreeRetentionDays.pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
  worktreeOnMerge: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  worktreeOnDelete: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  worktreeUnchanged: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  browserArtifactsAfterDays: StorageRetentionDays.pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
  logsAfterDays: StorageRetentionDays.pipe(Schema.withDecodingDefault(Effect.succeed(null))),
});
```

## ServerSettings (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:1410–1661](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1410-L1661) · SHA-256 `8c0f933af85225eb316a9c035f3bb8da406d058a18771bb47d0ada910c5f6b44`

```typescript
export const ServerSettings = Schema.Struct({
  // Null means unmigrated; empty is authoritative and must not resurrect cleared preferences.
  favorites: Schema.NullOr(ModelFavorites).pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  providerModelPreferences: Schema.NullOr(ProviderModelPreferences).pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
  worktreeCleanup: WorktreeCleanup.pipe(Schema.withDecodingDefault(Effect.succeed(null))),
  storageCleanup: StorageCleanupSettings.pipe(
    Schema.withDecodingDefault(Effect.succeed(Schema.decodeSync(StorageCleanupSettings)({}))),
  ),

  worktreesDirectory: TrimmedString.pipe(Schema.withDecodingDefault(Effect.succeed(""))),
  /** macOS only, Labs beta: clone new worktrees from a cached checkout instead of writing every file. */
  fastWorktreeCheckout: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  /** Server-maintained history keeps old worktrees eligible for cleanup and review diffs. */
  previousWorktreesDirectories: Schema.Array(TrimmedString).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  responseStreamingMode: ResponseStreamingMode.pipe(
    Schema.withDecodingDefault(Effect.succeed("paragraph" as const)),
  ),
  agentFeedback: Schema.Struct({
    mode: AgentFeedbackMode.pipe(Schema.withDecodingDefaultKey(Effect.succeed("off" as const))),
  }).pipe(Schema.withDecodingDefault(Effect.succeed({ mode: "off" as const }))),
  enableProviderUpdateChecks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  continueThreadsAfterServerUpdate: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ),
  /** Holds an OS sleep inhibitor while any run is active; closing a laptop lid still sleeps it. */
  keepAwakeWhileAgentsWork: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  /** New T3 Connect device keys wait for approval from someone already trusted here. */
  requireConnectDeviceApproval: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),

  enableAgentBrowserAccess: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  /** Lets clients reach this machine's loopback ports over `/api/preview/tunnel`. */
  enablePreviewTunnel: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  cloudSpeechCredentials: CloudSpeechCredentials.pipe(
    Schema.withDecodingDefault(Effect.succeed({ openai: "", xai: "", openrouter: "" })),
  ),
  speechModelId: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed("handy-computer/parakeet-unified-en-0.6b-gguf")),
  ),
  speechAcceleration: SpeechAcceleration.pipe(Schema.withDecodingDefault(Effect.succeed("auto"))),
  speechModelUnloadTimeout: SpeechModelUnloadTimeout.pipe(
    Schema.withDecodingDefault(Effect.succeed("min_15")),
  ),
  // Vocabulary shared by everyone who dictates in a project; it lives with the project's environment.
  speechProjectCustomWords: SpeechCustomWords.pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  // Null follows textGenerationModelSelection; a selection pins transcript cleanup to its own model.
  speechPostProcessingModelSelection: Schema.NullOr(ModelSelection).pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
  projectAgentBrowserAccessOverrides: Schema.Record(ProjectId, Schema.Boolean).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),
  defaultAutoPull: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  defaultProjectScripts: Schema.Array(ProjectScript).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  projectScriptOverrides: Schema.Record(ProjectId, Schema.NullOr(Schema.Array(ProjectScript))).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),
  projectAutoPullOverrides: Schema.Record(ProjectId, Schema.Boolean).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),
  defaultModelSelection: Schema.NullOr(ModelSelection).pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
  fallbackModelSelection: Schema.NullOr(ModelSelection).pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
  defaultRuntimeMode: RuntimeMode.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_RUNTIME_MODE)),
  ),

  projectSettingsOverrides: Schema.Record(
    ProjectId,
    keepUnknownOverrideKeys(ProjectSettingsOverrides),
  ).pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  /** Fold once so restarts cannot undo later UI resets. */
  projectSettingsFolded: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),

  enableAgentDeviceAccess: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  /** Enabling the Device panel must not grant providers device control. */
  enableDeviceSupport: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  deviceOnboardingCompleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  deviceHosts: SshDeviceHostConfigs.pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  easDeviceHosts: EasDeviceHostConfigs.pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  simlockDeviceHosts: SimlockDeviceHostConfigs.pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  /** Alpha: Simlock device hosts. Off, the server ignores `simlockDeviceHosts`. */
  simlockDeviceHostsEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  sidebarAutoSettleAfterDays: Schema.NullOr(SidebarAutoSettleAfterDays).pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_SIDEBAR_AUTO_SETTLE_AFTER_DAYS)),
  ),
  compactIdleThreads: LegacyCompactIdleThreads.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  idleCompaction: Schema.optionalKey(IdleCompactionMode),
  snoozeLimitedThreads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  autoResumeLimitedThreads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  snoozePresets: SnoozePresetSettings.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_SNOOZE_PRESETS)),
  ),
  /** Clients hide threads with these tags while `hideTaggedThreads` is on. Bad entries drop alone, so a hand edit cannot reset settings. */
  hiddenThreadTags: Schema.Array(Schema.Unknown).pipe(
    Schema.decodeTo(
      Schema.Array(Schema.String),
      SchemaTransformation.transform<ReadonlyArray<string>, ReadonlyArray<unknown>>({
        decode: (values) => values.filter((value) => typeof value === "string"),
        encode: (values) => values,
      }),
    ),
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  hideTaggedThreads: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  /** Beta: guest links for this machine's threads. Off refuses new links and pauses existing ones. */
  guestSharingEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  /**
   * Beta: links to the user's other machines, both ways. Off refuses new links, calls over links
   * and tasks on another machine; tasks already running there finish.
   */
  linkedEnvironmentsEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  /** Beta: durable workflows from the workflows folder of the T3 home. Off runs none of them. */
  workflowsEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  /** Skipped top-level runs kept per workflow; older ones are deleted. */
  workflowSkippedRunsKept: WorkflowSkippedRunsKept.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_WORKFLOW_SKIPPED_RUNS_KEPT)),
  ),
  /** Beta: Claude and Codex predict the next prompt after completed turns. Codex follows a change at once; open Claude threads after they restart. */
  promptSuggestionsEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  sidebarAutoSettleKeepPullRequests: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ),
  sidebarAutoSettleOnMerge: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  backgroundActivity: BackgroundActivitySettings,

  automaticGitFetchInterval: Schema.DurationFromMillis.pipe(
    Schema.withDecodingDefault(
      Effect.succeed(Duration.toMillis(DEFAULT_AUTOMATIC_GIT_FETCH_INTERVAL)),
    ),
  ),
  providerHealthRefreshInterval: Schema.DurationFromMillis.pipe(
    Schema.withDecodingDefault(
      Effect.succeed(Duration.toMillis(DEFAULT_PROVIDER_HEALTH_REFRESH_INTERVAL)),
    ),
  ),
  backgroundActivityProfile: BackgroundActivityProfile.pipe(
    Schema.withDecodingDefault(Effect.succeed(DEFAULT_BACKGROUND_ACTIVITY_PROFILE)),
  ),
  defaultTheme: DefaultThemePreference.pipe(Schema.withDecodingDefault(Effect.succeed(""))),
  /** Distinguishes repeated sets of the same theme so clients apply each one. */
  defaultThemeSetAt: Schema.String.check(Schema.isMaxLength(64)).pipe(
    Schema.withDecodingDefault(Effect.succeed("")),
  ),
  defaultAppearance: DefaultAppearancePreference.pipe(
    Schema.withDecodingDefault(Effect.succeed("" as const)),
  ),
  defaultAppearanceSetAt: Schema.String.check(Schema.isMaxLength(64)).pipe(
    Schema.withDecodingDefault(Effect.succeed("")),
  ),
  environmentIcon: ForwardCompatibleNullable(EnvironmentMachineKind).pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
  /** Null inherits t3.json, then local; omit it on the wire for older clients requiring a literal. */
  defaultThreadEnvMode: OmittedWhenNull(ThreadEnvMode),
  newWorktreesStartFromOrigin: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ),
  /** Null inherits t3.json, then recursive; unknown values decode to null for older clients. */
  worktreeSubmodules: ForwardCompatibleNullable(WorktreeSubmodules).pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
  addProjectBaseDirectory: TrimmedString.pipe(Schema.withDecodingDefault(Effect.succeed(""))),
  /** Clones default to `<addProjectBaseDirectory>/<host>/<owner>/<repo>`, like ghq. */
  ghqCloneLayout: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  textGenerationModelSelection: ModelSelection.pipe(
    Schema.withDecodingDefault(
      Effect.succeed({
        instanceId: ProviderInstanceId.make("codex"),
        model: DEFAULT_TEXT_GENERATION_MODEL,
        options: [
          {
            id: "reasoningEffort",
            value: DEFAULT_TEXT_GENERATION_REASONING_EFFORT,
          },
        ],
      }),
    ),
  ),
  threadTitleInstructions: TrimmedString.pipe(Schema.withDecodingDefault(Effect.succeed(""))),
  branchNamingMode: BranchNamingMode.pipe(
    Schema.withDecodingDefault(Effect.succeed("static" as const)),
  ),
  branchNamePrefix: TrimmedString.pipe(Schema.withDecodingDefault(Effect.succeed("t3"))),
  branchNameInstructions: TrimmedString.pipe(Schema.withDecodingDefault(Effect.succeed(""))),
  removeAgentCreditsOnMerge: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  sourceControlWritingStyle: SourceControlWritingStyleSetting.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),
  sourceControlWriterModelSelection: Schema.NullOr(ModelSelection).pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
  reviewGuidesEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  reviewGuideModelSelection: Schema.NullOr(ModelSelection).pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
  reviewGuideInstructions: TrimmedString.pipe(Schema.withDecodingDefault(Effect.succeed(""))),

  pullRequestMergeMethod: Schema.NullOr(PullRequestMergeMethod).pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),

  // Schema.Unknown preserves unknown-driver configs across versions; see providerInstance.ts.
  providerInstances: Schema.Record(ProviderInstanceId, ProviderInstanceConfig).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),
  observability: ObservabilitySettings.pipe(Schema.withDecodingDefault(Effect.succeed({}))),
  sourceControlHosts: Schema.Record(Schema.String, SourceControlHostSettings).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),
  /** Hosts the add and publish project pickers offer, by kind. An unset host is off, except the default one. */
  offeredSourceControlProviders: Schema.Record(Schema.String, Schema.Boolean).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),
  // User-chosen ids preserve rows across edits; undecodable entries round-trip untouched.
  usageLimitSources: Schema.Record(UsageLimitSourceId, UsageLimitSourceConfig).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),
  textGenerators: Schema.Record(ProviderInstanceId, TextGeneratorConfig).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),
  secretProviders: Schema.Record(SecretProviderId, SecretProviderConfig).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),

  usageHistoryRetentionDays: UsageHistoryRetentionDays.pipe(
    Schema.withDecodingDefault(Effect.succeed(92)),
  ),

  usagePriceOverrides: Schema.Record(TrimmedNonEmptyString, UsageModelPriceOverride).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),

  usageModelAliases: Schema.Record(TrimmedNonEmptyString, TrimmedNonEmptyString).pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ),

  /** Sent by the Usage tab with each summary request to this environment; edit in settings.json. Invalid values are ignored. */
  usageModelFilter: ForwardCompatibleOptional(UsageModelFilter),
});
```

## DEFAULT_DISABLED_PROVIDER_DRIVERS (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:1675–1680](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1675-L1680) · SHA-256 `0e314fbadf9c9b976ece9ef5c83b8607f48facea3a93bbf72a61fadc3cff55ff`

```typescript
const DEFAULT_DISABLED_PROVIDER_DRIVERS: ReadonlySet<ProviderDriverKind> = new Set(
  ["cursor", "grok", "fx", "kiro", "muse", "pi", "opencode", "antigravity"].map((driver) =>
    ProviderDriverKind.make(driver),
  ),
);

```

## ServerSettingsPatch (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:1859–2052](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1859-L2052) · SHA-256 `179d75a7f8ae1068ee44b9210a4bdb1f0453eb0551ae1330eac2b1b8ad869d47`

```typescript
export const ServerSettingsPatch = Schema.Struct({
  setModelFavorites: Schema.optionalKey(
    Schema.Array(Schema.Struct({ ...ModelFavorite.fields, favorite: Schema.Boolean })),
  ),
  setModelsHidden: Schema.optionalKey(
    Schema.Array(Schema.Struct({ ...ModelFavorite.fields, hidden: Schema.Boolean })),
  ),
  setProviderModelOrder: Schema.optionalKey(
    Schema.Struct({ provider: ProviderInstanceId, modelOrder: Schema.Array(TrimmedString) }),
  ),
  favorites: Schema.optionalKey(ModelFavorites),
  providerModelPreferences: Schema.optionalKey(ProviderModelPreferences),
  // Applied under the settings service's write lock, only while still unset.
  migrateModelPreferences: Schema.optionalKey(
    Schema.Struct({
      favorites: Schema.optionalKey(ModelFavorites),
      providerModelPreferences: Schema.optionalKey(ProviderModelPreferences),
    }),
  ),
  worktreeCleanup: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.Struct({ mode: Schema.Literal("off") }),
        Schema.Struct({
          mode: Schema.Literal("custom"),
          rules: Schema.Struct({
            worktreeKeepWhen: Schema.optionalKey(WorktreeKeepWhen),
            worktreeAfterDays: Schema.optionalKey(StorageRetentionDays),
            worktreeSettledAfterDays: Schema.optionalKey(SettledWorktreeRetentionDays),
            worktreeOnMerge: Schema.optionalKey(Schema.Boolean),
            worktreeOnDelete: Schema.optionalKey(Schema.Boolean),
            worktreeUnchanged: Schema.optionalKey(Schema.Boolean),
          }),
        }),
      ]),
    ),
  ),
  storageCleanup: Schema.optionalKey(
    Schema.Struct({
      worktreeKeepWhen: Schema.optionalKey(WorktreeKeepWhen),
      worktreeAfterDays: Schema.optionalKey(StorageRetentionDays),
      worktreeSettledAfterDays: Schema.optionalKey(SettledWorktreeRetentionDays),
      worktreeOnMerge: Schema.optionalKey(Schema.Boolean),
      worktreeOnDelete: Schema.optionalKey(Schema.Boolean),
      worktreeUnchanged: Schema.optionalKey(Schema.Boolean),
      browserArtifactsAfterDays: Schema.optionalKey(StorageRetentionDays),
      logsAfterDays: Schema.optionalKey(StorageRetentionDays),
    }),
  ),
  worktreesDirectory: Schema.optionalKey(TrimmedString),
  fastWorktreeCheckout: Schema.optionalKey(Schema.Boolean),
  responseStreamingMode: Schema.optionalKey(ResponseStreamingMode),
  agentFeedback: Schema.optionalKey(Schema.Struct({ mode: AgentFeedbackMode })),
  enableProviderUpdateChecks: Schema.optionalKey(Schema.Boolean),
  continueThreadsAfterServerUpdate: Schema.optionalKey(Schema.Boolean),
  keepAwakeWhileAgentsWork: Schema.optionalKey(Schema.Boolean),
  requireConnectDeviceApproval: Schema.optionalKey(Schema.Boolean),
  enableAgentBrowserAccess: Schema.optionalKey(Schema.Boolean),
  enablePreviewTunnel: Schema.optionalKey(Schema.Boolean),
  cloudSpeechCredentials: Schema.optionalKey(
    Schema.Struct({
      openai: Schema.optionalKey(SettingsSecretValue),
      xai: Schema.optionalKey(SettingsSecretValue),
      openrouter: Schema.optionalKey(SettingsSecretValue),
    }),
  ),
  speechModelId: Schema.optionalKey(Schema.String),
  speechAcceleration: Schema.optionalKey(SpeechAcceleration),
  speechModelUnloadTimeout: Schema.optionalKey(SpeechModelUnloadTimeout),
  speechProjectCustomWords: Schema.optionalKey(SpeechCustomWords),
  speechPostProcessingModelSelection: Schema.optionalKey(Schema.NullOr(ModelSelection)),
  projectAgentBrowserAccessOverrides: Schema.optionalKey(
    Schema.Record(ProjectId, Schema.NullOr(Schema.Boolean)),
  ),
  defaultAutoPull: Schema.optionalKey(Schema.Boolean),
  defaultProjectScripts: Schema.optionalKey(Schema.Array(ProjectScript)),
  projectScriptOverrides: Schema.optionalKey(
    Schema.Record(ProjectId, Schema.NullOr(Schema.Array(ProjectScript))),
  ),
  projectAutoPullOverrides: Schema.optionalKey(
    Schema.Record(ProjectId, Schema.NullOr(Schema.Boolean)),
  ),
  defaultModelSelection: Schema.optionalKey(Schema.NullOr(ModelSelection)),
  defaultRuntimeMode: Schema.optionalKey(RuntimeMode),
  fallbackModelSelection: Schema.optionalKey(Schema.NullOr(ModelSelection)),
  /** Replaces each project's override set; null removes it. Omitted providerInstances retains its stored value. */
  projectSettingsOverrides: Schema.optionalKey(
    Schema.Record(
      ProjectId,
      Schema.NullOr(
        keepUnknownOverrideKeys(
          Schema.Struct({
            ...ProjectSettingsOverrides.fields,
            sourceControlWritingStyle: Schema.optionalKey(SourceControlWritingStyleSettings),
          }),
        ),
      ),
    ),
  ),
  enableAgentDeviceAccess: Schema.optionalKey(Schema.Boolean),
  enableDeviceSupport: Schema.optionalKey(Schema.Boolean),
  deviceOnboardingCompleted: Schema.optionalKey(Schema.Boolean),
  deviceHosts: Schema.optionalKey(SshDeviceHostConfigs),
  easDeviceHosts: Schema.optionalKey(EasDeviceHostConfigs),
  simlockDeviceHosts: Schema.optionalKey(SimlockDeviceHostConfigs),
  simlockDeviceHostsEnabled: Schema.optionalKey(Schema.Boolean),
  sidebarAutoSettleAfterDays: Schema.optionalKey(Schema.NullOr(SidebarAutoSettleAfterDays)),
  compactIdleThreads: Schema.optionalKey(LegacyCompactIdleThreads),
  idleCompaction: Schema.optionalKey(IdleCompactionMode),
  sidebarAutoSettleKeepPullRequests: Schema.optionalKey(Schema.Boolean),
  sidebarAutoSettleOnMerge: Schema.optionalKey(Schema.Boolean),
  autoResumeLimitedThreads: Schema.optionalKey(Schema.Boolean),
  snoozeLimitedThreads: Schema.optionalKey(Schema.Boolean),
  snoozePresets: Schema.optionalKey(SnoozePresetSettings),
  hiddenThreadTags: Schema.optionalKey(Schema.Array(Schema.String)),
  hideTaggedThreads: Schema.optionalKey(Schema.Boolean),
  guestSharingEnabled: Schema.optionalKey(Schema.Boolean),
  linkedEnvironmentsEnabled: Schema.optionalKey(Schema.Boolean),
  workflowsEnabled: Schema.optionalKey(Schema.Boolean),
  workflowSkippedRunsKept: Schema.optionalKey(WorkflowSkippedRunsKept),
  promptSuggestionsEnabled: Schema.optionalKey(Schema.Boolean),
  backgroundActivity: Schema.optionalKey(
    Schema.Struct({
      schemaVersion: Schema.optionalKey(Schema.Literal(1)),
      profile: Schema.optionalKey(BackgroundActivityProfileSelection),
      baseProfile: Schema.optionalKey(BackgroundActivityProfile),
      overrides: Schema.optionalKey(BackgroundActivityOverrides),
    }),
  ),
  automaticGitFetchInterval: Schema.optionalKey(Schema.DurationFromMillis),
  providerHealthRefreshInterval: Schema.optionalKey(Schema.DurationFromMillis),
  backgroundActivityProfile: Schema.optionalKey(BackgroundActivityProfile),
  defaultTheme: Schema.optionalKey(DefaultThemePreference),
  defaultThemeSetAt: Schema.optionalKey(Schema.String.check(Schema.isMaxLength(64))),
  defaultAppearance: Schema.optionalKey(DefaultAppearancePreference),
  defaultAppearanceSetAt: Schema.optionalKey(Schema.String.check(Schema.isMaxLength(64))),
  environmentIcon: Schema.optionalKey(Schema.NullOr(EnvironmentMachineKind)),
  defaultThreadEnvMode: Schema.optionalKey(Schema.NullOr(ThreadEnvMode)),
  newWorktreesStartFromOrigin: Schema.optionalKey(Schema.Boolean),
  worktreeSubmodules: Schema.optionalKey(Schema.NullOr(WorktreeSubmodules)),
  addProjectBaseDirectory: Schema.optionalKey(TrimmedString),
  ghqCloneLayout: Schema.optionalKey(Schema.Boolean),
  textGenerationModelSelection: Schema.optionalKey(ModelSelectionPatch),
  threadTitleInstructions: Schema.optionalKey(TrimmedString),
  branchNamingMode: Schema.optionalKey(BranchNamingMode),
  branchNamePrefix: Schema.optionalKey(TrimmedString),
  branchNameInstructions: Schema.optionalKey(TrimmedString),
  removeAgentCreditsOnMerge: Schema.optionalKey(Schema.Boolean),
  sourceControlWritingStyle: Schema.optionalKey(
    Schema.Struct({
      mode: Schema.optionalKey(SourceControlWritingStyleMode),
      customInstructions: Schema.optionalKey(TrimmedString),
      followChangeRequestTemplates: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  sourceControlWriterModelSelection: Schema.optionalKey(Schema.NullOr(ModelSelection)),
  reviewGuidesEnabled: Schema.optionalKey(Schema.Boolean),
  reviewGuideModelSelection: Schema.optionalKey(Schema.NullOr(ModelSelection)),
  reviewGuideInstructions: Schema.optionalKey(TrimmedString),
  pullRequestMergeMethod: Schema.optionalKey(Schema.NullOr(PullRequestMergeMethod)),
  observability: Schema.optionalKey(
    Schema.Struct({
      otlpTracesUrl: Schema.optionalKey(TrimmedString),
      otlpMetricsUrl: Schema.optionalKey(TrimmedString),
      otlpLogsUrl: Schema.optionalKey(TrimmedString),
    }),
  ),
  /** Merges per host, replacing patched fields whole; redaction markers retain secrets, empty secrets remove them. A non-empty token map keeps the saved tokens of hosts it omits; an empty map clears them all. */
  sourceControlHosts: Schema.optionalKey(Schema.Record(Schema.String, SourceControlHostSettings)),
  offeredSourceControlProviders: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
  // Replace whole maps to avoid half-merged driver configs.
  providerInstances: Schema.optionalKey(Schema.Record(ProviderInstanceId, ProviderInstanceConfig)),
  // Merge per source to avoid racing other edits; null removes an entry.
  usageLimitSources: Schema.optionalKey(
    Schema.Record(UsageLimitSourceId, Schema.NullOr(UsageLimitSourceConfig)),
  ),
  // Merge per entry like usageLimitSources; null removes an entry.
  textGenerators: Schema.optionalKey(
    Schema.Record(ProviderInstanceId, Schema.NullOr(TextGeneratorConfig)),
  ),
  secretProviders: Schema.optionalKey(
    Schema.Record(SecretProviderId, Schema.NullOr(SecretProviderConfigWrite)),
  ),

  usageHistoryRetentionDays: Schema.optionalKey(UsageHistoryRetentionDays),

  usagePriceOverrides: Schema.optionalKey(
    Schema.Record(TrimmedNonEmptyString, Schema.NullOr(UsageModelPriceOverride)),
  ),

  usageModelAliases: Schema.optionalKey(
    Schema.Record(TrimmedNonEmptyString, Schema.NullOr(TrimmedNonEmptyString)),
  ),
});
```

## requiredScopesForServerSettingsPatch (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:2071–2108](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L2071-L2108) · SHA-256 `2cf4878ec205ad8bf71fce76ad015342cd445a5a9ee6ed656b8dcabfaa6e85a8`

```typescript
export function requiredScopesForServerSettingsPatch(
  patch: ServerSettingsPatch,
): ReadonlyArray<AuthEnvironmentScope> {
  let changesProviders = false;
  let changesSettings = false;
  let changesAccess = false;
  for (const [key, value] of Object.entries(patch)) {
    if (value === undefined) continue;
    if (key === "requireConnectDeviceApproval" || key === "enablePreviewTunnel") {
      changesAccess = true;
    } else if (
      key === "providers" ||
      key === "providerInstances" ||
      key === "usageLimitSources" ||
      key === "textGenerators" ||
      key === "secretProviders"
    ) {
      changesProviders = true;
    } else {
      changesSettings = true;
    }
  }
  // A reference can name any secret the store holds; choosing where one goes is provider authority.
  if (containsSecretReference(patch)) changesProviders = true;
  // Removing a secret provider also clears the settings fields that read from it.
  if (Object.values(patch.secretProviders ?? {}).some((entry) => entry === null)) {
    changesSettings = true;
  }
  return [
    ...(changesSettings || (!changesProviders && !changesAccess) ? [AuthSettingsWriteScope] : []),
    ...(changesProviders ? [AuthProvidersManageScope] : []),
    ...(changesAccess ? [AuthAccessWriteScope] : []),
    // Saving a script is choosing a command for the host to run, wherever the patch carries it.
    ...(carriesProjectScripts(patch) ? [AuthOrchestrationOperateScope] : []),
  ];
}

/** Host-executed project scripts require settings-write authority in addition to orchestration:operate. */
```

## ClientSettingsPatch (settings.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/settings.ts:2123–2215](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L2123-L2215) · SHA-256 `0be1af1e507649faf98719d0533161d42c281bac772c058eec04641c878275a8`

```typescript
export const ClientSettingsPatch = Schema.Struct({
  notificationMode: Schema.optionalKey(NotificationMode),
  inAppNotificationsEnabled: Schema.optionalKey(Schema.Boolean),
  diffColorScheme: Schema.optionalKey(DiffColorScheme),
  chatWidth: Schema.optionalKey(ChatWidth),
  htmlPreviewWidth: Schema.optionalKey(HtmlPreviewWidth),
  effortDisplay: Schema.optionalKey(EffortDisplay),
  loadBalancingEnabled: Schema.optionalKey(Schema.Boolean),
  loadBalancingWeights: Schema.optionalKey(LoadBalancingWeights),
  appearanceContrast: Schema.optionalKey(AppearanceContrast),
  panelAnimationDurationMs: Schema.optionalKey(PanelAnimationDurationMs),
  browserDefaultViewport: Schema.optionalKey(PreviewViewportSetting),
  browserDefaultZoomFactor: Schema.optionalKey(PreviewZoomFactor),
  browserDefaultAppearance: Schema.optionalKey(PreviewAppearancePreference),
  browserRecordingFrameRate: Schema.optionalKey(BrowserRecordingFrameRate),
  browserRecordingShowKeyPresses: Schema.optionalKey(Schema.Boolean),
  browserRecordingShowMousePresses: Schema.optionalKey(Schema.Boolean),
  browserLinkTarget: Schema.optionalKey(BrowserLinkTarget),
  browserSearchEngine: Schema.optionalKey(BrowserSearchEngine),
  browserCustomSearchUrl: Schema.optionalKey(BrowserCustomSearchUrl),
  browserAutoShowFloatingPreview: Schema.optionalKey(Schema.Boolean),
  browserProfiles: Schema.optionalKey(Schema.Array(BrowserProfile)),
  browserDefaultProfileId: Schema.optionalKey(BrowserProfileId),
  confirmQuit: Schema.optionalKey(QuitConfirmationMode),
  confirmThreadArchive: Schema.optionalKey(Schema.Boolean),
  confirmTerminalClose: Schema.optionalKey(Schema.Boolean),
  confirmThreadDelete: Schema.optionalKey(Schema.Boolean),
  confirmThreadUnpin: Schema.optionalKey(Schema.Boolean),
  diffFilesCollapsed: Schema.optionalKey(Schema.Boolean),
  diffIgnoreWhitespace: Schema.optionalKey(Schema.Boolean),
  diffLayout: Schema.optionalKey(DiffLayout),
  environmentIdentificationMode: Schema.optionalKey(EnvironmentIdentificationMode),
  glassOpacity: Schema.optionalKey(GlassOpacity),
  onboardingCompletedAt: Schema.optionalKey(Schema.NullOr(Schema.String)),
  fontSizeInterface: Schema.optionalKey(InterfaceFontSize),
  fontSizePrompt: Schema.optionalKey(PromptFontSize),
  fontSizeCode: Schema.optionalKey(CodeFontSize),
  fontSizeTerminal: Schema.optionalKey(TerminalFontSize),
  fontFamilyCode: Schema.optionalKey(FontFamilyPreference),
  fontFamilyComposer: Schema.optionalKey(FontFamilyPreference),
  fontFamilySans: Schema.optionalKey(FontFamilyPreference),
  fontFamilyTerminal: Schema.optionalKey(FontFamilyPreference),
  fontSmoothing: Schema.optionalKey(Schema.Boolean),
  persistComposerContextStrip: Schema.optionalKey(Schema.Boolean),
  favorites: Schema.optionalKey(ModelFavorites),
  providerModelPreferences: Schema.optionalKey(ProviderModelPreferences),
  pullRequestMergeMethodOverrides: Schema.optionalKey(
    Schema.Record(TrimmedNonEmptyString, PullRequestMergeMethod),
  ),
  pullRequestLinksOpenInApp: Schema.optionalKey(Schema.Boolean),
  composerRichTextEnabled: Schema.optionalKey(Schema.Boolean),
  sendShortcut: Schema.optionalKey(Schema.Literals(["enter", "mod-enter-multiline", "mod-enter"])),
  followUpBehavior: Schema.optionalKey(Schema.Literals(["queue", "steer"])),
  sideThreadOpenTarget: Schema.optionalKey(SideThreadOpenTarget),
  proactivePanelsEnabled: Schema.optionalKey(Schema.Boolean),
  showSkillsInSlashMenu: Schema.optionalKey(Schema.Boolean),
  boringSidebarEnabled: Schema.optionalKey(Schema.Boolean),
  boringSidebarMultilineRows: Schema.optionalKey(Schema.Boolean),
  toolCallVisibility: Schema.optionalKey(ToolCallVisibility),
  screenReaderAnnouncements: Schema.optionalKey(ScreenReaderAnnouncements),
  screenReaderWindowTitle: Schema.optionalKey(Schema.Boolean),
  threadDetailsUsageEnabled: Schema.optionalKey(Schema.Boolean),
  threadDetailsItems: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
  sidebarWorkingShelfEnabled: Schema.optionalKey(Schema.Boolean),
  sidebarProjectGroupingMode: Schema.optionalKey(SidebarProjectGroupingMode),
  sidebarProjectGroupingOverrides: Schema.optionalKey(
    Schema.Record(TrimmedNonEmptyString, SidebarProjectGroupingMode),
  ),
  sidebarProjectSortOrder: Schema.optionalKey(SidebarProjectSortOrder),
  sidebarThreadSortOrder: Schema.optionalKey(SidebarThreadSortOrder),
  timestampFormat: Schema.optionalKey(TimestampFormat),
  voiceMicrophone: Schema.optionalKey(Schema.String),
  voiceMicrophones: Schema.optionalKey(Schema.Array(VoiceMicrophoneEntry)),
  voiceShortcutMode: Schema.optionalKey(VoiceShortcutMode),
  speechLanguage: Schema.optionalKey(SpeechLanguage),
  speechTranslateToEnglish: Schema.optionalKey(Schema.Boolean),
  speechCustomWords: Schema.optionalKey(SpeechCustomWords),
  speechSilenceFiltering: Schema.optionalKey(Schema.Boolean),
  speechStreaming: Schema.optionalKey(Schema.Boolean),
  speechRemoveFillerWords: Schema.optionalKey(Schema.Boolean),
  speechPostProcessingPrompt: Schema.optionalKey(SpeechPostProcessingPromptSettings),
  speechCorrectionWord: Schema.optionalKey(SpeechCorrectionCue),
  language: Schema.optionalKey(Schema.String),
  snapShotEnabled: Schema.optionalKey(Schema.Boolean),
  snapShotIncludeAccessibility: Schema.optionalKey(Schema.Boolean),
  snapShotShortcut: Schema.optionalKey(SnapShotShortcut),
  snapShotPlaySound: Schema.optionalKey(Schema.Boolean),
  snapShotSound: Schema.optionalKey(SnapShotSound),
  snapShotFlash: Schema.optionalKey(Schema.Boolean),
  snapShotAnimations: Schema.optionalKey(Schema.Boolean),
  wordWrap: Schema.optionalKey(Schema.Boolean),
  mathRenderingEnabled: Schema.optionalKey(Schema.Boolean),
});
```

## RuntimeMode (providerPolicy.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/providerPolicy.ts:25–30](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/providerPolicy.ts#L25-L30) · SHA-256 `a41d8b79b9982ee9b8277e3dea1a2dc2f1418912c6b36ab7433cb3f5251c42ea`

```typescript
export const RuntimeMode = Schema.Literals([
  "approval-required",
  "auto-accept-edits",
  "auto",
  "full-access",
]);
```

## DEFAULT_RUNTIME_MODE (providerPolicy.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/providerPolicy.ts:32–33](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/providerPolicy.ts#L32-L33) · SHA-256 `cb8ec03d53a5173039c038a8c0d4d09d42745900b450cbb40faa45ed390ab383`

```typescript
export const DEFAULT_RUNTIME_MODE: RuntimeMode = "full-access";

```

## RUNTIME_MODE_RANK (providerPolicy.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/providerPolicy.ts:34–41](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/providerPolicy.ts#L34-L41) · SHA-256 `96d4959fe7bbe52ac3e29a1688c96bcbf395c96943056a8c93f8147bd95de297`

```typescript
const RUNTIME_MODE_RANK: Record<RuntimeMode, number> = {
  "approval-required": 0,
  "auto-accept-edits": 1,
  auto: 2,
  "full-access": 3,
};

/** Whether `mode` grants the agent more than `ceiling`; no ceiling allows every mode. */
```

## isRuntimeModeAbove (providerPolicy.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/providerPolicy.ts:42–44](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/providerPolicy.ts#L42-L44) · SHA-256 `40e840c99ad09332ee94bc9235b673dbf247ae9e4603e8edc3f7574d6d071b6b`

```typescript
export const isRuntimeModeAbove = (mode: RuntimeMode, ceiling: RuntimeMode | undefined): boolean =>
  ceiling !== undefined && RUNTIME_MODE_RANK[mode] > RUNTIME_MODE_RANK[ceiling];

```

## ProviderInteractionMode (providerPolicy.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/providerPolicy.ts:45–45](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/providerPolicy.ts#L45-L45) · SHA-256 `c8325b191917b546d0a43208afd1c16bd4211e03d0ea68d5eed037a15a76766a`

```typescript
export const ProviderInteractionMode = Schema.Literals(["default", "plan"]);
```

## DEFAULT_PROVIDER_INTERACTION_MODE (providerPolicy.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[packages/contracts/src/providerPolicy.ts:47–48](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/providerPolicy.ts#L47-L48) · SHA-256 `b3d41d6ead792bb3810ac18e5089e245764ddb643fb815325a84c97e3e02434c`

```typescript
export const DEFAULT_PROVIDER_INTERACTION_MODE: ProviderInteractionMode = "default";

```

## McpCredentialRequest (McpSessionRegistry.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpSessionRegistry.ts:17–25](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpSessionRegistry.ts#L17-L25) · SHA-256 `b4c9bdb8cf9d3f13f73a57a9f5aaa70ac7bd51f300647b81c955b99fd0b2d3d4`

```typescript
export interface McpCredentialRequest {
  readonly threadId: ThreadId;
  readonly providerInstanceId: ProviderInstanceId;
  /** False omits the preview capability wherever the token is honored. Defaults to full access. */
  readonly browserToolsAvailable?: boolean;
  readonly capabilities?: ReadonlySet<McpInvocationContext.McpCapability>;
  readonly subagent?: boolean;
}

```

## makeWithOptions (McpSessionRegistry.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpSessionRegistry.ts:91–223](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpSessionRegistry.ts#L91-L223) · SHA-256 `db64b712aec055061e4387469916ea8049492f9c14a16eb69029b6a3458d0b2d`

```typescript
const makeWithOptions = Effect.fn("McpSessionRegistry.make")(function* (
  options: McpSessionRegistryOptions = {},
) {
  const random = yield* SecureRandom.SecureRandom;
  const digest = yield* Digest.Digest;
  const environment = yield* ServerEnvironment.ServerEnvironment;
  const environmentId = yield* environment.getEnvironmentId;
  const httpServer = yield* HttpServer.HttpServer;
  const state = yield* SynchronizedRef.make<RegistryState>({ records: new Map() });
  const { now } = options;
  const currentAliveMark: Effect.Effect<AliveMark> = now
    ? Effect.sync(() => {
        const timestamp = now();
        return { wallMs: timestamp, monotonicMs: timestamp };
      })
    : Effect.all({
        wallMs: Clock.currentTimeMillis,
        monotonicMs: Clock.monotonicTimeNanos.pipe(
          Effect.map((nanos) => Number(nanos / 1_000_000n)),
        ),
      });
  const livenessWindowMs = options.livenessWindowMs ?? DEFAULT_LIVENESS_WINDOW_MS;
  const endpoint = NetAddress.isInetAddress(httpServer.address)
    ? `http://${getHttpMcpEndpointHost(httpServer.address.address)}:${httpServer.address.port}/mcp`
    : "http://127.0.0.1/mcp";

  const hashToken = (token: string) =>
    digest
      .digest(Digest.sha256, new TextEncoder().encode(token))
      .pipe(Effect.map(bytesToHex), Effect.orDie);

  const issue: McpSessionRegistryShape["issue"] = Effect.fn("McpSessionRegistry.issue")(
    function* (request) {
      const issuedAlive = yield* currentAliveMark;
      const providerSessionId = yield* random.uuidV4();
      const rawToken = yield* random.randomBytes(32).pipe(Effect.map(tokenFromBytes), Effect.orDie);
      const tokenHash = yield* hashToken(rawToken);
      const browserToolsAvailable = request.browserToolsAvailable ?? true;
      const scope: McpInvocationContext.McpThreadInvocationScope = {
        environmentId,
        requestNamespace: providerSessionId,
        thread: {
          threadId: ThreadId.make(request.threadId),
          providerSessionId,
          providerInstanceId: ProviderInstanceId.make(request.providerInstanceId),
          subagent: request.subagent === true,
        },
        client: undefined,
        capabilities: new Set<McpInvocationContext.McpCapability>([
          "orchestration",
          "worktree",
          "pull-requests",
          "issues",
          ...(request.capabilities ?? (browserToolsAvailable ? (["preview"] as const) : [])),
        ]),
        issuedAt: issuedAlive.wallMs,
      };
      yield* SynchronizedRef.update(state, ({ records }) => {
        const next = new Map(records);
        next.set(tokenHash, { tokenHash, scope, lastAlive: issuedAlive, expired: false });
        return { records: next };
      });
      return {
        config: {
          environmentId,
          threadId: scope.thread.threadId,
          providerSessionId,
          providerInstanceId: scope.thread.providerInstanceId,
          endpoint,
          authorizationHeader: `Bearer ${rawToken}`,
          browserToolsAvailable: scope.capabilities.has("preview"),
          capabilities: scope.capabilities,
        },
      };
    },
  );

  const resolve: McpSessionRegistryShape["resolve"] = Effect.fn("McpSessionRegistry.resolve", {
    attributes: routineSpan,
  })(function* (rawToken) {
    if (rawToken.length === 0) return undefined;
    const tokenHash = yield* hashToken(rawToken);
    const alive = yield* currentAliveMark;
    return yield* SynchronizedRef.modify(state, ({ records }) => {
      const record = records.get(tokenHash);
      if (!record || record.expired) return [undefined, { records }] as const;
      if (idleMs(record.lastAlive, alive) > livenessWindowMs) {
        const next = new Map(records);
        next.set(tokenHash, { ...record, expired: true });
        return [undefined, { records: next }] as const;
      }
      const next = new Map(records);
      next.set(tokenHash, { ...record, lastAlive: alive });
      return [record.scope, { records: next }] as const;
    });
  });

  const touch: McpSessionRegistryShape["touch"] = Effect.fn("McpSessionRegistry.touch")(
    function* (threadId) {
      const alive = yield* currentAliveMark;
      yield* SynchronizedRef.update(state, ({ records }) => {
        const next = new Map(records);
        for (const [tokenHash, record] of records) {
          if (record.scope.thread.threadId === threadId) {
            next.set(tokenHash, { ...record, lastAlive: alive, expired: false });
          }
        }
        return { records: next };
      });
    },
  );

  const revokeWhere = (predicate: (record: CredentialRecord) => boolean) =>
    SynchronizedRef.update(state, ({ records }) => ({
      records: new Map(Array.from(records).filter(([, record]) => !predicate(record))),
    }));

  return McpSessionRegistry.of({
    issue,
    resolve,
    touch,
    revokeProviderSession: Effect.fn("McpSessionRegistry.revokeProviderSession")(
      function* (providerSessionId) {
        yield* revokeWhere((record) => record.scope.thread.providerSessionId === providerSessionId);
      },
    ),
    revokeThread: Effect.fn("McpSessionRegistry.revokeThread")(function* (threadId) {
      yield* revokeWhere((record) => record.scope.thread.threadId === threadId);
    }),
    revokeAll: SynchronizedRef.set(state, { records: new Map() }),
  });
});

```

## mcpResourceMetadataUrl (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:126–131](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L126-L131) · SHA-256 `720e97b42b84fc5d90bd5a1786a82ab6496da92b57c4228339bd574bc36c3dd3`

```typescript
const mcpResourceMetadataUrl = (request: HttpServerRequest.HttpServerRequest) =>
  requestUrl(request).pipe(
    Option.map((url) => `${url.origin}/.well-known/oauth-protected-resource/mcp`),
  );

/** Launched agents cannot open OAuth browsers; OAuth would mint credentials outliving their session. */
```

## isUndefinedNotification (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:207–231](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L207-L231) · SHA-256 `629dfb74776fab35154f2b2149bde24b4882ee9c43bc09586a857ed4ca023935`

```typescript
const isUndefinedNotification = Effect.fnUntraced(function* (
  request: HttpServerRequest.HttpServerRequest,
) {
  const method = request.headers["mcp-method"];
  const protocol = mcpProtocols.find(
    (candidate) => candidate.protocolVersion === request.headers["mcp-protocol-version"],
  );
  if (
    request.method !== "POST" ||
    protocol?.runtime._tag !== "Stateless" ||
    !method?.startsWith("notifications/") ||
    protocol.clientRpcs.requests.has(method)
  ) {
    return false;
  }
  const message = yield* Effect.orElseSucceed(request.json, () => undefined);
  return (
    Predicate.isReadonlyObject(message) &&
    message.jsonrpc === "2.0" &&
    message.method === method &&
    !Predicate.hasProperty(message, "id")
  );
});

// Session tokens are `<payload>.<signature>`; registry tokens are a bare base64url secret.
```

## decodeModeLimit (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:234–236](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L234-L236) · SHA-256 `1454520f645af22165002e64533cbc6483e353ba9a6b11570ea788db323a2f2a`

```typescript
const decodeModeLimit = Schema.decodeUnknownOption(
  Schema.Struct({ runtimeMode: RuntimeMode, interactionMode: ProviderInteractionMode }),
);
```

## parseModeLimit (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:237–241](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L237-L241) · SHA-256 `fc894b444ef6a61fa0ea34c8ed08353d3696f1163ba338bcf7fa9c05ebb237b8`

```typescript
const parseModeLimit = (value: string) => {
  const [runtimeMode, interactionMode, ...rest] = value.trim().split("/");
  return rest.length === 0 ? decodeModeLimit({ runtimeMode, interactionMode }) : Option.none();
};

```

## invalidModeLimit (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:242–250](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L242-L250) · SHA-256 `6b38059034f568a4efea7298d28b5a856965d19baa790021d3422cc654396873`

```typescript
const invalidModeLimit = HttpServerResponse.jsonUnsafe(
  {
    error: "invalid_mode_limit",
    message: "T3-Mode-Limit must be <runtimeMode>/<interactionMode>, e.g. auto/default.",
  },
  { status: 400, headers: { "cache-control": "no-store" } },
);

/** Applies a client's requested mode limit; undefined when the header is malformed. */
```

## withSenderThread (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:266–291](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L266-L291) · SHA-256 `b5f2b89bac46ab577213a9da61f4b5494481e72aa423d626dac2405c0603dbab`

```typescript
const withSenderThread = (
  invocation: McpInvocationContext.McpInvocationScope,
  request: HttpServerRequest.HttpServerRequest,
): McpInvocationContext.McpInvocationScope => {
  const header = request.headers[McpInvocationContext.SENDER_THREAD_HEADER];
  if (header === undefined || invocation.client?.linked !== true) return invocation;
  const [environmentId, threadId, title, ...rest] = header.trim().split("/");
  if (environmentId === undefined || threadId === undefined || title === undefined)
    return invocation;
  if (rest.length > 0) return invocation;
  let decoded: Option.Option<OrchestrationV2LinkedSender>;
  try {
    decoded = decodeSenderThread({
      environmentId: decodeURIComponent(environmentId),
      threadId: decodeURIComponent(threadId),
      title: decodeURIComponent(title),
    });
  } catch {
    return invocation;
  }
  return Option.isNone(decoded)
    ? invocation
    : { ...invocation, client: { ...invocation.client, senderThread: decoded.value } };
};

// The Linked environments beta is off here: links wait until it is on again.
```

## makeMcpAuthMiddleware (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:300–432](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L300-L432) · SHA-256 `543e77dfe2f914204e8f70f957c6bdd454d1da88008ad287baa0d265f0eb9992`

```typescript
const makeMcpAuthMiddleware = Effect.gen(function* () {
  const registry = yield* McpSessionRegistry.McpSessionRegistry;
  const clients = yield* Effect.serviceOption(McpClientAuthenticator);
  const serverSettings = yield* ServerSettings.ServerSettingsService;
  const runtimeModeCeiling = serverSettings.managedPolicy?.limits?.maxRuntimeMode;
  const settingsFlags = serverSettings.getSettings.pipe(
    Effect.map((settings) => ({
      linkedEnvironments: settings.linkedEnvironmentsEnabled,
      agentFeedback: settings.agentFeedback.mode,
      workflows: settings.workflowsEnabled,
    })),
    Effect.orElseSucceed(() => ({
      linkedEnvironments: false,
      agentFeedback: "off" as const,
      workflows: false,
    })),
  );
  const pullRequests = yield* Effect.serviceOption(PullRequestService.PullRequestService);
  const projections = yield* Effect.serviceOption(ProjectionStore.ProjectionStoreV2);
  const sessions = yield* Effect.serviceOption(SessionStore.SessionStore);
  // Auth runs once per request, so a response that streams on ends when the outside client's
  // session is revoked or expires. `events/stream` ends itself first with
  // `notifications/events/terminated`, which cutting the body here would lose.
  const endWithSession = (
    response: HttpServerResponse.HttpServerResponse,
    request: HttpServerRequest.HttpServerRequest,
    client: McpInvocationContext.McpClientCaller | undefined,
  ) => {
    const body = response.body;
    if (client === undefined || Option.isNone(sessions) || body._tag !== "Stream") return response;
    if (request.headers["mcp-method"] === "events/stream") return response;
    const invalidated = sessions.value
      .awaitInvalidation(AuthSessionId.make(client.sessionId))
      .pipe(Effect.ignore);
    return HttpServerResponse.setBody(
      response,
      HttpBody.stream(
        Stream.interruptWhen(body.stream, invalidated),
        body.contentType,
        body.contentLength,
      ),
    );
  };
  // Every request reads it, and a remote added mid-thread shows the tools within a minute.
  const forgeOfThread = yield* Cache.make({
    capacity: 1_000,
    timeToLive: Duration.minutes(1),
    lookup: (threadId: ThreadId): Effect.Effect<boolean | undefined> =>
      Option.isNone(pullRequests) || Option.isNone(projections)
        ? Effect.undefined
        : projections.value.getThreadShell(threadId).pipe(
            Effect.flatMap((thread) =>
              thread === null
                ? Effect.undefined
                : pullRequests.value.servesProject(thread.projectId),
            ),
            Effect.orElseSucceed(() => undefined),
          ),
  });
  const authenticateRequest = Effect.fn("McpHttpServer.authenticateRequest")(function* (
    request: HttpServerRequest.HttpServerRequest,
  ) {
    const authorization = request.headers.authorization;
    const token = parseBearerToken(request) ?? "";
    const invocation =
      (yield* registry.resolve(token)) ??
      (Option.isSome(clients) && token.length > 0
        ? yield* clients.value.authenticate(request)
        : undefined);
    if (!invocation) {
      yield* Effect.logWarning("rejected MCP request with an unusable credential", {
        reason:
          authorization === undefined
            ? "missing_authorization_header"
            : authorization.split(" ", 1)[0]?.toLowerCase() !== "bearer"
              ? "unsupported_scheme"
              : token.length === 0
                ? "missing_bearer_token"
                : "unknown_or_expired_token",
      });
      return unauthorized({
        request,
        presentedToken: token.length > 0,
        offerOAuth: Option.isSome(clients) && !looksLikeProviderToken(token),
      });
    }
    const asked = withModeLimit(withSenderThread(invocation, request), request);
    if (asked === undefined) return invalidModeLimit;
    const limited = McpInvocationContext.withRuntimeModeCeiling(asked, runtimeModeCeiling);
    const { linkedEnvironments, agentFeedback, workflows } = yield* settingsFlags;
    if (limited.client?.linked === true && !linkedEnvironments) return linkedEnvironmentsOff;
    const origin = Option.getOrUndefined(Option.map(requestUrl(request), (url) => url.origin));
    const forge =
      limited.thread === undefined
        ? undefined
        : yield* Cache.get(forgeOfThread, limited.thread.threadId);
    const toolExposure = parseMcpToolExposureMode(request.headers[MCP_TOOL_EXPOSURE_HEADER]);
    return {
      ...limited,
      linkedEnvironments,
      agentFeedback,
      workflows,
      origin,
      ...(forge === undefined ? {} : { forge }),
      ...(toolExposure === undefined ? {} : { toolExposure }),
    };
  });
  // Untraced: a span here would wrap the tool call; the HTTP server span already covers it.
  return Effect.fnUntraced(function* (httpEffect) {
    const request = yield* HttpServerRequest.HttpServerRequest;
    // The transport allows no browser Origin; refuse it before credentials, as the MCP spec requires.
    if (request.headers.origin !== undefined) return HttpServerResponse.empty({ status: 403 });
    const admitted = yield* authenticateRequest(request);
    if (HttpServerResponse.isHttpServerResponse(admitted)) return admitted;
    if (yield* isUndefinedNotification(request)) return HttpServerResponse.empty({ status: 202 });
    const linkExpiresAt = admitted.client?.linkExpiresAt;
    return yield* httpEffect.pipe(
      Effect.provideService(McpInvocationContext.McpInvocationContext, admitted),
      Effect.map(normalizeMcpHttpResponse),
      Effect.map((response) => endWithSession(response, request, admitted.client)),
      Effect.map((response) =>
        linkExpiresAt === undefined
          ? response
          : HttpServerResponse.setHeader(
              response,
              McpInvocationContext.LINK_EXPIRES_AT_HEADER,
              DateTime.formatIso(linkExpiresAt),
            ),
      ),
    );
  }) satisfies McpAuthMiddleware;
}).pipe(Effect.withSpan("McpHttpServer.makeAuthMiddleware"));

```

## saveScreenshot (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:604–622](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L604-L622) · SHA-256 `a05bbdd7da33f2abdcd718b3c3f4c4636ef9dd97985af55b206af37e1073cc91`

```typescript
const saveScreenshot = Effect.fn("McpHttpServer.saveScreenshot")(function* (
  pageUrl: string,
  data: Uint8Array,
) {
  const config = yield* ServerConfig.ServerConfig;
  const fileSystem = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const millis = yield* Clock.currentTimeMillis;
  const random = yield* SecureRandom.SecureRandom;
  const unique = (yield* random.uuidV4()).slice(0, 8);
  const fileName = `browser-screenshot-${screenshotSiteSlug(pageUrl)}-${millis.toString(36)}-${unique}.png`;
  const screenshotPath = path.join(config.browserArtifactsDir, fileName);
  yield* fileSystem.makeDirectory(config.browserArtifactsDir, { recursive: true }).pipe(
    Effect.andThen(fileSystem.writeFile(screenshotPath, data)),
    Effect.mapError((cause) => new PreviewScreenshotSaveError({ screenshotPath, cause })),
  );
  return screenshotPath;
});

```

## advertisedArgumentsOnly (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:630–648](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L630-L648) · SHA-256 `2119bd42168a88aef525304191cdca45eef7942fcc9c4a1d6f6355e8479e32ca`

```typescript
const advertisedArgumentsOnly = (tool: Tool.Any) => {
  const { properties } = advertisedJsonSchema(tool);
  const accepted = new Set(Predicate.isObject(properties) ? Object.keys(properties) : []);
  const acceptedText = [...accepted].join(", ") || "none";
  return Schema.Record(Schema.String, Schema.Unknown).check(
    Schema.makeFilter((input) => {
      const unknown = Object.keys(input).filter((key) => !accepted.has(key));
      if (unknown.length === 0) return undefined;
      const named = unknown
        .slice(0, MAX_NAMED_ARGUMENTS)
        .map((key) => JSON.stringify(cutText(key, MAX_ARGUMENT_NAME_CHARS)));
      const more =
        unknown.length > named.length ? ` and ${unknown.length - named.length} more` : "";
      return `Unknown argument${unknown.length === 1 ? "" : "s"} ${named.join(", ")}${more}. Accepted arguments: ${acceptedText}.`;
    }),
  );
};

/** Decode with the advertised JSON codec, which permits null for optional fields that the raw schema rejects. */
```

## decodeAsAdvertised (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:649–661](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L649-L661) · SHA-256 `4fc8421eacc2b7f7f6801d374ec90ebd0f00c58241d71c17d28613ea93ce5439`

```typescript
const decodeAsAdvertised = <Tools extends Record<string, Tool.Any>>(
  toolkit: Toolkit.Toolkit<Tools>,
): Toolkit.Toolkit<Tools> =>
  Toolkit.make(
    ...Object.values(toolkit.tools).map((tool) =>
      tool.setParameters(
        advertisedArgumentsOnly(tool).pipe(
          Schema.decodeTo(Schema.toCodecJson(tool.parametersSchema)),
        ),
      ),
    ),
  ) as unknown as Toolkit.Toolkit<Tools>;

```

## parameterValidationMessage (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:662–666](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L662-L666) · SHA-256 `e4a2f6ee3ba9bdcd9128c6442176d6b7c0d3af0353d75012fee4a7aeb88e64a4`

```typescript
const parameterValidationMessage = (error: unknown) =>
  AiError.isAiError(error) && error.reason._tag === "ToolParameterValidationError"
    ? error.reason.message
    : undefined;

```

## previewSnapshotFailure (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:670–711](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L670-L711) · SHA-256 `9168e3b31d8a9668973ca9d20b13f4f6064850a9ff4546e6180ff9b3c8eef1b6`

```typescript
const previewSnapshotFailure = Effect.fn("previewSnapshotFailure")(function <E>(
  cause: Cause.Cause<E>,
) {
  if (Cause.hasInterrupts(cause) || cause.reasons.some(Cause.isDieReason)) {
    return Effect.failCause(cause).pipe(Effect.orDie);
  }
  const failures = cause.reasons.filter(Cause.isFailReason);
  const firstFailure = failures[0]?.error;
  const errorTag =
    typeof firstFailure === "object" &&
    firstFailure !== null &&
    "_tag" in firstFailure &&
    typeof firstFailure._tag === "string"
      ? firstFailure._tag
      : "PreviewSnapshotError";
  // Preview errors contain server-authored recovery guidance, never page output.
  const message =
    isPreviewAutomationError(firstFailure) ||
    isPreviewScreenshotSaveError(firstFailure) ||
    isOrchestratorMcpFailure(firstFailure)
      ? firstFailure.message
      : parameterValidationMessage(firstFailure);
  const result = new McpSchema.CallToolResult({
    isError: true,
    structuredContent: {
      error: {
        _tag: errorTag,
        operation: "snapshot",
        failureCount: failures.length,
        ...(message === undefined ? {} : { message }),
      },
    },
    // Some clients show only the text content and others only structuredContent, so both carry it.
    content: [{ type: "text", text: `Preview snapshot failed: ${message ?? `${errorTag}.`}` }],
  });
  return Effect.logWarning("preview snapshot failed", {
    operation: "snapshot",
    errorTag,
    failureCount: failures.length,
  }).pipe(Effect.as(result));
});

```

## registerPreviewSnapshot (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:712–845](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L712-L845) · SHA-256 `dcc0046eb1fc6ccbf76b39f4923504a4a6a67d1f18c0968a1f4efdb64585ee38`

```typescript
const registerPreviewSnapshot = Effect.fn("McpHttpServer.registerPreviewSnapshot")(function* () {
  const server = yield* McpServer.McpServer;
  const broker = yield* PreviewAutomationBroker.PreviewAutomationBroker;
  const threads = yield* ThreadManagementService.ThreadManagementService;
  const saveServices = yield* Effect.context<
    ServerConfig.ServerConfig | FileSystem.FileSystem | Path.Path | SecureRandom.SecureRandom
  >();
  const built = yield* decodeAsAdvertised(PreviewSnapshotToolkit);
  const tool = PreviewSnapshotTool;
  yield* server.addTool({
    tool: new McpSchema.Tool({
      name: tool.name,
      description: Tool.getDescription(tool),
      inputSchema: advertisedJsonSchema(tool),
      annotations: {
        ...Context.getOption(tool.annotations, Tool.Title).pipe(
          Option.map((title) => ({ title })),
          Option.getOrUndefined,
        ),
        readOnlyHint: Context.get(tool.annotations, Tool.Readonly),
        destructiveHint: Context.get(tool.annotations, Tool.Destructive),
        idempotentHint: Context.get(tool.annotations, Tool.Idempotent),
        openWorldHint: Context.get(tool.annotations, Tool.OpenWorld),
      },
    }),
    annotations: tool.annotations,
    handle: (payload) =>
      Effect.withFiber((fiber) => {
        const invocation = Context.getUnsafe(
          fiber.context,
          McpInvocationContext.McpInvocationContext,
        );
        return built.handle("preview_snapshot", payload).pipe(
          Stream.unwrap,
          Stream.run(Sink.last()),
          Effect.flatMap(Effect.fromOption),
          Effect.provideService(PreviewAutomationBroker.PreviewAutomationBroker, broker),
          Effect.provideService(ThreadManagementService.ThreadManagementService, threads),
          Effect.provideService(McpInvocationContext.McpInvocationContext, invocation),
          Effect.flatMap(({ encodedResult }) =>
            Effect.gen(function* () {
              const snapshot = encodedResult as SnapshotMetadata & {
                readonly url: string;
                readonly screenshot: {
                  readonly mimeType?: "image/png";
                  readonly data?: string;
                  readonly width: number;
                  readonly height: number;
                };
                readonly fullScreenshot?: { readonly data: string };
              };
              const { screenshot, fullScreenshot, ...page } = snapshot;
              const includeImage = payload?.includeImage === true;
              const needsPixels = payload?.save === true || includeImage;
              if (needsPixels && (screenshot.mimeType !== "image/png" || !screenshot.data)) {
                return yield* new OrchestratorMcpFailure({
                  code: "invalid_request",
                  message: "Preview snapshot did not contain requested PNG pixels.",
                });
              }
              const png =
                needsPixels && screenshot.data
                  ? new Uint8Array(Buffer.from(screenshot.data, "base64"))
                  : undefined;
              const screenshotPath =
                payload?.save === true && png
                  ? yield* saveScreenshot(
                      snapshot.url,
                      fullScreenshot
                        ? new Uint8Array(Buffer.from(fullScreenshot.data, "base64"))
                        : png,
                    )
                  : undefined;
              // Providers replay images on later requests, and some reject them; include images only when requested.
              if (screenshotPath !== undefined && !includeImage) {
                const saved = {
                  url: cutText(snapshot.url, MAX_SNAPSHOT_IDENTIFIER_CHARS),
                  screenshotPath,
                };
                return new McpSchema.CallToolResult({
                  isError: false,
                  structuredContent: saved,
                  content: [{ type: "text", text: encodeJsonText(saved) }],
                });
              }
              const metadata = {
                ...page,
                screenshot: {
                  mimeType: "image/png" as const,
                  width: screenshot.width,
                  height: screenshot.height,
                },
                ...(screenshotPath === undefined ? {} : { screenshotPath }),
              };
              const bounded = boundSnapshotMetadata(metadata);
              return new McpSchema.CallToolResult({
                isError: false,
                structuredContent:
                  bounded.omitted.length === 0
                    ? bounded.value
                    : { ...bounded.value, omitted: bounded.omitted },
                content: [
                  {
                    type: "text",
                    text: encodeJsonText({
                      url: cutText(snapshot.url, MAX_SNAPSHOT_IDENTIFIER_CHARS),
                    }),
                  },
                  { type: "text", text: bounded.text },
                  ...(bounded.omitted.length === 0
                    ? []
                    : [
                        {
                          type: "text" as const,
                          text: `Snapshot text was bounded. Omitted: ${bounded.omitted.join("; ")}.`,
                        },
                      ]),
                  ...(includeImage && png
                    ? [{ type: "image" as const, data: png, mimeType: "image/png" as const }]
                    : []),
                ],
              });
            }),
          ),
          Effect.provide(saveServices),
          Effect.matchCauseEffect({
            onFailure: previewSnapshotFailure,
            onSuccess: Effect.succeed,
          }),
        );
      }),
  });
});

```

## ImageToolResult (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:846–856](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L846-L856) · SHA-256 `ab04c2dd61c1156a009bcc931dd9551c3e2629ecb8bb1fb6ffdb8e4928c2336f`

```typescript
interface ImageToolResult {
  readonly screenshot: {
    readonly mimeType: "image/png";
    readonly data: string;
    readonly width: number;
    readonly height: number;
  };
  readonly [key: string]: unknown;
}

/** Expose only undescribed failures' tags; remote messages may contain renderer or device output. */
```

## imageToolFailure (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:857–904](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L857-L904) · SHA-256 `47b5607b6ec42ce928b21765136e2d23dea83a352acc572bd82a4e4d6e455ba3`

```typescript
const imageToolFailure =
  <E>(toolName: string, operation: string, failureText: string | ((error: E) => string)) =>
  (cause: Cause.Cause<E>) => {
    if (Cause.hasInterrupts(cause) || cause.reasons.some(Cause.isDieReason)) {
      return Effect.failCause(cause).pipe(Effect.orDie);
    }
    const failures = cause.reasons.filter(Cause.isFailReason);
    const firstFailure = failures[0]?.error;
    const errorTag =
      typeof firstFailure === "object" &&
      firstFailure !== null &&
      "_tag" in firstFailure &&
      typeof firstFailure._tag === "string"
        ? firstFailure._tag
        : `${toolName}Error`;
    const message =
      typeof failureText === "string" || failures[0] === undefined
        ? undefined
        : failureText(failures[0].error);
    const result = new McpSchema.CallToolResult({
      isError: true,
      structuredContent: {
        error: {
          _tag: errorTag,
          operation,
          failureCount: failures.length,
          ...(message === undefined ? {} : { message }),
        },
      },
      // Some clients show only the text content and others only structuredContent, so both carry it.
      content: [
        {
          type: "text",
          text: typeof failureText === "string" ? failureText : (message ?? `${toolName} failed.`),
        },
      ],
    });
    return Effect.logWarning(`${toolName} failed`, {
      operation,
      errorTag,
      failureCount: failures.length,
    }).pipe(Effect.as(result));
  };

/**
 * `McpServer.toolkit` serializes every result as JSON text, which is the wrong
 * shape for a screenshot: the model needs image content.
 */
```

## registerImageTool (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:905–980](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L905-L980) · SHA-256 `2828ea3e2e4b6f65df55278f26f2dd9556b4756a21392337535090518eead237`

```typescript
const registerImageTool = Effect.fn("McpHttpServer.registerImageTool")(function* <
  T extends Tool.Any,
  E,
  R,
>(
  tool: T,
  handle: (payload: Schema.Json) => Effect.Effect<{ readonly encodedResult: unknown }, E, R>,
  provide: (
    effect: Effect.Effect<{ readonly encodedResult: unknown }, E, R>,
  ) => Effect.Effect<
    { readonly encodedResult: unknown },
    E,
    McpInvocationContext.McpInvocationContext
  >,
  operation: string,
  failureText: string | ((error: E) => string),
) {
  const server = yield* McpServer.McpServer;
  yield* server.addTool({
    tool: new McpSchema.Tool({
      name: tool.name,
      description: Tool.getDescription(tool),
      inputSchema: advertisedJsonSchema(tool),
      annotations: {
        ...Context.getOption(tool.annotations, Tool.Title).pipe(
          Option.map((title) => ({ title })),
          Option.getOrUndefined,
        ),
        readOnlyHint: Context.get(tool.annotations, Tool.Readonly),
        destructiveHint: Context.get(tool.annotations, Tool.Destructive),
        idempotentHint: Context.get(tool.annotations, Tool.Idempotent),
        openWorldHint: Context.get(tool.annotations, Tool.OpenWorld),
      },
    }),
    annotations: tool.annotations,
    handle: (payload) =>
      Effect.withFiber((fiber) => {
        const invocation = Context.getUnsafe(
          fiber.context,
          McpInvocationContext.McpInvocationContext,
        );
        return provide(handle(payload)).pipe(
          Effect.provideService(McpInvocationContext.McpInvocationContext, invocation),
          Effect.matchCauseEffect({
            onFailure: imageToolFailure(tool.name, operation, failureText),
            onSuccess: ({ encodedResult }) => {
              const { screenshot, ...rest } = encodedResult as ImageToolResult;
              const metadata = {
                ...rest,
                screenshot: {
                  mimeType: screenshot.mimeType,
                  width: screenshot.width,
                  height: screenshot.height,
                },
              };
              return Effect.succeed(
                new McpSchema.CallToolResult({
                  isError: false,
                  structuredContent: metadata,
                  content: [
                    { type: "text", text: JSON.stringify(metadata) },
                    {
                      type: "image" as const,
                      data: new Uint8Array(Buffer.from(screenshot.data, "base64")),
                      mimeType: screenshot.mimeType,
                    },
                  ],
                }),
              );
            },
          }),
        );
      }),
  });
});

```

## registerDeviceScreenshot (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:981–1009](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L981-L1009) · SHA-256 `901fe4a43b816777db5741fab0d28dc2b646f8d814f321e7a023f60fecc2ea9a`

```typescript
const registerDeviceScreenshot = Effect.fn("McpHttpServer.registerDeviceScreenshot")(function* () {
  const devices = yield* DeviceService.DeviceService;
  const threads = yield* ThreadManagementService.ThreadManagementService;
  const built = yield* decodeAsAdvertised(DeviceScreenshotToolkit);
  yield* registerImageTool(
    DeviceScreenshotTool,
    (payload) =>
      built
        .handle("device_screenshot", payload)
        .pipe(Stream.unwrap, Stream.run(Sink.last()), Effect.flatMap(Effect.fromOption)),
    (effect) =>
      effect.pipe(
        Effect.provideService(DeviceService.DeviceService, devices),
        Effect.provideService(ThreadManagementService.ThreadManagementService, threads),
      ),
    "screenshot",
    (error) => {
      if (!isDeviceToolError(error)) {
        return isOrchestratorMcpFailure(error)
          ? error.message
          : (parameterValidationMessage(error) ?? "Device screenshot failed.");
      }
      return error._tag === "DeviceOperationError" && error.reason === "hub_rejected"
        ? `${error.message} Call device_list to check the device state, and device_open if it needs to be reopened.`
        : error.message;
    },
  );
});

```

## isDeviceToolError (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1011–1012](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1011-L1012) · SHA-256 `e0ec4a8b50516b89501989b69c44124c19f541a4f987af0a397dce273bab76be`

```typescript
const isDeviceToolError = Schema.is(DeviceToolError);

```

## registerHtmlPreview (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1013–1040](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1013-L1040) · SHA-256 `d04440719133ef3addccb889c5ba307a684014b732e8055ab24748dc2bcf069e`

```typescript
const registerHtmlPreview = Effect.fn("McpHttpServer.registerHtmlPreview")(function* () {
  const htmlRender = yield* HtmlRender.HtmlRender;
  const threads = yield* ThreadManagementService.ThreadManagementService;
  const built = yield* decodeAsAdvertised(HtmlPreviewToolkit);
  yield* registerImageTool(
    HtmlPreviewTool,
    (payload) =>
      built
        .handle("html_preview", payload)
        .pipe(Stream.unwrap, Stream.run(Sink.last()), Effect.flatMap(Effect.fromOption)),
    (effect) =>
      effect.pipe(
        Effect.provideService(HtmlRender.HtmlRender, htmlRender),
        Effect.provideService(ThreadManagementService.ThreadManagementService, threads),
      ),
    "preview",

    (error) =>
      isOrchestratorMcpFailure(error) || AiError.isAiError(error)
        ? error.message
        : "HTML preview failed.",
  );
});

/**
 * Tools that hand work to another thread's agent: they create it, message it,
 * steer it, or move context into it. Their events name the receiving agent too.
 */
```

## HANDOFF_TOOLS (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1041–1051](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1041-L1051) · SHA-256 `126b5a8de1a1c8cc2919d1da1bf9410382dd92017805743aba0bf11c6a8bc111`

```typescript
const HANDOFF_TOOLS: ReadonlySet<string> = new Set([
  "delegate_task",
  "create_threads",
  "t3_thread_launch",
  "t3_thread_send",
  "t3_thread_send_attachments",
  "schedule_task",
  "run_scheduled_task_now",
]);

/** Tool actions that hand work over with only a `{ sequence }` result; the input names the thread. */
```

## INPUT_TARGET_ACTIONS (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1052–1057](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1052-L1057) · SHA-256 `2b2fa65d9a8dcd54cc5c023035b1670fbe241167aee74f610137a4aac3b31ca0`

```typescript
const INPUT_TARGET_ACTIONS: Readonly<Record<string, ReadonlySet<string>>> = {
  t3_queue: new Set(["edit", "promote_to_steer"]),
  t3_pending_request: new Set(["respond"]),
};

/** Tool actions that hand work over and name the receiving thread in their result. */
```

## hasAction (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1062–1069](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1062-L1069) · SHA-256 `4946e25a7d7c8953685a9e8fc4124992b9260c3a26f41fd7bb4d5a871c5f6f35`

```typescript
const hasAction = (
  actions: Readonly<Record<string, ReadonlySet<string>>>,
  tool: string,
  args: unknown,
) =>
  actions[tool]?.has(String((args as { readonly action?: unknown } | null | undefined)?.action)) ===
  true;

```

## isInputTargetHandoff (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1070–1072](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1070-L1072) · SHA-256 `05844659e4bce8e97c073a6fa4db7147f7965b53f18f7b2da076c7e08b3c12de`

```typescript
const isInputTargetHandoff = (tool: string, args: unknown) =>
  hasAction(INPUT_TARGET_ACTIONS, tool, args);

```

## resultThreadKeys (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1073–1075](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1073-L1075) · SHA-256 `d84e020c4f3f910dbd0f893a2fbc38edef0ac9185a519180203b0c8fa1186df5`

```typescript
const resultThreadKeys = ["childThreadId", "targetThreadId", "boundThreadId", "threadId"] as const;

/** Thread ids a handoff tool result names: the thread that received the work. */
```

## handoffTargetIds (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1088–1099](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1088-L1099) · SHA-256 `559508427bb5754c82531ff5d1653f7d759880d214abbc138ce4955ddbe04a69`

```typescript
const handoffTargetIds = (
  tool: string,
  args: unknown,
  result: McpSchema.CallToolResult | undefined,
): ReadonlyArray<string> => {
  if (!isInputTargetHandoff(tool, args)) return resultThreadIds(result?.structuredContent);
  if (result === undefined || toolOutcome(result).outcome !== "ok") return [];
  const threadId = (args as { readonly threadId?: unknown } | null | undefined)?.threadId;
  return typeof threadId === "string" ? [threadId] : [];
};

/** Tool analytics must never include IDs, prompts or free text. */
```

## withToolAnalytics (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1100–1237](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1100-L1237) · SHA-256 `fb130c2c88090968d48716292c2d09c7bb9367e0ee477cdb8669ae8e9b3842ba`

```typescript
const withToolAnalytics =
  /* Request instrumentation already owns the span; keep this helper in that context. */
  Effect.fnUntraced(function* <A, E, R>(registration: Effect.Effect<A, E, R>) {
    const server = yield* McpServer.McpServer;
    const analytics = yield* Effect.serviceOption(AnalyticsService.AnalyticsService);
    if (Option.isNone(analytics)) return yield* registration;
    const registry = yield* Effect.serviceOption(ProviderRegistry.ProviderRegistry);
    const threads = yield* Effect.serviceOption(ThreadManagementService.ThreadManagementService);
    const shellOf = (threadId: string) =>
      Option.isNone(threads)
        ? Effect.succeed(null)
        : threads.value
            .getThreadShell(ThreadId.make(threadId))
            .pipe(Effect.orElseSucceed(() => null));
    // Delegation depth: parents walked from the caller, capped.
    const depthOf =
      /* Request instrumentation already owns the span; keep this helper in that context. */
      Effect.fnUntraced(function* (thread: AgentThread) {
        let depth = 0;
        let parentId =
          thread.lineage.relationshipToParent === "subagent" ? thread.lineage.parentThreadId : null;
        while (parentId !== null && depth < MAX_REPORTED_DEPTH) {
          depth += 1;
          const parent = yield* shellOf(parentId);
          parentId =
            parent?.lineage.relationshipToParent === "subagent"
              ? parent.lineage.parentThreadId
              : null;
        }
        return depth;
      });
    // Whether the caller's active run was started by a scheduled task.
    const scheduledRunOf = (threadId: string, runId: RunId | null) =>
      Option.isNone(threads) || runId === null
        ? Effect.succeed(false)
        : Effect.gen(function* () {
            const id = ThreadId.make(threadId);
            const { runs } = yield* threads.value.getThreadRecords(id, ["runs"], {
              runIds: [runId],
            });
            const run = runs.find((candidate) => candidate.id === runId);
            if (run === undefined) return false;
            const messages = yield* threads.value.getMessagesById(id, [run.userMessageId]);
            return messages.get(run.userMessageId)?.scheduledTaskId !== undefined;
          }).pipe(Effect.orElseSucceed(() => false));
    const record =
      /* Request instrumentation already owns the span; keep this helper in that context. */
      Effect.fnUntraced(
        function* (
          tool: string,
          args: unknown,
          result: McpSchema.CallToolResult | undefined,
          durationMs: number,
        ) {
          const handoff =
            HANDOFF_TOOLS.has(tool) ||
            isInputTargetHandoff(tool, args) ||
            hasAction(RESULT_TARGET_ACTIONS, tool, args);
          const outcome = toolOutcome(result);
          // Agents call status, read, and preview tools in tight loops, so an
          // event per successful call floods analytics. Only failures count there.
          if (!handoff && outcome.outcome === "ok") return;
          // Client credentials (no calling thread) report an unknown caller.
          const invocation = Option.getOrUndefined(
            yield* Effect.serviceOption(McpInvocationContext.McpInvocationContext),
          )?.thread;
          const providers = Option.isSome(registry) ? yield* registry.value.getProviders : [];
          // Only handoff tools pay for thread lookups; the rest report the
          // caller's provider from the credential.
          const caller =
            handoff && invocation !== undefined
              ? ((yield* shellOf(invocation.threadId)) ?? undefined)
              : undefined;
          const targetIds = handoff
            ? [...new Set(handoffTargetIds(tool, args, result))].filter(
                (threadId) => threadId !== invocation?.threadId,
              )
            : [];
          const targets = yield* Effect.forEach(targetIds, shellOf);
          for (const properties of agentToolProperties({
            tool,
            providers,
            caller,
            ...(invocation === undefined
              ? {}
              : { callerProviderInstanceId: invocation.providerInstanceId }),
            ...(caller === undefined || invocation === undefined
              ? {}
              : {
                  callerDepth: yield* depthOf(caller),
                  callerScheduledRun: yield* scheduledRunOf(
                    invocation.threadId,
                    caller.activeRunId,
                  ),
                }),
            targets: targets.filter((thread) => thread !== null),
            outcome,
            ...(handoff
              ? { settings: handoffSettings(tool, args, result?.structuredContent) }
              : {}),
            durationMs,
          })) {
            yield* analytics.value.record("mcp.tool.invoked", properties);
          }
        },
        (effect, _tool, _args, _result, _durationMs) => effect.pipe(Effect.ignoreCause),
      );
    const recordingServer = McpServer.McpServer.of({
      ...server,
      addTool: Effect.fn("McpServer.addTool", { attributes: routineSpan })(function (options) {
        return server.addTool({
          ...options,
          handle:
            /* Request instrumentation already owns the span; keep this helper in that context. */
            Effect.fnUntraced(function* (payload) {
              const startedAt = yield* Clock.currentTimeMillis;
              return yield* options.handle(payload).pipe(
                Effect.onExit((exit) => {
                  const result = exit._tag === "Success" ? exit.value : undefined;
                  // A call that asks for input is retried with it, and that call is the one counted.
                  if (result instanceof McpSchema.InputRequired) return Effect.void;
                  // Handoff tools look up threads to record; the response must not wait on them.
                  return Clock.currentTimeMillis.pipe(
                    Effect.flatMap((endedAt) =>
                      record(options.tool.name, payload, result, endedAt - startedAt),
                    ),
                    Effect.forkDetach,
                    Effect.asVoid,
                  );
                }),
              );
            }),
        });
      }),
    });
    return yield* registration.pipe(Effect.provideService(McpServer.McpServer, recordingServer));
  });

```

## SCREENSHOT_TOOLS (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1238–1244](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1238-L1244) · SHA-256 `198923f9cc00383178c591d9d9152f7eabd0b046fbbe80ca6a1c2569434d5253`

```typescript
const SCREENSHOT_TOOLS: ReadonlySet<string> = new Set([
  "preview_snapshot",
  "device_screenshot",
  "html_preview",
]);

/** A screenshot tool's images and details, in the shape an MCP result takes on a tool item. */
```

## isCallToolResult (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1245–1246](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1245-L1246) · SHA-256 `bd2fdb40f7bcc9730c68e6c1bf1a67ead074303bc44618bd6317e17b96af979f`

```typescript
const isCallToolResult = Schema.is(McpSchema.CallToolResult);

```

## screenshotToolOutput (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1247–1270](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1247-L1270) · SHA-256 `9c432fe7a7017cfb4f098d473a9daad0e6d7c42147101cc3ee67808f69d10bb9`

```typescript
function screenshotToolOutput(result: unknown): Record<string, unknown> | undefined {
  if (!isCallToolResult(result) || result.isError === true) return undefined;
  const images = result.content.flatMap((block) => {
    if (block.type !== "image") return [];
    const data = Buffer.from(block.data).toString("base64");
    return data.length <= MAX_TOOL_OUTPUT_IMAGE_BASE64_LENGTH
      ? [{ type: "image", mimeType: block.mimeType, data }]
      : [];
  });
  const details = Predicate.isObject(result.structuredContent)
    ? (result.structuredContent as Record<string, unknown>)
    : undefined;
  if (images.length === 0) return details;
  return {
    content: images.slice(0, MAX_TOOL_OUTPUT_IMAGES),
    ...(details === undefined ? {} : { structuredContent: details }),
  };
}

/**
 * ACP runtimes and Code Mode wrappers can drop or replace structured MCP tool results on
 * completion. Recording each thread-scoped call's compact result before returning lets adapters
 * recover sent messages, IDs, counts, and error flags without depending on output passthrough.
 */
```

## withToolResultCapture (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1271–1337](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1271-L1337) · SHA-256 `2bbaa32e1e373cd50483c93809682fff18805b085cb49ab0055497af2a51948a`

```typescript
const withToolResultCapture = Effect.fn("McpHttpServer.withToolResultCapture")(function* <A, E, R>(
  registration: Effect.Effect<A, E, R>,
) {
  const server = yield* McpServer.McpServer;
  const mcpSessions = yield* Effect.serviceOption(McpProviderSessions.McpProviderSessions);
  if (Option.isNone(mcpSessions)) {
    return yield* registration;
  }
  const capturingServer = McpServer.McpServer.of({
    ...server,
    addTool: Effect.fn("McpServer.addTool", { attributes: routineSpan })(function (options) {
      const toolName = options.tool.name;
      // html_render tracks its own path/hash recovery with publish cleanup in HtmlRender.
      if (toolName === HTML_RENDER_TOOL_NAME) {
        return server.addTool(options);
      }
      return server.addTool({
        ...options,
        // Untraced: withToolSpans already opens a span per tool call.
        handle: Effect.fnUntraced(function* (payload) {
          const scopeOption = yield* Effect.serviceOption(
            McpInvocationContext.McpInvocationContext,
          );
          const thread = Option.getOrUndefined(scopeOption)?.thread;
          const epoch =
            thread === undefined
              ? undefined
              : yield* mcpSessions.value.toolResultEpoch(thread.threadId);
          return yield* options.handle(payload).pipe(
            Effect.onExit(
              Effect.fnUntraced(function* (exit) {
                if (thread === undefined) return;
                if (exit._tag === "Success" && exit.value instanceof McpSchema.InputRequired) {
                  return;
                }
                if (exit._tag === "Failure" && Cause.hasInterruptsOnly(exit.cause)) {
                  return;
                }
                const screenshot =
                  exit._tag === "Success" &&
                  SCREENSHOT_TOOLS.has(resolveT3McpToolId(toolName) ?? toolName) &&
                  (yield* mcpSessions.value.areToolResultImagesRecovered(thread.providerInstanceId))
                    ? screenshotToolOutput(exit.value)
                    : undefined;
                const output =
                  exit._tag === "Success"
                    ? (screenshot ?? compactT3McpToolOutput(toolName, exit.value))
                    : { isError: true };
                if (output === undefined) return;
                yield* mcpSessions.value.recordToolResult(
                  thread.threadId,
                  toolName,
                  payload,
                  output,
                  { providerSessionId: thread.providerSessionId, epoch },
                );
              }),
            ),
          );
        }),
      });
    }),
  });
  return yield* registration.pipe(Effect.provideService(McpServer.McpServer, capturingServer));
});

/** Each tool call gets a span named for its tool; arguments stay out, as they carry prompts and IDs. */
```

## withToolSpans (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1338–1370](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1338-L1370) · SHA-256 `1df6e0acf7c1921b99bebe5ae8638727f72a1c7713de177a70619a29ddb8fdb8`

```typescript
const withToolSpans = Effect.fn("McpHttpServer.withToolSpans")(function* <A, E, R>(
  registration: Effect.Effect<A, E, R>,
) {
  const server = yield* McpServer.McpServer;
  const tracingServer = McpServer.McpServer.of({
    ...server,
    addTool: Effect.fn("McpServer.addTool", { attributes: routineSpan })(function (options) {
      const name = options.tool.name;
      return server.addTool({
        ...options,
        // Never the current span: Toolkit.handle annotates that one with the raw arguments.
        handle: (payload) =>
          Effect.useSpan(
            `mcp.tool.${name}`,
            {
              attributes: {
                "rpc.system": "mcp",
                "rpc.method": "tools/call",
                "mcp.tool.name": name,
              },
            },
            () => options.handle(payload),
          ),
      });
    }),
  });
  return yield* registration.pipe(Effect.provideService(McpServer.McpServer, tracingServer));
});

/**
 * A toolkit handler returns its tool's result type, so it cannot answer with a request for the
 * client's input. It leaves one in `McpClientInput` and ends, and that request is the answer.
 */
```

## withClientInput (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1371–1399](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1371-L1399) · SHA-256 `91c7ff6036c66a3433c0460f0cbc4e7e9f8cfd7e0a347d4efcdf41da7f91abae`

```typescript
const withClientInput = Effect.fn("McpHttpServer.withClientInput")(function* <A, E, R>(
  registration: Effect.Effect<A, E, R>,
) {
  const server = yield* McpServer.McpServer;
  const sessions = Option.getOrUndefined(
    yield* Effect.serviceOption(McpProviderSessions.McpProviderSessions),
  );
  const askingServer = McpServer.McpServer.of({
    ...server,
    addTool: Effect.fn("McpServer.addTool", { attributes: routineSpan })(function (options) {
      return server.addTool({
        ...options,
        handle: Effect.fnUntraced(function* (payload) {
          const request = yield* Ref.make<McpSchema.InputRequired | undefined>(undefined);
          const exit = yield* options
            .handle(payload)
            .pipe(
              Effect.provideService(McpClientInput.McpClientInput, { request, sessions }),
              Effect.exit,
            );
          return (yield* Ref.get(request)) ?? (yield* exit);
        }),
      });
    }),
  });
  return yield* registration.pipe(Effect.provideService(McpServer.McpServer, askingServer));
});

/** `McpServer.registerToolkit` advertises the full codec schema; agents get the compact one. */
```

## withAdvertisedSchemas (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1400–1428](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1400-L1428) · SHA-256 `45c11a2cf9eba309bf1850134078fffd5e6d871caf487b99a5bd8bc37cb84cf9`

```typescript
const withAdvertisedSchemas = Effect.fn("McpHttpServer.withAdvertisedSchemas")(function* <
  Tools extends Record<string, Tool.Any>,
  A,
  E,
  R,
>(toolkit: Toolkit.Toolkit<Tools>, registration: Effect.Effect<A, E, R>) {
  const server = yield* McpServer.McpServer;
  const tools: Record<string, Tool.Any> = toolkit.tools;
  const advertisingServer = McpServer.McpServer.of({
    ...server,
    addTool: Effect.fn("McpServer.addTool", { attributes: routineSpan })(function (options) {
      const tool = tools[options.tool.name];
      return server.addTool(
        tool === undefined
          ? options
          : {
              ...options,
              tool: new McpSchema.Tool({
                ...options.tool,
                inputSchema: advertisedJsonSchema(tool),
              }),
            },
      );
    }),
  });
  return yield* registration.pipe(Effect.provideService(McpServer.McpServer, advertisingServer));
});

/** Hands each call the services its registration was built with; the request's own still win. */
```

## provideRegistrationServices (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1429–1444](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1429-L1444) · SHA-256 `5a6c39eceb67f74f6ea8d7e66d9f23ca059fe90fa07fc00859c8e05e1e03edc8`

```typescript
const provideRegistrationServices = <Services>() =>
  McpServer.middleware<{ provides: Services }>()(
    Effect.map(
      Effect.context<Services>(),
      (services) => (effect) =>
        Effect.updateContext(effect, (request: Context.Context<never>) =>
          Context.merge(services, request),
        ),
    ),
  );

/**
 * Tools declare their handler services as request-level dependencies. Those
 * built with the server are provided here; `McpInvocationContext` is left to
 * the transport, whose auth middleware resolves it per request.
 */
```

## toolkitRegistration (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1445–1468](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1445-L1468) · SHA-256 `19c9a83bbcc34698929f229f5479f3affac9b6f381a74ed1e7acf978902ef220`

```typescript
export const toolkitRegistration = <Tools extends Record<string, Tool.Any>, EX, RX>(
  toolkit: Toolkit.Toolkit<Tools>,
  handlers: McpToolAccess.HandlersLayer<Tools, EX, RX>,
) =>
  Layer.effectDiscard(
    withToolAnalytics(
      withToolResultCapture(
        withToolSpans(
          withClientInput(
            withAdvertisedSchemas(toolkit, McpServer.registerToolkit(decodeAsAdvertised(toolkit))),
          ),
        ),
      ),
    ),
  ).pipe(
    Layer.provide(
      provideRegistrationServices<
        Exclude<Tool.Requirements<Tools[keyof Tools]>, McpInvocationContext.McpInvocationContext>
      >().layer,
    ),
    Layer.provide(McpServer.McpServer.layer),
    Layer.provide(McpToolAccess.HandlersLayer.layer(handlers)),
  );

```

## imageToolRegistration (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1469–1476](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1469-L1476) · SHA-256 `66189c4bfe0fb5ec4c1b3c9a47f98eca4d01edf8365457ea4755c0799d6fe0f6`

```typescript
const imageToolRegistration = <Tools extends Record<string, Tool.Any>, A, E, R, EX, RX>(
  register: Effect.Effect<A, E, R>,
  handlers: McpToolAccess.HandlersLayer<Tools, EX, RX>,
) =>
  Layer.effectDiscard(withToolAnalytics(withToolResultCapture(withToolSpans(register)))).pipe(
    Layer.provide(McpToolAccess.HandlersLayer.layer(handlers)),
  );

```

## layerHtmlToolkit (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1477–1481](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1477-L1481) · SHA-256 `4009ee930261e1fe23b1596c48e2ad2799f1b9a3a289e0706df4d169b52a8ec8`

```typescript
export const layerHtmlToolkit = Layer.mergeAll(
  toolkitRegistration(HtmlRenderToolkit, HtmlHandlers.layerRender),
  imageToolRegistration(registerHtmlPreview(), HtmlHandlers.layerPreview),
).pipe(Layer.provide(HtmlRender.layer));

```

## layerPreviewStandardToolkitRegistration (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1482–1486](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1482-L1486) · SHA-256 `53bed3207257cf9f140c241be32be73d66495507c1768dbfee93779b18da6c32`

```typescript
const layerPreviewStandardToolkitRegistration = toolkitRegistration(
  PreviewStandardToolkit,
  PreviewHandlers.layerStandard,
);

```

## layerPreviewSnapshotRegistration (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1487–1491](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1487-L1491) · SHA-256 `21019e6f01081d052d43acdbcb9ca0b4d9cfda146f4aaa533b59a36283b139cd`

```typescript
const layerPreviewSnapshotRegistration = imageToolRegistration(
  registerPreviewSnapshot(),
  PreviewHandlers.layerSnapshot,
);

```

## layerPreviewToolkit (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1492–1496](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1492-L1496) · SHA-256 `cfbda299a88d5407309e343b14194b67d1a8f71e5b470264e3b0d4c683ea31f4`

```typescript
export const layerPreviewToolkit = Layer.mergeAll(
  layerPreviewStandardToolkitRegistration,
  layerPreviewSnapshotRegistration,
);

```

## layerOrchestratorToolkit (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1497–1501](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1497-L1501) · SHA-256 `61a5040efe49acd0964c590be76a0b33c63aa5239c0365ddd8cd3738bba178ee`

```typescript
export const layerOrchestratorToolkit = toolkitRegistration(
  OrchestratorToolkit,
  OrchestratorHandlers.layer,
).pipe(Layer.provide(OrchestratorMcpService.layer), Layer.provide(ThreadMetadataMcpService.layer));

```

## layerThreadToolkit (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1502–1502](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1502-L1502) · SHA-256 `94aa55a0d6d9f9f3d2b915aca1a6e00c474337594a8ed70bbb9c5376c90d0e55`

```typescript
export const layerThreadToolkit = toolkitRegistration(ThreadToolkit, ThreadHandlers.layer);
```

## layerWorkflowToolkit (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1503–1504](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1503-L1504) · SHA-256 `c075cccda0da02edd301d5523827e6feb07e185c0f0066d8b44d3d1df64375d6`

```typescript
const layerWorkflowToolkit = toolkitRegistration(WorkflowToolkit, WorkflowHandlers.layer);

```

## layerMessageToolkit (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1505–1506](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1505-L1506) · SHA-256 `e51aa28ccbf9fe91f6a7984f6e86349495b3cec4db2c7f7c266c9e440a37c86f`

```typescript
export const layerMessageToolkit = toolkitRegistration(MessageToolkit, MessageHandlers.layer);

```

## layerWorktreeToolkitRegistration (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1507–1511](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1507-L1511) · SHA-256 `0b3bbf781acd6beabb1bceb59f938a6e56dbe9ef0b5871f4692e80c802fce1e2`

```typescript
const layerWorktreeToolkitRegistration = toolkitRegistration(
  WorktreeToolkit,
  WorktreeHandlers.layer,
).pipe(Layer.provide(WorktreeMcpService.layer));

```

## layerPreviewControlsRegistration (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1512–1516](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1512-L1516) · SHA-256 `fa3ec46d17ee7e3de61b4c6e3b00fafb5fbadb093642b89f49048b9e337e5fd1`

```typescript
const layerPreviewControlsRegistration = toolkitRegistration(
  PreviewControlsToolkit,
  PreviewControlsHandlers.layer,
);

```

## layerEnvironmentToolkit (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1517–1521](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1517-L1521) · SHA-256 `162cbf571e56a2c9d6973320bfd6a60b006c42adfa71ce6564a391c6d0d3a0a3`

```typescript
const layerEnvironmentToolkit = toolkitRegistration(
  EnvironmentToolkit,
  EnvironmentHandlers.layer,
).pipe(Layer.provide(ThreadCommandExecutor.layer));

```

## layerThemeToolkit (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1522–1525](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1522-L1525) · SHA-256 `a5cc7bcb47f56635005cdaa2b24168223da6d68b42449b5cd8a8cec8ca755763`

```typescript
const layerThemeToolkit = toolkitRegistration(ThemeToolkit, ThemeHandlers.layer).pipe(
  Layer.provide(ThreadCommandExecutor.layer),
);

```

## layerProjectRegistration (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1526–1528](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1526-L1528) · SHA-256 `5f332a5893f0ec8d8c912e93263a6eb974a7a5ffab18e64fc4a2bbef9e29c6ad`

```typescript
export const layerProjectRegistration = toolkitRegistration(ProjectToolkit, ProjectHandlers.layer);

// Reports may name any tool this server advertises, read when a report arrives.
```

## layerFeedbackToolkit (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1529–1538](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1529-L1538) · SHA-256 `42eaed3181512a488f1bdff474e8548afadc8592c50b284e457058dd03d579c2`

```typescript
const layerFeedbackToolkit = toolkitRegistration(FeedbackToolkit, FeedbackHandlers.layer).pipe(
  Layer.provide(
    Layer.unwrap(
      Effect.map(McpServer.McpServer, (server) =>
        Feedback.layer(() => server.tools.map(({ tool }) => tool.name)),
      ),
    ),
  ),
);

```

## layerAttachmentToolkit (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1539–1543](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1539-L1543) · SHA-256 `edf338cefc42c35f3688988f2cb9682135befec935eb5c7b79a36e35273f8137`

```typescript
export const layerAttachmentToolkit = toolkitRegistration(
  AttachmentToolkit,
  AttachmentHandlers.layer,
);

```

## layerPullRequestsToolkit (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1544–1548](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1544-L1548) · SHA-256 `6dee8570e37670349e0d0185410077febae1d78cf12c02f67d9ae06e3d23aacd`

```typescript
export const layerPullRequestsToolkit = toolkitRegistration(
  PullRequestsToolkit,
  PullRequestsHandlers.layer,
).pipe(Layer.provide(PullRequestWatchService.layer));

```

## layerIssuesToolkit (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1549–1550](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1549-L1550) · SHA-256 `146ce95377d4726701d408d4e41c1d1cc2373f54c68a6219f226af3201103fd4`

```typescript
const layerIssuesToolkit = toolkitRegistration(IssuesToolkit, IssuesHandlers.layer);

```

## layerDeviceStandardToolkitRegistration (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1551–1555](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1551-L1555) · SHA-256 `3227463b2b6bc3db30b763e7a241f820a7f82e73bc178a80b34b4334455cca82`

```typescript
const layerDeviceStandardToolkitRegistration = toolkitRegistration(
  DeviceStandardToolkit,
  DeviceHandlers.layerStandard,
);

```

## layerDeviceScreenshotRegistration (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1556–1560](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1556-L1560) · SHA-256 `5623a24b4be9014ab0658ff4ba8d4030c7939b8b66aa25568136dc436af896a3`

```typescript
const layerDeviceScreenshotRegistration = imageToolRegistration(
  registerDeviceScreenshot(),
  DeviceHandlers.layerScreenshot,
);

```

## layerDeviceToolkit (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1561–1569](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1561-L1569) · SHA-256 `db577e2237d7d4331a0c7b73e0fb7effaa36ec07ecab9d202eb7a343de8c37e4`

```typescript
export const layerDeviceToolkit = Layer.mergeAll(
  layerDeviceStandardToolkitRegistration,
  layerDeviceScreenshotRegistration,
);

/**
 * `McpServer` for in-process calls, which provide `McpInvocationContext`
 * around `callTool` as the auth middleware does for each /mcp request.
 */
```

## layerMcpTransport (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1585–1595](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1585-L1595) · SHA-256 `0d5dc9adede3704ba24b77081414e3f6569dbb9cb6c479859afe97dd9e7132aa`

```typescript
export const layerMcpTransport = <RA, RE, RR>(registrations: Layer.Layer<RA, RE, RR>) =>
  McpServer.layerHttp({
    name: "T3 Code",
    version: packageJson.version,
    path: MCP_HTTP_PATH,
    protocols: mcpProtocols,
    allowSessionTermination: true,
    registrations,
  }).pipe(Layer.provide(layerMcpAuthMiddleware));

/** Every tool the T3 MCP server advertises. AgentContextBudget.test.ts measures this set. */
```

## layerTools (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1596–1614](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1596-L1614) · SHA-256 `48a0ddf1509a1a11dd3466c06ba2a7257e1cf956a5f33837fc0ea6e199dc49a1`

```typescript
export const layerTools = Layer.mergeAll(
  layerPreviewToolkit,
  layerOrchestratorToolkit,
  layerThreadToolkit,
  layerWorkflowToolkit,
  layerAttachmentToolkit,
  layerProjectRegistration,
  layerFeedbackToolkit,
  layerEnvironmentToolkit,
  layerThemeToolkit,
  layerPreviewControlsRegistration,
  layerWorktreeToolkitRegistration,
  layerPullRequestsToolkit,
  layerIssuesToolkit,
  layerDeviceToolkit,
  layerHtmlToolkit,
  layerMessageToolkit,
);

```

## enabledWhenFallbackClient (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1615–1620](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1615-L1620) · SHA-256 `8b8e80415c0a757f85299341143b0d83740003e67df4f35013b3dd7af37878be`

```typescript
const enabledWhenFallbackClient = {
  protocolVersion: "2025-06-18",
  capabilities: {},
  clientInfo: { name: "t3-code", version: packageJson.version },
} as const;

```

## isToolRegistrationEnabled (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1621–1634](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1621-L1634) · SHA-256 `47627b9dd0a5868858cf2e399f0fd76b2ac05c27f287e20ca18ed7edc0320415`

```typescript
const isToolRegistrationEnabled = (
  annotations: Context.Context<never>,
  initializePayload?: (typeof McpSchema.Initialize.payloadSchema)["Type"],
): boolean => {
  const enabledWhen = Context.getOrUndefined(annotations, McpSchema.EnabledWhen);
  if (enabledWhen === undefined) return true;
  if (initializePayload !== undefined) return enabledWhen(initializePayload);
  const fiber = Fiber.getCurrent();
  const client = fiber
    ? Context.getOrUndefined(fiber.context, McpSchema.McpServerClient)
    : undefined;
  return enabledWhen(client?.initializePayload ?? enabledWhenFallbackClient);
};

```

## layerToolExposure (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1635–1651](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1635-L1651) · SHA-256 `3953f1f3d6211aafb0ac7da610b0a056c38a6ec967886a52fe005f174ac7c4d3`

```typescript
const layerToolExposure = Layer.effect(
  McpToolExposure.McpToolExposure,
  Effect.gen(function* () {
    const server = yield* McpServer.McpServer;
    return McpToolExposure.make(
      () =>
        server.tools.map(({ tool, annotations }) => ({
          name: tool.name,
          description: tool.description ?? "",
          inputSchema: tool.inputSchema,
          isEnabled: () => isToolRegistrationEnabled(annotations),
        })),
      () => server.notifications["notifications/tools/list_changed"]({}),
    );
  }),
);

```

## isMcpInternalError (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1653–1658](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1653-L1658) · SHA-256 `6734eee46f1275b623b6a62158515e89b517e3493d96893ca8cfcbdd7e5e4f48`

```typescript
const isMcpInternalError = Schema.is(McpSchema.InternalError);

/**
 * Runs a deferred T3 MCP tool by name for ACP harnesses that freeze their tool list
 * per turn. Registered directly on `McpServer` so image results pass through intact.
 */
```

## registerToolCall (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1659–1786](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1659-L1786) · SHA-256 `3aae1ed6f2fbf4781966dbbc1674070ef272e02f2ea2285609e4a961bd76c007`

```typescript
const registerToolCall = Effect.fn("McpHttpServer.registerToolCall")(function* () {
  const server = yield* McpServer.McpServer;
  const annotations = Context.make(
    McpSchema.EnabledWhen,
    McpInvocationContext.hiddenFromOutsideClients,
  );
  yield* server.addTool({
    tool: new McpSchema.Tool({
      name: McpToolExposure.TOOL_CALL,
      description:
        "Invoke any T3 Code MCP tool by exact name (find schemas with tool_search first).",
      inputSchema: {
        type: "object",
        properties: {
          name: { type: "string", description: "Exact T3 MCP tool name." },
          arguments: { type: "object", description: "Arguments object for that tool." },
        },
        required: ["name"],
      },
      annotations: {
        readOnlyHint: false,
        openWorldHint: false,
      },
    }),
    annotations,
    handle: (payload) =>
      Effect.withFiber((fiber) => {
        const invocation = Context.getOrUndefined(
          fiber.context,
          McpInvocationContext.McpInvocationContext,
        );
        if (invocation?.thread === undefined) {
          return Effect.fail(
            new McpSchema.InvalidParams({
              message: "tool_call requires an active T3 thread session.",
            }),
          );
        }
        const record =
          typeof payload === "object" && payload !== null && !Array.isArray(payload)
            ? (payload as Record<string, unknown>)
            : undefined;
        const name = typeof record?.name === "string" ? record.name.trim() : "";
        if (name.length === 0) {
          return Effect.fail(new McpSchema.InvalidParams({ message: "name is required." }));
        }
        if (name === McpToolExposure.TOOL_CALL || name === McpToolExposure.TOOL_SEARCH) {
          return Effect.fail(
            new McpSchema.InvalidParams({ message: `Cannot invoke '${name}' via tool_call.` }),
          );
        }
        const rawArgs = record?.arguments;
        if (
          rawArgs !== undefined &&
          (typeof rawArgs !== "object" || rawArgs === null || Array.isArray(rawArgs))
        ) {
          return Effect.fail(
            new McpSchema.InvalidParams({ message: "arguments must be a JSON object." }),
          );
        }
        const requestContext = Context.getOrUndefined(fiber.context, McpSchema.McpRequestContext);
        const client =
          Context.getOrUndefined(fiber.context, McpSchema.McpServerClient) ??
          McpSchema.McpServerClient.of({
            clientId: 0,
            clientCapabilities: requestContext?.clientCapabilities ?? {},
            clientInfo: requestContext?.clientInfo ?? enabledWhenFallbackClient.clientInfo,
            protocolVersion: enabledWhenFallbackClient.protocolVersion,
            initializePayload: {
              protocolVersion: enabledWhenFallbackClient.protocolVersion,
              capabilities: requestContext?.clientCapabilities ?? {},
              clientInfo: requestContext?.clientInfo ?? enabledWhenFallbackClient.clientInfo,
            },
            getClient: Effect.die("Stateless MCP requests do not expose a client RPC handle."),
          });
        return server
          .callTool({
            name,
            arguments: (rawArgs as Record<string, unknown> | undefined) ?? {},
          })
          .pipe(
            Effect.provideService(McpSchema.McpServerClient, client),
            Effect.provideService(McpInvocationContext.McpInvocationContext, invocation),
            Effect.catch(
              (
                error,
              ): Effect.Effect<
                McpSchema.CallToolResult,
                McpSchema.InternalError | McpSchema.InvalidParams
              > => {
                if (isMcpInvalidParams(error)) {
                  const entry = server.tools.find(
                    (candidate) =>
                      candidate.tool.name === name &&
                      isToolRegistrationEnabled(candidate.annotations, client.initializePayload),
                  );
                  if (entry !== undefined) {
                    return Effect.succeed(
                      new McpSchema.CallToolResult({
                        isError: true,
                        content: [
                          {
                            type: "text",
                            text: `${error.message}\nExpected inputSchema: ${encodeJsonText(entry.tool.inputSchema)}`,
                          },
                        ],
                      }),
                    );
                  }
                  return Effect.fail(error);
                }
                return Effect.fail(
                  isMcpInternalError(error)
                    ? error
                    : new McpSchema.InternalError({ message: error.message }),
                );
              },
            ),
          );
      }),
  });
});

/**
 * A provider session sending `MCP_TOOL_EXPOSURE_HEADER` (`deferred` or `deferred-proxy`)
 * lists only its core set (plus any tools dynamically loaded in `deferred` mode).
 * Calls are never gated, and every other client lists everything except `tool_search`/`tool_call`.
 */
```

## layerDeferredListing (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1787–1805](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1787-L1805) · SHA-256 `4428aadbb009fe875f23874b89163a20508deb5462925eb027b2296dab2be4ad`

```typescript
const layerDeferredListing = McpServer.visibility(
  Effect.gen(function* () {
    const exposure = yield* McpToolExposure.McpToolExposure;
    // Untraced: it runs once per tool on every list request.
    return Effect.fnUntraced(function* ({ method, target, headers }: McpServer.MiddlewareOptions) {
      if (method !== "tools/list") return true;
      const scope = yield* Effect.serviceOption(McpInvocationContext.McpInvocationContext);
      const providerSessionId = Option.getOrUndefined(scope)?.thread?.providerSessionId;
      const mode = parseMcpToolExposureMode(headers[MCP_TOOL_EXPOSURE_HEADER]);
      if (mode === undefined || providerSessionId === undefined) {
        return target !== McpToolExposure.TOOL_SEARCH && target !== McpToolExposure.TOOL_CALL;
      }
      return exposure.isListed(providerSessionId, target, mode);
    });
  }),
  { global: true },
);

/** Outside layerTools: the clients its budget measures never list `tool_search` or `tool_call`. */
```

## layerToolSearch (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1806–1816](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1806-L1816) · SHA-256 `9d8806df25c05b08b7927ed28d51b6a5be41d06e2f8ec93ac31c4049840c7458`

```typescript
export const layerToolSearch = Layer.mergeAll(
  toolkitRegistration(ToolSearchToolkit, ToolSearchHandlers.layer),
  Layer.effectDiscard(registerToolCall()),
  layerDeferredListing,
).pipe(Layer.provide(layerToolExposure));

/**
 * A webhook subscription belongs to the outside client's session. Its id is the same for the
 * session's whole life, and a client signs in again rather than refreshing a token, so a new
 * sign-in is a new principal whose subscriptions the old session's end does not touch.
 */
```

## layer (McpHttpServer.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpHttpServer.ts:1873–1875](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpHttpServer.ts#L1873-L1875) · SHA-256 `240b705fc091a802c07c9445df7c62d44fd70196912fb3f354f569217b29edcf`

```typescript
export const layer = layerMcpTransport(
  Layer.mergeAll(layerTools, layerToolSearch, layerMilestoneEvents),
);
```

## builtHere (McpToolAccess.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolAccess.ts:46–47](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolAccess.ts#L46-L47) · SHA-256 `68fb22bc68036ce8de7119116ad022b01ba9ce8036f508630d4ba2b7e99acae6`

```typescript
const builtHere: unique symbol = Symbol("t3/mcp/McpToolAccess/builtHere");

```

## refuseOutsideConstruction (McpToolAccess.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolAccess.ts:48–53](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolAccess.ts#L48-L53) · SHA-256 `bde2a654743a1f430eab495348f4a9027ad500560c0cad3cdab505fc9becfe8b`

```typescript
const refuseOutsideConstruction = (token: symbol) => {
  if (token !== builtHere) {
    throw new TypeError("Only McpToolAccess builds MCP tool declarations and handler layers.");
  }
};

```

## declare (McpToolAccess.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolAccess.ts:54–64](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolAccess.ts#L54-L64) · SHA-256 `9b66797a70f2b8a7ea85e967da5a0674466f56d7059ab001e4e28ce656f8a368`

```typescript
let declare: <P, A, E, R>(
  handle: (params: P) => Effect.Effect<A, E, R>,
  remote: RemoteCheck<P> | undefined,
  forwarded?: Forwarded<P, A, E, R>,
) => Declaration<(params: P) => Effect.Effect<A, E, R>>;

/**
 * What a call bound for a linked environment checks here before it goes: the
 * caller, not the thread or project it names, which live there and are
 * checked there. `undefined` for tools that act as the calling thread itself.
 */
```

## handlersLayer (McpToolAccess.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolAccess.ts:88–92](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolAccess.ts#L88-L92) · SHA-256 `82e28b14b4013ec38f9fb4dab9d71c85e771d8e810358d5982ea9765230af887`

```typescript
let handlersLayer: <Tools extends Record<string, Tool.Any>, EX, RX>(
  layer: Layer.Layer<Tool.HandlersFor<Tools>, EX, RX>,
) => HandlersLayer<Tools, EX, RX>;

/** t3code/no-raw-mcp-registration confines Effect's unchecked registration API to McpHttpServer. */
```

## refuseReadOnlyClient (McpToolAccess.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolAccess.ts:122–135](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolAccess.ts#L122-L135) · SHA-256 `bbddc507e8483940cdbfccad87b2ff14475beea6fa4d680383bcc1ee426b5595`

```typescript
const refuseReadOnlyClient = McpInvocationContext.McpInvocationContext.pipe(
  Effect.flatMap((scope) =>
    scope.client?.access === "read-only"
      ? Effect.fail(
          new OrchestratorMcpFailure({
            code: "capability_denied",
            message:
              "This tool changes the environment, and this MCP client was approved for read-only access.",
          }),
        )
      : Effect.void,
  ),
);

```

## requireThreadCaller (McpToolAccess.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolAccess.ts:146–149](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolAccess.ts#L146-L149) · SHA-256 `84110376a744fd3747b4cb59efb6cef2aed5d00b78930d819480bdebdc6a5435`

```typescript
const requireThreadCaller = McpInvocationContext.McpInvocationContext.pipe(
  Effect.flatMap((scope) => McpInvocationContext.requireThreadScope(scope, "This tool")),
);

```

## writesOwnerWork (McpToolAccess.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolAccess.ts:198–212](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolAccess.ts#L198-L212) · SHA-256 `c5fc96947c5e7c200d273711bec90e919fc8f93c68c91617aeeae9f4f874b71d`

```typescript
export const writesOwnerWork = <P, A, E, R>(
  what: string,
  handle: (params: P) => Effect.Effect<A, E, R>,
) => {
  const check = orchestratingCaller.pipe(
    Effect.tap((caller) => assertNotLinked(caller, what)),
    Effect.tap((caller) => assertBroadestAccess(caller, what)),
  );
  return declare(
    (params: P) => check.pipe(Effect.flatMap(() => handle(params))),
    () => check,
  );
};

/** Requires handler capability checks, not thread control; linked work is refused the same way. */
```

## writesWithCapability (McpToolAccess.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolAccess.ts:213–222](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolAccess.ts#L213-L222) · SHA-256 `c01457f29832df66ccd149789d4528ccc17040b250c59a827fea76675ffb9eee`

```typescript
export const writesWithCapability = <P, A, E, R>(handle: (params: P) => Effect.Effect<A, E, R>) =>
  declare(
    (params: P) =>
      writingCaller.pipe(
        Effect.tap((caller) => assertNotLinked(caller, "start work here that is not its link's")),
        Effect.flatMap(() => handle(params)),
      ),
    () => writingCaller,
  );

```

## escalationDenied (McpToolAccess.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolAccess.ts:257–265](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolAccess.ts#L257-L265) · SHA-256 `e746a71049abc1ca5d0b5db317b7d7a92d318330e32df33b086cb6a2a0c9ad96`

```typescript
const escalationDenied = (refusal: DispatchModeRefusal) =>
  new OrchestratorMcpFailure({
    code:
      refusal.mode === "runtime"
        ? "runtime_mode_escalation_denied"
        : "interaction_mode_escalation_denied",
    message: `Thread ${refusal.threadId} now runs in ${refusal.runtimeMode}/${refusal.interactionMode} mode, above this caller's. Its user changed it while this call ran.`,
  });

```

## StartedModes (McpToolAccess.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolAccess.ts:266–277](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolAccess.ts#L266-L277) · SHA-256 `bf1fa9d222d02ffd0b29fb804aec5522ebae3b793e26fb160dc2e2a034632cbf`

```typescript
export interface StartedModes {
  readonly runtimeMode: RuntimeMode;
  readonly interactionMode: ProviderInteractionMode;
  /** The linked environment the caller acts for. The thread must carry it. */
  readonly linkOrigin: OrchestrationV2LinkOrigin | undefined;
}

/**
 * Starts threads with the modes `modes` requests, which may not be broader
 * than the caller's. `linked` says what a linked caller gets: threads stamped
 * with its `linkOrigin`, or a refusal where the tool cannot carry one.
 */
```

## startsThreads (McpToolAccess.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolAccess.ts:278–308](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolAccess.ts#L278-L308) · SHA-256 `d1c72f8fdff4b81eabb0d5fbc0be095a4927b091c13f1e9b2727c9ff7f80ba44`

```typescript
export const startsThreads = <P, A, E, R>(
  modes: (params: P) => {
    readonly runtimeMode?: RuntimeMode | undefined;
    readonly interactionMode?: ProviderInteractionMode | undefined;
  },
  handle: (params: P, modes: StartedModes) => Effect.Effect<A, E, R>,
  linked: "stamped" | { readonly refused: string },
) => {
  const started = Effect.fn("McpToolAccess.started")(function* (caller: Caller, params: P) {
    const requested = modes(params);
    return {
      runtimeMode: yield* resolveRuntimeMode(caller.limits.runtimeMode, requested.runtimeMode),
      interactionMode: yield* resolveInteractionMode(
        caller.limits.interactionMode,
        requested.interactionMode,
      ),
      linkOrigin: callerLinkOrigin(caller),
    } satisfies StartedModes;
  });
  return declare(
    (params: P) =>
      Effect.gen(function* () {
        const caller = yield* writingCaller;
        if (linked !== "stamped") yield* assertNotLinked(caller, linked.refused);
        return yield* handle(params, yield* started(caller, params));
      }),
    (params: P) => Effect.flatMap(writingCaller, (caller) => started(caller, params)),
  );
};

/** One tool with two access rules, picked per call, such as create versus update. */
```

## Handlers (McpToolAccess.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolAccess.ts:391–394](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolAccess.ts#L391-L394) · SHA-256 `6879ef2a2c484b21451f607346173d07db84d4790258a29797a98ac0662febf1`

```typescript
export type Handlers<Tools extends Record<string, Tool.Any>> = Declarations<
  Toolkit.HandlersFrom<Tools>
>;

```

## HandlersLayer (McpToolAccess.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolAccess.ts:395–413](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolAccess.ts#L395-L413) · SHA-256 `9a364c03a25a07c56c037277dfef63366531851adebd36d26a03074291d315c2`

```typescript
export class HandlersLayer<Tools extends Record<string, Tool.Any>, EX = never, RX = never> {
  readonly #layer: Layer.Layer<Tool.HandlersFor<Tools>, EX, RX>;
  private constructor(
    token: typeof builtHere,
    layer: Layer.Layer<Tool.HandlersFor<Tools>, EX, RX>,
  ) {
    refuseOutsideConstruction(token);
    this.#layer = layer;
  }
  static {
    handlersLayer = (layer) => new HandlersLayer(builtHere, layer);
  }
  static layer<Tools extends Record<string, Tool.Any>, EX, RX>(
    handlers: HandlersLayer<Tools, EX, RX>,
  ) {
    return handlers.#layer;
  }
}

```

## checkedHandlers (McpToolAccess.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolAccess.ts:414–421](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolAccess.ts#L414-L421) · SHA-256 `9e8bab1b8a7f3bc5d96e7bac6ce0aabf92d55f76261422144608c27bd8622006`

```typescript
const checkedHandlers = <Handlers>(declarations: Declarations<Handlers>): Handlers =>
  Struct.map(declarations, checkedHandler);

/**
 * A tool runs in a linked environment when its parameters take this target
 * as `environmentId`. Other tools may name an environment for their own
 * reasons, such as the one to link or to move a thread to.
 */
```

## takesLinkedEnvironment (McpToolAccess.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolAccess.ts:422–430](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolAccess.ts#L422-L430) · SHA-256 `6d3ad2718c013a6b8ee036e10431428b1eb92ae06fbdd92aaa63eeee41041c3a`

```typescript
const takesLinkedEnvironment = (tool: Tool.Any) => {
  const parameters: unknown = tool.parametersSchema;
  return (
    Predicate.hasProperty(parameters, "fields") &&
    Predicate.hasProperty(parameters.fields, "environmentId") &&
    parameters.fields.environmentId === OrchestratorMcpEnvironmentTarget
  );
};

```

## THREAD_ONLY (McpToolAccess.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolAccess.ts:436–446](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolAccess.ts#L436-L446) · SHA-256 `526507e0b3d1c3f4a2a9847ed2eb61de94dc7831ea6c1e34220eeb593eb0b41b`

```typescript
const THREAD_ONLY = new Set<unknown>([
  McpInvocationContext.hiddenFromOutsideClients,
  McpInvocationContext.hiddenWithoutBackgroundWait,
]);

/**
 * Every tool that takes a linked environment runs there the same way: its
 * declaration checks the caller here, and the same call goes to the other
 * environment, which checks the rest. The handler here never sees
 * `environmentId`, so it cannot leak into what it writes.
 */
```

## routed (McpToolAccess.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolAccess.ts:447–494](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolAccess.ts#L447-L494) · SHA-256 `e318f5e7cef381e5bf0e2090efe9860a12b85eec37858ad549ca8d4402db8a7d`

```typescript
const routed = Effect.fn("McpToolAccess.routed")(function* <Tools extends Record<string, Tool.Any>>(
  toolkit: Toolkit.Toolkit<Tools>,
  declarations: Handlers<Tools>,
  checked: Toolkit.HandlersFrom<Tools>,
) {
  // Optional so toolkits that never leave this environment build without it.
  const forwarding = yield* Effect.serviceOption(PeerForwarding.PeerForwarding);
  const handlers: Record<string, unknown> = { ...checked };
  for (const [name, declaration] of Object.entries<Declaration<unknown>>(declarations)) {
    const tool = toolkit.tools[name];
    if (tool === undefined) continue;
    const remote = remoteCheckOf(declaration);
    if (
      remote === undefined &&
      !THREAD_ONLY.has(Context.getOrUndefined(tool.annotations, McpSchema.EnabledWhen))
    )
      return yield* Effect.die(
        `${name} acts as its calling thread, so outside clients must not be offered it.`,
      );
    if (!takesLinkedEnvironment(tool)) continue;
    const forwarded = forwardedOf(declaration) as
      | Forwarded<object, unknown, Tool.Failure<Tools[keyof Tools]>, never>
      | undefined;
    if (remote === undefined)
      return yield* Effect.die(
        `${name} takes a linked environment, but it acts as its calling thread, which is here.`,
      );
    const here = handlers[name] as (
      params: object,
    ) => Effect.Effect<unknown, Tool.Failure<Tools[keyof Tools]>>;
    handlers[name] = ({ environmentId, ...params }: { readonly environmentId?: EnvironmentId }) =>
      Effect.gen(function* () {
        const scope = yield* McpInvocationContext.McpInvocationContext;
        const target = PeerForwarding.remoteTarget(scope, environmentId);
        if (target === undefined) return yield* here(params);
        if (scope.linkedEnvironments === false) return yield* PeerForwarding.linkedEnvironmentsOff;
        yield* (remote as RemoteCheck<typeof params>)(params);
        if (Option.isNone(forwarding)) return yield* linksUnavailable;
        const result = yield* forwarding.value.call(scope, tool, target, {
          ...params,
          environmentId,
        });
        return forwarded === undefined ? result : yield* forwarded(params, target, result);
      });
  }
  return handlers as Toolkit.HandlersFrom<Tools>;
});

```

## toLayer (McpToolAccess.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolAccess.ts:495–507](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolAccess.ts#L495-L507) · SHA-256 `db7816eb1eda3da345968308234f57bcb4bf5cee1f9e4fa3cbf364bbd51741c9`

```typescript
export const toLayer = <Tools extends Record<string, Tool.Any>, EX = never, RX = never>(
  toolkit: Toolkit.Toolkit<Tools>,
  build: Handlers<Tools> | Effect.Effect<Handlers<Tools>, EX, RX>,
): HandlersLayer<Tools, EX, Exclude<RX, Scope.Scope>> => {
  // Checked as soon as they are given, so a forged declaration fails here.
  const withDeclarations = (declarations: Handlers<Tools>) =>
    routed(toolkit, declarations, checkedHandlers(declarations));
  return handlersLayer(
    toolkit.toLayer(
      Effect.isEffect(build) ? Effect.flatMap(build, withDeclarations) : withDeclarations(build),
    ),
  );
};
```

## TOOL_SEARCH (McpToolExposure.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolExposure.ts:5–5](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolExposure.ts#L5-L5) · SHA-256 `e4ae8ab73d4569a222b6da36d7a269dbe117b9c4286765ba3e1e62c1aa1daad4`

```typescript
export const TOOL_SEARCH = "tool_search";
```

## TOOL_CALL (McpToolExposure.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolExposure.ts:6–8](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolExposure.ts#L6-L8) · SHA-256 `70229110e9c6eece65b19943f464148ab83541b145f55b5aeecc7c37a3d3767d`

```typescript
export const TOOL_CALL = "tool_call";

/** What a deferring client lists before it searches. Pi's extension declares the same three. */
```

## DIRECT_TOOLS (McpToolExposure.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolExposure.ts:9–15](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolExposure.ts#L9-L15) · SHA-256 `18aec8e5408db83775ea31c89d99de7b09db6e2b868e5840b9dffd4ac09f31cd`

```typescript
const DIRECT_TOOLS: ReadonlySet<string> = new Set([
  "orchestrator_capabilities",
  "delegate_task",
  "task_status",
  TOOL_SEARCH,
]);

```

## PROXY_DIRECT_TOOLS (McpToolExposure.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolExposure.ts:16–17](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolExposure.ts#L16-L17) · SHA-256 `8210a5130ac34d48555b8cad6268d2e5b8f1d6647a464027aeeb2dfd99cea475`

```typescript
const PROXY_DIRECT_TOOLS: ReadonlySet<string> = new Set([...DIRECT_TOOLS, TOOL_CALL]);

```

## MAX_RESULTS (McpToolExposure.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolExposure.ts:18–19](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolExposure.ts#L18-L19) · SHA-256 `cfc2ed502e2f359b48349990876b761b8425a2026e195165df602d402f0d5b85`

```typescript
const MAX_RESULTS = 10;
// Antigravity caps inline MCP tool results around 10 KB; stay comfortably under it so JSON schemas never truncate.
```

## ListedTool (McpToolExposure.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolExposure.ts:24–29](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolExposure.ts#L24-L29) · SHA-256 `21087e62d0d0c3dcf8617a278dcd87124ff664158412479ba455ce6f30e26b9e`

```typescript
export interface ListedTool {
  readonly name: string;
  readonly description: string;
  readonly inputSchema?: unknown;
}

```

## SearchableTool (McpToolExposure.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolExposure.ts:30–36](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolExposure.ts#L30-L36) · SHA-256 `2f625e29d3abbdcaf00eb745ab8ecff6ad95df46f8696f72d540fdbd7de88dab`

```typescript
export interface SearchableTool {
  readonly name: string;
  readonly description: string;
  readonly inputSchema: unknown;
  readonly isEnabled?: () => boolean;
}

```

## McpToolExposure (McpToolExposure.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolExposure.ts:37–53](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolExposure.ts#L37-L53) · SHA-256 `1e9b5d5579d3eedc0545f7c258ad6d5189d9bd92379b1f357aa5e15e50fa4b09`

```typescript
export class McpToolExposure extends Context.Service<
  McpToolExposure,
  {
    /** Finds tools for the query and, in dynamic mode, lists them to the session from now on. */
    readonly search: (
      providerSessionId: string,
      query: string,
      options?: { readonly mode?: McpToolExposureMode | undefined },
    ) => Effect.Effect<ReadonlyArray<ListedTool>>;
    readonly isListed: (
      providerSessionId: string,
      tool: string,
      mode?: McpToolExposureMode,
    ) => boolean;
  }
>()("t3/mcp/McpToolExposure") {}

```

## score (McpToolExposure.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolExposure.ts:54–68](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolExposure.ts#L54-L68) · SHA-256 `617e423e166c5866a2d7b42f2b33ace00609820b1233f4f27347a4fdf4c04367`

```typescript
const score = (
  tool: Pick<SearchableTool, "name" | "description">,
  terms: ReadonlyArray<string>,
) => {
  const name = tool.name.toLowerCase();
  const description = tool.description.toLowerCase();
  let total = 0;
  for (const term of terms) {
    if (term === name) total += 100;
    else if (name.includes(term)) total += 3;
    else if (description.includes(term)) total += 1;
  }
  return total;
};

```

## make (McpToolExposure.ts)

Complete configuration/selection declaration. Defaults and precedence are source expressions.

**When:** Server settings, thread policy and MCP launch capabilities select the available tools and injected text.

[apps/server/src/mcp/McpToolExposure.ts:77–157](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/McpToolExposure.ts#L77-L157) · SHA-256 `a2565dd9c0b0297b5c1c433b814e2d7d3f771bbb11d2185b562318f8b37c3974`

```typescript
export const make = (
  tools: () => ReadonlyArray<SearchableTool>,
  announceListChanged: () => Effect.Effect<void>,
) => {
  const loaded = new Map<string, Set<string>>();
  const load = (providerSessionId: string, names: ReadonlyArray<string>) => {
    const listed = loaded.get(providerSessionId) ?? new Set<string>();
    loaded.delete(providerSessionId);
    loaded.set(providerSessionId, listed);
    for (const name of names) listed.add(name);
    for (const oldest of loaded.keys()) {
      if (loaded.size <= MAX_SESSIONS) break;
      loaded.delete(oldest);
    }
  };
  return McpToolExposure.of({
    search: Effect.fn("McpToolExposure.search")(function* (providerSessionId, query, options) {
      const terms = query
        .toLowerCase()
        .split(/[^a-z0-9_]+/u)
        .filter(Boolean);
      if (
        options?.mode === "deferred-proxy" &&
        terms.some((term) => term === "remind" || term === "reminder" || term === "reminders")
      ) {
        terms.push("schedule_task");
      }
      const found = tools()
        .filter(
          (tool) =>
            tool.name !== TOOL_SEARCH &&
            tool.name !== TOOL_CALL &&
            (tool.isEnabled === undefined || tool.isEnabled()),
        )
        .map((tool) => ({ tool, score: score(tool, terms) }))
        .filter((match) => match.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, MAX_RESULTS)
        .map((match) => match.tool);
      if (options?.mode === "deferred-proxy") {
        const results: Array<ListedTool> = [];
        for (const tool of found) {
          const withSchema: ListedTool = {
            name: tool.name,
            description: tool.description,
            inputSchema: tool.inputSchema,
          };
          if (utf8Bytes({ tools: [...results, withSchema] }) <= MAX_PROXY_SCHEMA_BYTES) {
            results.push(withSchema);
            continue;
          }
          const compact: ListedTool = { name: tool.name, description: tool.description };
          if (utf8Bytes({ tools: [...results, compact] }) <= MAX_PROXY_SCHEMA_BYTES) {
            results.push(compact);
            continue;
          }
          if (results.length === 0) {
            results.push({
              name: tool.name,
              description: `${tool.description.slice(0, 200)} (Truncated: exceeds response budget.)`,
            });
          }
          break;
        }
        return results;
      }
      if (found.length > 0) {
        load(
          providerSessionId,
          found.map((tool) => tool.name),
        );
        yield* announceListChanged();
      }
      return found.map(({ name, description }) => ({ name, description }));
    }),
    isListed: (providerSessionId, tool, mode = "deferred") =>
      mode === "deferred-proxy"
        ? PROXY_DIRECT_TOOLS.has(tool)
        : DIRECT_TOOLS.has(tool) || loaded.get(providerSessionId)?.has(tool) === true,
  });
};
```
