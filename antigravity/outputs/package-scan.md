# Antigravity package scan

Files, codesign entitlements, helpers, ConnectRPC protobufs, Go packages, protobuf descriptors, CLI flags, environment variables and endpoints from Antigravity desktop 2.35.2 (CL 1029311855) and Antigravity CLI 1.5.13.

Shipped package metadata shows what the installed bundle declares and links. It does not prove runtime activation, server behavior or network transmission.

## Desktop bundle identity

- **Bundle ID**: `com.google.antigravity`
- **Version**: `2.35.2` (CL `1029311855`, built 2026-11-24 15:02:01 -0700 MST)
- **Release branch**: `//depot/branches/antigravity_web_release_branch/1027784732.1/google3`
- **Go toolchain**: `go1.28-20261102-RC01 cl/1012564305 +298f53e483 X:fieldtrack,boringcrypto,nogolistexportnewformat`
- **URL schemes**: `antigravity://`
- **Auto-updater**: `https://antigravity-hub-auto-updater-974169037036.us-central1.run.app/manifest/`
- **Desktop JS modules (`app.asar/dist/`)**: 176 files
- **Unpacked skills (`chrome-devtools-mcp`)**: 7 skills

## Codesign entitlements and native helpers

| Binary | Size | Entitlements |
| --- | ---: | --- |
| `desktop/Contents/MacOS/Antigravity` | 52,880 B | `com.apple.security.automation.apple-events`, `com.apple.security.cs.allow-jit`, `com.apple.security.device.audio-input`, `com.apple.security.device.camera` |
| `desktop/Contents/Resources/bin/language_server` | 197,343,440 B | `com.apple.security.cs.allow-jit` |
| `desktop/Contents/Resources/bin/agy-desktop-rtc` | 10,573,520 B | none |
| `desktop/Contents/Resources/bin/agy-desktop-helper` | 1,296,608 B | none |
| `desktop/Contents/Resources/bin/agy-desktop-script` | 129,280 B | none |
| `desktop/Contents/Resources/bin/cable_ble_scanner` | 114,624 B | `com.apple.security.cs.allow-jit` |

## ConnectRPC desktop protobufs (`app.asar/dist/proto/`)

- `dist/proto/actuator_pb.js`: `ActuatorService`, `DegradedReasonSchema`, `DegradedReason`, `ActuatorStatusSchema`, `ActuatorStatus`, `ActuatorErrorCodeSchema`, `ActuatorErrorCode`, `ReportStatusResponseSchema`, `ActuatorStatusReportSchema`, `ReportStatusRequestSchema`, `FulfillResponseSchema`, `ActuatorErrorSchema`, `FulfillRequestSchema`, `BlobSchema`, `UpdateResponseSchema`, `UpdateRequestSchema`, `HeartbeatSchema`, `LeaseStatusSchema`, `NoticeSchema`, `ActuatorRequestSchema`, `ActuatorLimitsSchema`, `SubscribeAckSchema`, `ServerMessageSchema`, `SubscribeRequestSchema`, `file_actuator`
- `dist/proto/browser_viewer_pb.js`: `BrowserViewerControlActionSchema`, `BrowserViewerControlAction`, `BrowserViewerResultSchema`, `BrowserViewerRequest_ReleaseControlSchema`, `BrowserViewerRequest_TakeControlSchema`, `BrowserViewerRequest_ReadFrameSchema`, `BrowserViewerRequest_ControlSchema`, `BrowserViewerRequest_ListTabsSchema`, `BrowserViewerRequest_CloseSchema`, `BrowserViewerRequest_RenewSchema`, `BrowserViewerRequest_OfferSchema`, `BrowserViewerRequestSchema`, `BrowserViewerInputEvent_MouseButtonSchema`, `BrowserViewerInputEvent_MouseButton`, `BrowserViewerInputEvent_KindSchema`, `BrowserViewerInputEvent_Kind`, `BrowserViewerInputEventSchema`, `BrowserTabInfoSchema`, `BrowserViewerIceServerSchema`, `BrowserViewerHelloSchema`, `file_browser_viewer`
- `dist/proto/computer_payload_pb.js`: `ComputerPageVerdictSchema`, `ComputerPageVerdict`, `ComputerActionTypeSchema`, `ComputerActionType`, `ComputerWindowGeometrySchema`, `ComputerNamedScreenshotSchema`, `ComputerCompletedOpSchema`, `ComputerResultSchema`, `ComputerActionResultSchema`, `ComputerBrowserPageSchema`, `ComputerUrlPolicySchema`, `ComputerRectSchema`, `ComputerRequestSchema`, `ComputerVisualHintSchema`, `ComputerActionSchema`, `ComputerHelloSchema`, `ComputerGrantsSchema`, `ComputerGeometrySchema`, `file_computer_payload`
- `dist/proto/computer_viewer_pb.js`: `ComputerViewerStreamSchema`, `ComputerViewerResultSchema`, `ComputerViewerCloseSchema`, `ComputerViewerRenewSchema`, `ComputerViewerDeviceSchema`, `ComputerIceServerSchema`, `ComputerViewerOfferSchema`, `ComputerViewerRequestSchema`, `ComputerViewerHelloSchema`, `file_computer_viewer`
- `dist/proto/host_bridge_pb.js`: `HostBridgeService`, `ApplyUpdateResponseSchema`, `ApplyUpdateRequestSchema`, `UpdateStatusSchema`, `GetUpdateStatusResponseSchema`, `GetUpdateStatusRequestSchema`, `file_host_bridge`

## Endpoints (80)

- `https://accounts.google.com`
- `https://agy-ssh.invalid`
- `https://agy-ssh.invalid/`
- `https://aicode.googleapis.combusinessaicode.googleapis.comjetski-standalone-oauth-token`
- `https://aiplatform`
- `https://aiplatform.google.api.resourceHISTORY_UNSPECIFIEDADDITIONAL_METADATAtool`
- `https://aiplatform.googleapis.com/`
- `https://alkalimakersuiteapplets.pa.googleapis.com/v1/exports/`
- `https://antigravity-hub-auto-updater-974169037036.us-central1.run.app`
- `https://antigravity-hub-auto-updater-974169037036.us-central1.run.app/manifest/`
- `https://antigravity-ide-auto-updater-974169037036.us-central1.run.app/api/update/`
- `https://antigravity.google.com`
- `https://antigravity.google/auth-success`
- `https://antigravity.google/docs`
- `https://antigravity.google/docs/changelog.md`
- `https://antigravity.google/docs/cli/best-practices.md`
- `https://antigravity.google/docs/cli/reference.md`
- `https://antigravity.google/docs/enterprise`
- `https://antigravity.google/docs/features.md`
- `https://antigravity.google/docs/getting-started.md`
- `https://antigravity.google/docs/hooks.md`
- `https://antigravity.google/docs/ide/browser.md`
- `https://antigravity.google/docs/mcp.md`
- `https://antigravity.google/docs/permissions.md`
- `https://antigravity.google/docs/plugins.md`
- `https://antigravity.google/docs/rules.md`
- `https://antigravity.google/docs/sandbox.md`
- `https://antigravity.google/docs/sidecars.md`
- `https://antigravity.google/docs/skills.md`
- `https://antigravity.google/llms.txt`
- `https://antigravity.google/oauth-callback`
- `https://antigravity.google/oauth/client-metadata.json`
- `https://antigravity.google/support`
- `https://auth.cloud.google`
- `https://autopush-aicode.sandbox.googleapis.com`
- `https://autopush-cloudcode-pa.sandbox.googleapis.com`
- `https://cloudcode-pa.googleapis.com`
- `https://daily-cloudcode-pa.googleapis.com`
- `https://fonts.googleapis.com`
- `https://fonts.googleapis.com/css2`
- `https://generativelanguage.googleapis.com`
- `https://generativelanguage.googleapis.com/`
- `https://iamcredentials`
- `https://iamcredentials.googleapis.com/v1/`
- `https://iamcredentials.googleapis.com/v1/locations/global/workforcePools/`
- `https://iamcredentials.googleapis.com/v1/projects/`
- `https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/`
- `https://jetski-autopush.corp.google.com`
- `https://localhost`
- `https://oauth2.googleapis.com/device/code`
- `https://oauth2.googleapis.com/token`
- `https://oauth2.googleapis.com/tokenoauth2/google`
- `https://oauth2.mtls.googleapis.com/tokeninvalid`
- `https://paydeveloper.googleapis.com/mcpPRM`
- `https://play.googleapis.com/logtrajectory`
- `https://preprod-aicode.sandbox.googleapis.comconverting`
- `https://preprod-daily-cloudcode-pa.sandbox.googleapis.comconverting`
- `https://safebrowsing.googleapis.com/v5/urls`
- `https://storage.googleapis.com/antigravity-public`
- `https://sts.googleapis.com/v1/oauthtokentype.googleapis.com/google.rpc.ErrorInfoLoadCodeAssist`
- `https://www.googleapis.com/auth/aicode`
- `https://www.googleapis.com/auth/aicodeeliminated_conversation_id`
- `https://www.googleapis.com/auth/cclog`
- `https://www.googleapis.com/auth/cclogcreating`
- `https://www.googleapis.com/auth/cloud-platform`
- `https://www.googleapis.com/auth/cloud-platformhttps`
- `https://www.googleapis.com/auth/drive`
- `https://www.googleapis.com/auth/drive.appdatahttps`
- `https://www.googleapis.com/auth/drive.apps.readonlyhttps`
- `https://www.googleapis.com/auth/drive.file`
- `https://www.googleapis.com/auth/drive.metadata.readonly`
- `https://www.googleapis.com/auth/drive.metadatahttps`
- `https://www.googleapis.com/auth/drive.photos.readonly`
- `https://www.googleapis.com/auth/experimentsandconfigs`
- `https://www.googleapis.com/auth/userinfo.email`
- `https://www.googleapis.com/auth/userinfo.profile`
- `https://www.googleapis.com/drive/v3/`
- `https://www.googleapis.com/oauth2/v2/userinfoerror`
- `https://www.googleapis.com/oauth2/v3/tokeninfo`
- `https://www.mtls.googleapis.com/drive/v3/command`

## Environment variables (227)

- `AGY_ACCOUNT`
- `AGY_ALWAYS_ON_EAP`
- `AGY_BROWSER_USE_EAP`
- `AGY_BROWSER_USE_EAPH`
- `AGY_BUSINESS_PAYGO_TIER`
- `AGY_DEV_UI_URL`
- `AGY_ONBOARDING_AGENT_CONFIG_PAGE_OPENED`
- `AGY_ONBOARDING_INSTALL_EXTENSIONS`
- `AGY_ONBOARDING_TERMS_OF_USE_PAGE_OPENED`
- `AGY_ONBOARDING_USAGE_MODE_PAGE_OPENED`
- `ANTIGRAVITY_AGENTAPI_EXE`
- `ANTIGRAVITY_ANDROID_MOBILE`
- `ANTIGRAVITY_ANDROID_MOBILE_PRIMES`
- `ANTIGRAVITY_ANDROID_PRIMES`
- `ANTIGRAVITY_CONFIG_REL_DIR`
- `ANTIGRAVITY_CONTROL_OUT`
- `ANTIGRAVITY_CONVERSATION_ID`
- `ANTIGRAVITY_CSRF_TOKEN`
- `ANTIGRAVITY_DESKTOP_PRIMES`
- `ANTIGRAVITY_EDITOR_READY`
- `ANTIGRAVITY_EXECUTABLE_DATA_DIR`
- `ANTIGRAVITY_EXTENSION_ACTIVATED`
- `ANTIGRAVITY_EXTENSION_START`
- `ANTIGRAVITY_IOS`
- `ANTIGRAVITY_IOS_PRIMES`
- `ANTIGRAVITY_LS_ADDRESS`
- `ANTIGRAVITY_PERM_GRANTS`
- `ANTIGRAVITY_PLUGIN_SHIM_DIR`
- `ANTIGRAVITY_PROJECT_ID`
- `ANTIGRAVITY_SAFECLIS_SOURCE`
- `ANTIGRAVITY_SENTRY_SAMPLE_RATE`
- `ANTIGRAVITY_SIDECAR_UI_TOKEN`
- `ANTIGRAVITY_SIDECAR_WEB_PORT`
- `ANTIGRAVITY_SOURCE_METADATA`
- `ANTIGRAVITY_SSH_ASKPASS_SOCKET`
- `ANTIGRAVITY_SSH_ASKPASS_TOKEN`
- `ANTIGRAVITY_WSL_DISTRO`
- `ANTIGRAVITY_WSL_LS_PATH`
- `APPIMAGE`
- `CASCADE_ANTIGRAVITY_BROWSER_TOOLS_ENABLED`
- `CASCADE_AUTO_FIX_LINTS`
- `CASCADE_BACKGROUND_RESEARCH_CONFIG_OVERRIDE`
- `CASCADE_BASE_MODEL_ID`
- `CASCADE_CHANGES_ACCEPT_ALL`
- `CASCADE_CHANGES_REJECT_ALL`
- `CASCADE_CLICK_EVENT`
- `CASCADE_COMMANDS_AUTO_EXECUTION_AUTO`
- `CASCADE_COMMANDS_AUTO_EXECUTION_EAGER`
- `CASCADE_COMMANDS_AUTO_EXECUTION_OFF`
- `CASCADE_COMMANDS_AUTO_EXECUTION_UNSPECIFIED`
- `CASCADE_CONTEXT_SCOPE_ITEM_ATTACHED`
- `CASCADE_CUSTOMIZATIONS_TAB_CHANGE`
- `CASCADE_CUSTOM_MODEL_EVENT`
- `CASCADE_DEFAULT_MODEL_OVERRIDE`
- `CASCADE_DISMISS_NOTIFICATION_ON_DROPDOWN`
- `CASCADE_ENABLE_AUTOMATED_MEMORIES`
- `CASCADE_ENABLE_CUSTOM_RECIPES`
- `CASCADE_ENABLE_IDE_TERMINAL_EXECUTION`
- `CASCADE_ENABLE_MCP_TOOLS`
- `CASCADE_ENABLE_PROXY_WEB_SERVER`
- `CASCADE_ENFORCE_QUOTA`
- `CASCADE_ERROR_STEP`
- `CASCADE_FREE_CONFIG_OVERRIDE`
- `CASCADE_GLOBAL_CONFIG_OVERRIDE`
- `CASCADE_IMPORT_RULES_FROM_CURSOR_CLICKED`
- `CASCADE_IMPRESSION_EVENT`
- `CASCADE_INPUT_AUTOCOMPLETE_DISABLED`
- `CASCADE_INPUT_AUTOCOMPLETE_ENABLED`
- `CASCADE_INPUT_AUTOCOMPLETE_UNSPECIFIED`
- `CASCADE_INSERT_AT_MENTION`
- `CASCADE_KNOWLEDGE_BASE_ITEM_OPENED`
- `CASCADE_MCP_SERVER_INIT`
- `CASCADE_MEMORIES_EDIT`
- `CASCADE_MEMORIES_VIEW`
- `CASCADE_MEMORY_CONFIG_OVERRIDE`
- `CASCADE_MEMORY_DELETED`
- `CASCADE_MESSAGE_SENT`
- `CASCADE_MODEL_HEADER_WARNING`
- `CASCADE_NAVIGATE_NOTIFICATION_ON_DROPDOWN`
- `CASCADE_NEW_GLOBAL_RULE_CLICKED`
- `CASCADE_NEW_GLOBAL_WORKFLOW_CLICKED`
- `CASCADE_NEW_MODELS_NUX`
- `CASCADE_NEW_RULE_CLICKED`
- `CASCADE_NEW_WAVE_2_MODELS_NUX`
- `CASCADE_NEW_WORKFLOW_CLICKED`
- `CASCADE_NUX_EVENT_ANTHROPIC_API_PRICING`
- `CASCADE_NUX_EVENT_BACKGROUND_CASCADE`
- `CASCADE_NUX_EVENT_DIFF_OVERVIEW`
- `CASCADE_NUX_EVENT_MODEL_SELECTOR_NUX`
- `CASCADE_NUX_EVENT_NEW_MODELS_WAVE2`
- `CASCADE_NUX_EVENT_OPEN_BROWSER_URL`
- `CASCADE_NUX_EVENT_PLAN_MODE`
- `CASCADE_NUX_EVENT_REVERT_STEP`
- `CASCADE_NUX_EVENT_RULES`
- `CASCADE_NUX_EVENT_TOOL_CALL`
- `CASCADE_NUX_EVENT_TOOL_CALL_PRICING_NUX`
- `CASCADE_NUX_EVENT_UNSPECIFIED`
- `CASCADE_NUX_EVENT_WEB_MENTION`
- `CASCADE_NUX_EVENT_WEB_SEARCH`
- `CASCADE_NUX_EVENT_WRITE_CHAT_MODE`
- `CASCADE_NUX_ICON_ANTIGRAVITY_BROWSER`
- `CASCADE_NUX_ICON_UNSPECIFIED`
- `CASCADE_NUX_ICON_WEB_SEARCH`
- `CASCADE_NUX_ICON_WINDSURF_BROWSER`
- `CASCADE_NUX_INTERACTION_TYPE_ACCEPTED`
- `CASCADE_NUX_INTERACTION_TYPE_DISMISSED`
- `CASCADE_NUX_INTERACTION_TYPE_UNSPECIFIED`
- `CASCADE_NUX_LOCATION_ALWAYS_MOUNTED`
- `CASCADE_NUX_LOCATION_ARTIFACT_VIEW_BOTTOM_LEFT`
- `CASCADE_NUX_LOCATION_CASCADE_INPUT`
- `CASCADE_NUX_LOCATION_CHAT_PANEL_BANNER`
- `CASCADE_NUX_LOCATION_MANAGER_BOTTOM_LEFT`
- `CASCADE_NUX_LOCATION_MODEL_SELECTOR`
- `CASCADE_NUX_LOCATION_PLAN_MODE`
- `CASCADE_NUX_LOCATION_REVERT_STEP`
- `CASCADE_NUX_LOCATION_RULES_TAB`
- `CASCADE_NUX_LOCATION_TERMINAL_TAB`
- `CASCADE_NUX_LOCATION_TOOLBAR`
- `CASCADE_NUX_LOCATION_UI_PLUGINS`
- `CASCADE_NUX_LOCATION_UNSPECIFIED`
- `CASCADE_NUX_LOCATION_WRITE_CHAT_MODE`
- `CASCADE_NUX_SESSION_FIRST_RUN`
- `CASCADE_NUX_SESSION_RETURNING`
- `CASCADE_NUX_SESSION_UNSPECIFIED`
- `CASCADE_NUX_TRIGGER_MANAGER_ARTIFACT_CREATED`
- `CASCADE_NUX_TRIGGER_MANAGER_ARTIFACT_OPENED`
- `CASCADE_NUX_TRIGGER_MANAGER_FILE_OPENED`
- `CASCADE_NUX_TRIGGER_MANAGER_PROJECT_CREATED`
- `CASCADE_NUX_TRIGGER_OPEN_BROWSER_URL`
- `CASCADE_NUX_TRIGGER_PERMISSIONS_V2_ENABLED`
- `CASCADE_NUX_TRIGGER_PRODUCED_CODE_DIFF`
- `CASCADE_NUX_TRIGGER_REMOTE_AGENTS_ELIGIBLE`
- `CASCADE_NUX_TRIGGER_REMOTE_CONTROL_ELIGIBLE`
- `CASCADE_NUX_TRIGGER_SIDEBAR_INBOX_MODE_DEFAULT`
- `CASCADE_NUX_TRIGGER_UNSPECIFIED`
- `CASCADE_NUX_TRIGGER_WEB_SEARCH`
- `CASCADE_ONBOARDING`
- `CASCADE_ONBOARDING_REVERT`
- `CASCADE_OPEN_ACTIVE_CONVERSATION_DROPDOWN`
- `CASCADE_PLAN_BASED_CONFIG_OVERRIDE`
- `CASCADE_PLUGINS_TAB`
- `CASCADE_PLUGIN_DISABLED`
- `CASCADE_PLUGIN_ENABLED`
- `CASCADE_PLUGIN_INSTALLATION_ERROR`
- `CASCADE_PLUGIN_INSTALLED`
- `CASCADE_PLUGIN_PAGE_OPENED`
- `CASCADE_PLUGIN_PANEL_OPENED`
- `CASCADE_PLUGIN_TOOL_DISABLED`
- `CASCADE_PLUGIN_TOOL_ENABLED`
- `CASCADE_PREMIUM_CONFIG_OVERRIDE`
- `CASCADE_RECIPES_AT_MENTION_VISIBILITY`
- `CASCADE_RULE_OPEN`
- `CASCADE_RULE_REFRESH_CLICKED`
- `CASCADE_RUN_EXTENSION_CODE_AUTO_RUN_DISABLED`
- `CASCADE_RUN_EXTENSION_CODE_AUTO_RUN_ENABLED`
- `CASCADE_RUN_EXTENSION_CODE_AUTO_RUN_UNSPECIFIED`
- `CASCADE_RUN_EXTENSION_CODE_DISABLED`
- `CASCADE_RUN_EXTENSION_CODE_ENABLED`
- `CASCADE_RUN_EXTENSION_CODE_ONLY`
- `CASCADE_RUN_EXTENSION_CODE_UNSPECIFIED`
- `CASCADE_RUN_STATUS_BUSY`
- `CASCADE_RUN_STATUS_CANCELING`
- `CASCADE_RUN_STATUS_IDLE`
- `CASCADE_RUN_STATUS_RUNNING`
- `CASCADE_RUN_STATUS_UNSPECIFIED`
- `CASCADE_SEAT_TYPE_ENTRY`
- `CASCADE_SEAT_TYPE_STANDARD`
- `CASCADE_SEAT_TYPE_UNSPECIFIED`
- `CASCADE_SELECT_ACTIVE_CONVERSATION_ON_DROPDOWN`
- `CASCADE_SELECT_NOTIFICATION_ON_DROPDOWN`
- `CASCADE_SNOOZE_CONVERSATION_ON_DROPDOWN`
- `CASCADE_STEP_COMPLETED`
- `CASCADE_SUGGESTED_RESPONSES_SUGGESTION_CLICKED`
- `CASCADE_TOGGLE_NOTIFICATION_ON_DROPDOWN`
- `CASCADE_TOOL_CALL_PRICING_NUX`
- `CASCADE_TRAJECTORY_SHARE_COPY_LINK`
- `CASCADE_TRAJECTORY_SHARE_CREATE_LINK`
- `CASCADE_USER_MEMORIES_IN_SYS_PROMPT`
- `CASCADE_USE_EXPERIMENT_CHECKPOINTER`
- `CASCADE_USE_REPLACE_CONTENT_EDIT_TOOL`
- `CASCADE_USE_SUBAGENT_CHECKPOINTER`
- `CASCADE_VIEW_FILE_TOOL_CONFIG_OVERRIDE`
- `CASCADE_VIEW_LOADED`
- `CASCADE_WEB_APP_DEPLOYMENTS_ENABLED`
- `CASCADE_WEB_SEARCH_ENABLED`
- `CASCADE_WEB_SEARCH_NUX`
- `CASCADE_WEB_SEARCH_TOOL_DISABLED`
- `CASCADE_WEB_SEARCH_TOOL_ENABLED`
- `CASCADE_WEB_SEARCH_TOOL_UNSPECIFIED`
- `CASCADE_WEB_TOOLS_OPEN_BROWSER_MARKDOWN`
- `CASCADE_WEB_TOOLS_OPEN_CHUNK_MARKDOWN`
- `CASCADE_WEB_TOOLS_OPEN_READ_URL_MARKDOWN`
- `CASCADE_WEB_TOOLS_READ_URLS`
- `CASCADE_WORKFLOW_OPEN`
- `CASCADE_WORKFLOW_REFRESH_CLICKED`
- `CODEIUM_LANGUAGE_SERVER_BIN`
- `CODEIUM_STATE_ERROR`
- `CODEIUM_STATE_INACTIVE`
- `CODEIUM_STATE_PROCESSING`
- `CODEIUM_STATE_SUCCESS`
- `CODEIUM_STATE_UNSPECIFIED`
- `CODEIUM_STATE_WARNING`
- `DEV_URL`
- `ELECTRON_OZONE_PLATFORM_HINT`
- `JETSKI_EXTERNAL`
- `JETSKI_EXTERNALB`
- `JETSKI_EXTERNALH`
- `JETSKI_EXTERNALJ`
- `JETSKI_EXTERNALR`
- `JETSKI_HUD`
- `JETSKI_INTERNAL`
- `JETSKI_LIN`
- `JETSKI_LIVE_MODE`
- `JETSKI_LS_PORT`
- `JETSKI_OUTPUT`
- `JETSKI_REDACTION`
- `JETSKI_THOUGHT`
- `JETSKI_TRAJECTORY`
- `JETSKI_TRAJECTORY_REDACTION`
- `JETSKI_TRAJECTORY_REDACTION_V1`
- `JETSKI_USER`
- `JETSKI_VERIFIERS`
- `JETSKI_WEB_INTERNAL`
- `LOCALAPPDATA`
- `SHELL`
- `SSH_ASKPASS_PROMPT`
- `XDG_RUNTIME_DIR`

## Language server CLI flags (64)

| Flag | Default | Description |
| --- | --- | --- |
| `-api_server_url` | `"http` | //0.0.0.0:50001": API server host |
| `-app_data_dir` | `"antigravity-ide"` | Path where application data is stored, relative to GeminiDir |
| `-beyond_quota_bucket` | `""` | Quota bucket to use for Beyond API calls (format: team/bucket) |
| `-beyond_service_addr` | `""` | Address of the Beyond generative service (Stubby client) |
| `-browser_eval_env` | `false` | Whether the browser subagent runs in an eval sandbox (launches its own headless Chrome instead of attaching to the user's, no session recording) |
| `-cloud_code_endpoint` | `""` | CCPA API URL |
| `-config_dir` | `"config"` | Path where user configuration files are stored, relative to GeminiDir. |
| `-csrf_token` | `""` | CSRF token for language server |
| `-disable_telemetry` | `false` | If true, disable telemetry logging |
| `-enable_computer_remote_host` | `false` | Runs the computer-use plugin on a Language Server that is not the AGY Hub host, on macOS or Linux, for a Mac desktop host connecting to ActuatorService (over an authenticated loopback SSH tunnel from a remote Mac). Computer use must be on. Never on a shared instance. Experimental; off by default. |
| `-enable_computer_remote_view` | `false` | Enables remote viewing of the computer-use desktop over remote control (computer use must be on: the enable-agy-hub-cua-macos flag or --enable_computer_use_subagent). Experimental; off by default. |
| `-enable_computer_use_foreground` | `false` | Turns on the computer-use desktop tool's foreground actions (focus_app, display screenshots, clicks, typing, keys), which take over the user's screen, regardless of the enable-agy-hub-cua-foreground Mendel flag. Off, the tool offers only background actions. Computer use must be on. Off by default. |
| `-enable_computer_use_script_mode` | `false` | Turns on script mode of the computer-use desktop tool (one sandboxed JS script per call, when AGY Hub's actuator runs scripts) regardless of the enable-agy-hub-cua-script-mode Mendel flag. Computer use must be on. Experimental; off by default. |
| `-enable_computer_use_subagent` | `false` | Enables the computer-use subagent, which drives the user's Mac through a desktop host (AGY Hub's, or Antigravity Companion's), regardless of the enable-agy-hub-cua-macos Mendel flag. Applies only on a computer-use host: the AGY Hub host on macOS, or with --enable_computer_remote_view (macOS) or --enable_computer_remote_host (macOS, Linux); never on a shared instance. Experimental; off by default. |
| `-enable_lsp` | `false` | If true, enable LSP |
| `-exit_on_stdin_close` | `false` | If true, shut down gracefully when stdin reaches EOF. Used when the parent process cannot signal us across an OS boundary (e.g. WSL). |
| `-file_watch_max_dir_count` | `0` | The max number of directories we will watch. |
| `-gemini_dir` | `".gemini"` | Path where Gemini files are stored. If absolute path, will set directly. If relative path, will be resolved relative to HomeDir. |
| `-generative_service_addr` | `"blade` | google.ai.generativelanguage.v1main.generativeservice-prod": Address of the generative service |
| `-google_cloud_project` | `""` | Google Cloud Project ID to use for keyless auth |
| `-headless` | `false` | Whether to run in headless mode |
| `-http_server_port` | `0` | Port for HTTP language server. 0 means random. |
| `-https_server_port` | `0` | Port for HTTPS language server. 0 means random. |
| `-inference_api_server_url` | `""` | Inference API server host. If unset, uses default if not in enterprise mode |
| `-is_google3_workspace` | `false` | Deprecated: no-op. |
| `-is_google_internal` | `false` | Whether running in a Google internal environment. |
| `-jetbox_release_channel` | `"stable"` | Release channel (stable, insiders, autopush) |
| `-limit_go_max_procs` | `4` | Cap GOMAXPROCS at this value |
| `-lsp_port` | `0` | Port for LSP protocol. 0 means random. |
| `-max_num_tracked_workspaces` | `10` | Maximum number of tracked workspaces |
| `-mock_fixture` | `""` | Path to a JSON mock fixture, or generate:<name> (requires --use_mocked_data) |
| `-model_api_client_type` | `ccpa` | Which model client to use: ccpa or gemini. Defaults to ccpa. |
| `-override_business_oauth_client_id` | `""` | Override Business OAuth client ID |
| `-override_business_oauth_client_secret` | `""` | Override Business OAuth client secret |
| `-override_ide_name` | `""` | Override IDE name in metadata (e.g. 'antigravity') |
| `-override_ide_version` | `""` | Override IDE version in metadata (e.g. '0.1.0') |
| `-override_model_name` | `""` | Model name to override default model |
| `-override_oauth_client_id` | `""` | Override OAuth client ID |
| `-override_oauth_client_secret` | `""` | Override OAuth client secret |
| `-override_user_agent_name` | `""` | Override user agent name for HTTP requests (e.g. 'antigravity-dev') |
| `-parent_pipe_path` | `""` | Parent pipe path for monitoring whether the parent process is still running |
| `-persistent_mode` | `false` | If true, run in persistent daemon mode: writes discovery file and doesn't exit when extension closes |
| `-running_in_xbox` | `false` | Whether running inside Xbox sandbox |
| `-sandbox_mode` | `false` | Whether to use the eval model API client (modelapieval) |
| `-stamp` | `false` | If true, print stamp information and exit |
| `-standalone` | `false` | Whether to run in standalone mode |
| `-startup_warning` | `""` | Warning message to display at startup in the UI. |
| `-stubby_auth_cloud_location` | `""` | Google Cloud Region/Location to use for StubbyAuthProvider |
| `-stubby_auth_cloud_project` | `""` | Cloud project ID to use for StubbyAuthProvider |
| `-stubby_auth_mode` | `""` | Auth mode to use when using StubbyAuthProvider (personal_consumer, business_licensed_enterprise, business_agent_platform_paygo) |
| `-subclient_type` | `""` | Subclient type for HTTP requests (e.g. 'sdk', 'cli', 'hub') |
| `-traffic_stream_selfid` | `""` | Default Census traffic_stream_selfid tag for model API traffic isolation. A Beyond quota bucket with an l1 level takes precedence. |
| `-use_local_chrome` | `false` | Whether to use local chrome |
| `-use_mocked_data` | `false` | Use mocked data for testing |
| `-use_stubby_auth` | `false` | Use LOAS auth instead of OAuth browser flow. Only for use in Standalone + internal mode. |
| `-use_test_gaia` | `false` | Whether to use Test Gaia for authentication. If true, overrides OAuth endpoints to use gaiastaging. |
| `-web_bundle_path` | `""` | Directory or .zip holding the compiled web UI to serve, in preference to the bundle compiled into this binary. |
| `-workspace_id` | `""` | Workspace ID |
| `-xbox_tool_use_port` | `0` | Port for Xbox Tool Use gRPC server |
| `-zerog_app_host_port` | `0` | Port for the Zerog App host HTTP server. |
| `-zerog_http_socket_path` | `""` | Path to the Unix Domain Socket for Zerog HTTP service. |
| `-zerog_tls_cert_path` | `""` | Path to write the TLS certificate for Zerog gRPC service. |
| `-zerog_vm_ssh_key_path` | `""` | Path to the SSH key for Zerog VM. |
| `-zerog_vm_ssh_socket_name` | `""` | Name of the SSH socket for Zerog VM. |

## Antigravity CLI flags (26)

| Flag | Description |
| --- | --- |
| `--add-dir` | Add a directory to the workspace (repeatable) (default []) |
| `--agent` | Agent for the current CLI session |
| `-c` | Short alias for --continue |
| `--continue` | Continue the most recent conversation |
| `--conversation` | Resume a previous conversation by ID |
| `--dangerously-skip-permissions` | Auto-approve all tool permission requests without prompting |
| `--disable-slash-commands` | Disable slash command and skill expansion in print mode |
| `--effort` | Reasoning effort for the current CLI session (low\|medium\|high\|xhigh\|max) |
| `-i` | Short alias for --prompt-interactive |
| `--input-format` | Input format for print mode (text, stream-json). stream-json reads one NDJSON message per line from stdin and runs a turn for each; it requires --output-format stream-json (default text) |
| `--json-schema` | Optional JSON schema string or path to a schema file to enforce structured output (for stream-json, only applicable to the final result) |
| `--log-file` | Override CLI log file path |
| `--mode` | Set the agent execution mode for this session (accept-edits, auto, plan) |
| `--model` | Model for the current CLI session |
| `--new-project` | Create a new project for this session |
| `--output-format` | Output format for print mode (text, json, stream-json) (default text) |
| `-p` | Short alias for --print |
| `--print` | Run a single prompt non-interactively and print the response |
| `--print-timeout` | Optional time limit for print mode; 0 waits until the turn completes (default 0s) |
| `--project` | Project ID or project name for the current CLI session |
| `--prompt` | Alias for --print |
| `--prompt-interactive` | Run an initial prompt interactively and continue the session |
| `--remote-agent` | Run this session's conversations using remote agents; --project then names a remote project by ID or name, otherwise they open in this machine's default remote project |
| `--remote-control` | Create a remote connection for the CLI session on start up |
| `--sandbox` | Run in a sandbox with terminal restrictions enabled |
| `--settings` | Settings for this session only, never saved: a JSON object of settings.json keys, inline or as a file path |

## Go packages in `language_server` (419)

- `devtools/jetski/boq/api/proto`
- `devtools/jetski/oneharness/commandtext`
- `devtools/jetski/telemetry`
- `devtools/jetski/telemetry/antigravityext`
- `devtools/jetski/telemetry/cel`
- `devtools/jetski/telemetry/client`
- `devtools/jetski/telemetry/extensions`
- `third_party/gemini_coder/cider/proto`
- `third_party/gemini_coder/framework/agent`
- `third_party/gemini_coder/framework/dep`
- `third_party/gemini_coder/framework/executor/agentexecutor/proto`
- `third_party/gemini_coder/framework/generator`
- `third_party/gemini_coder/framework/handlers/applyedit`
- `third_party/gemini_coder/framework/handlers/checkpoint`
- `third_party/gemini_coder/framework/registry`
- `third_party/gemini_coder/framework/stepmanager`
- `third_party/gemini_coder/framework/stringconverters`
- `third_party/gemini_coder/framework/stringconverters/utils`
- `third_party/gemini_coder/framework/task`
- `third_party/gemini_coder/framework/toolconverters`
- `third_party/gemini_coder/framework/tracer`
- `third_party/gemini_coder/proto`
- `third_party/jetski/actuator_pb`
- `third_party/jetski/actuator_pb/actuator_go_proto_connect`
- `third_party/jetski/admin_controls`
- `third_party/jetski/analytics_pb`
- `third_party/jetski/api_server_pb`
- `third_party/jetski/browser_pb`
- `third_party/jetski/cascade_plugins_pb`
- `third_party/jetski/chat_client_server_pb`
- `third_party/jetski/chat_pb`
- `third_party/jetski/chat_utils/tool_parsers`
- `third_party/jetski/cmd/agentapi`
- `third_party/jetski/cmd/language_server`
- `third_party/jetski/cmd/routing`
- `third_party/jetski/code_edit/code_edit_pb`
- `third_party/jetski/code_edit/utils`
- `third_party/jetski/codeium_common_pb`
- `third_party/jetski/config_pb`
- `third_party/jetski/connect_utils`
- `third_party/jetski/connect_utils/google3/third_party/jetski`
- `third_party/jetski/context_module_pb`
- `third_party/jetski/cortex`
- `third_party/jetski/cortex/accumulator`
- `third_party/jetski/cortex/agent_state_component`
- `third_party/jetski/cortex/agent_state_component/pagebounds`
- `third_party/jetski/cortex/agentapi`
- `third_party/jetski/cortex/agentmanager`
- `third_party/jetski/cortex/artifacts`
- `third_party/jetski/cortex/artifacts/trajectorylog`
- `third_party/jetski/cortex/autorun`
- `third_party/jetski/cortex/battlemode`
- `third_party/jetski/cortex/battleworkspace`
- `third_party/jetski/cortex/cascade_run_state`
- `third_party/jetski/cortex/chatconverters`
- `third_party/jetski/cortex/chatconverters/code`
- `third_party/jetski/cortex/chatconverters/code/structhelpers`
- `third_party/jetski/cortex/colossusstore`
- `third_party/jetski/cortex/command`
- `third_party/jetski/cortex/command/sandboxproxy`
- `third_party/jetski/cortex/command/sandboxproxy/credentialkey`
- `third_party/jetski/cortex/config`
- `third_party/jetski/cortex/conversation_lease`
- `third_party/jetski/cortex/core`
- `third_party/jetski/cortex/core/components`
- `third_party/jetski/cortex/core/components/config`
- `third_party/jetski/cortex/core/contrib`
- `third_party/jetski/cortex/core/contrib/agentconfigedit`
- `third_party/jetski/cortex/core/contrib/variants/agenttask`
- `third_party/jetski/cortex/core/contrib/variants/big_reads_multi_edit`
- `third_party/jetski/cortex/core/contrib/variants/communication_style_v34`
- `third_party/jetski/cortex/core/contrib/variants/communication_style_v35`
- `third_party/jetski/cortex/core/contrib/variants/context_role_no_merging`
- `third_party/jetski/cortex/core/contrib/variants/fetch_media`
- `third_party/jetski/cortex/core/contrib/variants/liveness_guidance`
- `third_party/jetski/cortex/core/contrib/variants/minimalagent`
- `third_party/jetski/cortex/core/contrib/variants/minisweagent`
- `third_party/jetski/cortex/core/contrib/variants/model_router_advisor`
- `third_party/jetski/cortex/core/contrib/variants/model_router_alt`
- `third_party/jetski/cortex/core/contrib/variants/moma_search_v2`
- `third_party/jetski/cortex/core/contrib/variants/multi_edit`
- `third_party/jetski/cortex/core/contrib/variants/multimodal_view_file`
- `third_party/jetski/cortex/core/contrib/variants/prodvariants`
- `third_party/jetski/cortex/core/contrib/variants/pyreplagent`
- `third_party/jetski/cortex/core/contrib/variants/reduce_prompt_overhead`
- `third_party/jetski/cortex/core/contrib/variants/steer_framing`
- `third_party/jetski/cortex/core/contrib/variants/subagent_coordination`
- `third_party/jetski/cortex/core/contrib/variants/tool_duration_only`
- `third_party/jetski/cortex/core/native_swarm`
- `third_party/jetski/cortex/core/native_swarm/board`
- `third_party/jetski/cortex/core/native_swarm/board/filestore`
- `third_party/jetski/cortex/core/native_swarm/proto`
- `third_party/jetski/cortex/core/native_swarm/registry`
- `third_party/jetski/cortex/core/native_swarm/wake`
- `third_party/jetski/cortex/core/planexecute`
- `third_party/jetski/cortex/core/posthooks`
- `third_party/jetski/cortex/core/posttoolhooks`
- `third_party/jetski/cortex/core/prehooks`
- `third_party/jetski/cortex/core/pretoolhooks`
- `third_party/jetski/cortex/core/providerhooks`
- `third_party/jetski/cortex/core/stophooks`
- `third_party/jetski/cortex/core/systemprompt`
- `third_party/jetski/cortex/core/tooldecorators`
- `third_party/jetski/cortex/core/tools`
- `third_party/jetski/cortex/core/tools/listpluginaccounts`
- `third_party/jetski/cortex/core/tools/runworkflow`
- `third_party/jetski/cortex/core/tools_pb`
- `third_party/jetski/cortex/core/utils/contrib`
- `third_party/jetski/cortex/cost`
- `third_party/jetski/cortex/customization/hooks`
- `third_party/jetski/cortex/customization/hooks/hookcaller`
- `third_party/jetski/cortex/customization/hooks/jsonhook`
- `third_party/jetski/cortex/customizations`
- `third_party/jetski/cortex/customizations/agentname`
- `third_party/jetski/cortex/customizations/builtin`
- `third_party/jetski/cortex/customizations/builtin/agents`
- `third_party/jetski/cortex/customizations/builtin/browser/hooks`
- `third_party/jetski/cortex/customizations/builtin/owl`
- `third_party/jetski/cortex/customizations/builtin/owl/common`
- `third_party/jetski/cortex/customizations/builtin/owl/deepcoder`
- … 299 more in `package-scan.json`.

## Protobuf descriptors in `language_server` (176)

- `devtools/jetski/boq/api/proto/api.proto`
- `devtools/jetski/telemetry/extensions/analytics_event_metadata.proto`
- `devtools/jetski/telemetry/extensions/battle_mode_metadata.proto`
- `devtools/jetski/telemetry/extensions/command_usage_metadata.proto`
- `devtools/jetski/telemetry/extensions/common.proto`
- `devtools/jetski/telemetry/extensions/completions_metadata.proto`
- `devtools/jetski/telemetry/extensions/cortex_execution_metadata.proto`
- `devtools/jetski/telemetry/extensions/cortex_generator_metadata.proto`
- `devtools/jetski/telemetry/extensions/cortex_metrics.proto`
- `devtools/jetski/telemetry/extensions/cortex_trajectory.proto`
- `devtools/jetski/telemetry/extensions/cortex_trajectory_step.proto`
- `devtools/jetski/telemetry/extensions/error_trace_metadata.proto`
- `devtools/jetski/telemetry/extensions/feedback_metadata.proto`
- `devtools/jetski/telemetry/extensions/hook_execution.proto`
- `devtools/jetski/telemetry/extensions/input_completion.proto`
- `devtools/jetski/telemetry/extensions/monitor_signal.proto`
- `devtools/jetski/telemetry/extensions/observability_data.proto`
- `devtools/jetski/telemetry/extensions/read_url_content.proto`
- `devtools/jetski/telemetry/extensions/remote_agent_event.proto`
- `devtools/jetski/telemetry/extensions/remote_agent_vm_event.proto`
- `devtools/jetski/telemetry/extensions/remote_control_event.proto`
- `devtools/jetski/telemetry/extensions/rpc_metadata.proto`
- `devtools/jetski/telemetry/extensions/state_initialization_data.proto`
- `devtools/jetski/telemetry/extensions/trajectory_segment_analytics_metadata.proto`
- `devtools/jetski/telemetry/extensions/trajectory_segment_events_metadata.proto`
- `devtools/jetski/telemetry/extensions/trusted_cli_decision.proto`
- `devtools/jetski/telemetry/telemetry.proto`
- `google/ai/generativelanguage/v1main/caching_config.proto`
- `google/ai/generativelanguage/v1main/captions.proto`
- `google/ai/generativelanguage/v1main/citation.proto`
- `google/ai/generativelanguage/v1main/citation_rendering_info_metadata.proto`
- `google/ai/generativelanguage/v1main/client_log.proto`
- `google/ai/generativelanguage/v1main/content.proto`
- `google/ai/generativelanguage/v1main/encrypted_message.proto`
- `google/ai/generativelanguage/v1main/execution_mode.proto`
- `google/ai/generativelanguage/v1main/file_options.proto`
- `google/ai/generativelanguage/v1main/file_output_config.proto`
- `google/ai/generativelanguage/v1main/filter.proto`
- `google/ai/generativelanguage/v1main/finish_reason.proto`
- `google/ai/generativelanguage/v1main/generative_service.proto`
- `google/ai/generativelanguage/v1main/grounding.proto`
- `google/ai/generativelanguage/v1main/input_intent_metadata.proto`
- `google/ai/generativelanguage/v1main/logging_enums.proto`
- `google/ai/generativelanguage/v1main/model.proto`
- `google/ai/generativelanguage/v1main/partner_debug_metadata.proto`
- `google/ai/generativelanguage/v1main/processing_options.proto`
- `google/ai/generativelanguage/v1main/resolution.proto`
- `google/ai/generativelanguage/v1main/response_format.proto`
- `google/ai/generativelanguage/v1main/retriever.proto`
- `google/ai/generativelanguage/v1main/safety.proto`
- `google/ai/generativelanguage/v1main/service_tier.proto`
- `google/ai/generativelanguage/v1main/tokens.proto`
- `google/ai/generativelanguage/v1main/tool_annotations.proto`
- `google/ai/generativelanguage/v1main/tool_type.proto`
- `google/ai/generativelanguage/v1main/verbalization_options.proto`
- `google/ai/generativelanguage/v1main/watermark.proto`
- `google/cloud/aiplatform/common/proto_field_options.proto`
- `google/cloud/aiplatform/master/aai_live_messages.proto`
- `google/cloud/aiplatform/master/api_auth.proto`
- `google/cloud/aiplatform/master/auth.proto`
- `google/cloud/aiplatform/master/cached_content.proto`
- `google/cloud/aiplatform/master/content.proto`
- `google/cloud/aiplatform/master/encryption_spec.proto`
- `google/cloud/aiplatform/master/explanation.proto`
- `google/cloud/aiplatform/master/explanation_metadata.proto`
- `google/cloud/aiplatform/master/io.proto`
- `google/cloud/aiplatform/master/media_metadata.proto`
- `google/cloud/aiplatform/master/openapi.proto`
- `google/cloud/aiplatform/master/operation.proto`
- `google/cloud/aiplatform/master/prediction_service.proto`
- `google/cloud/aiplatform/master/service_tier.proto`
- `google/cloud/aiplatform/master/tool.proto`
- `google/cloud/aiplatform/master/types.proto`
- `google/cloud/aiplatform/master/usage_metadata.proto`
- `google/cloud/aiplatform/master/vertex_rag_data.proto`
- `google/cloud/aiplatform/v1beta1/aai_live_messages.proto`
- `google/cloud/aiplatform/v1beta1/accelerator_type.proto`
- `google/cloud/aiplatform/v1beta1/agent.proto`
- `google/cloud/aiplatform/v1beta1/agent_service.proto`
- `google/cloud/aiplatform/v1beta1/api_auth.proto`
- `google/cloud/aiplatform/v1beta1/auth.proto`
- `google/cloud/aiplatform/v1beta1/cached_content.proto`
- `google/cloud/aiplatform/v1beta1/content.proto`
- `google/cloud/aiplatform/v1beta1/encryption_spec.proto`
- `google/cloud/aiplatform/v1beta1/environment.proto`
- `google/cloud/aiplatform/v1beta1/explanation.proto`
- `google/cloud/aiplatform/v1beta1/explanation_metadata.proto`
- `google/cloud/aiplatform/v1beta1/io.proto`
- `google/cloud/aiplatform/v1beta1/media_metadata.proto`
- `google/cloud/aiplatform/v1beta1/openapi.proto`
- `google/cloud/aiplatform/v1beta1/operation.proto`
- `google/cloud/aiplatform/v1beta1/prediction_service.proto`
- `google/cloud/aiplatform/v1beta1/service_tier.proto`
- `google/cloud/aiplatform/v1beta1/task.proto`
- `google/cloud/aiplatform/v1beta1/task_events.proto`
- `google/cloud/aiplatform/v1beta1/task_service.proto`
- `google/cloud/aiplatform/v1beta1/tool.proto`
- `google/cloud/aiplatform/v1beta1/types.proto`
- `google/cloud/aiplatform/v1beta1/usage_metadata.proto`
- `google/cloud/aiplatform/v1beta1/vertex_rag_data.proto`
- … 76 more in `package-scan.json`.
