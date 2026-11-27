# T3 Code Endpoints and update channels

Release v0.1.14-nightly.20261127.5345, commit `4c72563d949f4aa022c7b10e5c2fea3464e17a9d`. Pinned public source evidence, not observed model delivery. Runtime settings and tool capabilities control activation. Templates retain upstream substitutions; no local values or private sessions are inputs.

## CLOUD_CLI_OAUTH_LOOPBACK_PORT (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:23–23](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L23-L23) · SHA-256 `21e7fd643d739f7d288a223597f85208b9d42afbb9369cd06b7e5028b029e029`

```typescript
const CLOUD_CLI_OAUTH_LOOPBACK_PORT = 34338;
```

## CLOUD_CLI_OAUTH_SCOPES (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:24–25](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L24-L25) · SHA-256 `71cac2132f2aaa5236291fcba8f6546ccc98d87ed091244d3d347f43bbf4cba1`

```typescript
const CLOUD_CLI_OAUTH_SCOPES = CONNECT_OAUTH_SCOPES;

```

## validateRelayUrl (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:26–40](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L26-L40) · SHA-256 `fab9758901b7baca69d8f3b4d01cd82ebba0a32e8fc117e6f6959cac2be23660`

```typescript
function validateRelayUrl(value: string) {
  const relayUrl = normalizeSecureRelayUrl(value);
  return relayUrl === null
    ? Effect.fail(
        new Config.ConfigError(
          new Schema.SchemaError(
            new SchemaIssue.InvalidValue({
              message: "Relay URL must be a secure absolute HTTPS origin.",
            }),
          ),
        ),
      )
    : Effect.succeed(relayUrl);
}

```

## readBuildTimeValue (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:41–44](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L41-L44) · SHA-256 `6a3a718be8ff6d6f20de52d35b5d531620cc064967a60a03a36fc2dc0f4973ee`

```typescript
function readBuildTimeValue(value: string | undefined): string {
  return typeof value === "undefined" ? "" : value.trim();
}

```

## normalizeSecureUrl (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:45–53](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L45-L53) · SHA-256 `37a9e3fa8c71fc3774d4102fcd533fdb6c00409ff14e3a83fd272d349e9b631b`

```typescript
function normalizeSecureUrl(value: string): string | null {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

```

## buildTimeRelayUrl (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:54–57](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L54-L57) · SHA-256 `10e5077439e3d62c6741c85112bb3ef1397881c83dfc138b015a161869a3ca6a`

```typescript
const buildTimeRelayUrl =
  typeof __T3CODE_BUILD_RELAY_URL__ === "undefined"
    ? ""
    : (normalizeSecureRelayUrl(__T3CODE_BUILD_RELAY_URL__) ?? "");
```

## buildTimeClerkPublishableKey (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:58–62](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L58-L62) · SHA-256 `968fe6f692a317e39726317c30b769adc2184d8abd866c061e24c5647760639d`

```typescript
const buildTimeClerkPublishableKey = readBuildTimeValue(
  typeof __T3CODE_BUILD_CLERK_PUBLISHABLE_KEY__ === "undefined"
    ? undefined
    : __T3CODE_BUILD_CLERK_PUBLISHABLE_KEY__,
);
```

## buildTimeClerkCliOAuthClientId (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:63–67](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L63-L67) · SHA-256 `c7364e5c6e2f90fd43fb8f09c7988a64b24db913f790eb27b9f529ea1d4c8571`

```typescript
const buildTimeClerkCliOAuthClientId = readBuildTimeValue(
  typeof __T3CODE_BUILD_CLERK_CLI_OAUTH_CLIENT_ID__ === "undefined"
    ? undefined
    : __T3CODE_BUILD_CLERK_CLI_OAUTH_CLIENT_ID__,
);
```

## buildTimeRelayClientTracing (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:68–85](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L68-L85) · SHA-256 `8c9b219b342b15ff5766764464fd3188e79e9352937d4b53b86431e4e98f3527`

```typescript
const buildTimeRelayClientTracing = {
  tracesUrl: readBuildTimeValue(
    typeof __T3CODE_BUILD_RELAY_CLIENT_OTLP_TRACES_URL__ === "undefined"
      ? undefined
      : __T3CODE_BUILD_RELAY_CLIENT_OTLP_TRACES_URL__,
  ),
  tracesDataset: readBuildTimeValue(
    typeof __T3CODE_BUILD_RELAY_CLIENT_OTLP_TRACES_DATASET__ === "undefined"
      ? undefined
      : __T3CODE_BUILD_RELAY_CLIENT_OTLP_TRACES_DATASET__,
  ),
  tracesToken: readBuildTimeValue(
    typeof __T3CODE_BUILD_RELAY_CLIENT_OTLP_TRACES_TOKEN__ === "undefined"
      ? undefined
      : __T3CODE_BUILD_RELAY_CLIENT_OTLP_TRACES_TOKEN__,
  ),
} as const;

```

## resolveRelayClientTracingConfig (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:86–103](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L86-L103) · SHA-256 `8f95e225ae01d326dd6680d390c383af499893e953dfd0f28aa8c6b6748ac4d9`

```typescript
export function resolveRelayClientTracingConfig(
  env: Readonly<Record<string, string | undefined>> = process.env,
  fallback = buildTimeRelayClientTracing,
) {
  if (!isRelayTracingEnabled(env)) {
    return null;
  }

  const tracesUrl = env.T3CODE_RELAY_CLIENT_OTLP_TRACES_URL?.trim() || fallback.tracesUrl;
  const tracesDataset =
    env.T3CODE_RELAY_CLIENT_OTLP_TRACES_DATASET?.trim() || fallback.tracesDataset;
  const tracesToken = env.T3CODE_RELAY_CLIENT_OTLP_TRACES_TOKEN?.trim() || fallback.tracesToken;
  const normalizedTracesUrl = normalizeSecureUrl(tracesUrl);
  return normalizedTracesUrl && tracesDataset && tracesToken
    ? { tracesUrl: normalizedTracesUrl, tracesDataset, tracesToken }
    : null;
}

```

## makeRelayUrlConfig (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:104–110](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L104-L110) · SHA-256 `636f982a180875c154620f03364912f307bbb5cce41b3a55ebda0566d98310f8`

```typescript
export function makeRelayUrlConfig(fallback = buildTimeRelayUrl) {
  const runtimeConfig = Config.NonEmptyString("T3CODE_RELAY_URL");
  return (fallback ? runtimeConfig.pipe(Config.withDefault(fallback)) : runtimeConfig).pipe(
    Config.mapEffect(validateRelayUrl),
  );
}

```

## relayUrlConfig (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:111–112](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L111-L112) · SHA-256 `6b0afabc0992fa706a3174c7b0d2841858bdcc71d0d79c91db9309434a7a5de0`

```typescript
export const relayUrlConfig = makeRelayUrlConfig();

```

## hostedAppUrlConfig (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:113–117](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L113-L117) · SHA-256 `6b860bad423f53c52efbb14a00f63493483e707fa37e2642e658b83292757f50`

```typescript
export const hostedAppUrlConfig = makePublicValueConfig(
  "T3CODE_HOSTED_APP_URL",
  DEFAULT_HOSTED_APP_URL,
).pipe(Config.mapEffect(validateHostedAppUrl));

```

## NIGHTLY_HOSTED_APP_URL (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:118–123](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L118-L123) · SHA-256 `17ca1fdc8d58e10c635b7fa3236114ca2b18a7c327c2b70ef825c968e8a62d88`

```typescript
const NIGHTLY_HOSTED_APP_URL = "https://nightly.app.t3.codes";

/**
 * Where agent sign-ins on the T3 Connect address are approved. A nightly build defaults to the
 * nightly hosted app, which ships the same approval page; app.t3.codes serves stable.
 */
```

## agentApprovalAppUrlConfig (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:124–130](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L124-L130) · SHA-256 `713ad34733fa3ede05c55e0db79f56faabf71471f66c2a267f11e583418013a1`

```typescript
export const agentApprovalAppUrlConfig = makePublicValueConfig(
  "T3CODE_HOSTED_APP_URL",
  typeof __T3CODE_BUILD_CHANNEL__ !== "undefined" && __T3CODE_BUILD_CHANNEL__ === "nightly"
    ? NIGHTLY_HOSTED_APP_URL
    : DEFAULT_HOSTED_APP_URL,
).pipe(Config.mapEffect(validateHostedAppUrl));

```

## validateHostedAppUrl (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:131–158](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L131-L158) · SHA-256 `4a31fdd89d68999afc9ff474de6bfe4b791feed2ccc92ee0014610cf259f24e9`

```typescript
function validateHostedAppUrl(value: string) {
  try {
    const url = new URL(value);
    const isLoopbackHttp =
      url.protocol === "http:" &&
      (url.hostname === "localhost" || url.hostname === "127.0.0.1" || url.hostname === "[::1]");
    if (
      (url.protocol !== "https:" && !isLoopbackHttp) ||
      url.pathname !== "/" ||
      url.search !== "" ||
      url.hash !== ""
    ) {
      throw new Error("invalid hosted app origin");
    }
    return Effect.succeed(url.origin);
  } catch {
    return Effect.fail(
      new Config.ConfigError(
        new Schema.SchemaError(
          new SchemaIssue.InvalidValue({
            message: "Hosted app URL must be an absolute HTTPS origin (or HTTP loopback origin).",
          }),
        ),
      ),
    );
  }
}

```

## makePublicValueConfig (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:159–165](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L159-L165) · SHA-256 `8169a6ce502f6908dd434764e647c6d7dffa1c282bc5c1dbebb3c8f9f47d7e48`

```typescript
function makePublicValueConfig(name: string, fallback: string) {
  const runtimeConfig = Config.NonEmptyString(name);
  return (fallback ? runtimeConfig.pipe(Config.withDefault(fallback)) : runtimeConfig).pipe(
    Config.map((value) => value.trim()),
  );
}

```

## CloudCliOAuthConfig (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:166–174](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L166-L174) · SHA-256 `09847e5be6d5d8364b36752206a170a1d0e7660b2f5f7a9814d3f7efa53c5986`

```typescript
export interface CloudCliOAuthConfig {
  readonly tokenEndpoint: string;
  readonly deviceAuthorizationEndpoint: string;
  readonly clientId: string;
  readonly loopbackPort: number;
  readonly redirectUri: string;
  readonly scopes: typeof CLOUD_CLI_OAUTH_SCOPES;
}

```

## makeCloudCliOAuthConfig (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:175–218](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L175-L218) · SHA-256 `501e1783c5c0b512fa7e37dadd83d6cefcbd8b05334b4c573f1988a237f82103`

```typescript
export function makeCloudCliOAuthConfig({
  clerkPublishableKeyFallback = buildTimeClerkPublishableKey,
  clerkCliOAuthClientIdFallback = buildTimeClerkCliOAuthClientId,
}: {
  readonly clerkPublishableKeyFallback?: string;
  readonly clerkCliOAuthClientIdFallback?: string;
} = {}) {
  return Config.all({
    clerkPublishableKey: makePublicValueConfig(
      "T3CODE_CLERK_PUBLISHABLE_KEY",
      clerkPublishableKeyFallback,
    ),
    clientId: makePublicValueConfig(
      "T3CODE_CLERK_CLI_OAUTH_CLIENT_ID",
      clerkCliOAuthClientIdFallback,
    ),
  }).pipe(
    Config.mapEffect(({ clerkPublishableKey, clientId }) =>
      Effect.try({
        try: () => clerkFrontendApiUrlFromPublishableKey(clerkPublishableKey),
        catch: (cause) =>
          new Config.ConfigError(
            new ConfigProvider.SourceError({
              message: "Failed to derive Clerk Frontend API URL from the publishable key.",
              cause,
            }),
          ),
      }).pipe(
        Effect.map(
          (clerkFrontendApiUrl) =>
            ({
              tokenEndpoint: `${clerkFrontendApiUrl}/oauth/token`,
              deviceAuthorizationEndpoint: `${clerkFrontendApiUrl}/oauth/device_authorization`,
              clientId,
              loopbackPort: CLOUD_CLI_OAUTH_LOOPBACK_PORT,
              redirectUri: connectLoopbackRedirectUri(CLOUD_CLI_OAUTH_LOOPBACK_PORT),
              scopes: CLOUD_CLI_OAUTH_SCOPES,
            }) satisfies CloudCliOAuthConfig,
        ),
      ),
    ),
  );
}

```

## cloudCliOAuthConfig (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:219–220](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L219-L220) · SHA-256 `9738d8ffa04349c20015161f8e39ec90b011f3a1daffe34d023e00ad2869f806`

```typescript
export const cloudCliOAuthConfig = makeCloudCliOAuthConfig();

```

## hasCloudPublicConfig (publicConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/publicConfig.ts:221–225](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/publicConfig.ts#L221-L225) · SHA-256 `14553a20d2b4c4b2dc2ed4ce1ecb0b3051f5177af2f64de5d271d30203b4c004`

```typescript
export const hasCloudPublicConfig = Boolean(
  (normalizeSecureRelayUrl(process.env.T3CODE_RELAY_URL ?? "") ?? buildTimeRelayUrl) &&
  (process.env.T3CODE_CLERK_PUBLISHABLE_KEY?.trim() || buildTimeClerkPublishableKey) &&
  (process.env.T3CODE_CLERK_CLI_OAUTH_CLIENT_ID?.trim() || buildTimeClerkCliOAuthClientId),
);
```

## CLOUD_MINT_NONCE_PREFIX (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:119–119](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L119-L119) · SHA-256 `47336a5b8bc7134d654d1160cb4f833d5957782495fe1b8cdbdd57b33bab431c`

```typescript
const CLOUD_MINT_NONCE_PREFIX = "cloud-mint-nonce-";
```

## CLOUD_MINT_JTI_PREFIX (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:120–120](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L120-L120) · SHA-256 `baff49d147d3752fd67722115f54e6882581e2b134d5f330ed41637c05bf76cc`

```typescript
const CLOUD_MINT_JTI_PREFIX = "cloud-mint-jti-";
```

## CLOUD_HEALTH_NONCE_PREFIX (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:121–121](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L121-L121) · SHA-256 `c66608fc79956b69be404cecb307efbd24443b9cf0faa903e357a5c9bce4aad5`

```typescript
const CLOUD_HEALTH_NONCE_PREFIX = "cloud-health-nonce-";
```

## CLOUD_HEALTH_JTI_PREFIX (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:122–122](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L122-L122) · SHA-256 `c1fd8e5a3ef67289b141ad0b7b9a629de9815dfe0cbb64a31da989c6b36790ae`

```typescript
const CLOUD_HEALTH_JTI_PREFIX = "cloud-health-jti-";
```

## CLOUD_REPLAY_MARKER_PREFIXES (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:123–128](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L123-L128) · SHA-256 `1063160a59a719f42d0a725eb0c49ec090e6f1e963a97904b4d9ee5f12560281`

```typescript
export const CLOUD_REPLAY_MARKER_PREFIXES = [
  CLOUD_MINT_NONCE_PREFIX,
  CLOUD_MINT_JTI_PREFIX,
  CLOUD_HEALTH_NONCE_PREFIX,
  CLOUD_HEALTH_JTI_PREFIX,
] as const;
```

## MANAGED_ENDPOINT_PROVISION_REQUEST_TIMEOUT (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:129–129](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L129-L129) · SHA-256 `4f4abcffc953a060f9afdcd342df933c38eeeb189a8b1aeabc2d50fb7b3caaa0`

```typescript
const MANAGED_ENDPOINT_PROVISION_REQUEST_TIMEOUT = Duration.minutes(2);
```

## RELAY_CONFIG_FIELD_MESSAGES (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:130–137](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L130-L137) · SHA-256 `3cd2d10e10002f044831a7811d98f916fa68c9886c12e9c005b922d89c2de05e`

```typescript
const RELAY_CONFIG_FIELD_MESSAGES = {
  relayUrl: "Relay URL must be a secure absolute HTTPS URL.",
  relayIssuer: "Relay issuer must be a secure absolute HTTPS URL.",
  environmentCredential: "Relay environment credential is required.",
  cloudUserId: "Cloud user id is required.",
  cloudMintPublicKey: "Cloud mint public key must be a valid Ed25519 public key.",
} as const;

```

## CloudLinkRelayConfigInvalidError (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:138–154](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L138-L154) · SHA-256 `3b5e9bfcc04b28c4b128734e3612c9427c97516439b7e67968a3fb220e19dbab`

```typescript
export class CloudLinkRelayConfigInvalidError extends Schema.TaggedError<CloudLinkRelayConfigInvalidError>()(
  "CloudLinkRelayConfigInvalidError",
  {
    field: Schema.Literals([
      "relayUrl",
      "relayIssuer",
      "environmentCredential",
      "cloudUserId",
      "cloudMintPublicKey",
    ]),
  },
) {
  override get message(): string {
    return RELAY_CONFIG_FIELD_MESSAGES[this.field];
  }
}

```

## CloudLinkOriginInvalidError (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:155–165](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L155-L165) · SHA-256 `7df813f653a8ab494fe713aa23c6b1b78a1e5d693ff344a5d10daff1230e86e4`

```typescript
export class CloudLinkOriginInvalidError extends Schema.TaggedError<CloudLinkOriginInvalidError>()(
  "CloudLinkOriginInvalidError",
  { origin: Schema.Literals(["endpoint", "local"]) },
) {
  override get message(): string {
    return this.origin === "endpoint"
      ? "Invalid managed endpoint origin."
      : "Could not resolve local environment origin.";
  }
}

```

## CloudLinkNotLinkedError (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:166–174](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L166-L174) · SHA-256 `7f824ee76d9d3c830f31dbe2665118883f91eedccc162a88c8a5779cf41a4a26`

```typescript
export class CloudLinkNotLinkedError extends Schema.TaggedError<CloudLinkNotLinkedError>()(
  "CloudLinkNotLinkedError",
  {},
) {
  override get message(): string {
    return "Link this environment to T3 Connect first.";
  }
}

```

## CloudLinkAccountMismatchError (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:175–183](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L175-L183) · SHA-256 `b985eb0e57dbb679a5b305d0b99a6d30ec01f551ffd219b5f29953a89bdb3af2`

```typescript
export class CloudLinkAccountMismatchError extends Schema.TaggedError<CloudLinkAccountMismatchError>()(
  "CloudLinkAccountMismatchError",
  {},
) {
  override get message(): string {
    return "This environment is already linked to a different cloud account. Unlink it before switching accounts.";
  }
}

```

## CloudLinkAuthorizationMissingError (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:184–192](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L184-L192) · SHA-256 `1769fd3313b191d7bbe33226ac6bd28a3a1c6d39a03f6427f71bad8bf096c10a`

```typescript
export class CloudLinkAuthorizationMissingError extends Schema.TaggedError<CloudLinkAuthorizationMissingError>()(
  "CloudLinkAuthorizationMissingError",
  {},
) {
  override get message(): string {
    return "Run `t3 connect link` to authorize this environment.";
  }
}

```

## SignedRelayRequest (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:193–194](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L193-L194) · SHA-256 `b364560c4fff043238933244343ea6a5f3c485dd881bf84fb97cda9d7dc1e784`

```typescript
const SignedRelayRequest = Schema.Literals(["health", "mint"]);

```

## CloudLinkProofRejectedError (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:195–203](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L195-L203) · SHA-256 `7efad5dfb56139e9602a214ed7812dc0f91f461e09e9584db43b3704bd8a5834`

```typescript
export class CloudLinkProofRejectedError extends Schema.TaggedError<CloudLinkProofRejectedError>()(
  "CloudLinkProofRejectedError",
  { request: SignedRelayRequest },
) {
  override get message(): string {
    return `Invalid cloud ${this.request} request.`;
  }
}

```

## CloudLinkProofReplayedError (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:204–212](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L204-L212) · SHA-256 `41567fb0e9bd66ba2591f82550e486ba998d9fa7e2e9eb80fa1777caa337328e`

```typescript
export class CloudLinkProofReplayedError extends Schema.TaggedError<CloudLinkProofReplayedError>()(
  "CloudLinkProofReplayedError",
  { request: SignedRelayRequest },
) {
  override get message(): string {
    return `Cloud ${this.request} request was already consumed.`;
  }
}

```

## CloudLinkTunnelSupersededError (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:213–221](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L213-L221) · SHA-256 `651a548175f67336e9ad208a57a2f740fccfa8692b7ac55c8c61e8e31c1ac44f`

```typescript
export class CloudLinkTunnelSupersededError extends Schema.TaggedError<CloudLinkTunnelSupersededError>()(
  "CloudLinkTunnelSupersededError",
  {},
) {
  override get message(): string {
    return "The managed tunnel configuration changed during registration.";
  }
}

```

## CloudLinkEndpointUnavailableError (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:222–235](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L222-L235) · SHA-256 `ad3b88de516eb66fa78d6609919fd5c98b96abef1eb062f94cbb831f236ed41e`

```typescript
export class CloudLinkEndpointUnavailableError extends Schema.TaggedError<CloudLinkEndpointUnavailableError>()(
  "CloudLinkEndpointUnavailableError",
  {
    reason: Schema.Literals(["runtime-not-started", "origin-unconfirmed"]),
    endpointRuntimeStatus: Schema.Unknown,
  },
) {
  override get message(): string {
    return this.reason === "runtime-not-started"
      ? "Managed endpoint runtime could not be started."
      : "Managed endpoint origin could not be confirmed.";
  }
}

```

## INTERNAL_OPERATION_MESSAGES (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:236–257](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L236-L257) · SHA-256 `41159c031b29df1045e7fb3ac06fca71e3615e1e28b2bf09d315adab590b61f6`

```typescript
const INTERNAL_OPERATION_MESSAGES = {
  "relay-url-unconfigured":
    "T3CODE_RELAY_URL must be configured as a secure absolute HTTPS origin.",
  "generate-link-proof": "Could not generate environment link proof.",
  "persist-relay-config": "Could not persist environment relay configuration.",
  "register-endpoint-origin": "Could not register the managed endpoint origin.",
  "resolve-server-origin": "Could not resolve the local server origin.",
  "persist-desired-link": "Could not persist desired T3 Connect link state.",
  "sign-recovery-proof": "Could not sign the managed tunnel recovery request.",
  "unsupported-recovered-tunnel":
    "T3 Connect returned an unsupported managed tunnel configuration.",
  "persist-recovered-tunnel": "Could not persist the recovered managed tunnel configuration.",
  "read-relay-config": "Could not read environment relay configuration.",
  "remove-relay-config": "Could not remove environment relay configuration.",
  "update-live-activity-preference": "Could not update T3 Connect Live Activity preferences.",
  "update-webhook-settings": "Could not update T3 Connect webhook settings.",
  "read-preferences": "Could not read environment cloud preferences.",
  "persist-preferences": "Could not persist environment cloud preferences.",
  "answer-health": "Could not answer cloud health request.",
  "issue-credential": "Could not issue cloud connection credential.",
} as const;

```

## CloudLinkInternalError (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:258–274](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L258-L274) · SHA-256 `79de5f26f33ea8eae7ed42f97914cd144829fd0302e81d4b80ac2a8f37a4a7ab`

```typescript
export class CloudLinkInternalError extends Schema.TaggedError<CloudLinkInternalError>()(
  "CloudLinkInternalError",
  {
    operation: Schema.Literals(
      Object.keys(INTERNAL_OPERATION_MESSAGES) as [
        keyof typeof INTERNAL_OPERATION_MESSAGES,
        ...Array<keyof typeof INTERNAL_OPERATION_MESSAGES>,
      ],
    ),
    cause: Schema.optional(Schema.Defect()),
  },
) {
  override get message(): string {
    return INTERNAL_OPERATION_MESSAGES[this.operation];
  }
}

```

## internalError (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:275–279](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L275-L279) · SHA-256 `6d4d49324603bcca59e0a139d0b86af3732b426690191236a2e8b2de89bc1a42`

```typescript
const internalError =
  (operation: CloudLinkInternalError["operation"]) =>
  (cause: unknown): Effect.Effect<never, CloudLinkInternalError> =>
    Effect.fail(new CloudLinkInternalError({ operation, cause }));

```

## isPermanentLinkError (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:280–292](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L280-L292) · SHA-256 `a9a866240526022d26fd33a2e51ae7fdf25494800d0f04afd48c32de5284c237`

```typescript
const isPermanentLinkError = Schema.is(
  Schema.Union([
    CloudLinkRelayConfigInvalidError,
    CloudLinkOriginInvalidError,
    CloudLinkNotLinkedError,
    CloudLinkAccountMismatchError,
    CloudLinkAuthorizationMissingError,
    CloudLinkProofRejectedError,
    CloudLinkProofReplayedError,
    CloudLinkTunnelSupersededError,
  ]),
);

```

## shouldRetryCloudLink (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:293–297](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L293-L297) · SHA-256 `d16af88d0c95c9a5b049faef06e1f76ac420d34c80f9488254e4d08dc396859c`

```typescript
export const shouldRetryCloudLink = (error: unknown): boolean =>
  shouldRetryRelayRequest(error) &&
  !isPermanentLinkError(error) &&
  !(CliTokenManager.isCloudCliCredentialRefreshError(error) && error.requiresLogin);

```

## rollbackFailed (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:298–300](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L298-L300) · SHA-256 `e62937d0f0eb1c7860986f6ea73e7a8c8a2169ee1982f7ee978194a47a000046`

```typescript
const rollbackFailed = (cause: unknown) =>
  Effect.logWarning("Could not roll back a T3 Connect preference", { cause });

```

## requireRelayUrl (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:301–306](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L301-L306) · SHA-256 `cb38d2139b30f535854c14a24cf141fe95369cc5dac623b3acbaeed0fc1fab45`

```typescript
const requireRelayUrl = relayUrlConfig.pipe(
  Effect.mapError(
    (cause) => new CloudLinkInternalError({ operation: "relay-url-unconfigured", cause }),
  ),
);

```

## bytesToString (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:307–310](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L307-L310) · SHA-256 `9256f61c50e1408fdb71dfa67b8a9063f34dbfd8e022129054b604eb1dc4f7f7`

```typescript
function bytesToString(bytes: Uint8Array): string {
  return new TextDecoder().decode(bytes);
}

```

## stringToBytes (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:311–314](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L311-L314) · SHA-256 `67d17a29de178e8d4e55a8e92a826845d370db1aa7f86d94380ae5a7a075ab9c`

```typescript
function stringToBytes(value: string): Uint8Array {
  return new TextEncoder().encode(value);
}

```

## consumeCloudReplayGuards (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:315–334](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L315-L334) · SHA-256 `f88bf857442d8848f23671784fde8ea4ee0bb444857bdc586b1bdad98917bcd3`

```typescript
export function consumeCloudReplayGuards(input: {
  readonly secrets: ServerSecretStore.ServerSecretStore["Service"];
  readonly names: ReadonlyArray<string>;
  readonly value: Uint8Array;
}) {
  return Effect.forEach(
    input.names,
    (name) =>
      input.secrets.create(name, input.value).pipe(
        Effect.as(true),
        Effect.catchIf(ServerSecretStore.isSecretStoreError, (error) =>
          ServerSecretStore.isSecretAlreadyExistsError(error)
            ? Effect.succeed(false)
            : Effect.fail(error),
        ),
      ),
    { concurrency: input.names.length },
  ).pipe(Effect.map((created) => created.every(Boolean)));
}

```

## validateCloudMintPublicKey (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:335–343](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L335-L343) · SHA-256 `dab4dc68f759d6252aa2221709502810eb745888d6605b8e5651a611180bcbd3`

```typescript
function validateCloudMintPublicKey(
  publicKey: string,
): Effect.Effect<void, CloudLinkRelayConfigInvalidError> {
  return Jwk.importSpki(publicKey.replace(/\\n/g, "\n"), "EdDSA").pipe(
    Effect.asVoid,
    Effect.mapError(() => new CloudLinkRelayConfigInvalidError({ field: "cloudMintPublicKey" })),
  );
}

```

## invalidRelayConfigField (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:344–355](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L344-L355) · SHA-256 `3e63be7c84a0536e51348a951ab83d5ab3d8896dc453394145d1e637210198cb`

```typescript
function invalidRelayConfigField(
  payload: RelayEnvironmentConfigRequest,
): CloudLinkRelayConfigInvalidError["field"] | null {
  if (!isSecureRelayUrl(payload.relayUrl)) return "relayUrl";
  if (payload.relayIssuer !== undefined && !isSecureRelayUrl(payload.relayIssuer)) {
    return "relayIssuer";
  }
  if (payload.environmentCredential.trim().length === 0) return "environmentCredential";
  if (payload.cloudUserId.trim().length === 0) return "cloudUserId";
  return null;
}

```

## validateRelayConfigPayload (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:356–364](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L356-L364) · SHA-256 `b1714831380fc54fef2f7059608f57701f970ea54f860673f5a49927e1a48d60`

```typescript
function validateRelayConfigPayload(
  payload: RelayEnvironmentConfigRequest,
): Effect.Effect<void, CloudLinkRelayConfigInvalidError> {
  const field = invalidRelayConfigField(payload);
  return field === null
    ? Effect.void
    : Effect.fail(new CloudLinkRelayConfigInvalidError({ field }));
}

```

## normalizePemForSignedPayload (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:365–368](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L365-L368) · SHA-256 `6da210922bcb9e8f3928a8326d8cf84ce5104959f10406d28b0ec99758897541`

```typescript
function normalizePemForSignedPayload(value: string): string {
  return value.trim();
}

```

## ManagedTunnelRecoveryProofInput (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:369–381](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L369-L381) · SHA-256 `05e2d4f91b61d4c40b84b78a28391a51f0f42437164c8e7f615aaf05d73b940b`

```typescript
type ManagedTunnelRecoveryProofInput = {
  readonly environmentId: RelayManagedEndpointRecoveryProofPayload["environmentId"];
  readonly cloudUserId: string;
  readonly relayUrl: string;
} & (
  | {
      readonly action: "register";
      readonly tunnelId: string;
      readonly origin: RelayManagedEndpointOrigin;
    }
  | { readonly action: "recover"; readonly origin: RelayManagedEndpointOrigin }
);

```

## CloudLinkError (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:382–393](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L382-L393) · SHA-256 `8dcb5dbcf14401b09946ea9b53b3f70818e6c53e5a08bedda813881b0c596ccd`

```typescript
export type CloudLinkError =
  | CloudLinkAccountMismatchError
  | CloudLinkAuthorizationMissingError
  | CloudLinkEndpointUnavailableError
  | CloudLinkInternalError
  | CloudLinkNotLinkedError
  | CloudLinkOriginInvalidError
  | CloudLinkProofRejectedError
  | CloudLinkProofReplayedError
  | CloudLinkRelayConfigInvalidError
  | CloudLinkTunnelSupersededError;

```

## CloudLinkBackgroundError (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:394–402](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L394-L402) · SHA-256 `72af53aecc2044929af9d1ca4301fb61e680fe8ddf77fe7bfcec0381d275d12d`

```typescript
type CloudLinkBackgroundError =
  | CloudLinkEndpointUnavailableError
  | CloudLinkInternalError
  | CloudLinkOriginInvalidError
  | RelayRequestError
  | ServerSecretStore.SecretStoreError
  | Schema.SchemaError
  | PlatformError.PlatformError;

```

## ManagedTunnelRegistration (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:403–410](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L403-L410) · SHA-256 `76c1151730c37d6c5126dab1835517fa55532feaf1b6da737f05d4436234b1aa`

```typescript
type ManagedTunnelRegistration =
  | { readonly status: "not_linked" | "superseded" | "revoked" }
  | { readonly status: "recovery_required"; readonly config: RelayManagedEndpointRuntimeConfig }
  | {
      readonly status: "ready";
      readonly endpointRuntimeStatus: ManagedEndpointRuntime.CloudManagedEndpointRuntimeStatus;
    };

```

## CloudLink (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:411–512](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L411-L512) · SHA-256 `850d010190eeb549e7d5d5728f70ca0dd08e6fd8ed628d2e326784220ad359cd`

```typescript
export class CloudLink extends Context.Service<
  CloudLink,
  {
    /** Signs the proof the relay asks for to link this environment, for this server's own origin. */
    readonly linkProof: (
      request: RelayLinkProofRequest,
    ) => Effect.Effect<
      RelayEnvironmentLinkProof,
      | CloudLinkOriginInvalidError
      | CloudLinkInternalError
      | EnvironmentAuth.ServerAuthInternalError
      | ManagedLimits.ManagedPolicyRefusedError
    >;
    readonly applyRelayConfig: (
      payload: RelayEnvironmentConfigRequest,
    ) => Effect.Effect<
      EnvironmentCloudRelayConfigResult,
      | CloudLinkAccountMismatchError
      | CloudLinkEndpointUnavailableError
      | CloudLinkInternalError
      | CloudLinkOriginInvalidError
      | CloudLinkRelayConfigInvalidError
      | CloudLinkTunnelSupersededError
      | EnvironmentAuth.ServerAuthInternalError
      | ManagedLimits.ManagedPolicyRefusedError
      | RelayRequestError
    >;
    readonly linkState: () => Effect.Effect<
      EnvironmentCloudLinkStateResult,
      CloudLinkInternalError
    >;
    readonly unlink: () => Effect.Effect<EnvironmentCloudRelayConfigResult, CloudLinkInternalError>;
    readonly updatePreferences: (
      input: EnvironmentCloudPreferencesRequest,
    ) => Effect.Effect<
      EnvironmentCloudLinkStateResult,
      CloudLinkNotLinkedError | CloudLinkInternalError | ManagedLimits.ManagedPolicyRefusedError
    >;
    readonly updateLiveActivityPreference: (
      enabled: boolean,
    ) => Effect.Effect<
      RelayOkResponse,
      CloudLinkInternalError | ManagedLimits.ManagedPolicyRefusedError
    >;
    readonly answerHealthRequest: (
      request: RelayCloudEnvironmentHealthRequest,
    ) => Effect.Effect<
      RelayEnvironmentHealthResponse,
      | CloudLinkProofRejectedError
      | CloudLinkProofReplayedError
      | CloudLinkInternalError
      | EnvironmentAuth.ServerAuthInternalError
      | ManagedLimits.ManagedPolicyRefusedError
    >;
    readonly mintCredential: (
      request: RelayCloudMintCredentialRequest,
    ) => Effect.Effect<
      RelayEnvironmentMintResponse,
      | CloudLinkProofRejectedError
      | CloudLinkProofReplayedError
      | CloudLinkInternalError
      | EnvironmentAuth.ServerAuthInternalError
      | ManagedLimits.ManagedPolicyRefusedError
    >;
    readonly reconcileDesiredLinkIfStillDesired: (
      localOrigin: string,
    ) => Effect.Effect<
      CliDesiredLinkMode | null,
      | CloudLinkBackgroundError
      | CloudLinkAccountMismatchError
      | CloudLinkAuthorizationMissingError
      | CloudLinkRelayConfigInvalidError
      | EnvironmentAuth.ServerAuthInternalError
      | CliTokenManager.CloudCliTokenManagerError
    >;
    readonly registerManagedTunnelRecovery: (
      localOrigin: string,
      options?: { readonly retryRuntimeFailures?: boolean },
    ) => Effect.Effect<ManagedTunnelRegistration, CloudLinkBackgroundError>;
    readonly recoverManagedTunnel: (
      localOrigin: string,
      expectedConfig?: RelayManagedEndpointRuntimeConfig,
      options?: { readonly retryRuntimeFailures?: boolean },
    ) => Effect.Effect<boolean, CloudLinkBackgroundError>;
    readonly startManagedTunnelIfOriginConfirmed: (
      localOrigin: string,
      options?: { readonly requireConfirmedOrigin?: boolean },
    ) => Effect.Effect<
      boolean,
      | CloudLinkEndpointUnavailableError
      | CloudLinkOriginInvalidError
      | ServerSecretStore.SecretStoreError
    >;
    readonly releaseManagedTunnelOnShutdown: () => Effect.Effect<
      boolean,
      | CloudLinkBackgroundError
      | CliTokenManager.CloudCliTokenManagerError
      | HttpClientError.HttpClientError
    >;
  }
>()("t3/cloud/CloudLink") {}

```

## make (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:513–1739](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L513-L1739) · SHA-256 `dd6bc4c9fe23785c312fca830a0958d5bcf25806cc4cc226e8652291434f36a2`

```typescript
const make = Effect.gen(function* () {
  const secrets = yield* ServerSecretStore.ServerSecretStore;
  const environment = yield* ServerEnvironment.ServerEnvironment;
  const endpointRuntime = yield* ManagedEndpointRuntime.CloudManagedEndpointRuntime;
  const reachability = yield* ConnectReachability.ConnectReachability;
  const environmentAuth = yield* EnvironmentAuth.EnvironmentAuth;
  const serverSettings = yield* ServerSettings.ServerSettingsService;
  const cliTokenManager = yield* CliTokenManager.CloudCliTokenManager;
  const httpClient = yield* HttpClient.HttpClient;
  const httpServer = yield* HttpServer.HttpServer;
  const awarenessRelay = yield* AgentAwarenessRelay.AgentAwarenessRelay;
  const random = yield* SecureRandom.SecureRandom;
  const digest = yield* Digest.Digest;
  const signature = yield* Signature.Signature;
  const signingKey = yield* EnvironmentSigningKey;
  const config = yield* ServerConfig.ServerConfig;
  const fileSystem = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const managedPolicy = yield* ManagedPolicy.ManagedPolicy;

  // Relay-signed text must not name a file directly; a digest is also a fixed, safe length.
  // Untraced: it runs twice per proof inside the health and mint spans.
  const replayMarkerName = Effect.fnUntraced(function* (prefix: string, value: string) {
    const hash = yield* digest.digest(Digest.sha256, stringToBytes(value)).pipe(Effect.orDie);
    return `${prefix}${Hex.encode(hash)}`;
  });

  const withSecrets = Effect.provideService(ServerSecretStore.ServerSecretStore, secrets);
  const withRuntimeFiles = <A, E>(
    effect: Effect.Effect<A, E, ServerConfig.ServerConfig | FileSystem.FileSystem | Path.Path>,
  ) =>
    effect.pipe(
      Effect.provideService(ServerConfig.ServerConfig, config),
      Effect.provideService(FileSystem.FileSystem, fileSystem),
      Effect.provideService(Path.Path, path),
    );

  const validateLinkedCloudUser = (
    cloudUserId: string,
  ): Effect.Effect<void, EnvironmentAuth.ServerAuthInternalError | CloudLinkAccountMismatchError> =>
    secrets.get(CLOUD_LINKED_USER_ID).pipe(
      Effect.mapError(
        (cause) =>
          new EnvironmentAuth.ServerAuthLinkedCloudAccountVerificationError({
            cause,
          }),
      ),
      Effect.flatMap((existing) => {
        if (Option.isNone(existing)) {
          return Effect.void;
        }
        const existingCloudUserId = bytesToString(existing.value);
        return existingCloudUserId === cloudUserId
          ? Effect.void
          : Effect.fail(new CloudLinkAccountMismatchError({}));
      }),
    );

  const readInstalledCloudUserId: Effect.Effect<string, EnvironmentAuth.ServerAuthInternalError> =
    secrets.get(CLOUD_LINKED_USER_ID).pipe(
      Effect.mapError(
        (cause) =>
          new EnvironmentAuth.ServerAuthLinkedCloudAccountReadError({
            cause,
          }),
      ),
      Effect.flatMap((bytes) =>
        Option.isSome(bytes)
          ? Effect.succeed(bytesToString(bytes.value))
          : Effect.fail(new EnvironmentAuth.ServerAuthLinkedCloudAccountMissingError({})),
      ),
    );

  // The tunnel must reach this server, so the signed origin is its own loopback address, never the caller's.
  const serverLoopbackOrigin = Effect.gen(function* () {
    const address = httpServer.address;
    if (typeof address === "string" || !("port" in address)) {
      return yield* new CloudLinkInternalError({ operation: "resolve-server-origin" });
    }
    const { origin } = parseManagedEndpointLocalOrigin(
      `http://${loopbackUrlHostForAddress(address)}:${address.port}`,
    );
    if (!isLoopbackEndpointOrigin(origin)) {
      return yield* new CloudLinkOriginInvalidError({ origin: "local" });
    }
    return origin;
  });

  const makeCloudLinkProof = Effect.fn("environment.cloud.makeLinkProof")(function* (
    request: RelayLinkProofRequest,
  ) {
    if (!isSupportedLinkProviderKind(request)) {
      return yield* new CloudLinkOriginInvalidError({ origin: "endpoint" });
    }
    const origin = yield* serverLoopbackOrigin;
    const now = yield* DateTime.now;
    const nowSeconds = Math.floor(now.epochMilliseconds / 1_000);
    // Borrow only the relay clock; the relay still verifies and consumes the challenge.
    const issuedAt = yield* decodeRelayJwt(request.challenge).pipe(
      Effect.map(({ iat }) =>
        typeof iat === "number" && Number.isSafeInteger(iat) && iat > 0 ? iat : nowSeconds,
      ),
      Effect.orElseSucceed(() => nowSeconds),
    );
    const descriptor = yield* environment.getDescriptor;
    const payload = {
      iss: `t3-env:${descriptor.environmentId}`,
      aud: normalizeRelayIssuer(request.relayIssuer),
      sub: descriptor.environmentId,
      jti: yield* random.uuidV4(),
      iat: issuedAt,
      exp: issuedAt + 5 * 60,
      challenge: request.challenge,
      descriptor,
      environmentId: descriptor.environmentId,
      environmentPublicKey: normalizePemForSignedPayload(signingKey.publicKey),
      endpoint: request.endpoint,
      origin,
      scopes: linkProofScopes(request),
    } satisfies RelayEnvironmentLinkProofPayload;
    return yield* signingKey
      .sign({
        typ: RELAY_LINK_PROOF_TYP,
        payload,
      })
      .pipe(
        Effect.mapError(
          (cause) =>
            new EnvironmentAuth.ServerAuthCloudLinkJwtSigningError({
              cause,
            }),
        ),
      );
  });

  const linkProof = Effect.fn("environment.cloud.linkProof")(
    function* (request: RelayLinkProofRequest) {
      return yield* makeCloudLinkProof(request);
    },
    Effect.catchIf(ServerSecretStore.isSecretStoreError, internalError("generate-link-proof")),
  );

  const activateManagedTunnel = Effect.fn("environment.cloud.activateManagedTunnel")(
    function* (input: {
      readonly config: RelayManagedEndpointRuntimeConfig;
      readonly configJson: string;
      readonly origin: RelayManagedEndpointOrigin;
    }) {
      return yield* endpointRuntime.withLinkStateLock(
        Effect.gen(function* () {
          const currentConfig = yield* secrets.get(CLOUD_ENDPOINT_RUNTIME_CONFIG);
          if (
            Option.isNone(currentConfig) ||
            bytesToString(currentConfig.value) !== input.configJson
          ) {
            return null;
          }
          const status = yield* endpointRuntime.applyConfig(input.config);
          if (status.status !== "running") {
            return yield* new CloudLinkEndpointUnavailableError({
              reason: "runtime-not-started",
              endpointRuntimeStatus: status,
            });
          }
          const marker = yield* encodeConfirmedOriginJson({
            config: input.config,
            origin: input.origin,
          });
          yield* secrets.set(CLOUD_ENDPOINT_CONFIRMED_ORIGIN, stringToBytes(marker));
          return status;
        }),
      );
    },
  );

  const activateManagedTunnelWithRetry = (
    input: {
      readonly config: RelayManagedEndpointRuntimeConfig;
      readonly configJson: string;
      readonly origin: RelayManagedEndpointOrigin;
    },
    retryRuntimeFailures: boolean,
  ) => {
    const activate = activateManagedTunnel(input);
    return retryRuntimeFailures
      ? activate.pipe(
          Effect.retry({
            while: (error) =>
              error._tag === "CloudLinkEndpointUnavailableError" &&
              ManagedEndpointRuntime.isRetryableManagedEndpointRuntimeStatus(
                error.endpointRuntimeStatus,
              ),
            schedule: Schedule.exponential("1 second").pipe(
              Schedule.modifyDelay(({ duration }) =>
                Effect.succeed(Duration.min(duration, Duration.seconds(30))),
              ),
              Schedule.jittered,
            ),
          }),
        )
      : activate;
  };

  const startManagedTunnelIfOriginConfirmed = Effect.fn(
    "environment.cloud.startManagedCloudTunnelIfOriginConfirmed",
  )(function* (localOrigin: string, options?: { readonly requireConfirmedOrigin?: boolean }) {
    const requireConfirmedOrigin = options?.requireConfirmedOrigin ?? true;
    const parsedOrigin = yield* Effect.try({
      try: () => parseManagedEndpointLocalOrigin(localOrigin),
      catch: () => new CloudLinkOriginInvalidError({ origin: "local" }),
    });
    return yield* endpointRuntime.withLinkStateLock(
      Effect.gen(function* () {
        const [runtimeBytes, markerBytes] = yield* Effect.all([
          secrets.get(CLOUD_ENDPOINT_RUNTIME_CONFIG),
          secrets.get(CLOUD_ENDPOINT_CONFIRMED_ORIGIN),
        ]);
        if (Option.isNone(runtimeBytes)) return false;
        const config = Option.getOrNull(decodeRuntimeConfig(bytesToString(runtimeBytes.value)));
        if (config === null || config.providerKind !== "cloudflare_tunnel") return false;
        // Require the relay-confirmed port unless falling back after the relay stayed unreachable.
        if (requireConfirmedOrigin) {
          if (Option.isNone(markerBytes)) return false;
          const marker = Option.getOrNull(decodeConfirmedOrigin(bytesToString(markerBytes.value)));
          if (
            marker === null ||
            !managedEndpointRuntimeConfigsMatch(marker.config, config) ||
            marker.origin.localHttpHost !== parsedOrigin.origin.localHttpHost ||
            marker.origin.localHttpPort !== parsedOrigin.origin.localHttpPort
          ) {
            return false;
          }
        }
        const status = yield* endpointRuntime.applyConfig(config);
        if (status.status !== "running") {
          return yield* new CloudLinkEndpointUnavailableError({
            reason: "runtime-not-started",
            endpointRuntimeStatus: status,
          });
        }
        return true;
      }),
    );
  });

  const applyCloudRelayConfig = Effect.fn("environment.cloud.applyRelayConfig")(function* (
    payload: RelayEnvironmentConfigRequest,
    options?: {
      readonly lockHeld?: boolean;
      readonly confirmedOrigin?: RelayManagedEndpointOrigin;
      readonly replaceRevokedLink?: boolean;
    },
  ) {
    const apply = Effect.gen(function* () {
      yield* validateRelayConfigPayload(payload);
      yield* validateCloudMintPublicKey(payload.cloudMintPublicKey);
      // Reject unsupported runtimes before they can stop a healthy tunnel.
      if (
        payload.endpointRuntime !== null &&
        payload.endpointRuntime.providerKind !== "cloudflare_tunnel"
      ) {
        return yield* new CloudLinkEndpointUnavailableError({
          reason: "runtime-not-started",
          endpointRuntimeStatus: {
            status: "unsupported",
            providerKind: payload.endpointRuntime.providerKind,
          },
        });
      }
      // Only an explicit link replaces a revoked one: a clock-skew 401 can mark a live link revoked.
      if (options?.replaceRevokedLink === true) {
        const [revoked, previousUserId] = yield* Effect.all([
          secrets.get(CLOUD_LINK_REVOKED),
          secrets.get(CLOUD_LINKED_USER_ID),
        ]);
        // The CLI token may belong to the old account. Release it before the drop so a failed
        // write leaves the revoked mark for a retry; a partial drop can leave no user id.
        if (
          Option.isSome(revoked) &&
          Option.match(previousUserId, {
            onNone: () => true,
            onSome: (userId) => bytesToString(userId) !== payload.cloudUserId,
          })
        ) {
          yield* setCliDesiredCloudLink(false).pipe(withSecrets);
        }
        yield* dropRevokedCloudLink.pipe(withSecrets);
      }
      yield* validateLinkedCloudUser(payload.cloudUserId);
      const endpointRuntimeJson = payload.endpointRuntime
        ? yield* encodeEndpointRuntimeConfigJson(payload.endpointRuntime)
        : null;
      yield* endpointRuntime.applyConfig(null);
      yield* secrets.remove(CLOUD_ENDPOINT_CONFIRMED_ORIGIN);
      // Store runtime config last so partial writes cannot appear managed or respawn a stale tunnel.
      yield* secrets.remove(CLOUD_ENDPOINT_RUNTIME_CONFIG);

      yield* secrets.set(RELAY_URL_SECRET, stringToBytes(payload.relayUrl));
      yield* secrets.set(
        RELAY_ISSUER_SECRET,
        stringToBytes(payload.relayIssuer ?? payload.relayUrl),
      );
      yield* secrets.set(CLOUD_LINKED_USER_ID, stringToBytes(payload.cloudUserId));
      yield* secrets.set(
        RELAY_ENVIRONMENT_CREDENTIAL_SECRET,
        stringToBytes(payload.environmentCredential),
      );
      yield* secrets.remove(CLOUD_LINK_REVOKED);
      yield* secrets.set(CLOUD_MINT_PUBLIC_KEY, stringToBytes(payload.cloudMintPublicKey));
      yield* awarenessRelay.requestCatchUp();
      if (endpointRuntimeJson !== null) {
        yield* secrets.set(CLOUD_ENDPOINT_RUNTIME_CONFIG, stringToBytes(endpointRuntimeJson));
      }
      if (payload.endpointRuntime === null || options?.confirmedOrigin === undefined) {
        return {
          ok: true,
          endpointRuntimeStatus: { status: "disabled" },
        } satisfies EnvironmentCloudRelayConfigResult;
      }
      const endpointRuntimeStatus = yield* endpointRuntime.applyConfig(payload.endpointRuntime);
      if (endpointRuntimeStatus.status !== "running") {
        return yield* new CloudLinkEndpointUnavailableError({
          reason: "runtime-not-started",
          endpointRuntimeStatus,
        });
      }
      const marker = yield* encodeConfirmedOriginJson({
        config: payload.endpointRuntime,
        origin: options.confirmedOrigin,
      });
      yield* secrets.set(CLOUD_ENDPOINT_CONFIRMED_ORIGIN, stringToBytes(marker));
      return { ok: true, endpointRuntimeStatus } satisfies EnvironmentCloudRelayConfigResult;
    });
    return yield* options?.lockHeld ? apply : endpointRuntime.withLinkStateLock(apply);
  });

  const relayClientRequest = <A>(input: {
    readonly url: string;
    readonly token: string;
    readonly payload: unknown;
    readonly schema: Schema.Decoder<A>;
    readonly timeout?: Duration.Input;
  }) =>
    HttpClientRequest.post(input.url).pipe(
      HttpClientRequest.bearerToken(input.token),
      HttpClientRequest.bodyJson(input.payload),
      Effect.flatMap(httpClient.execute),
      Effect.flatMap(filterRelayResponse),
      Effect.flatMap(HttpClientResponse.schemaBodyJson(input.schema)),
      Effect.timeout(input.timeout ?? "10 seconds"),
      Effect.mapError(relayRequestError),
      withRelayClientTracing,
    );

  const reconcileDesiredCloudLinkWith = Effect.fn("environment.cloud.reconcileDesiredLinkWith")(
    function* (localOrigin: string) {
      const parsedOrigin = yield* Effect.try({
        try: () => parseManagedEndpointLocalOrigin(localOrigin),
        catch: () => new CloudLinkOriginInvalidError({ origin: "local" }),
      });
      const token = yield* cliTokenManager.getExisting.pipe(
        Effect.flatMap(
          Option.match({
            onNone: () => Effect.fail(new CloudLinkAuthorizationMissingError({})),
            onSome: Effect.succeed,
          }),
        ),
      );
      const mode = yield* readCliDesiredLinkMode.pipe(withSecrets);
      const managedTunnelsEnabled = mode !== "publish_only";
      const relayUrl = yield* requireRelayUrl;
      const challenge = yield* relayClientRequest({
        url: `${relayUrl}/v1/client/environment-link-challenges`,
        token: token.accessToken,
        payload: {
          notificationsEnabled: true,
          liveActivitiesEnabled: true,
          managedTunnelsEnabled,
        },
        schema: RelayEnvironmentLinkChallengeResponse,
      });
      const proof = yield* makeCloudLinkProof({
        challenge: challenge.challenge,
        relayIssuer: relayUrl,
        endpoint: {
          httpBaseUrl: parsedOrigin.httpBaseUrl,
          wsBaseUrl: parsedOrigin.wsBaseUrl,
          providerKind: managedTunnelsEnabled ? "cloudflare_tunnel" : "manual",
        },
        origin: parsedOrigin.origin,
      });
      const link = yield* relayClientRequest({
        url: `${relayUrl}/v1/client/environment-links`,
        token: token.accessToken,
        payload: {
          proof,
          notificationsEnabled: true,
          liveActivitiesEnabled: true,
          managedTunnelsEnabled,
        },
        schema: RelayEnvironmentLinkResponse,
        timeout: MANAGED_ENDPOINT_PROVISION_REQUEST_TIMEOUT,
      });
      yield* setCliDesiredCloudLink(true, mode).pipe(withSecrets);
      yield* applyCloudRelayConfig(
        {
          relayUrl,
          relayIssuer: link.relayIssuer,
          cloudUserId: link.cloudUserId,
          environmentCredential: link.environmentCredential,
          cloudMintPublicKey: link.cloudMintPublicKey,
          endpointRuntime: link.endpointRuntime,
        },
        {
          lockHeld: true,
          confirmedOrigin: parsedOrigin.origin,
        },
      );
      return mode;
    },
    Effect.catchIf(ServerSecretStore.isSecretStoreError, internalError("persist-desired-link")),
  );

  const reconcileDesiredLinkIfStillDesired = Effect.fn(
    "environment.cloud.reconcileDesiredLinkIfStillDesired",
  )(function* (localOrigin: string) {
    return yield* endpointRuntime.withLinkStateLock(
      Effect.gen(function* () {
        if (!(yield* readCliDesiredCloudLink.pipe(withSecrets))) {
          return null;
        }
        return yield* reconcileDesiredCloudLinkWith(localOrigin);
      }),
    );
  });

  const makeManagedTunnelRecoveryProof = Effect.fn(
    "environment.cloud.makeManagedTunnelRecoveryProof",
  )(function* (input: ManagedTunnelRecoveryProofInput) {
    const configuredIssuer = yield* secrets.get(RELAY_ISSUER_SECRET);
    const now = yield* DateTime.now;
    const issuedAt = Math.floor(now.epochMilliseconds / 1_000);
    const claims = {
      iss: `t3-env:${input.environmentId}`,
      aud: normalizeRelayIssuer(
        Option.isSome(configuredIssuer) ? bytesToString(configuredIssuer.value) : input.relayUrl,
      ),
      sub: input.environmentId,
      jti: yield* random.uuidV4(),
      iat: issuedAt,
      exp: issuedAt + 60,
      environmentId: input.environmentId,
      cloudUserId: input.cloudUserId,
    };
    const payload =
      input.action === "register"
        ? {
            ...claims,
            action: "register" as const,
            tunnelId: input.tunnelId,
            origin: input.origin,
          }
        : { ...claims, action: "recover" as const, origin: input.origin };

    return yield* signingKey
      .sign({
        typ: RELAY_MANAGED_TUNNEL_RECOVERY_TYP,
        payload,
      })
      .pipe(
        Effect.mapError(
          (cause) => new CloudLinkInternalError({ operation: "sign-recovery-proof", cause }),
        ),
      );
  });

  /** Keep credentials: clock skew can cause 401s. A relink during the request returns false without marking; accepted registration clears the mark. */
  const markLinkRevoked = (credential: string, cause: RelayRequestError) =>
    endpointRuntime.withLinkStateLock(
      Effect.gen(function* () {
        const current = yield* secrets.get(RELAY_ENVIRONMENT_CREDENTIAL_SECRET);
        if (Option.isNone(current) || bytesToString(current.value) !== credential) {
          return false;
        }
        yield* Effect.logWarning(
          "T3 Connect no longer accepts this environment's link. Link it again to restore remote access.",
          { cause },
        );
        yield* secrets.set(CLOUD_LINK_REVOKED, stringToBytes("true"));
        return true;
      }),
    );

  const registerManagedTunnelRecovery = Effect.fn(
    "environment.cloud.registerManagedCloudTunnelRecovery",
  )(function* (localOrigin: string, options?: { readonly retryRuntimeFailures?: boolean }) {
    const [runtimeConfig, relayUrl, cloudUserId, environmentCredential] = yield* Effect.all([
      secrets.get(CLOUD_ENDPOINT_RUNTIME_CONFIG),
      secrets.get(RELAY_URL_SECRET),
      secrets.get(CLOUD_LINKED_USER_ID),
      secrets.get(RELAY_ENVIRONMENT_CREDENTIAL_SECRET),
    ]);
    if (
      Option.isNone(runtimeConfig) ||
      Option.isNone(relayUrl) ||
      Option.isNone(cloudUserId) ||
      Option.isNone(environmentCredential)
    ) {
      return { status: "not_linked" as const };
    }

    const config = Option.getOrNull(decodeRuntimeConfig(bytesToString(runtimeConfig.value)));
    if (config?.providerKind !== "cloudflare_tunnel") {
      return { status: "not_linked" as const };
    }

    const parsedOrigin = yield* Effect.try({
      try: () => parseManagedEndpointLocalOrigin(localOrigin),
      catch: () => new CloudLinkOriginInvalidError({ origin: "local" }),
    });
    if (config.tunnelId === undefined) {
      return { status: "recovery_required" as const, config };
    }
    const origin = parsedOrigin.origin;
    const environmentId = yield* environment.getEnvironmentId;
    const relayUrlValue = bytesToString(relayUrl.value);
    const cloudUserIdValue = bytesToString(cloudUserId.value);
    const proof = yield* makeManagedTunnelRecoveryProof({
      action: "register",
      environmentId,
      cloudUserId: cloudUserIdValue,
      relayUrl: relayUrlValue,
      tunnelId: config.tunnelId,
      origin,
    });
    const credential = bytesToString(environmentCredential.value);
    const registered = yield* relayClientRequest({
      url: `${relayUrlValue}/v1/environments/${encodeURIComponent(environmentId)}/tunnel/recovery`,
      token: credential,
      payload: {
        cloudUserId: cloudUserIdValue,
        tunnelId: config.tunnelId,
        origin,
        proof,
      },
      schema: RelayManagedEndpointRecoveryRegistrationResponse,
    }).pipe(
      Effect.catchTags({
        RelayRequestError: (error) =>
          error.rejection === "unauthorized"
            ? markLinkRevoked(credential, error).pipe(
                Effect.map((marked) => (marked ? ("revoked" as const) : ("superseded" as const))),
              )
            : Effect.fail(error),
      }),
    );
    if (registered === "revoked" || registered === "superseded") {
      return { status: registered };
    }
    yield* secrets.remove(CLOUD_LINK_REVOKED);
    if (registered.status === "recovery_required") {
      return { status: registered.status, config };
    }
    const endpointRuntimeStatus = yield* activateManagedTunnelWithRetry(
      {
        config,
        configJson: bytesToString(runtimeConfig.value),
        origin,
      },
      options?.retryRuntimeFailures === true,
    );
    return endpointRuntimeStatus === null
      ? { status: "superseded" as const }
      : { status: "ready" as const, endpointRuntimeStatus };
  });

  const recoverManagedTunnel = Effect.fn("environment.cloud.recoverManagedCloudTunnel")(function* (
    localOrigin: string,
    expectedConfig?: RelayManagedEndpointRuntimeConfig,
    options?: { readonly retryRuntimeFailures?: boolean },
  ) {
    const [runtimeConfig, relayUrl, cloudUserId, environmentCredential] = yield* Effect.all([
      secrets.get(CLOUD_ENDPOINT_RUNTIME_CONFIG),
      secrets.get(RELAY_URL_SECRET),
      secrets.get(CLOUD_LINKED_USER_ID),
      secrets.get(RELAY_ENVIRONMENT_CREDENTIAL_SECRET),
    ]);
    if (
      Option.isNone(runtimeConfig) ||
      Option.isNone(relayUrl) ||
      Option.isNone(cloudUserId) ||
      Option.isNone(environmentCredential)
    ) {
      return false;
    }
    if (expectedConfig !== undefined) {
      const current = Option.getOrNull(decodeRuntimeConfig(bytesToString(runtimeConfig.value)));
      if (
        current === null ||
        current.providerKind !== expectedConfig.providerKind ||
        current.connectorToken !== expectedConfig.connectorToken ||
        current.tunnelId !== expectedConfig.tunnelId ||
        current.tunnelName !== expectedConfig.tunnelName
      ) {
        return false;
      }
    }

    const parsedOrigin = yield* Effect.try({
      try: () => parseManagedEndpointLocalOrigin(localOrigin),
      catch: () => new CloudLinkOriginInvalidError({ origin: "local" }),
    });

    const environmentId = yield* environment.getEnvironmentId;
    const relayUrlValue = bytesToString(relayUrl.value);
    const cloudUserIdValue = bytesToString(cloudUserId.value);
    const origin = parsedOrigin.origin;
    const proof = yield* makeManagedTunnelRecoveryProof({
      action: "recover",
      environmentId,
      cloudUserId: cloudUserIdValue,
      relayUrl: relayUrlValue,
      origin,
    });
    const credential = bytesToString(environmentCredential.value);
    const recovered = yield* relayClientRequest({
      url: `${relayUrlValue}/v1/environments/${encodeURIComponent(environmentId)}/tunnel`,
      token: credential,
      payload: {
        cloudUserId: cloudUserIdValue,
        origin,
        proof,
      },
      schema: RelayManagedEndpointRecoveryResponse,
      timeout: MANAGED_ENDPOINT_PROVISION_REQUEST_TIMEOUT,
    }).pipe(
      Effect.tapError((error) =>
        error.rejection === "unauthorized" ? markLinkRevoked(credential, error) : Effect.void,
      ),
    );
    if (recovered.endpointRuntime.providerKind !== "cloudflare_tunnel") {
      return yield* new CloudLinkInternalError({ operation: "unsupported-recovered-tunnel" });
    }

    const encoded = yield* encodeEndpointRuntimeConfigJson(recovered.endpointRuntime).pipe(
      Effect.mapError(
        (cause) => new CloudLinkInternalError({ operation: "persist-recovered-tunnel", cause }),
      ),
    );
    const stored = yield* endpointRuntime.withLinkStateLock(
      Effect.gen(function* () {
        const currentConfig = yield* secrets.get(CLOUD_ENDPOINT_RUNTIME_CONFIG);
        if (
          Option.isNone(currentConfig) ||
          bytesToString(currentConfig.value) !== bytesToString(runtimeConfig.value)
        ) {
          return false;
        }
        yield* secrets.set(CLOUD_ENDPOINT_RUNTIME_CONFIG, stringToBytes(encoded));
        yield* secrets.remove(CLOUD_ENDPOINT_CONFIRMED_ORIGIN);
        yield* secrets.remove(CLOUD_LINK_REVOKED);
        return true;
      }),
    );
    if (!stored) return false;
    const status = yield* activateManagedTunnelWithRetry(
      {
        config: recovered.endpointRuntime,
        configJson: encoded,
        origin,
      },
      options?.retryRuntimeFailures === true,
    );
    return status !== null;
  });

  const applyRelayConfig = Effect.fn("environment.cloud.relayConfig")(
    function* (payload: RelayEnvironmentConfigRequest) {
      const result = yield* applyCloudRelayConfig(payload, { replaceRevokedLink: true });
      if (payload.endpointRuntime?.providerKind === "cloudflare_tunnel") {
        const address = httpServer.address;
        if (typeof address === "string" || !("port" in address)) {
          return yield* new CloudLinkInternalError({ operation: "resolve-server-origin" });
        }
        const registration = yield* registerManagedTunnelRecovery(
          `http://${loopbackUrlHostForAddress(address)}:${address.port}`,
        ).pipe(
          Effect.retry({
            times: 2,
            while: (error) =>
              shouldRetryCloudLink(error) && error._tag !== "CloudLinkEndpointUnavailableError",
          }),
        );
        if (registration.status === "superseded") {
          return yield* new CloudLinkTunnelSupersededError({});
        }
        if (registration.status === "recovery_required") {
          yield* endpointRuntime.requestRecovery(registration.config);
        }
        if (registration.status !== "ready") {
          return yield* new CloudLinkEndpointUnavailableError({
            reason: "origin-unconfirmed",
            endpointRuntimeStatus: { status: "disabled" },
          });
        }
        return {
          ok: true,
          endpointRuntimeStatus: registration.endpointRuntimeStatus,
        } satisfies EnvironmentCloudRelayConfigResult;
      }
      return result;
    },
    Effect.catchIf(ServerSecretStore.isSecretStoreError, internalError("persist-relay-config")),
    Effect.catchTags({
      SchemaError: internalError("persist-relay-config"),
    }),
  );

  // Cloudflare bills provisioned tunnels even while environments are offline.
  const releaseManagedTunnelOnShutdown = Effect.fn(
    "environment.cloud.releaseManagedTunnelOnShutdown",
  )(function* () {
    const runtimeConfig = yield* secrets.get(CLOUD_ENDPOINT_RUNTIME_CONFIG);
    if (Option.isNone(runtimeConfig)) {
      return false;
    }
    // CLI authorization releases only CLI-desired managed links; web/mobile links recover by credential and expire through the relay reaper.
    if (
      !(yield* readCliDesiredCloudLink.pipe(withSecrets)) ||
      (yield* readCliDesiredLinkMode.pipe(withSecrets)) !== "managed"
    ) {
      return false;
    }
    // Update handoffs reuse the tunnel: replacing it adds 1-2 minutes of hostname propagation.
    if (
      (yield* withRuntimeFiles(desktopUpdateRestartPending)) ||
      (yield* withRuntimeFiles(pendingUpdateHandoffExists))
    ) {
      yield* Effect.logInfo("Keeping the managed tunnel across the update restart");
      return false;
    }
    const relayUrl = yield* requireRelayUrl.pipe(Effect.option);
    const installedRelayUrl = yield* secrets.get(RELAY_URL_SECRET);
    if (
      Option.isNone(relayUrl) ||
      Option.isNone(installedRelayUrl) ||
      normalizeSecureRelayUrl(bytesToString(installedRelayUrl.value)) !== relayUrl.value
    ) {
      return false;
    }
    const token = yield* cliTokenManager.getExisting;
    if (Option.isNone(token)) {
      return false;
    }
    const environmentId = yield* environment.getEnvironmentId;
    yield* endpointRuntime.applyConfig(null);
    const response = yield* HttpClientRequest.delete(
      `${relayUrl.value}/v1/client/environment-links/${encodeURIComponent(environmentId)}/tunnel`,
    ).pipe(
      HttpClientRequest.bearerToken(token.value.accessToken),
      httpClient.execute,
      Effect.provideService(FetchHttpClient.RequestInit, { redirect: "error" }),
      Effect.flatMap(filterRelayResponse),
      Effect.flatMap(HttpClientResponse.schemaBodyJson(RelayOkResponse)),
      withRelayClientTracing,
    );
    // ok:false means concurrent provisioning owns the tunnel; preserve its config.
    if (!response.ok) {
      return false;
    }
    // Released tokens are dead; remove only this shutdown's config to preserve a fast restart's replacement.
    const storedConfig = yield* secrets.get(CLOUD_ENDPOINT_RUNTIME_CONFIG);
    if (
      Option.isSome(storedConfig) &&
      bytesToString(storedConfig.value) === bytesToString(runtimeConfig.value)
    ) {
      yield* secrets.remove(CLOUD_ENDPOINT_RUNTIME_CONFIG);
      yield* secrets.remove(CLOUD_ENDPOINT_CONFIRMED_ORIGIN);
    }
    return true;
  });

  const readCloudLinkState = Effect.fn("environment.cloud.readLinkState")(function* () {
    const [
      cloudUserId,
      relayUrl,
      relayIssuer,
      endpointRuntimeConfig,
      publishAgentActivity,
      holdWebhooks,
      revoked,
      latestReachability,
    ] = yield* Effect.all(
      [
        secrets.get(CLOUD_LINKED_USER_ID),
        secrets.get(RELAY_URL_SECRET),
        secrets.get(RELAY_ISSUER_SECRET),
        secrets.get(CLOUD_ENDPOINT_RUNTIME_CONFIG),
        secrets.get(PUBLISH_AGENT_ACTIVITY_SECRET),
        secrets.get(HOLD_WEBHOOKS_WHILE_OFFLINE_SECRET),
        secrets.get(CLOUD_LINK_REVOKED),
        reachability.latest,
      ],
      { concurrency: 8 },
    );
    // The hostname arrives once cloudflared connects, before any check passes.
    const connector = Option.isSome(endpointRuntimeConfig)
      ? yield* endpointRuntime.inspectConnector
      : null;
    // A not-linked check predates the stored tunnel config; the next check replaces it.
    const currentReachability = Option.filter(
      latestReachability,
      (result) =>
        Option.isNone(endpointRuntimeConfig) ||
        !(result.status === "unreachable" && result.cause === "not_linked"),
    );
    return {
      linked: Option.isSome(cloudUserId),
      linkRevoked: Option.isSome(cloudUserId) && Option.isSome(revoked),
      cloudUserId: Option.isSome(cloudUserId) ? bytesToString(cloudUserId.value) : null,
      relayUrl: Option.isSome(relayUrl) ? bytesToString(relayUrl.value) : null,
      relayIssuer: Option.isSome(relayIssuer) ? bytesToString(relayIssuer.value) : null,
      managedTunnelActive: Option.isSome(endpointRuntimeConfig),
      publishAgentActivity: Option.isSome(publishAgentActivity)
        ? bytesToString(publishAgentActivity.value) === "true"
        : false,
      holdWebhooksWhileOffline:
        Option.isSome(holdWebhooks) && bytesToString(holdWebhooks.value) === "true",
      ...(Option.isSome(currentReachability) ? { reachability: currentReachability.value } : {}),
      ...(connector?.hostname ? { tunnelHostname: connector.hostname } : {}),
    } satisfies EnvironmentCloudLinkStateResult;
  });

  const linkState = Effect.fn("environment.cloud.linkState")(
    function* () {
      return yield* readCloudLinkState();
    },
    Effect.catchIf(ServerSecretStore.isSecretStoreError, internalError("read-relay-config")),
  );

  const unlink = Effect.fn("environment.cloud.unlink")(
    function* () {
      return yield* endpointRuntime.withLinkStateLock(
        Effect.gen(function* () {
          const endpointRuntimeStatus = yield* endpointRuntime.applyConfig(null);
          yield* Effect.all(
            [
              secrets.remove(CLOUD_LINKED_USER_ID),
              secrets.remove(RELAY_URL_SECRET),
              secrets.remove(RELAY_ISSUER_SECRET),
              secrets.remove(RELAY_ENVIRONMENT_CREDENTIAL_SECRET),
              secrets.remove(CLOUD_MINT_PUBLIC_KEY),
              secrets.remove(CLOUD_ENDPOINT_RUNTIME_CONFIG),
              secrets.remove(CLOUD_ENDPOINT_CONFIRMED_ORIGIN),
              secrets.remove(PUBLISH_AGENT_ACTIVITY_SECRET),
              secrets.remove(HOLD_WEBHOOKS_WHILE_OFFLINE_SECRET),
              secrets.remove(CLOUD_LINK_REVOKED),
            ],
            { concurrency: 10 },
          );
          yield* setCliDesiredCloudLink(false).pipe(withSecrets);
          return { ok: true, endpointRuntimeStatus } satisfies EnvironmentCloudRelayConfigResult;
        }),
      );
    },
    Effect.catchIf(ServerSecretStore.isSecretStoreError, internalError("remove-relay-config")),
  );

  const pushHoldWebhooksWhileOffline = Effect.fn("CloudPreferences.pushHoldWebhooksWhileOffline")(
    function* (holdWebhooksWhileOffline: boolean) {
      const connection = yield* readRelayConnection.pipe(withSecrets);
      if (connection === null) {
        return yield* new CloudLinkNotLinkedError({});
      }
      const environmentId = yield* environment.getEnvironmentId;
      const client = yield* makeRelayEnvironmentClient(connection);
      yield* client.server
        .updateLinkPreferences({
          params: { environmentId },
          payload: { holdWebhooksWhileOffline },
        })
        .pipe(Effect.timeout("10 seconds"), Effect.catch(internalError("update-webhook-settings")));
    },
  );

  const savePreference = (name: string, value: boolean) =>
    secrets
      .set(name, stringToBytes(String(value)))
      .pipe(Effect.catch(internalError("persist-preferences")));

  const preferencesLock = yield* Semaphore.make(1);

  const savePreferences = Effect.fn("CloudPreferences.update")(
    function* (input: EnvironmentCloudPreferencesRequest) {
      // Read rollback targets before changing anything; failed reads must abort.
      const readCurrent = (name: string) =>
        secrets.get(name).pipe(Effect.catch(internalError("read-preferences")));
      const previousActivity = yield* readCurrent(PUBLISH_AGENT_ACTIVITY_SECRET);
      const previousHold = yield* readCurrent(HOLD_WEBHOOKS_WHILE_OFFLINE_SECRET);
      yield* savePreference(PUBLISH_AGENT_ACTIVITY_SECRET, input.publishAgentActivity);
      if (input.holdWebhooksWhileOffline !== undefined) {
        const next = input.holdWebhooksWhileOffline;
        const previous = Option.match(previousHold, {
          onNone: () => false,
          onSome: (bytes) => bytesToString(bytes) === "true",
        });
        yield* pushHoldWebhooksWhileOffline(next).pipe(
          Effect.andThen(
            savePreference(HOLD_WEBHOOKS_WHILE_OFFLINE_SECRET, next).pipe(
              Effect.tapError(() =>
                previous === next
                  ? Effect.void
                  : pushHoldWebhooksWhileOffline(previous).pipe(Effect.catch(rollbackFailed)),
              ),
            ),
          ),
          Effect.tapError(() =>
            Option.match(previousActivity, {
              onNone: () => secrets.remove(PUBLISH_AGENT_ACTIVITY_SECRET),
              onSome: (bytes) => secrets.set(PUBLISH_AGENT_ACTIVITY_SECRET, bytes),
            }).pipe(Effect.catch(rollbackFailed)),
          ),
        );
      }
      yield* awarenessRelay.requestCatchUp();
    },
    // Finish or roll back even if the client disconnects mid-update.
    Effect.uninterruptible,
    preferencesLock.withPermits(1),
  );

  const updatePreferences = Effect.fn("environment.cloud.preferences")(
    function* (input: EnvironmentCloudPreferencesRequest) {
      yield* savePreferences(input);
      return yield* readCloudLinkState();
    },
    Effect.catchIf(ServerSecretStore.isSecretStoreError, internalError("read-preferences")),
  );

  const updateLiveActivityPreference = Effect.fn("environment.cloud.updateLiveActivityPreference")(
    function* (liveActivitiesEnabled: boolean) {
      return yield* endpointRuntime.withLinkStateLock(
        Effect.gen(function* () {
          const connection = yield* readRelayConnection.pipe(withSecrets);
          const cloudUserId = yield* secrets.get(CLOUD_LINKED_USER_ID);
          const revoked = yield* secrets.get(CLOUD_LINK_REVOKED);
          if (connection === null || Option.isNone(cloudUserId) || Option.isSome(revoked)) {
            return { ok: false };
          }
          const environmentId = yield* environment.getEnvironmentId;
          const client = yield* makeRelayEnvironmentClient(connection);
          return yield* client.server
            .updateLiveActivityPreference({
              params: { environmentId },
              payload: { cloudUserId: bytesToString(cloudUserId.value), liveActivitiesEnabled },
            })
            .pipe(
              Effect.provideService(FetchHttpClient.RequestInit, { redirect: "error" }),
              Effect.timeout("10 seconds"),
              Effect.catch(internalError("update-live-activity-preference")),
            );
        }),
      );
    },
    Effect.catchIf(
      ServerSecretStore.isSecretStoreError,
      internalError("update-live-activity-preference"),
    ),
  );

  const answerHealthRequest = Effect.fn("environment.cloud.health")(
    function* (request: RelayCloudEnvironmentHealthRequest) {
      const cloudMintPublicKey = yield* secrets
        .get(CLOUD_MINT_PUBLIC_KEY)
        .pipe(
          Effect.flatMap((bytes) =>
            Option.isSome(bytes)
              ? Effect.succeed(bytesToString(bytes.value))
              : Effect.fail(new EnvironmentAuth.ServerAuthCloudMintPublicKeyMissingError({})),
          ),
        );
      const relayIssuer = yield* secrets
        .get(RELAY_ISSUER_SECRET)
        .pipe(
          Effect.flatMap((bytes) =>
            Option.isSome(bytes)
              ? Effect.succeed(bytesToString(bytes.value))
              : secrets
                  .get(RELAY_URL_SECRET)
                  .pipe(
                    Effect.flatMap((fallbackBytes) =>
                      Option.isSome(fallbackBytes)
                        ? Effect.succeed(bytesToString(fallbackBytes.value))
                        : Effect.fail(
                            new EnvironmentAuth.ServerAuthCloudRelayIssuerMissingError({}),
                          ),
                    ),
                  ),
          ),
        );
      const environmentId = yield* environment.getEnvironmentId;
      const linkedCloudUserId = yield* readInstalledCloudUserId;
      const now = yield* DateTime.now;
      const nowSeconds = Math.floor(now.epochMilliseconds / 1_000);
      const proofOption = yield* verifyRelayJwt(RelayCloudEnvironmentHealthProofPayload, {
        publicKey: cloudMintPublicKey,
        token: request.proof,
        typ: RELAY_HEALTH_REQUEST_TYP,
        issuer: normalizeRelayIssuer(relayIssuer),
        audience: `t3-env:${environmentId}`,
      }).pipe(Effect.provideService(Signature.Signature, signature), Effect.option);
      if (
        Option.isNone(proofOption) ||
        proofOption.value.environmentId !== environmentId ||
        proofOption.value.sub !== linkedCloudUserId ||
        !hasBoundedCloudProofLifetime({ ...proofOption.value, nowSeconds }) ||
        !hasExactScope({ scopes: proofOption.value.scope, expected: "environment:status" })
      ) {
        return yield* new CloudLinkProofRejectedError({ request: "health" });
      }
      const proof = proofOption.value;

      const jtiSecretName = yield* replayMarkerName(CLOUD_HEALTH_JTI_PREFIX, proof.jti);
      const nonceSecretName = yield* replayMarkerName(CLOUD_HEALTH_NONCE_PREFIX, proof.nonce);
      const consumedReplayGuards = yield* consumeCloudReplayGuards({
        secrets,
        names: [jtiSecretName, nonceSecretName],
        value: stringToBytes(DateTime.formatIso(now)),
      });
      if (!consumedReplayGuards) {
        return yield* new CloudLinkProofReplayedError({ request: "health" });
      }

      const descriptor = yield* environment.getDescriptor;
      const responseExpiresAt = DateTime.add(now, { minutes: 5 });
      const responsePayload = {
        iss: `t3-env:${environmentId}`,
        aud: normalizeRelayIssuer(relayIssuer),
        sub: environmentId,
        jti: yield* random.uuidV4(),
        iat: nowSeconds,
        exp: Math.floor(responseExpiresAt.epochMilliseconds / 1_000),
        environmentId,
        requestNonce: proof.nonce,
        status: "online",
        descriptor,
        checkedAt: DateTime.formatIso(now),
      } satisfies RelayEnvironmentHealthResponseProofPayload;
      const responseProof = yield* signingKey
        .sign({
          typ: RELAY_HEALTH_RESPONSE_TYP,
          payload: responsePayload,
        })
        .pipe(
          Effect.mapError(
            (cause) =>
              new EnvironmentAuth.ServerAuthCloudHealthJwtSigningError({
                cause,
              }),
          ),
        );
      return {
        environmentId,
        status: "online",
        descriptor,
        checkedAt: responsePayload.checkedAt,
        proof: responseProof,
      } satisfies RelayEnvironmentHealthResponse;
    },
    Effect.catchIf(ServerSecretStore.isSecretStoreError, internalError("answer-health")),
  );

  const mintCredential = Effect.fn("environment.cloud.mintCredential")(
    function* (request: RelayCloudMintCredentialRequest) {
      const cloudMintPublicKey = yield* secrets
        .get(CLOUD_MINT_PUBLIC_KEY)
        .pipe(
          Effect.flatMap((bytes) =>
            Option.isSome(bytes)
              ? Effect.succeed(bytesToString(bytes.value))
              : Effect.fail(new EnvironmentAuth.ServerAuthCloudMintPublicKeyMissingError({})),
          ),
        );
      const relayIssuer = yield* secrets
        .get(RELAY_ISSUER_SECRET)
        .pipe(
          Effect.flatMap((bytes) =>
            Option.isSome(bytes)
              ? Effect.succeed(bytesToString(bytes.value))
              : secrets
                  .get(RELAY_URL_SECRET)
                  .pipe(
                    Effect.flatMap((fallbackBytes) =>
                      Option.isSome(fallbackBytes)
                        ? Effect.succeed(bytesToString(fallbackBytes.value))
                        : Effect.fail(
                            new EnvironmentAuth.ServerAuthCloudRelayIssuerMissingError({}),
                          ),
                    ),
                  ),
          ),
        );
      const environmentId = yield* environment.getEnvironmentId;
      const linkedCloudUserId = yield* readInstalledCloudUserId;
      const now = yield* DateTime.now;
      const nowSeconds = Math.floor(now.epochMilliseconds / 1_000);
      const proofOption = yield* verifyRelayJwt(RelayCloudMintCredentialProofPayload, {
        publicKey: cloudMintPublicKey,
        token: request.proof,
        typ: RELAY_MINT_REQUEST_TYP,
        issuer: normalizeRelayIssuer(relayIssuer),
        audience: `t3-env:${environmentId}`,
      }).pipe(Effect.provideService(Signature.Signature, signature), Effect.option);
      if (
        Option.isNone(proofOption) ||
        proofOption.value.environmentId !== environmentId ||
        proofOption.value.sub !== linkedCloudUserId ||
        proofOption.value.cnf.jkt !== proofOption.value.clientProofKeyThumbprint ||
        !hasBoundedCloudProofLifetime({ ...proofOption.value, nowSeconds }) ||
        !hasExactScope({ scopes: proofOption.value.scope, expected: "environment:connect" })
      ) {
        return yield* new CloudLinkProofRejectedError({ request: "mint" });
      }
      const proof = proofOption.value;

      const jtiSecretName = yield* replayMarkerName(CLOUD_MINT_JTI_PREFIX, proof.jti);
      const nonceSecretName = yield* replayMarkerName(CLOUD_MINT_NONCE_PREFIX, proof.nonce);
      const consumedReplayGuards = yield* consumeCloudReplayGuards({
        secrets,
        names: [jtiSecretName, nonceSecretName],
        value: stringToBytes(DateTime.formatIso(now)),
      });
      if (!consumedReplayGuards) {
        return yield* new CloudLinkProofReplayedError({ request: "mint" });
      }

      const settings = yield* serverSettings.getSettings.pipe(
        Effect.catch(internalError("issue-credential")),
      );
      const issued = yield* environmentAuth.issueConnectCredential({
        proofKeyThumbprint: proof.clientProofKeyThumbprint,
        requireApproval: settings.requireConnectDeviceApproval,
      });
      const responsePayload = {
        iss: `t3-env:${environmentId}`,
        aud: normalizeRelayIssuer(relayIssuer),
        sub: environmentId,
        jti: yield* random.uuidV4(),
        iat: nowSeconds,
        exp: Math.floor(issued.expiresAt.epochMilliseconds / 1_000),
        environmentId,
        clientProofKeyThumbprint: proof.clientProofKeyThumbprint,
        requestNonce: proof.nonce,
        credential: issued.credential,
      } satisfies RelayEnvironmentMintResponseProofPayload;
      const responseProof = yield* signingKey
        .sign({
          typ: RELAY_MINT_RESPONSE_TYP,
          payload: responsePayload,
        })
        .pipe(
          Effect.mapError(
            (cause) =>
              new EnvironmentAuth.ServerAuthCloudMintJwtSigningError({
                cause,
              }),
          ),
        );
      return {
        credential: issued.credential,
        expiresAt: DateTime.formatIso(issued.expiresAt),
        proof: responseProof,
      } satisfies RelayEnvironmentMintResponse;
    },
    Effect.catchIf(ServerSecretStore.isSecretStoreError, internalError("issue-credential")),
  );

  if (!ManagedLimits.allowsConnect(managedPolicy)) {
    // Reading state and unlinking stay available so clients can show and leave the old link.
    yield* unlink().pipe(
      Effect.tap(() => Effect.logInfo("T3 Connect is off by managed policy; unlinked.")),
      Effect.catch((cause) =>
        Effect.logWarning("Failed to unlink T3 Connect turned off by managed policy", { cause }),
      ),
    );
    const refused = Effect.fn("CloudLink.refusedByPolicy")(function* () {
      return yield* ManagedLimits.refuseConnect(managedPolicy);
    });
    const notLinked = Effect.fn("CloudLink.notLinkedByPolicy")(() =>
      Effect.succeed({ status: "not_linked" as const }),
    );
    const notDesired = Effect.fn("CloudLink.notDesiredByPolicy")(() => Effect.succeed(null));
    const notStarted = Effect.fn("CloudLink.notStartedByPolicy")(() => Effect.succeed(false));
    return CloudLink.of({
      linkProof: refused,
      applyRelayConfig: refused,
      linkState,
      unlink,
      updatePreferences: refused,
      updateLiveActivityPreference: refused,
      answerHealthRequest: refused,
      mintCredential: refused,
      reconcileDesiredLinkIfStillDesired: notDesired,
      registerManagedTunnelRecovery: notLinked,
      recoverManagedTunnel: notStarted,
      startManagedTunnelIfOriginConfirmed: notStarted,
      releaseManagedTunnelOnShutdown,
    });
  }

  return CloudLink.of({
    linkProof,
    applyRelayConfig,
    linkState,
    unlink,
    updatePreferences,
    updateLiveActivityPreference,
    answerHealthRequest,
    mintCredential,
    reconcileDesiredLinkIfStillDesired,
    registerManagedTunnelRecovery,
    recoverManagedTunnel,
    startManagedTunnelIfOriginConfirmed,
    releaseManagedTunnelOnShutdown,
  });
});

```

## layer (CloudLink.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/CloudLink.ts:1740–1740](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/CloudLink.ts#L1740-L1740) · SHA-256 `25f8cde1c84d26345e8a69463094849afbd559a846d21ada692d6d6a5a97145e`

```typescript
export const layer = Layer.effect(CloudLink, make);
```

## TUNNEL_EDGE_HOSTS (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:30–30](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L30-L30) · SHA-256 `b7cd1ac58e93779c3eace9175c599634703ad65043ad52c29215c55a9b913913`

```typescript
const TUNNEL_EDGE_HOSTS = ["region1.v2.argotunnel.com", "region2.v2.argotunnel.com"];
```

## TUNNEL_EDGE_PORT (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:31–31](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L31-L31) · SHA-256 `0ece78a2aa30b228bc46c8ed434f8b38e00ed74858ed3efdee38d8c8396f621e`

```typescript
const TUNNEL_EDGE_PORT = 7844;
```

## EDGE_CONNECT_TIMEOUT (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:32–32](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L32-L32) · SHA-256 `b54d219cb91eccd24a89c7b8d3e054756c700325a956d8c90ef1a14e53e880f2`

```typescript
const EDGE_CONNECT_TIMEOUT = Duration.seconds(5);
```

## ENDPOINT_REQUEST_TIMEOUT (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:33–33](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L33-L33) · SHA-256 `f3f0fcba531aca81b80bf2f90492ac74493db7707df2d3c38e004da5cc47a8e0`

```typescript
const ENDPOINT_REQUEST_TIMEOUT = Duration.seconds(10);
```

## ERROR_BODY_READ_TIMEOUT (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:34–36](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L34-L36) · SHA-256 `c64fc803a3cd7e6904667e6e1e8de7e26eebff24c71609863a880652e29ff150`

```typescript
const ERROR_BODY_READ_TIMEOUT = Duration.seconds(2);
// An IP literal, so the answer does not come from this machine's DNS, over HTTPS because
// some networks intercept port 53.
```

## PUBLIC_DNS_OVER_HTTPS (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:37–37](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L37-L37) · SHA-256 `c5bb4b8589a091e923caf47fe29a08e6b51252b1569d7eb40605b84aafcf1a7d`

```typescript
const PUBLIC_DNS_OVER_HTTPS = "https://1.1.1.1/dns-query";
```

## PUBLIC_DNS_TIMEOUT (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:38–39](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L38-L39) · SHA-256 `29d110a61fdbc15a22c02f28d4dc1a4e8be228506256ed864ace7fca88a28a36`

```typescript
const PUBLIC_DNS_TIMEOUT = Duration.seconds(5);
// cloudflared registers several connections within a few seconds; they are one change.
```

## READINESS_CHANGE_DEBOUNCE (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:40–41](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L40-L41) · SHA-256 `5cc396a8794d4ea31d8b7855817d4d3512cc8c1e0d163437edd32de8d0a1d742`

```typescript
const READINESS_CHANGE_DEBOUNCE = Duration.seconds(3);
// Readiness changes miss failures and recoveries past cloudflared (DNS, origin, edge errors).
```

## RECHECK_INTERVAL (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:42–45](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L42-L45) · SHA-256 `c2a9deb308a697e373e3abc50945f4951e85877ce86db8bd56e3749cf33ada72`

```typescript
const RECHECK_INTERVAL = Duration.minutes(5);
// cloudflared can keep reporting ready connections the edge already dropped, so its
// own readiness watch never restarts it. A 530 can also be brief, so restart only once it
// lasts, and wait longer after each restart that did not help.
```

## DEAD_CONNECTOR_RESTART_AFTER (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:46–46](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L46-L46) · SHA-256 `c4dd241a23029a13539744ff3bd919884c3c3c757a0ee1102b64cdf72f81b494`

```typescript
const DEAD_CONNECTOR_RESTART_AFTER = Duration.minutes(2);
```

## DEAD_CONNECTOR_RESTART_AFTER_MAX (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:47–48](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L47-L48) · SHA-256 `5eecbe46fcca926400b2a19f615ddca76ecb43e1b1b7a4eb4feabddc28fb034f`

```typescript
const DEAD_CONNECTOR_RESTART_AFTER_MAX = Duration.hours(1);

```

## EndpointProbe (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:49–58](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L49-L58) · SHA-256 `65374e0e6990e4cdf49e265f51c8c68dcb086bed37962f7f562f8169efc3622d`

```typescript
export type EndpointProbe =
  | { readonly kind: "status"; readonly status: number; readonly cloudflareError?: string }
  | {
      readonly kind: "dns_failed";
      /** Whether public DNS has the name; absent when it could not be asked. */
      readonly existsPublicly?: boolean;
    }
  | { readonly kind: "timeout" | "network_error" };

/** Everything one check learned. `null` means that step did not run. */
```

## ReachabilityFacts (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:59–66](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L59-L66) · SHA-256 `3a5548b83d32733affea929706ffab8299c50c24f87e0b8a453f6f37f90b57b9`

```typescript
export interface ReachabilityFacts {
  readonly managedTunnelConfigured: boolean;
  readonly connector: ManagedEndpointRuntime.ConnectorFacts | null;
  readonly endpoint: EndpointProbe | null;
  readonly edgeReachable: boolean | null;
  readonly exitNode: TailscaleExitNode | null;
}

```

## Unreachable (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:67–68](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L67-L68) · SHA-256 `3097c8907b875c1b665beca33cdef74cb653826994b534c4f86e65ddecb8e737`

```typescript
type Unreachable = Extract<EnvironmentConnectReachability, { status: "unreachable" }>;

```

## exitNodeHint (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:69–75](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L69-L75) · SHA-256 `506a95aaf98e6ee77c94f7bc550a8991e83e1ad08fb1a344fc8d8a02dd1adc79`

```typescript
function exitNodeHint(exitNode: TailscaleExitNode | null): string | null {
  if (!exitNode) return null;
  const name = exitNode.name ? ` "${exitNode.name}"` : "";
  return `Tailscale exit node${name} is on. Traffic to Cloudflare goes through it.`;
}

/** Turns what one check learned into the answer every surface shows. */
```

## classifyReachability (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:76–202](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L76-L202) · SHA-256 `2f00e662b14872336f7904fe80dcecefbc489a10660469de3680c59709219ee5`

```typescript
export function classifyReachability(
  facts: ReachabilityFacts,
  checkedAt: string,
): EnvironmentConnectReachability {
  const { connector, endpoint, exitNode } = facts;
  const fail = (
    cause: Unreachable["cause"],
    reason: string,
    fix: string,
    hint: string | null = null,
  ): Unreachable => ({ status: "unreachable", checkedAt, cause, reason, hint, fix });
  const restart = "Restart T3 Code. If it stays, run `t3 connect` again.";

  if (!facts.managedTunnelConfigured) {
    // A running server reads the link `t3 connect` stores only at startup.
    return fail(
      "not_linked",
      "The server has not set up a T3 Connect tunnel.",
      "Run `t3 connect`, then restart T3 Code so it applies the link.",
    );
  }
  if (connector === null) {
    return fail(
      "connector_not_running",
      "The tunnel client (cloudflared) is not running.",
      "Restart T3 Code. If it stays down, check the server log for relay client errors.",
    );
  }
  const status = endpoint?.kind === "status" ? endpoint.status : null;
  if (status === 200) {
    return {
      status: "reachable",
      checkedAt,
      readyConnections: connector.readyConnections,
      protocol: connector.protocol,
    };
  }
  // The edge test is TCP only. With QUIC connections up, a 502 from a working tunnel, or
  // DNS already failing, a failed TCP test would hide the real cause.
  if (
    facts.edgeReachable === false &&
    status !== 502 &&
    !(connector.readyConnections && connector.readyConnections > 0) &&
    endpoint?.kind !== "dns_failed"
  ) {
    return fail(
      "edge_unreachable",
      `Cloudflare's tunnel port (${TUNNEL_EDGE_PORT}) times out from this machine.`,
      exitNode
        ? `tailscale set --exit-node=   (or allow outbound ${TUNNEL_EDGE_PORT} on that network)`
        : `Allow outbound TCP and UDP port ${TUNNEL_EDGE_PORT}, or turn off the VPN or firewall that blocks it.`,
      exitNodeHint(exitNode) ?? "A VPN, proxy, or firewall may block it.",
    );
  }
  if (status === 502) {
    return fail(
      "origin_unreachable",
      "The tunnel is up, but it cannot reach the T3 server on this machine.",
      "Restart T3 Code so the tunnel uses the port the server listens on.",
    );
  }
  if (endpoint === null || connector.readyConnections === 0) {
    return fail(
      "connector_not_ready",
      "cloudflared has not connected to Cloudflare yet.",
      "Wait a minute. If it stays, check the network and the server log.",
    );
  }
  const cloudflareError = endpoint.kind === "status" ? endpoint.cloudflareError : undefined;
  // Cloudflare answers 530 with error 1033 when the tunnel has no live connector. Other
  // codes, such as 1016 for a broken DNS record, are not fixed by restarting cloudflared.
  if (status === 530 && (cloudflareError === undefined || cloudflareError === "1033")) {
    return fail(
      "no_connector",
      "Cloudflare has no live connection from this machine for the tunnel.",
      restart,
    );
  }
  if (status === 530 && cloudflareError === "1016") {
    return fail(
      "dns_failed",
      "The T3 Connect address no longer points to this machine's tunnel (Cloudflare error 1016). T3 Connect may have removed this environment.",
      "Link this environment again. Turn T3 Connect off and on in Settings > Sharing & access, or run `t3 connect link` and then restart T3 Code.",
    );
  }
  if (status !== null) {
    const code = cloudflareError === undefined ? "" : ` (Cloudflare error ${cloudflareError})`;
    return fail(
      "unexpected_response",
      `The T3 Connect address answered with HTTP ${status}${code}.`,
      restart,
    );
  }
  if (endpoint.kind === "dns_failed") {
    // A lookup made before the relay published the record leaves a cached "not found"
    // for the zone's negative TTL (30 minutes).
    if (endpoint.existsPublicly === true) {
      return fail(
        "dns_failed",
        "The T3 Connect address resolves in public DNS, but this network's DNS still has an old cached answer that it does not exist.",
        "Wait. The cached answer usually clears within about 30 minutes.",
        exitNodeHint(exitNode),
      );
    }
    if (endpoint.existsPublicly === false) {
      return fail(
        "dns_failed",
        "The T3 Connect address is missing from public DNS. The relay did not publish it.",
        restart,
      );
    }
    return fail(
      "dns_failed",
      "The T3 Connect address does not resolve from this machine.",
      "Check the DNS settings on this machine or its VPN.",
      exitNodeHint(exitNode),
    );
  }
  return fail(
    "timeout",
    "The T3 Connect address did not answer from this machine.",
    "Check the network, VPN, or proxy on this machine.",
    exitNodeHint(exitNode),
  );
}

/** The loud diagnosis the CLI prints and the server logs. */
```

## formatReachabilityFailure (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:203–213](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L203-L213) · SHA-256 `6020aa64a0eae0b42f5d3bd968f8fea04bfc9c4c6477d522d225275b5d075e66`

```typescript
export function formatReachabilityFailure(result: Unreachable): string {
  return [
    "✕ T3 Connect is NOT reachable from other devices",
    `  ${result.reason}`,
    ...(result.hint ? [`  ${result.hint}`] : []),
    `  Fix: ${result.fix}`,
    `  More info: ${connectReachabilityHelpUrl(result.cause)}`,
  ].join("\n");
}

/** The code of a failed name lookup, or null. getaddrinfo reports more than the DNS codes, such as EBUSY. */
```

## dnsLookupErrorCode (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:214–225](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L214-L225) · SHA-256 `a3d26058a0cd3a50f2c78174480264825955995079511ceb1bf810218ceae830`

```typescript
function dnsLookupErrorCode(error: unknown): string | null {
  let current = error;
  for (let depth = 0; depth < 6 && typeof current === "object" && current !== null; depth++) {
    const code = "code" in current && typeof current.code === "string" ? current.code : "";
    if (("syscall" in current && current.syscall === "getaddrinfo") || DNS_ERROR_CODES.has(code)) {
      return code;
    }
    current = "cause" in current ? current.cause : undefined;
  }
  return null;
}

```

## DNS_ERROR_CODES (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:226–228](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L226-L228) · SHA-256 `3c09968065ab5615b7a27ee933ce6eff77a69465fc504b432a90318e55cfb673`

```typescript
const DNS_ERROR_CODES = new Set(["ENOTFOUND", "EAI_AGAIN", "EAI_NONAME"]);
// Answers that the name does not exist, which a resolver may have cached. EAI_AGAIN means
// the resolver did not answer. glibc behind systemd-resolved can report NXDOMAIN as EBUSY.
```

## NOT_FOUND_CODES (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:229–230](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L229-L230) · SHA-256 `405406e4894c9ce44e479d460de93a6a2009ca437b4137ae12a59c2c8f22b3d0`

```typescript
const NOT_FOUND_CODES = new Set(["ENOTFOUND", "EAI_NONAME", "EBUSY"]);

```

## DnsJsonAnswer (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:231–232](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L231-L232) · SHA-256 `35c761573488f67910f2db28132c9ef2d47f14425c0f272c724f6d7011e753ca`

```typescript
const DnsJsonAnswer = Schema.Struct({ Status: Schema.Number });

```

## canOpenTcp (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:233–245](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L233-L245) · SHA-256 `c364f1659b3fb0a2bc92add947e0732c2e6a9892c7511ca9852dc635fdb58b94`

```typescript
const canOpenTcp = (host: string, port: number) =>
  Effect.callback<boolean>((resume) => {
    const socket = NodeNet.connect({ host, port });
    const finish = (connected: boolean) => {
      socket.destroy();
      resume(Effect.succeed(connected));
    };
    socket.setTimeout(Duration.toMillis(EDGE_CONNECT_TIMEOUT), () => finish(false));
    socket.once("connect", () => finish(true));
    socket.once("error", () => finish(false));
    return Effect.sync(() => socket.destroy());
  });

```

## ConnectReachability (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:246–254](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L246-L254) · SHA-256 `ff270b32a1afac7fd57fc2d52f9adbaf1842fff5416a1d4b507afa9a91016159`

```typescript
export class ConnectReachability extends Context.Service<
  ConnectReachability,
  {
    /** Runs a check now. The server also runs one when the tunnel's readiness changes. */
    readonly check: Effect.Effect<EnvironmentConnectReachability>;
    readonly latest: Effect.Effect<Option.Option<EnvironmentConnectReachability>>;
  }
>()("t3/cloud/ConnectReachability") {}

```

## make (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:255–500](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L255-L500) · SHA-256 `913ba464ebb16a28fca9ff7747b44d2897c0612776f7b95012a9699157c02155`

```typescript
const make = Effect.gen(function* () {
  const runtime = yield* ManagedEndpointRuntime.CloudManagedEndpointRuntime;
  const secrets = yield* ServerSecretStore.ServerSecretStore;
  const httpClient = yield* HttpClient.HttpClient;
  // `order` ranks checks by start, so a slow older one cannot replace a newer result.
  const latestRef = yield* Ref.make(
    Option.none<{ readonly order: number; readonly result: EnvironmentConnectReachability }>(),
  );
  const checkCounter = yield* Ref.make(0);
  // Checks update this as they finish, even when a newer check already did. A dead streak
  // or a restart backoff that began before a healthy check no longer counts.
  const lastHealthyOrder = yield* Ref.make(0);
  const deadConnectorRef = yield* SynchronizedRef.make<{
    readonly streak: {
      readonly pid: number;
      readonly since: number;
      readonly order: number;
    } | null;
    readonly restartAfterMillis: number;
    readonly restartOrder: number;
  }>({
    streak: null,
    restartAfterMillis: Duration.toMillis(DEAD_CONNECTOR_RESTART_AFTER),
    restartOrder: 0,
  });
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const scope = yield* Scope.Scope;
  const readExitNode = readTailscaleExitNode.pipe(
    Effect.provideService(ChildProcessSpawner.ChildProcessSpawner, spawner),
    Effect.orElseSucceed(() => null),
  );

  // DNS JSON status 0 is NOERROR (the name exists, even with no A record) and 3 is NXDOMAIN.
  const existsInPublicDns = Effect.fn("ConnectReachability.existsInPublicDns")(
    function* (hostname: string) {
      const response = yield* httpClient.get(PUBLIC_DNS_OVER_HTTPS, {
        urlParams: { name: hostname, type: "A" },
        headers: { accept: "application/dns-json" },
      });
      const { Status } = yield* HttpClientResponse.schemaBodyJson(DnsJsonAnswer)(response);
      return Status === 0 ? true : Status === 3 ? false : null;
    },
    Effect.scoped,
    Effect.timeoutOption(PUBLIC_DNS_TIMEOUT),
    Effect.map(Option.getOrNull),
    Effect.orElseSucceed(() => null),
  );

  const probeEndpoint = Effect.fn("ConnectReachability.probeEndpoint")(
    function* (hostname: string) {
      const response = yield* httpClient
        .get(`https://${hostname}/.well-known/t3/environment`, { acceptJson: true })
        .pipe(Effect.timeoutOption(ENDPOINT_REQUEST_TIMEOUT));
      if (Option.isNone(response)) return { kind: "timeout" } satisfies EndpointProbe;
      const { status } = response.value;
      if (status !== 530) return { kind: "status", status } satisfies EndpointProbe;
      // Cloudflare's error page is HTML unless the client accepts JSON, which carries
      // `"error_code":1033`. Clients that send no User-Agent get `error code: 1033`.
      const body = yield* response.value.text.pipe(
        Effect.timeoutOption(ERROR_BODY_READ_TIMEOUT),
        Effect.orElseSucceed(() => Option.none<string>()),
      );
      const code = /error[_ ]code"?:\s*(\d{4})/i.exec(Option.getOrElse(body, () => ""))?.[1];
      return (
        code === undefined
          ? { kind: "status", status }
          : { kind: "status", status, cloudflareError: code }
      ) satisfies EndpointProbe;
    },
    Effect.scoped,
    (effect, hostname) =>
      effect.pipe(
        Effect.catch((error) => {
          const code = dnsLookupErrorCode(error);
          if (code === null) return Effect.succeed<EndpointProbe>({ kind: "network_error" });
          if (!NOT_FOUND_CODES.has(code))
            return Effect.succeed<EndpointProbe>({ kind: "dns_failed" });
          return existsInPublicDns(hostname).pipe(
            Effect.map((existsPublicly): EndpointProbe =>
              existsPublicly === null
                ? { kind: "dns_failed" }
                : { kind: "dns_failed", existsPublicly },
            ),
          );
        }),
      ),
  );

  const gatherFacts = Effect.gen(function* () {
    const managedTunnelConfigured = Option.isSome(
      yield* secrets.get(CLOUD_ENDPOINT_RUNTIME_CONFIG).pipe(Effect.orElseSucceed(Option.none)),
    );
    const connector = managedTunnelConfigured ? yield* runtime.inspectConnector : null;
    const endpoint =
      connector?.hostname && connector.readyConnections !== 0
        ? yield* probeEndpoint(connector.hostname)
        : null;
    const facts: ReachabilityFacts = {
      managedTunnelConfigured,
      connector,
      endpoint,
      edgeReachable: null,
      exitNode: null,
    };
    if (connector === null || (endpoint?.kind === "status" && endpoint.status === 200)) {
      return facts;
    }
    const [edgeResults, exitNode] = yield* Effect.all(
      [
        Effect.forEach(TUNNEL_EDGE_HOSTS, (host) => canOpenTcp(host, TUNNEL_EDGE_PORT), {
          concurrency: "unbounded",
        }),
        readExitNode,
      ],
      { concurrency: 2 },
    );
    return { ...facts, edgeReachable: edgeResults.some(Boolean), exitNode };
  });

  const isLatest = (order: number) =>
    Ref.get(latestRef).pipe(
      Effect.map((latest) => Option.isNone(latest) || latest.value.order <= order),
    );

  // Runs inside the check span; the runtime restart has its own. Returns the streak a dead
  // connector just started and when to confirm it.
  const restartDeadConnector = Effect.fnUntraced(function* (
    facts: ReachabilityFacts,
    result: EnvironmentConnectReachability,
    order: number,
  ) {
    const now = yield* Clock.currentTimeMillis;
    const { connector } = facts;
    const dead =
      result.status === "unreachable" &&
      result.cause === "no_connector" &&
      connector !== null &&
      (connector.readyConnections ?? 0) > 0
        ? connector
        : null;
    return yield* SynchronizedRef.modifyEffect(deadConnectorRef, (current) =>
      Effect.gen(function* () {
        const healthy = yield* Ref.get(lastHealthyOrder);
        const state = {
          streak: current.streak && current.streak.order > healthy ? current.streak : null,
          restartAfterMillis:
            current.restartOrder > healthy
              ? current.restartAfterMillis
              : Duration.toMillis(DEAD_CONNECTOR_RESTART_AFTER),
          restartOrder: current.restartOrder,
        };
        if (!(yield* isLatest(order))) return [null, state] as const;
        if (dead === null) return [null, { ...state, streak: null }] as const;
        if (state.streak?.pid !== dead.pid) {
          const started = { ...state, streak: { pid: dead.pid, since: now, order } };
          return [{ order, after: Duration.millis(state.restartAfterMillis) }, started] as const;
        }
        if (now - state.streak.since < state.restartAfterMillis) return [null, state] as const;
        // Checks can invalidate the streak while this request waits for the runtime's lock.
        const streakOrder = state.streak.order;
        const stillDead = Effect.gen(function* () {
          if (!(yield* isLatest(order))) return false;
          return (yield* Ref.get(lastHealthyOrder)) < streakOrder;
        });
        if (!(yield* runtime.restartConnector(dead.pid, stillDead))) {
          return [null, state] as const;
        }
        const restarted = {
          streak: null,
          restartAfterMillis: Math.min(
            state.restartAfterMillis * 2,
            Duration.toMillis(DEAD_CONNECTOR_RESTART_AFTER_MAX),
          ),
          restartOrder: order,
        };
        return [null, restarted] as const;
      }),
    );
  });

  const check: Effect.Effect<EnvironmentConnectReachability> = Effect.gen(function* () {
    const order = yield* Ref.updateAndGet(checkCounter, (count) => count + 1);
    const facts = yield* gatherFacts;
    const result = classifyReachability(facts, DateTime.formatIso(yield* DateTime.now));
    if (result.status === "reachable") {
      yield* Ref.update(lastHealthyOrder, (healthy) => Math.max(healthy, order));
    }
    const previous = yield* Ref.modify(latestRef, (current) =>
      Option.isSome(current) && current.value.order > order
        ? [null, current]
        : [current, Option.some({ order, result })],
    );
    if (previous === null) return result;
    const started = yield* restartDeadConnector(facts, result, order);
    // Nothing else would look again until the next periodic check.
    if (started !== null) {
      const confirm = SynchronizedRef.get(deadConnectorRef).pipe(
        Effect.flatMap(({ streak }) =>
          streak?.order === started.order ? Effect.suspend(() => check) : Effect.void,
        ),
      );
      yield* Effect.sleep(started.after).pipe(Effect.andThen(confirm), Effect.forkIn(scope));
    }
    const changed = Option.match(previous, {
      onNone: () => true,
      onSome: ({ result: last }) =>
        last.status !== result.status ||
        (last.status === "unreachable" &&
          result.status === "unreachable" &&
          last.cause !== result.cause),
    });
    if (!changed || (result.status === "unreachable" && result.cause === "not_linked")) {
      return result;
    }
    if (result.status === "unreachable") {
      // A connector that has not connected yet is usually still starting; the
      // runtime restarts it, and an unreachable edge is reported as its own cause.
      const log = result.cause === "connector_not_ready" ? Effect.logWarning : Effect.logError;
      yield* log(`\n${formatReachabilityFailure(result)}`).pipe(
        Effect.annotateLogs({ cause: result.cause }),
      );
    } else {
      yield* Effect.logInfo(
        `T3 Connect is reachable from other devices. ${formatConnectReachable(result)}`,
      );
    }
    return result;
  }).pipe(Effect.withSpan("ConnectReachability.check"));

  yield* runtime.readinessChanged.pipe(
    Stream.debounce(READINESS_CHANGE_DEBOUNCE),
    Stream.runForEach(() => check),
    Effect.forkScoped,
  );
  yield* Effect.sleep(RECHECK_INTERVAL).pipe(
    Effect.andThen(check),
    Effect.forever,
    Effect.forkScoped,
  );

  return ConnectReachability.of({
    check,
    latest: Ref.get(latestRef).pipe(Effect.map(Option.map(({ result }) => result))),
  });
});

```

## layer (ConnectReachability.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ConnectReachability.ts:501–501](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ConnectReachability.ts#L501-L501) · SHA-256 `bfd0e50eaedda5c0c3d299638621181f8843214ba6abd7849013ac55ab82dfa4`

```typescript
export const layer = Layer.effect(ConnectReachability, make);
```

## CloudManagedEndpointRuntimeStatus (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:33–57](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L33-L57) · SHA-256 `031e54ab4355c9173caa21b0fa61af9fcb4a69949c9735e8508b46025ed0d776`

```typescript
export type CloudManagedEndpointRuntimeStatus =
  | {
      readonly status: "disabled";
    }
  | {
      readonly status: "failed";
      readonly providerKind: RelayManagedEndpointRuntimeConfig["providerKind"];
      readonly failure: "unsupported-platform" | "not-installed" | "spawn-failed";
      readonly reason: string;
      readonly tunnelId?: string;
      readonly tunnelName?: string;
    }
  | {
      readonly status: "running";
      readonly providerKind: "cloudflare_tunnel";
      readonly pid: number;
      readonly tunnelId?: string;
      readonly tunnelName?: string;
    }
  | {
      readonly status: "unsupported";
      readonly providerKind: RelayManagedEndpointRuntimeConfig["providerKind"];
    };

/** What the running cloudflared reports about itself. `null` fields are not known yet. */
```

## ConnectorFacts (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:58–67](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L58-L67) · SHA-256 `6771def18ac5f4e908a364f816bdc9b28a9780310c0dd135faf9811af88d15cd`

```typescript
export interface ConnectorFacts {
  readonly pid: number;
  readonly readyConnections: number | null;
  /** The public tunnel hostname from the remote config cloudflared receives once it connects. */
  readonly hostname: string | null;
  /** The local origin that remote config routes the public hostname to. */
  readonly origin: string | null;
  readonly protocol: string | null;
}

```

## CloudManagedEndpointRuntime (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:68–92](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L68-L92) · SHA-256 `a85f239c4cce8d69dc093155048be3df16b829e164cd676e9a00e6b459bb4bd1`

```typescript
export class CloudManagedEndpointRuntime extends Context.Service<
  CloudManagedEndpointRuntime,
  {
    readonly applyConfig: (
      config: RelayManagedEndpointRuntimeConfig | null,
    ) => Effect.Effect<CloudManagedEndpointRuntimeStatus>;
    /** `null` when no connector is running. */
    readonly inspectConnector: Effect.Effect<ConnectorFacts | null>;
    /** Emits when a connector registers a connection or its readiness changes. */
    readonly readinessChanged: Stream.Stream<void>;
    readonly recoveryRequests: Stream.Stream<RelayManagedEndpointRuntimeConfig>;
    readonly requestRecovery: (config: RelayManagedEndpointRuntimeConfig) => Effect.Effect<void>;
    /**
     * Restarts the connector if it still runs as `pid` and `stillDead` holds once it has
     * the lock. Returns whether it sent the restart.
     */
    readonly restartConnector: (
      pid: number,
      stillDead: Effect.Effect<boolean>,
    ) => Effect.Effect<boolean>;
    readonly tunnelConnected: Stream.Stream<void>;
    readonly withLinkStateLock: <A, E, R>(effect: Effect.Effect<A, E, R>) => Effect.Effect<A, E, R>;
  }
>()("t3/cloud/ManagedEndpointRuntime/CloudManagedEndpointRuntime") {}

```

## ActiveConnector (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:93–105](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L93-L105) · SHA-256 `6037c3fc12af10332487967c414cbbe2c1e3c35e25ae063f2e445bb12eea5efc`

```typescript
interface ActiveConnector {
  readonly child: ChildProcessSpawner.ChildProcessHandle;
  readonly executable: RelayClient.AvailableRelayClient;
  readonly scope: Scope.Closeable;
  readonly configKey: string;
  readonly config: RelayManagedEndpointRuntimeConfig;
  readonly startedAtMillis: number;
  readonly registered: Deferred.Deferred<void>;
  readonly metricsAddress: Deferred.Deferred<string>;
  readonly protocol: Ref.Ref<string | null>;
}

// An instantly failing relay client otherwise respawns ~100 times/sec and exhausts V8 via tracing.
```

## isRotatingFileSinkError (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:106–107](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L106-L107) · SHA-256 `b0c88a83cd7e8a397a829366676ec3c3231f7b069a10067c0701af26cfabea4a`

```typescript
const isRotatingFileSinkError = Schema.is(RotatingFileSinkError);

```

## RELAY_RESTART_STABLE_UPTIME_MS (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:108–108](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L108-L108) · SHA-256 `eca7563d41ee53c7852746e4f3a1b1c3185bd2fb8de79a4a25c41ce32272bbc7`

```typescript
const RELAY_RESTART_STABLE_UPTIME_MS = 30_000;
```

## RELAY_RESTART_BACKOFF_BASE_MS (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:109–109](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L109-L109) · SHA-256 `6f1515fb12179a78b042c5850e8c9ce6ce8b2df6d0d41c411da450fa44c173e8`

```typescript
const RELAY_RESTART_BACKOFF_BASE_MS = 1_000;
```

## RELAY_RESTART_BACKOFF_MAX_MS (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:110–111](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L110-L111) · SHA-256 `8e0583012b50ec62b49d8ab96a7aa28f0357edaac5d870b26e817da93ab2387f`

```typescript
const RELAY_RESTART_BACKOFF_MAX_MS = 60_000;
// Newly created tunnels can fail authorization briefly while Cloudflare propagates their token.
```

## TUNNEL_AUTHORIZATION_FAILURES_BEFORE_RECOVERY (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:112–113](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L112-L113) · SHA-256 `c55b59e073d3188ec9f7440efaa568f3ac7e7fe47f6bb4140044e4006b52dbb4`

```typescript
const TUNNEL_AUTHORIZATION_FAILURES_BEFORE_RECOVERY = 4;
// Unknown rejection wording can leave a dead tunnel unconnected; periodically request recovery.
```

## CONNECTOR_REGISTRATION_TIMEOUT (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:114–115](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L114-L115) · SHA-256 `d2b147a4697fd30fce3d9faba52ac6f47822a7ad5fe2f3c09238fb0ddb1a8498`

```typescript
const CONNECTOR_REGISTRATION_TIMEOUT = Duration.minutes(3);
// cloudflared resolves edges only at startup and can keep dialing stale addresses after a network change.
```

## CONNECTOR_READINESS_INTERVAL (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:116–116](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L116-L116) · SHA-256 `6610cf31375746d4f73f4839d24327ae2591e3fa50e2c014d1e7597c3340c756`

```typescript
const CONNECTOR_READINESS_INTERVAL = Duration.seconds(30);
```

## CONNECTOR_READINESS_REQUEST_TIMEOUT (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:117–117](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L117-L117) · SHA-256 `e34d315621a3d3156a5700b1ea8d37957fb42e7a49dcacca9f140e6355efbb4b`

```typescript
const CONNECTOR_READINESS_REQUEST_TIMEOUT = Duration.seconds(5);
```

## CONNECTOR_NOT_READY_CHECKS_BEFORE_RESTART (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:118–118](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L118-L118) · SHA-256 `a51cdac4a87e0361c8d1e32a4021f6b9ac4c6f908442e891edf3e98988708ccf`

```typescript
const CONNECTOR_NOT_READY_CHECKS_BEFORE_RESTART = 6;
```

## CONNECTOR_NOT_READY_CHECKS_MAX (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:119–120](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L119-L120) · SHA-256 `8a473d2e1b24be3ca373780cc4ed1ab8fdf9cc51140f137f600f65bbfec07519`

```typescript
const CONNECTOR_NOT_READY_CHECKS_MAX = 60;
// cloudflared stuck on a dead HTTP/2 socket can ignore SIGTERM for minutes.
```

## RELAY_CLIENT_FORCE_KILL_AFTER (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:121–121](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L121-L121) · SHA-256 `d2d10b47d25bc11a0865f84150911b004bed26713d5ff9cd5607fd49bf02ede7`

```typescript
const RELAY_CLIENT_FORCE_KILL_AFTER = Duration.seconds(5);
```

## RELAY_CLIENT_METRICS_LINE (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:122–122](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L122-L122) · SHA-256 `ab4bbe2a2abcfc6cc8bcea39d9d60015140a97a3f09b7aa9e9e23f1049cdf306`

```typescript
const RELAY_CLIENT_METRICS_LINE = /\bStarting metrics server on (127\.0\.0\.1:\d+)\/metrics\b/u;
```

## RELAY_CLIENT_PROTOCOL (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:123–125](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L123-L125) · SHA-256 `56548723cd6d1856f643f394d7f8aa7c5c3956fab0074e64b2c121be31ef6bc6`

```typescript
const RELAY_CLIENT_PROTOCOL = /\bprotocol=(\w+)/u;
// cloudflared's metrics server: `/ready` answers 200 or 503 with this body, and
// `/config` holds the ingress rules the edge pushed after the first connection.
```

## ConnectorReadyBody (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:126–126](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L126-L126) · SHA-256 `3fb4b113112960f7578d28c17a2b52888c926fe836abf2b62b1ca6fdf7b0c314`

```typescript
const ConnectorReadyBody = Schema.Struct({ readyConnections: Schema.Number });
```

## ConnectorConfigBody (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:127–142](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L127-L142) · SHA-256 `99ad0a034cc9474925a742e498394d85c7581c572c6e510e5ed18166d836e563`

```typescript
const ConnectorConfigBody = Schema.Struct({
  config: Schema.Struct({
    ingress: Schema.optional(
      Schema.NullOr(
        Schema.Array(
          Schema.Struct({
            hostname: Schema.optional(Schema.String),
            service: Schema.optional(Schema.String),
          }),
        ),
      ),
    ),
  }),
});
// Registration resets cloudflared's own fallback, even when QUIC stalls again
// immediately. Keep that evidence across registrations and connector restarts.
```

## QUIC_STALLS_BEFORE_HTTP2 (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:143–143](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L143-L143) · SHA-256 `8a054c04157811c7dfcb83677b6ab439ac013d4dfdb70a92874acbd02240b540`

```typescript
const QUIC_STALLS_BEFORE_HTTP2 = 30;
```

## QUIC_STALL_WINDOW_MS (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:144–145](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L144-L145) · SHA-256 `cad75e0b808ed0e3266ce3061691b2be29bdc080802b5ce9fbc6621cb00a415c`

```typescript
const QUIC_STALL_WINDOW_MS = 5 * 60_000;
// Retry QUIC on a later startup after transient failures or network changes; reuse never renews this hint.
```

## HTTP2_FALLBACK_TTL_MS (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:146–146](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L146-L146) · SHA-256 `bc3ec890de35606ce99c5afef50197edcad0b306882c862613fd600d01318fb0`

```typescript
const HTTP2_FALLBACK_TTL_MS = 24 * 60 * 60_000;
```

## HTTP2_FALLBACK_STATE (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:147–147](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L147-L147) · SHA-256 `e5fb02f63961e73dd7d796c0f4cbf079e1e22be07128d82fade490878bf306ec`

```typescript
const HTTP2_FALLBACK_STATE = "cloud-endpoint-http2-fallback";
```

## Http2Fallback (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:148–148](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L148-L148) · SHA-256 `9b68f718077ed5a9f9480fb73e6a32ef11dde12210ab85862e1a14c59a7b0b1b`

```typescript
const Http2Fallback = Schema.fromJsonString(Schema.Struct({ fellBackAt: Schema.Number }));
```

## decodeHttp2Fallback (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:149–149](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L149-L149) · SHA-256 `155c6f74f9fa8808eedbc18342f9e5c481c6918ecd23b6b4885cfcb68135dc11`

```typescript
const decodeHttp2Fallback = Schema.decodeUnknownOption(Http2Fallback);
```

## encodeHttp2Fallback (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:150–153](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L150-L153) · SHA-256 `fcead060ae4f58dcba329b44e489906c05ca2028316c9b8b013f9cfc024f2c0e`

```typescript
const encodeHttp2Fallback = Schema.encodeSync(Http2Fallback);
// A failed background install of the pinned relay client is retried no sooner
// than this, so a crash-looping connector or an offline host does not redownload
// on every reconcile.
```

## RELAY_CLIENT_INSTALL_RETRY_INTERVAL_MS (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:154–154](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L154-L154) · SHA-256 `21713072d0c94eff04e7dd9310fcd6b2ca20ee63c8619e3e169d6ba275738788`

```typescript
const RELAY_CLIENT_INSTALL_RETRY_INTERVAL_MS = 10 * 60_000;
```

## RELAY_CLIENT_LOG_FILE (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:155–157](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L155-L157) · SHA-256 `ba4c3984e199e7c1796192a8475f6f8e576712396e6fe97d63b9bad0fa0c8484`

```typescript
export const RELAY_CLIENT_LOG_FILE = "relay-client.ndjson";

/** Preserve user-chosen PATH binaries and overrides; CLI downloads require consent. */
```

## needsPinnedRelayClient (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:158–166](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L158-L166) · SHA-256 `336c55e579a54e513bed4293b3a24631651f2f9b7f055a92f3083547be65b1e0`

```typescript
function needsPinnedRelayClient(executable: RelayClient.RelayClientStatus): boolean {
  return (
    executable.status === "missing" ||
    (executable.status === "available" &&
      executable.source === "managed" &&
      !RelayClient.isPinnedManagedRelayClient(executable))
  );
}

```

## classifyRelayClientOutput (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:167–188](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L167-L188) · SHA-256 `81a950ac362f96ac28230b3c59f2c047109d4a5fdbc47798ed8cd73ea23441ef`

```typescript
export function classifyRelayClientOutput(
  line: string,
): "connected" | "unregistered" | "warning" | "debug" {
  if (/\bRegistered tunnel connection\b/iu.test(line)) {
    return "connected";
  }
  // cloudflared logs a browser closing its request mid-stream as ERR; the tunnel itself is fine.
  if (
    /\bERR\s+(?:Request failed\s+)?error="Incoming request ended abruptly: context canceled"(?:\s|$)/u.test(
      line,
    )
  ) {
    return "debug";
  }
  // cloudflared uses zerolog FTL/PNC for fatal/panic; classify them above debug too.
  if (/\b(?:ERR|WRN|FTL|PNC)\b/u.test(line)) {
    return "warning";
  }
  return /\bINF\b.*\bUnregistered tunnel connection\b/u.test(line) ? "unregistered" : "debug";
}

/** Edge rejection wording varies; any Unauthorized registration error counts. */
```

## isRejectedRelayClientTunnelOutput (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:189–197](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L189-L197) · SHA-256 `61d9e2961df2b05f3afb673a1d1f179809ecc924ff50a3f9131da22f2b4c7a6f`

```typescript
export function isRejectedRelayClientTunnelOutput(line: string): boolean {
  return (
    /\bRegister tunnel error from server side\b/iu.test(line) &&
    /error="(?:Unauthorized:[^"]*|Failed to get tunnel|Tunnel not found|Record for tunnel not found|Invalid tunnel secret)"/iu.test(
      line,
    )
  );
}

```

## isRetryableManagedEndpointRuntimeStatus (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:198–207](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L198-L207) · SHA-256 `1dde17f8821a3663f8c507ae352c9be22ef2f1349bb9d1451b8e18561490e555`

```typescript
export function isRetryableManagedEndpointRuntimeStatus(status: unknown): boolean {
  if (typeof status !== "object" || status === null || !("status" in status)) {
    return false;
  }
  if (status.status !== "failed" || !("failure" in status)) {
    return false;
  }
  return status.failure === "not-installed" || status.failure === "spawn-failed";
}

```

## runtimeConfigKey (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:208–216](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L208-L216) · SHA-256 `df49eaa4faae2862561f5137f807d1a50d150b2e3eb3922726589d661a29d7c9`

```typescript
function runtimeConfigKey(config: RelayManagedEndpointRuntimeConfig): string {
  return JSON.stringify({
    providerKind: config.providerKind,
    connectorToken: config.connectorToken,
    tunnelId: config.tunnelId ?? null,
    tunnelName: config.tunnelName ?? null,
  });
}

```

## stopConnector (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:217–229](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L217-L229) · SHA-256 `4395308c5742359cf3a6e861b2350e7692f095d907d65425f5671865c7d2d31a`

```typescript
const stopConnector = (connector: ActiveConnector | null) =>
  connector
    ? Scope.close(connector.scope, Exit.void).pipe(
        Effect.tap(() =>
          Effect.logInfo("Relay client stopped", {
            pid: Number(connector.child.pid),
          }),
        ),
        Effect.ignore,
      )
    : Effect.void;

/** @public */
```

## make (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:230–991](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L230-L991) · SHA-256 `9f058b332274db69e1f659a3e01492ec485847fdf58f292533aaeabfa338fd52`

```typescript
export const make = Effect.gen(function* () {
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const relayClient = yield* RelayClient.RelayClient;
  const relayClientLedger = yield* RelayClientLedger.RelayClientLedger;
  const secrets = yield* ServerSecretStore.ServerSecretStore;
  const httpClient = HttpClient.withScope(yield* HttpClient.HttpClient);
  // Without T3 Connect no connector ever runs, whoever asks for one.
  const connectAllowed = ManagedLimits.allowsConnect(yield* ManagedPolicy.ManagedPolicy);
  const activeRef = yield* Ref.make<ActiveConnector | null>(null);
  const desiredConfigRef = yield* Ref.make<RelayManagedEndpointRuntimeConfig | null>(null);
  const recoveryRequests = yield* Queue.sliding<RelayManagedEndpointRuntimeConfig>(1);
  const tunnelConnections = yield* Queue.sliding<void>(1);
  const readinessChanges = yield* Queue.sliding<void>(1);
  const reconcileSemaphore = yield* Semaphore.make(1);
  const restartDelayRef = yield* Ref.make(0);
  const linkStateSemaphore = yield* Semaphore.make(1);
  const runtimeScope = yield* Effect.scope;
  const installInFlightRef = yield* Ref.make(false);
  const lastInstallFailureAtRef = yield* Ref.make<number | null>(null);
  const prunedRef = yield* Ref.make(false);
  const retryLoopRunningRef = yield* Ref.make(false);
  const notReadyChecksBeforeRestartRef = yield* Ref.make(CONNECTOR_NOT_READY_CHECKS_BEFORE_RESTART);
  // The relay client shares the server's process group, so it exits on these signals before the finalizer runs.
  let shutdownSignalReceived = false;
  const onShutdownSignal = () => {
    shutdownSignalReceived = true;
  };
  yield* Effect.acquireRelease(
    Effect.sync(() => {
      process.on("SIGINT", onShutdownSignal);
      process.on("SIGTERM", onShutdownSignal);
    }),
    () =>
      Effect.sync(() => {
        process.off("SIGINT", onShutdownSignal);
        process.off("SIGTERM", onShutdownSignal);
      }),
  );
  // An explicit cloudflared transport in the environment is the user's choice.
  const env = yield* HostProcess.Environment;
  const transportChosenByUser = Option.isSome(
    yield* Config.String("TUNNEL_TRANSPORT_PROTOCOL").pipe(Config.option),
  );
  const previousFallback = transportChosenByUser
    ? Option.none()
    : yield* secrets.get(HTTP2_FALLBACK_STATE).pipe(
        Effect.map(Option.flatMap((bytes) => decodeHttp2Fallback(new TextDecoder().decode(bytes)))),
        Effect.orElseSucceed(() => Option.none()),
      );
  const now = yield* Clock.currentTimeMillis;
  const http2Ref = yield* Ref.make(
    Option.isSome(previousFallback) &&
      now >= previousFallback.value.fellBackAt &&
      now - previousFallback.value.fellBackAt < HTTP2_FALLBACK_TTL_MS,
  );
  const quicStallsRef = yield* Ref.make<ReadonlyArray<number>>([]);
  let reconcileConfig: CloudManagedEndpointRuntime["Service"]["applyConfig"];

  const { logsDir } = yield* ServerConfig.ServerConfig;
  const path = yield* Path.Path;
  const relayClientLogPath = path.join(logsDir, RELAY_CLIENT_LOG_FILE);
  // Synchronous appends avoid a flush timer for this low-volume log.
  const fallbackLoggers = yield* Effect.service(Logger.CurrentLoggers);
  let writeFailureReported = false;
  const relayClientLog = yield* Effect.try({
    try: () =>
      new RotatingFileSink({
        filePath: relayClientLogPath,
        maxBytes: 1024 * 1024,
        maxFiles: 2,
        throwOnError: true,
      }),
    catch: (cause) =>
      isRotatingFileSinkError(cause)
        ? cause
        : new RotatingFileSinkError({
            operation: "initialize",
            filePath: relayClientLogPath,
            cause,
          }),
  }).pipe(
    Effect.map((sink) =>
      Logger.make((options) => {
        try {
          const entry = Logger.formatJson.log(options);
          const bytes = Buffer.byteLength(entry) + 1;
          sink.write(
            bytes <= 1024 * 1024
              ? `${entry}\n`
              : `${JSON.stringify({
                  timestamp: options.date.toISOString(),
                  level: options.logLevel.toUpperCase(),
                  message: ["Relay client log entry omitted: exceeds 1 MiB", { bytes }],
                })}\n`,
          );
        } catch {
          if (!writeFailureReported) {
            writeFailureReported = true;
            for (const logger of fallbackLoggers) {
              logger.log({
                ...options,
                logLevel: "Warn",
                message: ["Relay client log unavailable", { filePath: relayClientLogPath }],
              });
            }
          }
        }
      }),
    ),
    Effect.catch((error) =>
      Effect.logWarning("Relay client log unavailable", {
        filePath: relayClientLogPath,
        cause: error,
      }).pipe(Effect.as(undefined)),
    ),
  );
  // Forked connector fibers inherit this logger after the applyConfig span ends.
  const withRelayClientLog = <A, E, R>(effect: Effect.Effect<A, E, R>) =>
    relayClientLog ? Effect.withLogger(effect, relayClientLog) : effect;

  const stopActive = Effect.gen(function* () {
    const active = yield* Ref.getAndSet(activeRef, null);
    yield* stopConnector(active);
  });

  // Lives until connector exit and starts replacements; avoid nested lifetime spans.
  const superviseConnector = Effect.fnUntraced(
    function* (connector: ActiveConnector) {
      const result = yield* Effect.result(connector.child.exitCode);
      const activeAtExit = yield* Ref.get(activeRef);
      if (
        activeAtExit?.child.pid !== connector.child.pid ||
        activeAtExit.configKey !== connector.configKey
      ) {
        return;
      }
      const uptimeMillis = (yield* Clock.currentTimeMillis) - connector.startedAtMillis;
      // Back off outside the semaphore so config changes remain responsive; recheck config afterwards.
      const restartDelayMillis = yield* Ref.modify(restartDelayRef, (current) => {
        if (uptimeMillis >= RELAY_RESTART_STABLE_UPTIME_MS) {
          return [0, 0];
        }
        return [
          current,
          current === 0
            ? RELAY_RESTART_BACKOFF_BASE_MS
            : Math.min(current * 2, RELAY_RESTART_BACKOFF_MAX_MS),
        ];
      });
      if (restartDelayMillis > 0) {
        yield* Effect.logWarning("Relay client is crash-looping; delaying restart", {
          pid: Number(connector.child.pid),
          uptimeMillis,
          restartDelayMillis,
          tunnelId: connector.config.tunnelId,
          tunnelName: connector.config.tunnelName,
        });
        yield* Effect.sleep(Duration.millis(restartDelayMillis));
      }
      yield* reconcileSemaphore.withPermits(1)(
        Effect.gen(function* () {
          const active = yield* Ref.get(activeRef);
          if (
            active?.child.pid !== connector.child.pid ||
            active.configKey !== connector.configKey
          ) {
            return;
          }
          yield* Ref.set(activeRef, null);
          yield* stopConnector(connector);

          const desiredConfig = yield* Ref.get(desiredConfigRef);
          if (
            shutdownSignalReceived ||
            !desiredConfig ||
            desiredConfig.providerKind !== "cloudflare_tunnel" ||
            runtimeConfigKey(desiredConfig) !== connector.configKey
          ) {
            return;
          }

          yield* Effect.logWarning("Relay client exited; restarting", {
            pid: Number(connector.child.pid),
            ...(Result.isSuccess(result)
              ? { exitCode: Number(result.success) }
              : { cause: result.failure }),
            tunnelId: connector.config.tunnelId,
            tunnelName: connector.config.tunnelName,
          });
          yield* Queue.offer(recoveryRequests, connector.config);
          yield* reconcileConfig(desiredConfig);
        }),
      );
    },
    Effect.catchCause((cause) => Effect.logWarning("Relay client supervisor failed", { cause })),
  );

  // Keep the old connector until its replacement registers, preserving the relay connection.
  const installPinnedRelayClient = Effect.gen(function* () {
    if (yield* Ref.getAndSet(installInFlightRef, true)) return;
    yield* Effect.logInfo("Installing the pinned relay client", {
      version: RelayClient.CLOUDFLARED_VERSION,
    });
    yield* relayClient.install.pipe(
      Effect.tap(() => Ref.set(lastInstallFailureAtRef, null)),
      Effect.flatMap((installed) =>
        reconcileSemaphore.withPermits(1)(
          Effect.gen(function* () {
            const desiredConfig = yield* Ref.get(desiredConfigRef);
            if (!desiredConfig || desiredConfig.providerKind !== "cloudflare_tunnel") return;
            const active = yield* Ref.get(activeRef);
            // Self-updated binaries share the pinned path; compare versions to detect replacements.
            if (
              active?.executable.executablePath === installed.executablePath &&
              active.executable.version === installed.version
            ) {
              return;
            }
            // A scanner can block a fresh binary's probe; retry instead of restarting onto the older binary.
            const resolved = yield* relayClient.resolve;
            if (
              resolved.status !== "available" ||
              resolved.executablePath !== installed.executablePath ||
              resolved.version !== installed.version
            ) {
              return;
            }
            yield* Effect.logInfo("Relay client installed; moving the connector to it", {
              version: installed.version,
              previousVersion: active?.executable.version,
            });
            const previous = yield* Ref.getAndSet(activeRef, null);
            const status = yield* reconcileConfig(desiredConfig);
            const next = yield* Ref.get(activeRef);
            if (!next) {
              yield* Effect.logWarning("Relay client did not start after the update", status);
              // The supervisor skips exits while detached; request recovery explicitly.
              const previousRunning = previous
                ? yield* previous.child.isRunning.pipe(Effect.orElseSucceed(() => false))
                : false;
              if (previous && previousRunning) {
                yield* Ref.set(activeRef, previous);
              } else {
                yield* stopConnector(previous);
                yield* Queue.offer(recoveryRequests, desiredConfig);
              }
              return;
            }
            if (previous) {
              yield* Deferred.await(next.registered).pipe(
                Effect.ensuring(stopConnector(previous)),
                Effect.forkIn(next.scope),
              );
            }
          }),
        ),
      ),
      Effect.catchTags({
        RelayClientInstallError: (error) =>
          Clock.currentTimeMillis.pipe(
            Effect.flatMap((failedAt) => Ref.set(lastInstallFailureAtRef, failedAt)),
            Effect.andThen(
              Effect.logWarning("Could not install the pinned relay client", {
                reason: error.reason,
                message: error.message,
                cause: error.cause,
              }),
            ),
          ),
      }),
      Effect.ensuring(Ref.set(installInFlightRef, false)),
    );
  });

  const ensurePinnedRelayClient = Effect.gen(function* () {
    const now = yield* Clock.currentTimeMillis;
    const lastFailureAt = yield* Ref.get(lastInstallFailureAtRef);
    if (lastFailureAt !== null && now - lastFailureAt < RELAY_CLIENT_INSTALL_RETRY_INTERVAL_MS) {
      return;
    }
    yield* installPinnedRelayClient;
  }).pipe(Effect.forkIn(runtimeScope), Effect.asVoid);

  // Retry installs skipped by applyConfig without the failure gate.
  const retryPinnedRelayClientInstall = Effect.gen(function* () {
    while (true) {
      yield* Effect.sleep(Duration.millis(RELAY_CLIENT_INSTALL_RETRY_INTERVAL_MS));
      const desiredConfig = yield* Ref.get(desiredConfigRef);
      if (!desiredConfig || desiredConfig.providerKind !== "cloudflare_tunnel") return;
      // An installed pin still needs activation after a failed probe or while an older connector runs.
      const active = yield* Ref.get(activeRef);
      if (active && !needsPinnedRelayClient(active.executable)) return;
      yield* installPinnedRelayClient;
    }
  }).pipe(Effect.ensuring(Ref.set(retryLoopRunningRef, false)));

  const startPinnedRelayClientRetries = Effect.gen(function* () {
    if (yield* Ref.getAndSet(retryLoopRunningRef, true)) return;
    yield* Effect.forkIn(retryPinnedRelayClientInstall, runtimeScope);
  });

  // Registration retries can last for the connector lifetime; keep this loop untraced.
  const watchConnectorRegistration = Effect.fnUntraced(
    function* (connector: ActiveConnector) {
      yield* Effect.sleep(CONNECTOR_REGISTRATION_TIMEOUT);
      if (yield* Deferred.isDone(connector.registered)) return true;
      yield* Effect.logWarning(
        "Relay client has not registered a tunnel connection; requesting recovery",
        {
          pid: Number(connector.child.pid),
          tunnelId: connector.config.tunnelId,
          tunnelName: connector.config.tunnelName,
        },
      );
      yield* Queue.offer(recoveryRequests, connector.config);
      return false;
    },
    Effect.repeat({ until: (connected) => connected }),
  );

  // Only an explicit 503 counts: a failed request says nothing about the
  // Readiness polling runs for the connector lifetime; keep this loop untraced.
  const watchConnectorReadiness = Effect.fnUntraced(function* (connector: ActiveConnector) {
    const readyUrl = `http://${yield* Deferred.await(connector.metricsAddress)}/ready`;
    let notReadyChecks = 0;
    let lastReady: boolean | null = null;
    while (true) {
      yield* Effect.sleep(CONNECTOR_READINESS_INTERVAL);
      const status = yield* httpClient.get(readyUrl).pipe(
        Effect.map((response) => response.status),
        Effect.scoped,
        Effect.withTracerEnabled(false),
        Effect.timeoutOption(CONNECTOR_READINESS_REQUEST_TIMEOUT),
        Effect.orElseSucceed(() => Option.none<number>()),
      );
      if (Option.isNone(status)) continue;
      if (status.value === 200 || status.value === 503) {
        const ready = status.value === 200;
        if (ready !== lastReady) yield* Queue.offer(readinessChanges, undefined);
        lastReady = ready;
      }
      if (status.value === 200) {
        notReadyChecks = 0;
        yield* Ref.set(notReadyChecksBeforeRestartRef, CONNECTOR_NOT_READY_CHECKS_BEFORE_RESTART);
        continue;
      }
      if (status.value !== 503) continue;
      notReadyChecks += 1;
      const threshold = yield* Ref.get(notReadyChecksBeforeRestartRef);
      if (notReadyChecks < threshold) continue;
      notReadyChecks = 0;
      yield* Ref.set(
        notReadyChecksBeforeRestartRef,
        Math.min(threshold * 2, CONNECTOR_NOT_READY_CHECKS_MAX),
      );
      yield* Effect.logWarning("Relay client has no tunnel connection; restarting it", {
        pid: Number(connector.child.pid),
        notReadyChecks: threshold,
        tunnelId: connector.config.tunnelId,
        tunnelName: connector.config.tunnelName,
      });
      yield* connector.child
        .kill({ forceKillAfter: RELAY_CLIENT_FORCE_KILL_AFTER })
        .pipe(Effect.ignore);
    }
  });

  const rememberHttp2Fallback = Effect.fnUntraced(function* () {
    yield* Ref.set(http2Ref, true);
    yield* secrets
      .set(
        HTTP2_FALLBACK_STATE,
        new TextEncoder().encode(
          encodeHttp2Fallback({ fellBackAt: yield* Clock.currentTimeMillis }),
        ),
      )
      .pipe(
        Effect.catch(() => Effect.logWarning("Could not persist the relay client HTTP/2 fallback")),
      );
  });

  const switchToHttp2 = Effect.fnUntraced(function* (connector: ActiveConnector) {
    const active = yield* Ref.get(activeRef);
    const desiredConfig = yield* Ref.get(desiredConfigRef);
    if ((yield* Ref.get(http2Ref)) || active !== connector || !desiredConfig) return;
    yield* rememberHttp2Fallback();
    yield* Effect.logWarning("Relay client keeps losing QUIC connections; switching to HTTP/2", {
      pid: Number(connector.child.pid),
      tunnelId: connector.config.tunnelId,
      tunnelName: connector.config.tunnelName,
    });
    // Shutdown must not interrupt cleanup after active ownership is cleared.
    yield* Effect.uninterruptible(stopActive);
    const status = yield* reconcileConfig(desiredConfig);
    // A failed spawn has no supervisor to request recovery.
    if (status.status !== "running") {
      yield* Queue.offer(recoveryRequests, desiredConfig);
    }
  }, reconcileSemaphore.withPermits(1));

  const noteQuicStall = Effect.fnUntraced(function* (connector: ActiveConnector) {
    if (transportChosenByUser || (yield* Ref.get(http2Ref))) return;
    const now = yield* Clock.currentTimeMillis;
    if ((yield* Ref.get(activeRef)) !== connector) return;
    const stalls = yield* Ref.updateAndGet(quicStallsRef, (previous) => [
      ...previous.filter((at) => now - at < QUIC_STALL_WINDOW_MS),
      now,
    ]);
    if (stalls.length < QUIC_STALLS_BEFORE_HTTP2) return;
    // Stopping the connector interrupts the output observer that called this.
    yield* Effect.forkIn(switchToHttp2(connector), runtimeScope);
  });

  const observeConnectorOutput = (connector: ActiveConnector) => {
    let rejectedRegistrations = 0;

    return connector.child.all.pipe(
      Stream.decodeText(),
      Stream.splitLines,
      Stream.map((line) => line.trim()),
      Stream.filter((line) => line.length > 0),
      Stream.runForEach((line) => {
        const output = line.replaceAll(connector.config.connectorToken, "<redacted>");
        const attributes = {
          pid: Number(connector.child.pid),
          tunnelId: connector.config.tunnelId,
          tunnelName: connector.config.tunnelName,
          output,
        };
        switch (classifyRelayClientOutput(line)) {
          case "connected": {
            rejectedRegistrations = 0;
            const protocol = RELAY_CLIENT_PROTOCOL.exec(line)?.[1] ?? null;
            return Deferred.succeed(connector.registered, undefined).pipe(
              Effect.andThen(Ref.set(connector.protocol, protocol)),
              // cloudflared started with `auto` fell back on its own; later starts skip QUIC too.
              Effect.andThen(
                protocol === "http2" && !transportChosenByUser
                  ? Ref.get(http2Ref).pipe(
                      Effect.flatMap((http2) => (http2 ? Effect.void : rememberHttp2Fallback())),
                    )
                  : Effect.void,
              ),
              Effect.andThen(
                Effect.logInfo("Relay client tunnel connection registered", attributes),
              ),
              Effect.andThen(Queue.offer(tunnelConnections, undefined)),
              Effect.andThen(Queue.offer(readinessChanges, undefined)),
              Effect.andThen(
                RelayClient.isPinnedManagedRelayClient(connector.executable)
                  ? Ref.getAndSet(prunedRef, true).pipe(
                      Effect.flatMap((pruned) =>
                        pruned ? Effect.void : relayClient.pruneManagedVersions,
                      ),
                    )
                  : Effect.void,
              ),
              Effect.asVoid,
            );
          }
          case "unregistered":
            return Effect.logInfo("Relay client tunnel connection unregistered", attributes);
          case "warning":
            if (/\btimeout: no recent network activity\b/u.test(line)) {
              return noteQuicStall(connector).pipe(
                Effect.andThen(
                  Effect.logWarning("Relay client reported a transport warning", attributes),
                ),
              );
            }
            if (isRejectedRelayClientTunnelOutput(line)) {
              rejectedRegistrations += 1;
              if (rejectedRegistrations >= TUNNEL_AUTHORIZATION_FAILURES_BEFORE_RECOVERY) {
                rejectedRegistrations = 0;
                return Effect.logWarning(
                  "Relay client tunnel was rejected; requesting recovery",
                  attributes,
                ).pipe(
                  Effect.andThen(Queue.offer(recoveryRequests, connector.config)),
                  Effect.asVoid,
                );
              }
            }
            return Effect.logWarning("Relay client reported a transport warning", attributes);
          case "debug": {
            const metricsAddress = RELAY_CLIENT_METRICS_LINE.exec(line)?.[1];
            return metricsAddress
              ? Deferred.succeed(connector.metricsAddress, metricsAddress).pipe(
                  Effect.andThen(Effect.logDebug("Relay client output", attributes)),
                )
              : Effect.logDebug("Relay client output", attributes);
          }
        }
      }),
      Effect.catchCause((cause) =>
        Effect.logWarning("Relay client output observer failed", {
          cause,
          pid: Number(connector.child.pid),
          tunnelId: connector.config.tunnelId,
          tunnelName: connector.config.tunnelName,
        }),
      ),
    );
  };

  reconcileConfig = Effect.fn("CloudManagedEndpointRuntime.reconcileConfig")(function* (config) {
    if (!config || config.providerKind !== "cloudflare_tunnel") {
      yield* stopActive;
      return config
        ? { status: "unsupported", providerKind: config.providerKind }
        : { status: "disabled" };
    }

    const nextConfigKey = runtimeConfigKey(config);
    const active = yield* Ref.get(activeRef);
    if (active?.configKey === nextConfigKey) {
      const isRunning = yield* active.child.isRunning.pipe(Effect.orElseSucceed(() => false));
      if (isRunning) {
        return {
          status: "running",
          providerKind: "cloudflare_tunnel",
          pid: Number(active.child.pid),
          ...(active.config.tunnelId ? { tunnelId: active.config.tunnelId } : {}),
          ...(active.config.tunnelName ? { tunnelName: active.config.tunnelName } : {}),
        } satisfies CloudManagedEndpointRuntimeStatus;
      }
    }

    yield* stopActive;

    const executable = yield* relayClient.resolve;
    if (needsPinnedRelayClient(executable)) {
      yield* ensurePinnedRelayClient;
      yield* startPinnedRelayClientRetries;
    }
    if (executable.status !== "available") {
      return {
        status: "failed",
        providerKind: "cloudflare_tunnel",
        failure: executable.status === "unsupported" ? "unsupported-platform" : "not-installed",
        reason:
          executable.status === "unsupported"
            ? `Relay client is unsupported on ${executable.platform}-${executable.arch}.`
            : "The relay client is not installed.",
        ...(config.tunnelId ? { tunnelId: config.tunnelId } : {}),
        ...(config.tunnelName ? { tunnelName: config.tunnelName } : {}),
      } satisfies CloudManagedEndpointRuntimeStatus;
    }

    const http2 = yield* Ref.get(http2Ref);
    const connectorScope = yield* Scope.make("sequential");
    // Added before the spawn so it runs after the spawner's finalizer has stopped the client.
    let forgetRelayClient: Effect.Effect<void> = Effect.void;
    yield* Scope.addFinalizer(
      connectorScope,
      Effect.suspend(() => forgetRelayClient),
    );
    const child = yield* spawner
      .spawn(
        ChildProcess.make(
          executable.executablePath,
          [
            "tunnel",
            "--no-autoupdate",
            "--loglevel",
            "info",
            "--output",
            "default",
            "--metrics",
            "127.0.0.1:0",
            ...(http2 ? ["--protocol", "http2"] : []),
            "run",
          ],
          {
            detached: false,
            forceKillAfter: RELAY_CLIENT_FORCE_KILL_AFTER,
            env: {
              ...env,
              TUNNEL_TOKEN: config.connectorToken,
            },
            shell: false,
            stderr: "pipe",
            stdout: "pipe",
          },
        ),
      )
      .pipe(
        Effect.provideService(Scope.Scope, connectorScope),
        Effect.tap((child) =>
          Effect.logInfo("Relay client process started; waiting for tunnel connection", {
            pid: Number(child.pid),
            source: executable.source,
            version: executable.version,
            protocol: http2 ? "http2" : "auto",
            tunnelId: config.tunnelId,
            tunnelName: config.tunnelName,
          }),
        ),
        Effect.catch((cause) =>
          Effect.logWarning("Failed to start relay client", {
            cause,
            tunnelId: config.tunnelId,
            tunnelName: config.tunnelName,
          }).pipe(
            Effect.andThen(Scope.close(connectorScope, Exit.void).pipe(Effect.ignore)),
            Effect.as({
              status: "failed",
              providerKind: "cloudflare_tunnel",
              failure: "spawn-failed",
              reason: String(cause),
              ...(config.tunnelId ? { tunnelId: config.tunnelId } : {}),
              ...(config.tunnelName ? { tunnelName: config.tunnelName } : {}),
            } satisfies CloudManagedEndpointRuntimeStatus),
          ),
        ),
      );

    if ("status" in child && child.status === "failed") {
      return child;
    }

    if (!("status" in child)) {
      // An interrupt before activeRef owns a supervised connector would leave its client open or unwatched.
      yield* Effect.uninterruptibleMask((restore) =>
        Effect.gen(function* () {
          forgetRelayClient = yield* relayClientLedger.track(Number(child.pid));
          const connector = {
            child,
            executable,
            scope: connectorScope,
            configKey: nextConfigKey,
            config,
            startedAtMillis: yield* Clock.currentTimeMillis,
            registered: yield* Deferred.make<void>(),
            metricsAddress: yield* Deferred.make<string>(),
            protocol: yield* Ref.make<string | null>(null),
          } satisfies ActiveConnector;
          yield* Ref.set(activeRef, connector);
          yield* Effect.forkIn(restore(observeConnectorOutput(connector)), connectorScope);
          yield* Effect.forkIn(restore(superviseConnector(connector)), connectorScope);
          yield* Effect.forkIn(restore(watchConnectorRegistration(connector)), connectorScope);
          yield* Effect.forkIn(restore(watchConnectorReadiness(connector)), connectorScope);
        }),
      );
      return {
        status: "running",
        providerKind: "cloudflare_tunnel",
        pid: Number(child.pid),
        ...(config.tunnelId ? { tunnelId: config.tunnelId } : {}),
        ...(config.tunnelName ? { tunnelName: config.tunnelName } : {}),
      } satisfies CloudManagedEndpointRuntimeStatus;
    }

    return {
      status: "failed",
      providerKind: "cloudflare_tunnel",
      failure: "spawn-failed",
      reason: "Relay client did not start.",
      ...(config.tunnelId ? { tunnelId: config.tunnelId } : {}),
      ...(config.tunnelName ? { tunnelName: config.tunnelName } : {}),
    } satisfies CloudManagedEndpointRuntimeStatus;
  });

  const applyConfig = Effect.fn("CloudManagedEndpointRuntime.applyConfig")(
    (requested: RelayManagedEndpointRuntimeConfig | null) =>
      reconcileSemaphore.withPermits(1)(
        Effect.gen(function* () {
          const config = connectAllowed ? requested : null;
          // Keep backoff when recovery returns the same tunnel/token, or every recovery respawns a crash loop.
          const desired = yield* Ref.get(desiredConfigRef);
          const unchanged =
            desired !== null &&
            config !== null &&
            runtimeConfigKey(desired) === runtimeConfigKey(config);
          if (!unchanged) {
            yield* Ref.set(restartDelayRef, 0);
          }
          yield* Ref.set(desiredConfigRef, config);
          return yield* reconcileConfig(config);
        }),
      ),
    withRelayClientLog,
  );

  const restartConnector = Effect.fn("CloudManagedEndpointRuntime.restartConnector")(function* (
    pid: number,
    stillDead: Effect.Effect<boolean>,
  ) {
    const active = yield* Ref.get(activeRef);
    if (!active || Number(active.child.pid) !== pid || !(yield* stillDead)) return false;
    yield* Effect.logWarning(
      "Cloudflare has no live connection from the relay client; restarting it",
      { pid, tunnelId: active.config.tunnelId, tunnelName: active.config.tunnelName },
    );
    // The supervisor starts the replacement with its usual crash-loop backoff.
    return yield* active.child.kill({ forceKillAfter: RELAY_CLIENT_FORCE_KILL_AFTER }).pipe(
      Effect.as(true),
      Effect.orElseSucceed(() => false),
    );
  }, reconcileSemaphore.withPermits(1));

  const readMetrics = <S extends Schema.Decoder<unknown>>(url: string, schema: S) =>
    httpClient.get(url).pipe(
      Effect.flatMap(HttpClientResponse.schemaBodyJson(schema)),
      Effect.scoped,
      Effect.withTracerEnabled(false),
      Effect.timeoutOption(CONNECTOR_READINESS_REQUEST_TIMEOUT),
      Effect.map(Option.getOrNull),
      Effect.orElseSucceed(() => null),
    );

  const inspectConnector = Effect.gen(function* () {
    const active = yield* Ref.get(activeRef);
    if (!active || !(yield* active.child.isRunning.pipe(Effect.orElseSucceed(() => false)))) {
      return null;
    }
    const pid = Number(active.child.pid);
    const protocol = yield* Ref.get(active.protocol);
    if (!(yield* Deferred.isDone(active.metricsAddress))) {
      return {
        pid,
        readyConnections: null,
        hostname: null,
        origin: null,
        protocol,
      } satisfies ConnectorFacts;
    }
    const metricsUrl = `http://${yield* Deferred.await(active.metricsAddress)}`;
    const [ready, config] = yield* Effect.all(
      [
        readMetrics(`${metricsUrl}/ready`, ConnectorReadyBody),
        readMetrics(`${metricsUrl}/config`, ConnectorConfigBody),
      ],
      { concurrency: 2 },
    );
    const hostnameRule = config?.config.ingress?.find((rule) => rule.hostname);
    return {
      pid,
      readyConnections: ready?.readyConnections ?? null,
      hostname: hostnameRule?.hostname ?? null,
      origin: hostnameRule?.service ?? null,
      protocol,
    } satisfies ConnectorFacts;
  });

  const runtime = CloudManagedEndpointRuntime.of({
    applyConfig,
    inspectConnector,
    readinessChanged: Stream.fromQueue(readinessChanges),
    recoveryRequests: Stream.fromQueue(recoveryRequests),
    requestRecovery: Effect.fn("CloudManagedEndpointRuntime.requestRecovery")(function (config) {
      return Queue.offer(recoveryRequests, config).pipe(Effect.asVoid);
    }),
    restartConnector,
    tunnelConnected: Stream.fromQueue(tunnelConnections),
    withLinkStateLock: linkStateSemaphore.withPermits(1),
  });

  yield* Effect.addFinalizer(() => runtime.applyConfig(null));
  return runtime;
});

```

## layer (ManagedEndpointRuntime.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/ManagedEndpointRuntime.ts:992–992](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/ManagedEndpointRuntime.ts#L992-L992) · SHA-256 `c98f6badf883c6386b944477369cdd2a937ba7a769a20494103df2dece2e191d`

```typescript
export const layer = Layer.effect(CloudManagedEndpointRuntime, make);
```

## ManagedTunnelRegistrationResult (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:12–18](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L12-L18) · SHA-256 `9867acd28f9547a1d7e70b8131ffaf95491c4cfedcb8c0f0ae70cc0b949c2a0f`

```typescript
export type ManagedTunnelRegistrationResult =
  | { readonly status: "not_linked" | "ready" | "unavailable" | "superseded" | "revoked" }
  | {
      readonly status: "recovery_required";
      readonly config: RelayManagedEndpointRuntimeConfig;
    };

```

## ManagedTunnelStartupAction (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:19–26](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L19-L26) · SHA-256 `cd2dfb7922256af92d48caabe66bd36b7ca69f6d9896e76c257380c59a14b2f3`

```typescript
export type ManagedTunnelStartupAction =
  | { readonly action: "none" }
  | { readonly action: "reconcile_link" }
  | {
      readonly action: "request_recovery";
      readonly config: RelayManagedEndpointRuntimeConfig;
    };

```

## managedTunnelStartupAction (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:27–42](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L27-L42) · SHA-256 `489e8d0280d21e331e3fea110b42a1c9c67d05a62088aaf236c4be010eda2ad7`

```typescript
export function managedTunnelStartupAction(input: {
  readonly wantsCliLink: boolean;
  readonly registration: ManagedTunnelRegistrationResult;
}): ManagedTunnelStartupAction {
  if (input.registration.status === "recovery_required") {
    return {
      action: "request_recovery",
      config: input.registration.config,
    };
  }
  if (input.wantsCliLink && input.registration.status === "not_linked") {
    return { action: "reconcile_link" };
  }
  return { action: "none" };
}

```

## MANAGED_TUNNEL_REGISTRATION_RETRY_WINDOW (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:43–47](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L43-L47) · SHA-256 `f37110538e2d6ae0f11e73196453d536e4577363fcfb2999728457e82f83c4c5`

```typescript
const MANAGED_TUNNEL_REGISTRATION_RETRY_WINDOW = Duration.minutes(10);

// Back off to minutes and honor Retry-After to avoid adding load to a failing relay.
// Retries must rerun the operation: HttpClient.retryTransient would reuse proofs that
// expire after 60 s or single-use link challenges.
```

## RELAY_RETRY_MAX_DELAY (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:48–49](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L48-L49) · SHA-256 `08fe881f7e006b8dfb3ec4ab91096e76666ade82d921d3d0315962a0770985c2`

```typescript
const RELAY_RETRY_MAX_DELAY = Duration.minutes(5);

```

## relayRetrySchedule (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:50–64](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L50-L64) · SHA-256 `e1070a671fc69e4d03a0b94a661ebc7adb046d36a573c3be9fa7ab19b4f225a5`

```typescript
const relayRetrySchedule = Schedule.exponential("1 second").pipe(
  Schedule.jittered,
  Schedule.modifyDelay(({ duration }) =>
    Effect.succeed(Duration.min(duration, RELAY_RETRY_MAX_DELAY)),
  ),
  Schedule.modifyDelay(({ duration, input }) => {
    const retryAfterMillis = relayRetryAfterMillis(input);
    return Effect.succeed(
      retryAfterMillis === undefined
        ? duration
        : Duration.max(duration, Duration.millis(retryAfterMillis)),
    );
  }),
);

```

## windowMillis (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:65–72](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L65-L72) · SHA-256 `fd8fafb6e429989b04f6311a794b211f667d2256aa8c0a82d64072a9dea4228a`

```typescript
const windowMillis = Duration.toMillis(MANAGED_TUNNEL_REGISTRATION_RETRY_WINDOW);

/**
 * Retries on the relay schedule. The window closes at the first sleep that
 * would end past it: then `onWindowExhausted` runs, and retrying continues
 * only while `whilePastWindow` holds. One schedule covers both sides, so the
 * relay's Retry-After still holds across the handoff.
 */
```

## retryAcrossWindow (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:73–101](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L73-L101) · SHA-256 `b1fd1621673b9c81268614f210b339d4c3a102f863094da39faf3bb26cee59e5`

```typescript
const retryAcrossWindow = <A, E, R>(
  effect: Effect.Effect<A, E, R>,
  options: {
    readonly while: (error: E) => boolean;
    readonly whilePastWindow: (error: E) => boolean;
    readonly onWindowExhausted: (error: E) => Effect.Effect<void, never, R>;
  },
) =>
  Effect.suspend(() => {
    let pastWindow = false;
    return effect.pipe(
      Effect.retry({
        while: (error) => (pastWindow ? options.whilePastWindow(error) : options.while(error)),
        schedule: relayRetrySchedule.pipe(
          Schedule.setInputType<E>(),
          Schedule.modifyDelay(({ duration, elapsed, input }) => {
            if (pastWindow || elapsed + Duration.toMillis(duration) < windowMillis) {
              return Effect.succeed(duration);
            }
            pastWindow = true;
            return options.whilePastWindow(input)
              ? options.onWindowExhausted(input).pipe(Effect.as(duration))
              : Effect.fail(input);
          }),
        ),
      }),
    );
  });

```

## retryManagedTunnelRegistration (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:102–118](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L102-L118) · SHA-256 `9e6ac378fdfda7990e5f68272636e5530584ea8b468d63bc74ee3a06219d9af3`

```typescript
export const retryManagedTunnelRegistration = <A, E, R>(
  registration: Effect.Effect<A, E, R>,
  isRetryable: (error: E) => boolean,
  onRetryWindowExhausted?: Effect.Effect<void, never, R>,
) =>
  retryAcrossWindow(registration, {
    while: isRetryable,
    whilePastWindow: onRetryWindowExhausted === undefined ? () => false : isRetryable,
    onWindowExhausted: () => onRetryWindowExhausted ?? Effect.void,
  });

/**
 * Relinks a desired link at startup. Past the retry window it keeps going only
 * while the relay itself is unavailable: a headless host has nobody to restart
 * it once the relay recovers, but a local failure (cloudflared that cannot run)
 * would otherwise relink, and provision a tunnel, forever.
 */
```

## retryDesiredLinkReconcile (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:119–131](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L119-L131) · SHA-256 `859f39db0fb9ce11684380facce43c6174628f717e1f8d0d35d315aa061dc610`

```typescript
export const retryDesiredLinkReconcile = <A, E, R>(
  reconcile: Effect.Effect<A, E, R>,
  isRetryable: (error: E) => boolean,
  onRetryWindowExhausted: (error: E) => Effect.Effect<void, never, R>,
) =>
  retryAcrossWindow(reconcile, {
    while: isRetryable,
    whilePastWindow: isRelayUnavailable,
    onWindowExhausted: onRetryWindowExhausted,
  });

// Every managed host shares one relay, so a host stuck in a bad loop must not
// turn into a fleet-wide request storm.
```

## MANAGED_TUNNEL_RECOVERY_COOLDOWN (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:132–135](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L132-L135) · SHA-256 `c331a2184deeec6703ab27820ac98b585c19c71d0f3fbfcd8ee7ddfa5a906d48`

```typescript
const MANAGED_TUNNEL_RECOVERY_COOLDOWN = Duration.minutes(2);

// Retries inside one recovery, while the relay keeps failing, stay at least a
// cooldown apart. They do not grow the cooldown: only a new request does.
```

## managedTunnelRecoveryRetrySchedule (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:136–140](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L136-L140) · SHA-256 `21b90470c8b887105d36cfb58c5956a927f1955576629acc1be691b6f86a2638`

```typescript
const managedTunnelRecoveryRetrySchedule = relayRetrySchedule.pipe(
  Schedule.modifyDelay(({ duration }) =>
    Effect.succeed(Duration.max(duration, MANAGED_TUNNEL_RECOVERY_COOLDOWN)),
  ),
);
```

## MANAGED_TUNNEL_RECOVERY_MAX_COOLDOWN (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:141–143](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L141-L143) · SHA-256 `a902aa4ed1eaf85a0d5373306719a9970597efbef23bb18ba99b879cd8b72ce4`

```typescript
const MANAGED_TUNNEL_RECOVERY_MAX_COOLDOWN = Duration.minutes(30);
// A recovery that fixed the tunnel stops the runtime asking for another, so a
// request this long after the cooldown means the previous one worked.
```

## MANAGED_TUNNEL_RECOVERY_SETTLED_AFTER (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:144–151](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L144-L151) · SHA-256 `8a4953e7c57709ec939ec0d717c8906a2f7deadf4ce1998333ee74e93a2a2ae3`

```typescript
const MANAGED_TUNNEL_RECOVERY_SETTLED_AFTER = Duration.minutes(10);

/**
 * Recovery can only replace the relay-side tunnel. When the connector keeps
 * failing for local reasons (no network, a firewall), the runtime keeps asking
 * and recovery cannot help, so each request that follows right after a
 * recovery doubles the wait, up to 30 minutes.
 */
```

## nextManagedTunnelRecoveryCooldown (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:152–165](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L152-L165) · SHA-256 `9b99698f1e5f9cf292613a3b2ceb463e8c45d157cae32d8f72dfb408762427a9`

```typescript
function nextManagedTunnelRecoveryCooldown(input: {
  readonly current: Duration.Duration;
  readonly sinceLastRecovery: Duration.Duration;
}): Duration.Duration {
  const settled = Duration.sum(input.current, MANAGED_TUNNEL_RECOVERY_SETTLED_AFTER);
  if (Duration.isGreaterThanOrEqualTo(input.sinceLastRecovery, settled)) {
    return MANAGED_TUNNEL_RECOVERY_COOLDOWN;
  }
  return Duration.min(Duration.times(input.current, 2), MANAGED_TUNNEL_RECOVERY_MAX_COOLDOWN);
}

// Existing hosts register on their first boot after an upgrade, and desktop
// auto-update delivers that boot to many hosts at once. Spread the first
// registration so the relay and Cloudflare see a ramp instead of a spike.
```

## MANAGED_TUNNEL_FIRST_REGISTRATION_JITTER (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:166–171](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L166-L171) · SHA-256 `7f7278e8a798898cf8aafb7d66d628dc83b7b1a20c6513bde6c74d1a31aed1a0`

```typescript
export const MANAGED_TUNNEL_FIRST_REGISTRATION_JITTER = Duration.seconds(30);

/**
 * Runs one recovery per request, one at a time: waits out the current
 * cooldown, then calls the relay, retrying it while it stays unavailable.
 */
```

## makeManagedTunnelRecovery (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:172–216](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L172-L216) · SHA-256 `175c148f8b42a55b76905e5746dd09f5696dd94e2ba54b9dec376419b047ea34`

```typescript
export const makeManagedTunnelRecovery = Effect.fn("ManagedTunnelRecovery.make")(function* <
  A,
  E,
  R,
>(options: {
  readonly recover: (config: RelayManagedEndpointRuntimeConfig) => Effect.Effect<A, E, R>;
  readonly isRetryable: (error: E) => boolean;
}) {
  const lock = yield* Semaphore.make(1);
  let lastRecoveryAtMillis = Number.NEGATIVE_INFINITY;
  let cooldown = MANAGED_TUNNEL_RECOVERY_COOLDOWN;
  const waitForCooldown = Effect.gen(function* () {
    const elapsed = (yield* Clock.currentTimeMillis) - lastRecoveryAtMillis;
    cooldown = nextManagedTunnelRecoveryCooldown({
      current: cooldown,
      sinceLastRecovery: Duration.millis(elapsed),
    });
    const wait = Duration.toMillis(cooldown) - elapsed;
    if (wait > 0) yield* Effect.sleep(Duration.millis(wait));
  });
  // Measured from the end: a recovery that retried through a long relay
  // outage must not look settled the moment it finishes.
  const recordRecovery = Clock.currentTimeMillis.pipe(
    Effect.tap((now) =>
      Effect.sync(() => {
        lastRecoveryAtMillis = now;
      }),
    ),
  );
  return (config: RelayManagedEndpointRuntimeConfig) =>
    lock.withPermits(1)(
      waitForCooldown.pipe(
        Effect.andThen(
          options.recover(config).pipe(
            Effect.retry({
              while: options.isRetryable,
              schedule: managedTunnelRecoveryRetrySchedule,
            }),
            Effect.ensuring(recordRecovery),
          ),
        ),
      ),
    );
});

```

## MANAGED_TUNNEL_ORIGIN_CHECK_INTERVAL (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:217–218](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L217-L218) · SHA-256 `ab9c93eee3400a57b7560085af11dbd4496f4c69a9631b0917275f826ed514d2`

```typescript
const MANAGED_TUNNEL_ORIGIN_CHECK_INTERVAL = Duration.minutes(1);

```

## urlOrigin (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:219–231](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L219-L231) · SHA-256 `b4447b89ba43017a24c7b33cef4b749b6fbc4081acd8a133b8da89ecb7da9d34`

```typescript
const urlOrigin = (url: string) => {
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
};

/**
 * Only this server runs the connector, so an ingress naming another origin is a dead
 * registration. Checks every minute and re-registers this origin on a mismatch,
 * doubling the wait (up to 30 minutes) while the relay keeps routing elsewhere.
 */
```

## watchManagedTunnelOrigin (managedTunnelStartup.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/managedTunnelStartup.ts:232–268](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/managedTunnelStartup.ts#L232-L268) · SHA-256 `3d3578cf52660a178a64f670f510432866dcefb7be08bfd14271a75118a0da0f`

```typescript
export const watchManagedTunnelOrigin = Effect.fn("ManagedTunnelOrigin.watch")(function* <
  E,
  R,
>(options: {
  readonly localOrigin: string;
  /** The service URL cloudflared routes the public hostname to, or `null` while unknown. */
  readonly readIngressOrigin: Effect.Effect<string | null>;
  readonly register: Effect.Effect<unknown, E, R>;
}) {
  const localOrigin = urlOrigin(options.localOrigin);
  let wait = MANAGED_TUNNEL_ORIGIN_CHECK_INTERVAL;
  while (true) {
    yield* Effect.sleep(wait);
    const ingress = yield* options.readIngressOrigin;
    // An unreadable ingress says nothing, so it keeps whatever backoff is running.
    if (ingress === null) continue;
    const ingressOrigin = urlOrigin(ingress);
    if (ingressOrigin !== null && ingressOrigin === localOrigin) {
      wait = MANAGED_TUNNEL_ORIGIN_CHECK_INTERVAL;
      continue;
    }
    yield* Effect.logWarning(
      "T3 Connect routes this server's tunnel to another origin; registering this server again",
      { ingressOrigin: ingressOrigin ?? "unparseable", localOrigin },
    );
    yield* options.register.pipe(
      Effect.catchCause((cause) =>
        Cause.hasInterrupts(cause)
          ? Effect.interrupt
          : Effect.logWarning("Failed to register this server's T3 Connect origin again", {
              cause,
            }),
      ),
    );
    wait = Duration.min(Duration.times(wait, 2), MANAGED_TUNNEL_RECOVERY_MAX_COOLDOWN);
  }
});
```

## relayClientTracingConfig (relayTracing.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/relayTracing.ts:15–20](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/relayTracing.ts#L15-L20) · SHA-256 `ec4aee2812a07d60a2bd459756bfd493831652dbd1b7125243adc7001b534004`

```typescript
const relayClientTracingConfig = resolveRelayClientTracingConfig();

/**
 * `false` once the environment or a managed policy opted out. Until the desktop has read the
 * login shell, a shell-profile opt-out is still unknown, so tracing stays off.
 */
```

## allowedFor (relayTracing.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/relayTracing.ts:21–29](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/relayTracing.ts#L21-L29) · SHA-256 `730fd9ee82dab23db87926f27d79bd6bc45dca35b42eb334cb9f55187c125ef6`

```typescript
export const allowedFor = (
  env: Readonly<Record<string, string | undefined>>,
  policy: ManagedPolicySummary | undefined,
) =>
  policy?.limits?.telemetry !== false &&
  env.T3CODE_DESKTOP_SHELL_DISCOVERY_PENDING !== "1" &&
  isRelayTracingEnabled(env);

/** Relay traces leave the machine for T3 Connect, so a policy with `telemetry: false` stops them. */
```

## relayLayer (relayTracing.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/relayTracing.ts:30–47](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/relayTracing.ts#L30-L47) · SHA-256 `7fe747b90e4127534f8e1329e06a2f49cde08ee5fbb0273958c0f268d0af256d`

```typescript
export const relayLayer = (
  resource: Omit<RelayTracing.RelayClientTracingResource, "serviceInstanceId">,
  tracingConfig = relayClientTracingConfig,
) =>
  Layer.unwrap(
    Effect.gen(function* () {
      const policy = yield* ManagedPolicy.ManagedPolicy;
      // Desktop shell discovery updates this record in place, so it is reread per span.
      const environment = yield* HostProcess.Environment;
      return RelayTracing.layer(
        ManagedPolicy.deniedBy(policy, "telemetry") === undefined ? tracingConfig : null,
        // Never the operator's own `service.instance.id`: it names their machine for their receiver.
        { ...resource, serviceInstanceId: processServiceInstanceId() },
        { isEnabled: () => allowedFor(environment, undefined) },
      );
    }),
  );

```

## layerHeadlessRelayClient (relayTracing.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/relayTracing.ts:48–54](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/relayTracing.ts#L48-L54) · SHA-256 `81a99196e7357dfbdc4e3e7cfbcd865a94e3bb1c45c644cbd042fd222d97d6e0`

```typescript
export const layerHeadlessRelayClient = relayLayer({
  serviceName: "t3code-server",
  runtime: "node",
  attributes: nodeProcessRuntimeAttributes(),
  client: "headless-cli",
});

```

## layerServerRelayBroker (relayTracing.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/relayTracing.ts:55–61](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/relayTracing.ts#L55-L61) · SHA-256 `42fb485d9b0eb2583917c3942ef332135ead9a1ade37a3aa7ad1f415b6406b11`

```typescript
export const layerServerRelayBroker = relayLayer({
  serviceName: "t3code-server",
  runtime: "node",
  attributes: nodeProcessRuntimeAttributes(),
  client: "environment-server",
  component: "relay-broker",
});
```

## resolveServerSelfUpdateCapability (selfUpdate.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/selfUpdate.ts:48–55](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/selfUpdate.ts#L48-L55) · SHA-256 `bf233830fe445db6920bf077461f944cfd96c70ee7ba2ea475a2246bd736ede3`

```typescript
export function resolveServerSelfUpdateCapability(input: {
  readonly desktopManaged: boolean;
  readonly launcherManaged: boolean;
}): ServerSelfUpdateCapability | null {
  if (input.desktopManaged) return "desktop-managed" as const;
  return input.launcherManaged ? ("boot-service" as const) : null;
}

```

## ServerSelfUpdate (selfUpdate.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/selfUpdate.ts:56–77](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/selfUpdate.ts#L56-L77) · SHA-256 `f841dd6a65772414ec58abda03856bfa0f3a454a2ef18b5560d840440d84fa51`

```typescript
export class ServerSelfUpdate extends Context.Service<
  ServerSelfUpdate,
  {
    readonly update: (
      input: ServerSelfUpdateInput,
      reportProgress?: (
        stage: ServerSelfUpdateProgressStage,
      ) => Effect.Effect<void, ServerSelfUpdateError>,
      onHandoffAccepted?: () => Effect.Effect<void>,
    ) => Effect.Effect<ServerSelfUpdateResult, ServerSelfUpdateError>;
    readonly commitDesktopUpdate: (
      requestId: string,
      onHandoffAccepted?: () => Effect.Effect<void>,
    ) => Effect.Effect<never, ServerSelfUpdateError>;
  }
>()("t3/cloud/selfUpdate/ServerSelfUpdate") {}

/**
 * A server starting from the runtime its launcher settled on means runtimes left by earlier
 * updates can go. The boot service says so through its IPC context. The SSH launcher and the
 * install script's `t3` start this home's pinned runtime directly, without one.
 */
```

## pruneRuntimesOnStart (selfUpdate.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/selfUpdate.ts:78–118](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/selfUpdate.ts#L78-L118) · SHA-256 `4f9e018ad9d686ff30e0b35f5fd2163a89da9bacb29f5b47e0e4dcf4716a5459`

```typescript
export const pruneRuntimesOnStart = Effect.fn("cloud.server_self_update.prune_on_start")(
  function* (input: { readonly baseDir: string; readonly managed: boolean }) {
    const fs = yield* FileSystem.FileSystem;
    const path = yield* Path.Path;
    const platform = yield* HostProcess.Platform;
    const executablePath = yield* HostProcess.ExecutablePath;
    const { entryPath } = pinnedRuntimePaths(path, input.baseDir, packageJson.version, platform);
    // The executable path is resolved, so it names the real path of a symlinked T3 home.
    const realEntryPath = yield* fs.realPath(entryPath).pipe(Effect.orElseSucceed(() => entryPath));
    if (!input.managed && executablePath !== entryPath && executablePath !== realEntryPath) {
      return [];
    }
    const unitPath = yield* bootServiceUnitPath();
    // A stopped service's unit still names the launcher runtime it will start.
    const unit =
      unitPath === undefined
        ? Option.none<string>()
        : yield* fs.readFile(unitPath).pipe(Effect.map(decodeServiceUnit), Effect.option);
    const program = Option.flatMapNullishOr(unit, bootServiceProgramOf);
    // The unit may name it through another spelling of a symlinked T3 home.
    const references = Option.isNone(program)
      ? []
      : [
          program.value,
          yield* fs.realPath(program.value).pipe(Effect.orElseSucceed(() => program.value)),
        ];
    const removed = yield* prunePinnedRuntimes({
      baseDir: input.baseDir,
      keep: [packageJson.version],
      references,
    });
    if (removed.length > 0) {
      yield* Effect.logInfo("Removed unused t3 runtimes.", { versions: removed });
    }
    return removed;
  },
);

/** The client checks this when planning; the host checks again because its database may have
 * moved on since (another client updated it). Stable and Nightly each build their own commits,
 * so crossing tracks needs the target release to know every migration this database holds. */
```

## trackSwitchBlockReason (selfUpdate.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/selfUpdate.ts:119–135](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/selfUpdate.ts#L119-L135) · SHA-256 `b17f7e0f8062120871f58c1f6289fce319ea176686e26c0d25667725188b1226`

```typescript
export function trackSwitchBlockReason(input: {
  readonly serverVersion: string;
  readonly targetVersion: string;
  readonly targetDatabaseMigration: number | undefined;
  /** Read only for a crossing; undefined when the database cannot be read. */
  readonly databaseMigration: () => number | undefined;
}): string | null {
  if (!crossesReleaseTrack(input.serverVersion, input.targetVersion)) return null;
  const databaseMigration = input.databaseMigration();
  if (input.targetDatabaseMigration === undefined || databaseMigration === undefined) {
    return `Cannot confirm this database works with t3@${input.targetVersion}. Switch tracks from Settings → About → Update track, which checks it first.`;
  }
  return input.targetDatabaseMigration < databaseMigration
    ? `This database has changes t3@${input.targetVersion} does not support yet; it stays on this release.`
    : null;
}

```

## make (selfUpdate.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/selfUpdate.ts:136–304](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/selfUpdate.ts#L136-L304) · SHA-256 `b4526d5fbdae762f50ca39cf49c47719e58e8724541ef4e429bc4ead423a15b5`

```typescript
export const make = Effect.fn("cloud.server_self_update.make")(function* () {
  const serverConfig = yield* ServerConfig.ServerConfig;
  const desktopAppUpdate = yield* DesktopAppUpdate.DesktopAppUpdate;
  const policy = yield* ManagedPolicy.ManagedPolicy;
  const launcher = yield* ServiceLauncherClient.ServiceLauncherClient;
  const runner = yield* ProcessRunner.ProcessRunner;
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const platform = yield* HostProcess.Platform;
  const arch = yield* HostProcess.Architecture;
  const httpClient = yield* HttpClient.HttpClient;
  const mirror = managedUpdateMirror(policy.document);
  const releaseBaseUrl =
    mirror?.feedUrl ??
    Option.getOrUndefined(yield* Config.String(CLI_RELEASE_BASE_URL_ENV).pipe(Config.option));
  const inFlight = yield* Ref.make(false);

  yield* pruneRuntimesOnStart({ baseDir: serverConfig.baseDir, managed: launcher.managed }).pipe(
    Effect.forkScoped,
  );

  const capability: ServerSelfUpdateCapability | null =
    serverConfig.mode === "desktop" ? "desktop-managed" : launcher.managed ? "boot-service" : null;
  const failWith = (reason: string, cause?: unknown) =>
    cause === undefined
      ? new ServerSelfUpdateError({ reason })
      : new ServerSelfUpdateError({ reason, cause });

  const crossesTrackUnsafely = (input: ServerSelfUpdateInput) =>
    trackSwitchBlockReason({
      serverVersion: packageJson.version,
      targetVersion: input.targetVersion,
      targetDatabaseMigration: input.targetDatabaseMigration,
      databaseMigration: () => databaseMigrationHead(serverConfig.dbPath),
    });

  const update: ServerSelfUpdate["Service"]["update"] = Effect.fn(
    "cloud.server_self_update.update",
  )(function* (input, reportProgress = () => Effect.void, onHandoffAccepted = () => Effect.void) {
    const policyRefusal = managedUpdateRefusal(
      policy.document,
      capability === "boot-service" ? cliReleaseChannelOf(input.targetVersion.trim()) : undefined,
    );
    if (policyRefusal !== undefined) {
      return yield* failWith(policyRefusal);
    }
    if (capability === "desktop-managed") {
      const unsafeCrossing = input.channel === undefined ? null : crossesTrackUnsafely(input);
      if (unsafeCrossing !== null) return yield* failWith(unsafeCrossing);
      if (desktopAppUpdate.available) {
        return yield* desktopAppUpdate.run(
          reportProgress,
          input.channel === undefined
            ? undefined
            : { channel: input.channel, targetVersion: input.targetVersion },
        );
      }
      return yield* failWith(
        "This server is managed by the T3 Code desktop app on its machine; update the desktop app to update it.",
      );
    }
    // The target must accept the launcher that will run it, which can be older than this server.
    const launcherProtocol = launcher.protocol;
    if (capability === null || launcherProtocol === undefined) {
      return yield* failWith(
        "Remote updates require the T3 Code background service. Run `t3 service install` on the server machine.",
      );
    }

    const unsafeCrossing = crossesTrackUnsafely(input);
    if (unsafeCrossing !== null) return yield* failWith(unsafeCrossing);
    const targetVersion = input.targetVersion.trim();
    if (!isExactServiceVersion(targetVersion)) {
      return yield* failWith(`'${targetVersion}' is not an exact t3 version.`);
    }
    if (yield* Ref.getAndSet(inFlight, true)) {
      return yield* failWith("A server update is already in progress.");
    }

    return yield* Effect.gen(function* () {
      yield* reportProgress("downloading");
      const paths = yield* ensurePinnedRuntimeInstalled({
        baseDir: serverConfig.baseDir,
        version: targetVersion,
        fs,
        path,
        runner,
        httpClient,
        platform,
        arch,
        releaseBaseUrl,
        requirePublishedRelease: mirror !== undefined,
        validate: (runtime) =>
          runStagedServicePreflight({
            runner,
            runtime,
            targetVersion,
            databasePath: serverConfig.dbPath,
            launcherProtocol,
          }),
      }).pipe(
        Effect.mapError((error) => {
          if (error._tag === "PinnedRuntimePreflightBlockedError") {
            return failWith(error.reason, error);
          }
          if (mirror !== undefined && isUnpublishedRelease(error)) {
            return failWith(
              `${mirror.organization}'s update mirror has no t3@${targetVersion} for this machine.`,
              error,
            );
          }
          const downloadFailure = [
            error.httpStatus === undefined ? undefined : `HTTP ${error.httpStatus}`,
            error.downloadHost === undefined ? undefined : `from ${error.downloadHost}`,
          ]
            .filter((part) => part !== undefined)
            .join(" ");
          return failWith(
            `Could not prepare t3@${targetVersion} while ${error.step}${downloadFailure ? ` (${downloadFailure})` : ""}.`,
            error,
          );
        }),
      );

      if (input.stageOnly === true) {
        yield* Ref.set(inFlight, false);
        return { targetVersion, method: "boot-service" as const };
      }
      yield* reportProgress("installing");
      const updateId = yield* Effect.uninterruptible(
        launcher.requestUpdate({ targetVersion, dbPath: serverConfig.dbPath }).pipe(
          Effect.mapError((error) =>
            failWith(
              error._tag === "ServiceLauncherRejectedError"
                ? error.reason
                : "Could not ask the service launcher to activate the prepared update.",
              error,
            ),
          ),
          // The launcher stops this server next; one from before its serving lock holds nothing
          // until the new server starts, so this marker is what an SSH launch waits on.
          Effect.tap(() =>
            DesktopUpdateMarker.publish(
              path.join(serverConfig.baseDir, "runtime", DESKTOP_UPDATE_IN_PROGRESS_MARKER_FILE),
            ).pipe(Effect.provideService(FileSystem.FileSystem, fs), Effect.ignore({ log: true })),
          ),
          Effect.tap(() => onHandoffAccepted()),
        ),
      );

      yield* Effect.logInfo("Server update prepared; handing off to the service launcher.", {
        updateId,
        targetVersion,
        runtimePath: paths.entryPath,
      });
      return { targetVersion, method: "boot-service" as const, updateId };
    }).pipe(Effect.onError(() => Ref.set(inFlight, false)));
  });

  return ServerSelfUpdate.of({
    update,
    commitDesktopUpdate: Effect.fn("ServerSelfUpdate.commitDesktopUpdate")(
      function (requestId, onHandoffAccepted) {
        return desktopAppUpdate.commit(requestId, onHandoffAccepted);
      },
    ),
  });
});

```

## layer (selfUpdate.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/selfUpdate.ts:305–309](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/selfUpdate.ts#L305-L309) · SHA-256 `8f89661e37cf7de7c80a3c3d2dea1e97ab09e9b43f6b853b8d0b01f478820c7a`

```typescript
export const layer = Layer.effect(ServerSelfUpdate, make()).pipe(
  Layer.provide(ProcessRunner.layer),
);

// The update outlives client sockets; progress offers to a closed queue are ignored.
```

## updateProgressStream (selfUpdate.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/cloud/selfUpdate.ts:310–328](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/cloud/selfUpdate.ts#L310-L328) · SHA-256 `ce71ddfc2e2ae41203dc431f1757389165ff4ccb8dc834c593384db4e7d0f6d6`

```typescript
export const updateProgressStream = (
  selfUpdate: ServerSelfUpdate["Service"],
  input: ServerSelfUpdateInput,
) =>
  Stream.callback<ServerSelfUpdateProgressEvent, ServerSelfUpdateError>((queue) => {
    const offer = (event: ServerSelfUpdateProgressEvent) =>
      Queue.offer(queue, event).pipe(Effect.ignore);

    return selfUpdate
      .update(input, (stage) => offer({ type: "progress", stage }))
      .pipe(
        Effect.flatMap((result) => offer({ type: "complete", result })),
        Effect.catchTags({
          ServerSelfUpdateError: (error) => Queue.fail(queue, error).pipe(Effect.ignore),
        }),
        Effect.andThen(Queue.end(queue).pipe(Effect.ignore)),
        Effect.forkDetach,
      );
  });
```

## BufferedAnalyticsEvent (AnalyticsService.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/telemetry/AnalyticsService.ts:28–36](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/telemetry/AnalyticsService.ts#L28-L36) · SHA-256 `c99928ff2e5e6acb7cd8e4414980c3c1f7f65341711aac2f2ddb11208d129321`

```typescript
interface BufferedAnalyticsEvent {
  readonly uuid: string;
  readonly event: string;
  readonly properties?: Readonly<Record<string, unknown>>;
  readonly capturedAt: string;
  /** Sent under its own id, without the install id, so it links to nothing else. */
  readonly anonymous?: true;
}

```

## DeliveryState (AnalyticsService.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/telemetry/AnalyticsService.ts:37–45](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/telemetry/AnalyticsService.ts#L37-L45) · SHA-256 `85fd71f0515857614a00398c8c834d0618310c3dc582b39e0e4309394ad31252`

```typescript
interface DeliveryState {
  readonly failedBatch: ReadonlyArray<BufferedAnalyticsEvent>;
  readonly batchAttempts: number;
  readonly firstFailedAt: number;
  readonly failures: number;
  readonly retryAt: number;
}

// Retry delays shorter than this still wait for the next background check.
```

## FLUSH_INTERVAL_MS (AnalyticsService.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/telemetry/AnalyticsService.ts:46–47](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/telemetry/AnalyticsService.ts#L46-L47) · SHA-256 `112eaca26a3222c28a2bad9ad23634547b843409bf1713d20959f94e62a48448`

```typescript
const FLUSH_INTERVAL_MS = 10_000;
// A hung send would hold the flush lock for the next background flush.
```

## SEND_TIMEOUT (AnalyticsService.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/telemetry/AnalyticsService.ts:48–49](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/telemetry/AnalyticsService.ts#L48-L49) · SHA-256 `69a899a4e3661efde95e24efd0f3a53ed1e37883160cda499e31955b269815a6`

```typescript
const SEND_TIMEOUT = "10 seconds";
// Quit and restart wait for this flush; events it cannot send in time are dropped.
```

## SHUTDOWN_FLUSH_TIMEOUT (AnalyticsService.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/telemetry/AnalyticsService.ts:50–53](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/telemetry/AnalyticsService.ts#L50-L53) · SHA-256 `8f07456870f7d685f0e3c3cac552797c6771baf65356167da51dad5fb5132ebf`

```typescript
const SHUTDOWN_FLUSH_TIMEOUT = "1 second";
// A failed batch is tried again until it has failed for this long. Ingest answers 503 when it
// cannot store a batch, and a broken Cloudflare location can take about 5 minutes to fail over.
// The waiting batch holds newer events back; `maxBufferedEvents` bounds them meanwhile.
```

## MAX_BATCH_RETRY_MS (AnalyticsService.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/telemetry/AnalyticsService.ts:54–54](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/telemetry/AnalyticsService.ts#L54-L54) · SHA-256 `50ef8d88b4ff7b5d06b6151c13600d586343890194847908a2f3a03115ffe2c2`

```typescript
const MAX_BATCH_RETRY_MS = 30 * 60_000;
```

## RETRY_BASE_DELAY_MS (AnalyticsService.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/telemetry/AnalyticsService.ts:55–58](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/telemetry/AnalyticsService.ts#L55-L58) · SHA-256 `8d219603db7151d3c625fbfb2df04ae49af41a0213461a6761988334bd503d5d`

```typescript
const RETRY_BASE_DELAY_MS = 2_000;
// Clients can report any number of owner ids; past this many per observer, new ones
// are not sent. Each observer has its own cap, so client reports never crowd out the
// server's own.
```

## MAX_RECORDED_OWNERS (AnalyticsService.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/telemetry/AnalyticsService.ts:59–59](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/telemetry/AnalyticsService.ts#L59-L59) · SHA-256 `c608916e57118db9ae572ff53d419d8e33f457ab61e8cb60ae8d4a179a31b237`

```typescript
const MAX_RECORDED_OWNERS = 1_000;
```

## RETRY_MAX_DELAY_MS (AnalyticsService.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/telemetry/AnalyticsService.ts:60–61](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/telemetry/AnalyticsService.ts#L60-L61) · SHA-256 `4b4f16a9eac5b8a50becb2bf6cdf6e057fc70c7a7f107b957b90a2f6877cb85e`

```typescript
const RETRY_MAX_DELAY_MS = 300_000;
// These statuses reject the batch itself; unlike 408/429, retrying cannot help.
```

## REJECTED_BATCH_STATUSES (AnalyticsService.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/telemetry/AnalyticsService.ts:62–64](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/telemetry/AnalyticsService.ts#L62-L64) · SHA-256 `29643c613d0cd2fb2d1a2516ec8dd00c5e89c731f5f5d174ef5dcf1e5ea07dba`

```typescript
const REJECTED_BATCH_STATUSES = new Set([400, 401, 413]);

/** `random` is in [0, 1). */
```

## retryDelayMs (AnalyticsService.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/telemetry/AnalyticsService.ts:65–69](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/telemetry/AnalyticsService.ts#L65-L69) · SHA-256 `6ff32f01233aa545df18296abe163042baed27c0eeb7668a97aa02f81144f296`

```typescript
function retryDelayMs(failures: number, random: number): number {
  const ceiling = Math.min(RETRY_MAX_DELAY_MS, RETRY_BASE_DELAY_MS * 2 ** (failures - 1));
  return Math.round(ceiling / 2 + (ceiling / 2) * random);
}

```

## TelemetryEnvConfig (AnalyticsService.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/telemetry/AnalyticsService.ts:70–85](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/telemetry/AnalyticsService.ts#L70-L85) · SHA-256 `33c2d3230b77f6971474c47120c23af09c12d0be86a39cdf02107eecf7bca063`

```typescript
const TelemetryEnvConfig = Config.all({
  ingestKey: Config.String("T3CODE_TELEMETRY_KEY").pipe(
    Config.withDefault("phc_XOWci4oZP4VvLiEyrFqkFjP4CZn55mjYYBMREK5Wd6m"),
  ),
  ingestHost: Config.String("T3CODE_TELEMETRY_HOST").pipe(
    Config.withDefault("https://ingest.t3.codes"),
  ),
  enabled: Config.Boolean("T3CODE_TELEMETRY_ENABLED").pipe(Config.option),
  flushBatchSize: Config.Number("T3CODE_TELEMETRY_FLUSH_BATCH_SIZE").pipe(Config.withDefault(20)),
  maxBufferedEvents: Config.Number("T3CODE_TELEMETRY_MAX_BUFFERED_EVENTS").pipe(
    Config.withDefault(1_000),
  ),
  wslDistroName: Config.String("WSL_DISTRO_NAME").pipe(Config.option),
});

// Users name or import their own distros, so only well-known families are reported.
```

## WSL_DISTRO_FAMILIES (AnalyticsService.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/telemetry/AnalyticsService.ts:86–103](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/telemetry/AnalyticsService.ts#L86-L103) · SHA-256 `a5d2ae69254b071d344c635bb9cf5e7533d9539668e4edd7320c19fd1ae9b561`

```typescript
const WSL_DISTRO_FAMILIES = [
  ["ubuntu", "Ubuntu"],
  ["debian", "Debian"],
  ["kali", "Kali"],
  ["opensuse", "openSUSE"],
  ["suse", "SUSE"],
  ["sles", "SUSE"],
  ["oraclelinux", "OracleLinux"],
  ["almalinux", "AlmaLinux"],
  ["rockylinux", "RockyLinux"],
  ["fedora", "Fedora"],
  ["archlinux", "Arch"],
  ["alpine", "Alpine"],
  ["nixos", "NixOS"],
  ["pengwin", "Pengwin"],
  ["docker-desktop", "docker-desktop"],
] as const;

```

## wslDistroFamily (AnalyticsService.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/telemetry/AnalyticsService.ts:104–109](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/telemetry/AnalyticsService.ts#L104-L109) · SHA-256 `0a790d0119e8bf83382722b2e6ce1e2d8df625651e69d78dba848f029a8d2d00`

```typescript
export const wslDistroFamily = (distroName: string): string | undefined => {
  const name = distroName.trim().toLowerCase();
  if (name === "") return undefined;
  return WSL_DISTRO_FAMILIES.find(([prefix]) => name.startsWith(prefix))?.[1] ?? "other";
};

```

## AnalyticsService (AnalyticsService.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/telemetry/AnalyticsService.ts:110–133](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/telemetry/AnalyticsService.ts#L110-L133) · SHA-256 `ea1b26e2390815bf0c1e3365424f454c3a46bcea44c52e0b34126c54283ea884`

```typescript
export class AnalyticsService extends Context.Service<
  AnalyticsService,
  {
    /** Whether the event was queued to send; false when telemetry is off. */
    readonly record: (
      event: string,
      properties?: Readonly<Record<string, unknown>>,
      options?: { readonly anonymous?: boolean },
    ) => Effect.Effect<boolean>;

    readonly flush: Effect.Effect<void>;

    /**
     * Records `install.owner_observed` for each owner of this install that the
     * server read itself or a connecting client reported. Each owner is sent once
     * per server process, so reconnects and repeated reads are free.
     */
    readonly recordOwners: (
      owners: ReadonlyArray<TelemetryOwner>,
      observedBy: "server" | "client",
    ) => Effect.Effect<void>;
  }
>()("t3/telemetry/AnalyticsService") {}

```

## serverOsFromNodePlatform (AnalyticsService.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/telemetry/AnalyticsService.ts:134–150](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/telemetry/AnalyticsService.ts#L134-L150) · SHA-256 `1488b0c8aa1cca8b599273773e88defd5b7b3f92ed92b8f9ce920f5f7e5aa7c9`

```typescript
function serverOsFromNodePlatform(platform: string): ClientOs {
  switch (platform) {
    case "darwin":
      return "macOS";
    case "win32":
      return "Windows";
    case "linux":
      return "Linux";
    case "android":
      return "Android";
    default:
      return "other";
  }
}

/** @public */
/** @public */
```

## make (AnalyticsService.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/telemetry/AnalyticsService.ts:151–418](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/telemetry/AnalyticsService.ts#L151-L418) · SHA-256 `ecdb2acb80aa15f973cddf64744a2ae472e344ffe8307936d0549bd9b124fe3a`

```typescript
export const make = Effect.gen(function* () {
  const telemetryConfig = yield* TelemetryEnvConfig;
  const hostEnvironment = yield* HostProcess.Environment;
  const awaitingShellConsent = hostEnvironment.T3CODE_DESKTOP_SHELL_DISCOVERY_PENDING === "1";
  const enabledByDefault = !isCiEnvironment(hostEnvironment);
  const enabledAtStartup = Option.getOrElse(telemetryConfig.enabled, () => enabledByDefault);
  // A managed policy can switch analytics off over the environment, never on.
  const policyAllows =
    ManagedPolicy.deniedBy(yield* ManagedPolicy.ManagedPolicy, "telemetry") === undefined;
  // A cached PATH does not establish consent from the current login shell.
  const telemetryEnabled = Effect.suspend(() => {
    if (!enabledAtStartup || !policyAllows || isDoNotTrackSet(hostEnvironment))
      return Effect.succeed(false);
    if (!awaitingShellConsent) return Effect.succeed(true);
    if (hostEnvironment.T3CODE_DESKTOP_SHELL_DISCOVERY_PENDING === "1")
      return Effect.succeed(false);
    const preference = hostEnvironment.T3CODE_TELEMETRY_ENABLED;
    return Config.Boolean("T3CODE_TELEMETRY_ENABLED").pipe(
      Config.withDefault(enabledByDefault),
      Effect.provideService(
        ConfigProvider.ConfigProvider,
        ConfigProvider.fromEnv({
          env: preference === undefined ? {} : { T3CODE_TELEMETRY_ENABLED: preference },
        }),
      ),
      Effect.orElseSucceed(() => false),
    );
  });
  const httpClient = yield* HttpClient.HttpClient;
  const serverConfig = yield* ServerConfig.ServerConfig;
  const { distinctId, installId } = yield* getTelemetryIdentity;
  const crypto = yield* SecureRandom.SecureRandom;
  const bufferRef = yield* Ref.make<ReadonlyArray<BufferedAnalyticsEvent>>([]);
  const deliveryRef = yield* Ref.make<DeliveryState>({
    failedBatch: [],
    batchAttempts: 0,
    firstFailedAt: 0,
    failures: 0,
    retryAt: 0,
  });
  const recordedOwnersRef = yield* Ref.make<
    Readonly<Record<"server" | "client", ReadonlySet<string>>>
  >({ server: new Set(), client: new Set() });
  // The background flush and the shutdown flush must not send the same batch at once.
  const flushLock = yield* Semaphore.make(1);
  const clientType = serverConfig.mode === "desktop" ? "desktop-app" : "cli-web-client";
  const hostPlatform = yield* HostProcess.Platform;
  const hostArchitecture = yield* HostProcess.Architecture;
  const wslDistro = Option.getOrUndefined(
    Option.flatMapNullishOr(telemetryConfig.wslDistroName, wslDistroFamily),
  );

  const enqueueBufferedEvent = (
    uuid: string,
    event: string,
    properties: Readonly<Record<string, unknown>> | undefined,
    anonymous: boolean,
  ) =>
    Effect.flatMap(DateTime.now, (now) =>
      Ref.modify(bufferRef, (current) => {
        const appended = [
          ...current,
          {
            uuid,
            event,
            ...(properties ? { properties } : {}),
            capturedAt: DateTime.formatIso(now),
            ...(anonymous ? { anonymous: true as const } : {}),
          } satisfies BufferedAnalyticsEvent,
        ];

        const next =
          appended.length > telemetryConfig.maxBufferedEvents
            ? appended.slice(appended.length - telemetryConfig.maxBufferedEvents)
            : appended;

        return [
          {
            size: next.length,
            dropped: next.length !== appended.length,
          } as const,
          next,
        ] as const;
      }),
    );

  const sendBatch = Effect.fn("AnalyticsService.sendBatch")(function* (
    events: ReadonlyArray<BufferedAnalyticsEvent>,
  ) {
    if (!(yield* telemetryEnabled) || !distinctId) return;

    const payload = {
      api_key: telemetryConfig.ingestKey,
      batch: events.map((event) => ({
        uuid: event.uuid,
        event: event.event,
        distinct_id: event.anonymous ? event.uuid : distinctId,
        properties: event.anonymous
          ? {
              ...event.properties,
              $process_person_profile: false,
              t3CodeVersion: packageJson.version,
              telemetryChannel: ServerConfig.telemetryChannel,
            }
          : {
              ...event.properties,
              ...(installId === null ? {} : { installId }),
              $process_person_profile: false,
              platform: hostPlatform,
              wsl: wslDistro,
              arch: hostArchitecture,
              t3CodeVersion: packageJson.version,
              telemetryChannel: ServerConfig.telemetryChannel,
              clientType,
              serverOs: serverOsFromNodePlatform(hostPlatform),
              serverArch: hostArchitecture,
              serverWslDistro: wslDistro,
              serverAppVersion: packageJson.version,
              serverMode: serverConfig.mode,
            },
        timestamp: event.capturedAt,
      })),
    };

    yield* HttpClientRequest.post(`${telemetryConfig.ingestHost}/batch/`).pipe(
      HttpClientRequest.bodyJson(payload),
      Effect.flatMap(httpClient.execute),
      Effect.flatMap(HttpClientResponse.filterStatusOk),
      Effect.timeout(SEND_TIMEOUT),
    );
  });

  // An anonymous event goes out alone, or the ingest could link it to the other events by request.
  const takeBatch = Ref.modify(bufferRef, (current) => {
    const next = current.findIndex((event) => event.anonymous);
    if (next === 0) return [current.slice(0, 1), current.slice(1)] as const;
    const linked = current.slice(0, next === -1 ? current.length : next);
    const batch = linked.slice(0, telemetryConfig.flushBatchSize);
    return [batch, current.slice(batch.length)] as const;
  });

  // Back off even after dropping rejected batches so bad API keys cannot drain the queue in a tight loop.
  const flush: AnalyticsService["Service"]["flush"] = Effect.gen(function* () {
    while (true) {
      const delivery = yield* Ref.get(deliveryRef);
      const batch = delivery.failedBatch.length > 0 ? delivery.failedBatch : yield* takeBatch;
      if (batch.length === 0) {
        return;
      }

      const sent = yield* Effect.result(sendBatch(batch));
      if (Result.isSuccess(sent)) {
        yield* Ref.set(deliveryRef, {
          failedBatch: [],
          batchAttempts: 0,
          firstFailedAt: 0,
          failures: 0,
          retryAt: 0,
        });
        continue;
      }

      const now = yield* Clock.currentTimeMillis;
      const failures = delivery.failures + 1;
      const batchAttempts = delivery.batchAttempts + 1;
      const firstFailedAt = delivery.batchAttempts === 0 ? now : delivery.firstFailedAt;
      const retryAt = now + retryDelayMs(failures, yield* Random.next);
      const error = sent.failure;
      const rejected =
        error._tag === "HttpClientError" &&
        error.reason._tag === "StatusCodeError" &&
        REJECTED_BATCH_STATUSES.has(error.reason.response.status);
      if (!rejected && now - firstFailedAt < MAX_BATCH_RETRY_MS) {
        yield* Ref.set(deliveryRef, {
          failedBatch: batch,
          batchAttempts,
          firstFailedAt,
          failures,
          retryAt,
        });
        yield* Effect.logDebug("Failed to send telemetry batch; will retry", {
          attempt: batchAttempts,
          cause: error,
        });
        return;
      }
      yield* Ref.set(deliveryRef, {
        failedBatch: [],
        batchAttempts: 0,
        firstFailedAt: 0,
        failures,
        retryAt,
      });
      yield* Effect.logWarning(
        rejected
          ? "Dropped telemetry batch the endpoint rejected"
          : "Dropped telemetry batch after repeated send failures",
        { events: batch.length, attempts: batchAttempts, cause: error },
      );
      return;
    }
  }).pipe(flushLock.withPermit);

  const flushWhenDue = Effect.gen(function* () {
    const { retryAt } = yield* Ref.get(deliveryRef);
    if ((yield* Clock.currentTimeMillis) >= retryAt) {
      yield* flush;
    }
  });

  const record: AnalyticsService["Service"]["record"] = Effect.fn("AnalyticsService.record")(
    function* (event, properties, options) {
      if (!(yield* telemetryEnabled) || !distinctId) return false;

      // Catch Node UUID defects too; best-effort telemetry drops events without UUIDs.
      const uuid = yield* Effect.exit(crypto.uuidV7());
      if (Exit.isFailure(uuid)) return false;

      const enqueueResult = yield* enqueueBufferedEvent(
        uuid.value,
        event,
        properties,
        options?.anonymous === true,
      );
      if (enqueueResult.dropped) {
        yield* Effect.logDebug("analytics buffer full; dropping oldest event", {
          size: enqueueResult.size,
          event,
        });
      }
      return true;
    },
  );

  const recordOwners: AnalyticsService["Service"]["recordOwners"] = Effect.fn(
    "AnalyticsService.recordOwners",
  )((owners, observedBy) =>
    Effect.forEach(
      owners,
      ({ source, ownerId }) =>
        Ref.modify(recordedOwnersRef, (recorded) => {
          const key = `${source}:${ownerId}`;
          const seen = recorded[observedBy];
          return seen.has(key) || seen.size >= MAX_RECORDED_OWNERS
            ? [false, recorded]
            : [true, { ...recorded, [observedBy]: new Set(seen).add(key) }];
        }).pipe(
          Effect.flatMap((isNew) =>
            isNew
              ? record("install.owner_observed", { ownerSource: source, ownerId, observedBy })
              : Effect.void,
          ),
        ),
      { discard: true },
    ),
  );

  yield* Effect.forever(Effect.sleep(FLUSH_INTERVAL_MS).pipe(Effect.andThen(flushWhenDue)), {
    disableYield: true,
  }).pipe(Effect.forkScoped);

  yield* Effect.addFinalizer(() =>
    flush.pipe(Effect.timeout(SHUTDOWN_FLUSH_TIMEOUT), Effect.ignore),
  );

  return AnalyticsService.of({ record, flush, recordOwners });
});

```

## layer (AnalyticsService.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/telemetry/AnalyticsService.ts:419–419](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/telemetry/AnalyticsService.ts#L419-L419) · SHA-256 `fbcaa04fda9e24d8a22473e1835004ce3e5e01a241799834158f1c73fd0b93f8`

```typescript
export const layer = Layer.effect(AnalyticsService, make);
```

## ANTIGRAVITY_CLI_MANIFEST_BASE (antigravityCliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/provider/antigravityCliRelease.ts:3–5](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/antigravityCliRelease.ts#L3-L5) · SHA-256 `b0a8d55476ce7b98bef9bf77d417262de5961c4c642e9f8c7802ccaa28564cad`

```typescript
export const ANTIGRAVITY_CLI_MANIFEST_BASE =
  "https://antigravity-cli-auto-updater-974169037036.us-central1.run.app/manifests";

```

## Manifest (antigravityCliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/provider/antigravityCliRelease.ts:6–10](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/antigravityCliRelease.ts#L6-L10) · SHA-256 `838626e4e3f2cf4d61c0dec7a87d2205d768ecdc50fd8abeec291413cc3bb468`

```typescript
const Manifest = Schema.Struct({
  version: Schema.String.check(Schema.isPattern(/^\d+\.\d+\.\d+$/u)),
  url: Schema.String,
  sha512: Schema.String.check(Schema.isPattern(/^[a-fA-F0-9]{128}$/u)),
});
```

## decodeManifest (antigravityCliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/provider/antigravityCliRelease.ts:11–12](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/antigravityCliRelease.ts#L11-L12) · SHA-256 `f917631e5d1bd8d41aaad013032bd2718f4011ca60832b243995babd5547c31f`

```typescript
const decodeManifest = Schema.decodeUnknownOption(Manifest);

```

## AntigravityCliReleaseAsset (antigravityCliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/provider/antigravityCliRelease.ts:13–20](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/antigravityCliRelease.ts#L13-L20) · SHA-256 `c6f9df9000ffc39c0e639d503ba51e8d678e897d5add12d84a100909d4415e22`

```typescript
export interface AntigravityCliReleaseAsset {
  readonly version: string;
  readonly url: string;
  readonly sha512: string;
  readonly executable: { readonly name: string };
  readonly format: "tar.gz" | "executable";
}

```

## antigravityCliTarget (antigravityCliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/provider/antigravityCliRelease.ts:21–28](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/antigravityCliRelease.ts#L21-L28) · SHA-256 `5d028a72b0d5ecab4a1fddc224aa5d452b91abb2d1a3d9a3dd871eb14b3fd036`

```typescript
export function antigravityCliTarget(platform: NodeJS.Platform, arch: string, musl = false) {
  if (!["darwin", "linux", "win32"].includes(platform) || !["x64", "arm64"].includes(arch)) {
    return null;
  }
  const os = platform === "win32" ? "windows" : platform;
  return `${os}_${arch === "x64" ? "amd64" : arch}${platform === "linux" && musl ? "_musl" : ""}`;
}

```

## parseAntigravityCliRelease (antigravityCliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/server/src/provider/antigravityCliRelease.ts:29–58](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/provider/antigravityCliRelease.ts#L29-L58) · SHA-256 `6fbb46a37dd9da473a18df0dcfc30d931d0eb03ab4c03eee5f50b79668c290a2`

```typescript
export function parseAntigravityCliRelease(
  value: unknown,
  platform: NodeJS.Platform,
  arch: string,
  musl = false,
): AntigravityCliReleaseAsset | null {
  const decoded = decodeManifest(value);
  if (decoded._tag === "None" || antigravityCliTarget(platform, arch, musl) === null) return null;
  const manifest = decoded.value;
  const os = platform === "darwin" ? "mac" : platform === "win32" ? "windows" : "linux";
  const cpu = arch === "x64" ? "x64" : "arm64";
  const suffix = platform === "linux" && musl ? "_musl" : "";
  const extension = platform === "win32" ? "exe" : "tar.gz";
  const folder = `${platform === "win32" ? "windows" : platform}-${arch === "arm64" ? "arm" : "x64"}${suffix ? "-musl" : ""}`;
  const prefix = `https://storage.googleapis.com/antigravity-public/antigravity-cli/${manifest.version}-`;
  const rest = manifest.url.startsWith(prefix) ? manifest.url.slice(prefix.length) : "";
  if (
    !/^\d+\//u.test(rest) ||
    rest.replace(/^\d+\//u, "") !== `${folder}/cli_${os}_${cpu}${suffix}.${extension}`
  ) {
    return null;
  }
  return {
    version: manifest.version,
    url: manifest.url,
    sha512: manifest.sha512.toLowerCase(),
    executable: { name: platform === "win32" ? "agy.exe" : "antigravity" },
    format: platform === "win32" ? "executable" : "tar.gz",
  };
}
```

## PRERELEASE_VERSION_PATTERN (updateChannels.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/updates/updateChannels.ts:2–3](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/updates/updateChannels.ts#L2-L3) · SHA-256 `340d7bd2f73185f2e2e0473bd47c28edbf7c6c8d258050bceb572f99728c9157`

```typescript
const PRERELEASE_VERSION_PATTERN = /^[^-+]+-(?:nightly|preview)\.\d{8}\.\d+$/;

```

## isNightlyDesktopVersion (updateChannels.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/updates/updateChannels.ts:4–6](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/updates/updateChannels.ts#L4-L6) · SHA-256 `a5e7e1f6886ad8b87498b97fb6d04a4a887edb17a21b84f2c1891677bc476458`

```typescript
export function isNightlyDesktopVersion(version: string): boolean {
  return PRERELEASE_VERSION_PATTERN.test(version);
}
```

## AutoUpdater (ElectronUpdater.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/electron/ElectronUpdater.ts:9–9](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/electron/ElectronUpdater.ts#L9-L9) · SHA-256 `f8cdd017a21d71179ae0775d8d685fd9e2e339f9fd74bcf5b4e133a739768bea`

```typescript
type AutoUpdater = typeof autoUpdater;
```

## SpawnLog (ElectronUpdater.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/electron/ElectronUpdater.ts:10–15](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/electron/ElectronUpdater.ts#L10-L15) · SHA-256 `bfb6d20d5a1960e2aa2dcbb675f3994e3c9f87d515f1fc8b1f08aba411b95ea8`

```typescript
type SpawnLog = (cmd: string, args?: Array<string>, ...rest: Array<unknown>) => Promise<boolean>;

// Electron holds the AppImage runtime's keepalive pipe and some files without O_CLOEXEC; a
// relaunched AppImage inherits them, so old runtimes and FUSE mounts never exit. bash (AppRun
// already needs it; dash cannot close multi-digit fds) closes them before exec'ing the AppImage.
// -p skips BASH_ENV and exported functions in the helper only; the AppImage still receives both.
```

## CLOSE_INHERITED_FDS_THEN_EXEC (ElectronUpdater.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/electron/ElectronUpdater.ts:16–18](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/electron/ElectronUpdater.ts#L16-L18) · SHA-256 `46ed7d7b9c2d2faf3ad080612dbaa1de5da606471b4df2f04739515a8489c28a`

```typescript
const CLOSE_INHERITED_FDS_THEN_EXEC =
  'for fd in /proc/self/fd/*; do fd=${fd##*/}; case $fd in *[!0-9]*|[012]) ;; *) eval "exec $fd>&-" ;; esac; done; exec "$@"';

```

## relaunchWithoutInheritedDescriptors (ElectronUpdater.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/electron/ElectronUpdater.ts:19–30](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/electron/ElectronUpdater.ts#L19-L30) · SHA-256 `e14d9264c2af13941763b78a8d426f7ff0e24360c24391402a3279b5f28de259`

```typescript
const relaunchWithoutInheritedDescriptors = (updater: AppImageUpdater) => {
  const spawnLog = (AppImageUpdater.prototype as unknown as { spawnLog: SpawnLog }).spawnLog;
  (updater as unknown as { spawnLog: SpawnLog }).spawnLog = function (cmd, args = [], ...rest) {
    return spawnLog.call(
      this,
      "bash",
      ["-p", "-c", CLOSE_INHERITED_FDS_THEN_EXEC, cmd, cmd, ...args],
      ...rest,
    );
  };
};

```

## ElectronUpdaterFeedUrl (ElectronUpdater.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/electron/ElectronUpdater.ts:31–32](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/electron/ElectronUpdater.ts#L31-L32) · SHA-256 `748f274b83d3f77f4cfce53becee0ee2388903a589ed7f696e8171748c3e90cc`

```typescript
export type ElectronUpdaterFeedUrl = Parameters<AutoUpdater["setFeedURL"]>[0];

```

## ElectronUpdaterCheckForUpdatesError (ElectronUpdater.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/electron/ElectronUpdater.ts:33–44](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/electron/ElectronUpdater.ts#L33-L44) · SHA-256 `c696a8b3b29f9ca8d2f0db1f67fd808c3907faec004168c6ead954c44a702c24`

```typescript
export class ElectronUpdaterCheckForUpdatesError extends Schema.TaggedError<ElectronUpdaterCheckForUpdatesError>()(
  "ElectronUpdaterCheckForUpdatesError",
  {
    channel: Schema.NullOr(Schema.String),
    cause: Schema.Defect(),
  },
) {
  override get message(): string {
    return `Electron updater failed to check for updates on channel ${this.channel ?? "default"}.`;
  }
}

```

## ElectronUpdaterDownloadUpdateError (ElectronUpdater.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/electron/ElectronUpdater.ts:45–56](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/electron/ElectronUpdater.ts#L45-L56) · SHA-256 `c4067b992a13a7a2c785ef9bdc5be8bdf072ce28376001d3045939cebc8588cf`

```typescript
export class ElectronUpdaterDownloadUpdateError extends Schema.TaggedError<ElectronUpdaterDownloadUpdateError>()(
  "ElectronUpdaterDownloadUpdateError",
  {
    channel: Schema.NullOr(Schema.String),
    cause: Schema.Defect(),
  },
) {
  override get message(): string {
    return `Electron updater failed to download the update on channel ${this.channel ?? "default"}.`;
  }
}

```

## ElectronUpdaterQuitAndInstallError (ElectronUpdater.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/electron/ElectronUpdater.ts:57–70](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/electron/ElectronUpdater.ts#L57-L70) · SHA-256 `38902b36e35243a06e61f7897b10eb564790e64f386426e3bbf2c91162330e4c`

```typescript
export class ElectronUpdaterQuitAndInstallError extends Schema.TaggedError<ElectronUpdaterQuitAndInstallError>()(
  "ElectronUpdaterQuitAndInstallError",
  {
    channel: Schema.NullOr(Schema.String),
    isSilent: Schema.Boolean,
    isForceRunAfter: Schema.Boolean,
    cause: Schema.Defect(),
  },
) {
  override get message(): string {
    return `Electron updater failed to quit and install the update on channel ${this.channel ?? "default"} (silent: ${this.isSilent}, force run after: ${this.isForceRunAfter}).`;
  }
}

```

## ElectronUpdaterError (ElectronUpdater.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/electron/ElectronUpdater.ts:71–75](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/electron/ElectronUpdater.ts#L71-L75) · SHA-256 `6fedffb387f4702baf15d94cf4a6e02451cf6e1050bef78e6b2a0f4e7c6763c5`

```typescript
export const ElectronUpdaterError = Schema.Union([
  ElectronUpdaterCheckForUpdatesError,
  ElectronUpdaterDownloadUpdateError,
  ElectronUpdaterQuitAndInstallError,
]);
```

## ElectronUpdater (ElectronUpdater.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/electron/ElectronUpdater.ts:78–103](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/electron/ElectronUpdater.ts#L78-L103) · SHA-256 `7124713b9bc204341aafcc9058d75e89eb88efa7b9a0a6c6edc1494c9f0ebce8`

```typescript
export class ElectronUpdater extends Context.Service<
  ElectronUpdater,
  {
    readonly setFeedURL: (options: ElectronUpdaterFeedUrl) => Effect.Effect<void>;
    readonly setAutoDownload: (value: boolean) => Effect.Effect<void>;
    readonly setAutoInstallOnAppQuit: (value: boolean) => Effect.Effect<void>;
    readonly setChannel: (channel: string) => Effect.Effect<void>;
    readonly setAllowPrerelease: (value: boolean) => Effect.Effect<void>;
    readonly allowDowngrade: Effect.Effect<boolean>;
    readonly setAllowDowngrade: (value: boolean) => Effect.Effect<void>;
    readonly setFullChangelog: (value: boolean) => Effect.Effect<void>;
    readonly setDisableDifferentialDownload: (value: boolean) => Effect.Effect<void>;
    readonly checkForUpdates: Effect.Effect<void, ElectronUpdaterCheckForUpdatesError>;
    readonly downloadUpdate: Effect.Effect<void, ElectronUpdaterDownloadUpdateError>;
    readonly quitAndInstall: (options: {
      readonly isSilent: boolean;
      readonly isForceRunAfter: boolean;
    }) => Effect.Effect<void, ElectronUpdaterQuitAndInstallError>;
    readonly on: <Args extends ReadonlyArray<unknown>>(
      eventName: string,
      listener: (...args: Args) => void,
    ) => Effect.Effect<void, never, Scope.Scope>;
  }
>()("@t3tools/desktop/electron/ElectronUpdater") {}

/** @public */
```

## make (ElectronUpdater.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/electron/ElectronUpdater.ts:104–206](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/electron/ElectronUpdater.ts#L104-L206) · SHA-256 `19f1d9e3e8cf258c47093e7763d65d0f66e5dac1a041df9dfa87888d8665c3ac`

```typescript
export const make = ElectronUpdater.of({
  setFeedURL: Effect.fn("ElectronUpdater.setFeedURL")(function (options) {
    return Effect.suspend(() => {
      autoUpdater.setFeedURL(options);
      return Effect.void;
    });
  }),
  setAutoDownload: Effect.fn("ElectronUpdater.setAutoDownload")(function (value) {
    return Effect.suspend(() => {
      autoUpdater.autoDownload = value;
      return Effect.void;
    });
  }),
  setAutoInstallOnAppQuit: Effect.fn("ElectronUpdater.setAutoInstallOnAppQuit")(function (value) {
    return Effect.suspend(() => {
      autoUpdater.autoInstallOnAppQuit = value;
      return Effect.void;
    });
  }),
  setChannel: Effect.fn("ElectronUpdater.setChannel")(function (channel) {
    return Effect.suspend(() => {
      autoUpdater.channel = channel;
      return Effect.void;
    });
  }),
  setAllowPrerelease: Effect.fn("ElectronUpdater.setAllowPrerelease")(function (value) {
    return Effect.suspend(() => {
      autoUpdater.allowPrerelease = value;
      return Effect.void;
    });
  }),
  allowDowngrade: Effect.sync(() => autoUpdater.allowDowngrade),
  setAllowDowngrade: Effect.fn("ElectronUpdater.setAllowDowngrade")(function (value) {
    return Effect.suspend(() => {
      autoUpdater.allowDowngrade = value;
      return Effect.void;
    });
  }),
  setFullChangelog: Effect.fn("ElectronUpdater.setFullChangelog")(function (value) {
    return Effect.suspend(() => {
      autoUpdater.fullChangelog = value;
      return Effect.void;
    });
  }),
  setDisableDifferentialDownload: Effect.fn("ElectronUpdater.setDisableDifferentialDownload")(
    function (value) {
      return Effect.suspend(() => {
        autoUpdater.disableDifferentialDownload = value;
        return Effect.void;
      });
    },
  ),
  checkForUpdates: Effect.suspend(() => {
    const channel = autoUpdater.channel;
    return Effect.tryPromise({
      try: () => autoUpdater.checkForUpdates(),
      catch: (cause) => new ElectronUpdaterCheckForUpdatesError({ channel, cause }),
    }).pipe(Effect.asVoid);
  }),
  downloadUpdate: Effect.suspend(() => {
    const channel = autoUpdater.channel;
    return Effect.tryPromise({
      try: () => autoUpdater.downloadUpdate(),
      catch: (cause) => new ElectronUpdaterDownloadUpdateError({ channel, cause }),
    }).pipe(Effect.asVoid);
  }),
  quitAndInstall: Effect.fn("ElectronUpdater.quitAndInstall")(function ({
    isSilent,
    isForceRunAfter,
  }) {
    return Effect.suspend(() => {
      const channel = autoUpdater.channel;
      if (autoUpdater instanceof AppImageUpdater) relaunchWithoutInheritedDescriptors(autoUpdater);
      return Effect.try({
        try: () => autoUpdater.quitAndInstall(isSilent, isForceRunAfter),
        catch: (cause) =>
          new ElectronUpdaterQuitAndInstallError({
            channel,
            isSilent,
            isForceRunAfter,
            cause,
          }),
      });
    });
  }),
  on: Effect.fn("ElectronUpdater.on")(function (eventName, listener) {
    const eventTarget = autoUpdater as unknown as {
      on: (eventName: string, listener: (...args: Array<unknown>) => void) => void;
      removeListener: (eventName: string, listener: (...args: Array<unknown>) => void) => void;
    };
    const untypedListener = listener as unknown as (...args: Array<unknown>) => void;
    return Effect.acquireRelease(
      Effect.sync(() => {
        eventTarget.on(eventName, untypedListener);
      }),
      () =>
        Effect.sync(() => {
          eventTarget.removeListener(eventName, untypedListener);
        }),
    ).pipe(Effect.asVoid);
  }),
});

```

## layer (ElectronUpdater.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/electron/ElectronUpdater.ts:207–207](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/electron/ElectronUpdater.ts#L207-L207) · SHA-256 `7b6bd747a901849574ea7054f8bd423a377d56df6e25227dc587ee62c44bf2dc`

```typescript
export const layer = Layer.succeed(ElectronUpdater, make);
```

## ClerkPublishableKeyPrefix (relayAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayAuth.ts:3–4](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayAuth.ts#L3-L4) · SHA-256 `0f60cd1909214a03067d64425b0775d39fa68a102f7c1554d3fd907c67876d0c`

```typescript
const ClerkPublishableKeyPrefix = Schema.Literals(["pk_test", "pk_live", "unknown"]);

```

## ClerkPublishableKeyDecodeError (relayAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayAuth.ts:5–16](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayAuth.ts#L5-L16) · SHA-256 `bbe87ed155704ba0b2e6f75957768facf0576eeca20d49d0a73fdf63d05802f2`

```typescript
export class ClerkPublishableKeyDecodeError extends Schema.TaggedError<ClerkPublishableKeyDecodeError>()(
  "ClerkPublishableKeyDecodeError",
  {
    keyPrefix: ClerkPublishableKeyPrefix,
    cause: Schema.Defect(),
  },
) {
  override get message(): string {
    return `Failed to decode Clerk publishable key (${this.keyPrefix}).`;
  }
}

```

## ClerkPublishableKeyFrontendApiError (relayAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayAuth.ts:17–30](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayAuth.ts#L17-L30) · SHA-256 `f9acb2350ae6f175b8497c639b2b26d43b7469a42800f6b85015d7b4dfc1e9b0`

```typescript
export class ClerkPublishableKeyFrontendApiError extends Schema.TaggedError<ClerkPublishableKeyFrontendApiError>()(
  "ClerkPublishableKeyFrontendApiError",
  {
    keyPrefix: ClerkPublishableKeyPrefix,
    frontendApi: Schema.String,
    reason: Schema.Literals(["empty", "contains-path", "invalid-url"]),
    cause: Schema.optional(Schema.Defect()),
  },
) {
  override get message(): string {
    return `Invalid Clerk frontend API decoded from publishable key (${this.keyPrefix}; ${this.reason}).`;
  }
}

```

## parseClerkFrontendApi (relayAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayAuth.ts:31–75](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayAuth.ts#L31-L75) · SHA-256 `d2547f5857e9f7c635664993882c64912c3a43b16adc4ecd7d03e7f25fd5d30e`

```typescript
function parseClerkFrontendApi(publishableKey: string): {
  readonly hostname: string;
  readonly url: string;
} {
  const keyPrefix = publishableKey.startsWith("pk_test_")
    ? "pk_test"
    : publishableKey.startsWith("pk_live_")
      ? "pk_live"
      : "unknown";
  const encodedFrontendApi = publishableKey.split("_").slice(2).join("_");
  let frontendApi: string;
  try {
    frontendApi = globalThis.atob(encodedFrontendApi).replace(/\$$/u, "");
  } catch (cause) {
    throw new ClerkPublishableKeyDecodeError({ keyPrefix, cause });
  }

  if (frontendApi.length === 0) {
    throw new ClerkPublishableKeyFrontendApiError({
      keyPrefix,
      frontendApi,
      reason: "empty",
    });
  }
  if (frontendApi.includes("/")) {
    throw new ClerkPublishableKeyFrontendApiError({
      keyPrefix,
      frontendApi,
      reason: "contains-path",
    });
  }

  const url = `https://${frontendApi}`;
  try {
    return { hostname: new URL(url).hostname, url };
  } catch (cause) {
    throw new ClerkPublishableKeyFrontendApiError({
      keyPrefix,
      frontendApi,
      reason: "invalid-url",
      cause,
    });
  }
}

```

## clerkFrontendApiUrlFromPublishableKey (relayAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayAuth.ts:76–79](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayAuth.ts#L76-L79) · SHA-256 `a7999712b5327f91558ec8b6bb920ae510845a666183a219cf4cb0ba5e58a8e1`

```typescript
export function clerkFrontendApiUrlFromPublishableKey(publishableKey: string): string {
  return parseClerkFrontendApi(publishableKey).url;
}

```

## clerkFrontendApiHostnameFromPublishableKey (relayAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayAuth.ts:80–83](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayAuth.ts#L80-L83) · SHA-256 `8500495f3463e687a38799b2aee86e8ad80a1fc5feb5ffc1adcc6ea0599709cf`

```typescript
export function clerkFrontendApiHostnameFromPublishableKey(publishableKey: string): string {
  return parseClerkFrontendApi(publishableKey).hostname;
}

```

## relayClerkTokenOptions (relayAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayAuth.ts:84–89](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayAuth.ts#L84-L89) · SHA-256 `ab11172171a23c1eca727f1f9aedd6211ea61207000cf9a6597fbbb338d32878`

```typescript
export function relayClerkTokenOptions(template: string) {
  return {
    template,
    skipCache: true,
  } as const;
}
```

## normalizeSecureRelayUrl (relayUrl.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayUrl.ts:1–19](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayUrl.ts#L1-L19) · SHA-256 `563ef03ff946f25d804bf62799a7b6ca3016c1db8ef28c67bc1e10a3deef20ba`

```typescript
export function normalizeSecureRelayUrl(value: string): string | null {
  try {
    const url = new URL(value.trim());
    if (
      url.protocol !== "https:" ||
      url.username.length > 0 ||
      url.password.length > 0 ||
      url.search.length > 0 ||
      url.hash.length > 0 ||
      !/^\/+$/u.test(url.pathname)
    ) {
      return null;
    }
    return url.origin;
  } catch {
    return null;
  }
}

```

## isSecureRelayUrl (relayUrl.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayUrl.ts:20–22](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayUrl.ts#L20-L22) · SHA-256 `70c2ca5275b6d9e9b8e72b32c71b39406d9b2e443b927400794e0030ade3621a`

```typescript
export function isSecureRelayUrl(value: string): boolean {
  return normalizeSecureRelayUrl(value) !== null;
}
```

## CLOUDFLARED_VERSION (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:31–32](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L31-L32) · SHA-256 `f17c123fe7a266db4eb142dbca0d6f5b01a6ff16eba89248fe03a0f61c64afae`

```typescript
export const CLOUDFLARED_VERSION = "2026.10.4";
// Minimum for --output support and the eMudhra fix, which 2026.10.2 macOS builds lack.
```

## CLOUDFLARED_MIN_VERSION (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:33–33](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L33-L33) · SHA-256 `40273c26b341e7e217b2c5d3229789ffd0ed87591ba24829fde536dbc6951c4f`

```typescript
export const CLOUDFLARED_MIN_VERSION = "2026.10.3";
```

## CLOUDFLARED_PATH_ENV_NAME (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:34–35](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L34-L35) · SHA-256 `a24014343900a19680ee3cdceb4469323c94614149c584eced333688a859a8b4`

```typescript
const CLOUDFLARED_PATH_ENV_NAME = "T3CODE_CLOUDFLARED_PATH";

```

## CLOUDFLARED_DOWNLOAD_TIMEOUT (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:36–37](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L36-L37) · SHA-256 `3480bffe1d4b7286e691aa9db96c89138173531e2c0455f822535714d085fd4f`

```typescript
const CLOUDFLARED_DOWNLOAD_TIMEOUT = "10 minutes";

```

## RelayClientExecutableSource (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:38–39](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L38-L39) · SHA-256 `75dd7e867ec1ebc45792cd98289eef6a9f9c0dffaffae3e7876b793313cee285`

```typescript
export type RelayClientExecutableSource = "override" | "managed" | "path";

```

## RelayClientStatus (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:40–57](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L40-L57) · SHA-256 `df9067c2da2740501b84d6bf7cd324df16c0cff96918f182397587855d168f09`

```typescript
export type RelayClientStatus =
  | {
      readonly status: "available";
      readonly executablePath: string;
      readonly source: RelayClientExecutableSource;
      readonly version: string;
    }
  | {
      readonly status: "missing";
      readonly version: string;
    }
  | {
      readonly status: "unsupported";
      readonly platform: NodeJS.Platform;
      readonly arch: string;
      readonly version: string;
    };

```

## AvailableRelayClient (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:58–59](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L58-L59) · SHA-256 `643be81c4f58ca21b89c8476a6a2d8ec8bd6a83633b5b758c5432e840d49a065`

```typescript
export type AvailableRelayClient = Extract<RelayClientStatus, { readonly status: "available" }>;

```

## RelayClientLockRemoveError (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:60–68](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L60-L68) · SHA-256 `a7d4d33f53d88957b2a61c05c51c6222df734e459502b50739459733a4120a48`

```typescript
class RelayClientLockRemoveError extends Schema.TaggedError<RelayClientLockRemoveError>()(
  "RelayClientLockRemoveError",
  { lockPath: Schema.String, cause: Schema.Defect() },
) {
  override get message(): string {
    return `Could not remove the relay client lock ${this.lockPath}.`;
  }
}

```

## RelayClientInstallError (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:69–86](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L69-L86) · SHA-256 `4548e3bd2a66f5e0742e8f473803366a52367a88535afb03fb5eb88b60ca47c9`

```typescript
export class RelayClientInstallError extends Schema.TaggedError<RelayClientInstallError>()(
  "RelayClientInstallError",
  {
    reason: Schema.Literals([
      "download_failed",
      "invalid_checksum",
      "install_locked",
      "managed_by_policy",
      "override_missing",
      "unsupported_platform",
      "validation_failed",
      "write_failed",
    ]),
    message: Schema.String,
    cause: Schema.optional(Schema.Defect()),
  },
) {}

```

## isRelayClientInstallError (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:87–88](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L87-L88) · SHA-256 `9ea5ba9b3c01004ded923bc67e61705cb74e2df34695d29bca0e968f0a9a3811`

```typescript
const isRelayClientInstallError = Schema.is(RelayClientInstallError);

```

## CloudflaredCommandError (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:89–96](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L89-L96) · SHA-256 `eadb3dfb10aa4facfb9389b6ad18ccc394d16684df331c09d4897999987ce787`

```typescript
class CloudflaredCommandError extends Schema.TaggedError<CloudflaredCommandError>()(
  "CloudflaredCommandError",
  {
    command: Schema.String,
    exitCode: Schema.Number,
  },
) {}

```

## CloudflaredReleaseAsset (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:97–102](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L97-L102) · SHA-256 `f7f872dc178cf43d419eba269741bde25264ab3ef8e6a79c9851dcb3b306681a`

```typescript
export interface CloudflaredReleaseAsset {
  readonly url: string;
  readonly sha256: string;
  readonly archive: "binary" | "tgz";
}

```

## CLOUDFLARED_RELEASE_ASSETS (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:103–138](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L103-L138) · SHA-256 `e9795c58a98bde8f3ca4de39854ec6ca8a12d5375ac60ea0f125032ad4eb1a24`

```typescript
const CLOUDFLARED_RELEASE_ASSETS: Readonly<
  Partial<Record<`${NodeJS.Platform}-${string}`, CloudflaredReleaseAsset>>
> = {
  "darwin-arm64": {
    url: "https://github.com/cloudflare/cloudflared/releases/download/2026.10.4/cloudflared-darwin-arm64.tgz",
    sha256: "68b6bc4080ac1330234db2a9002d07f98b000537a1bd531a687b660d4160fa7f",
    archive: "tgz",
  },
  "darwin-x64": {
    url: "https://github.com/cloudflare/cloudflared/releases/download/2026.10.4/cloudflared-darwin-amd64.tgz",
    sha256: "f11fbef4207d715892331917dafd437f032cf4b7137ed64dea3008338c1c613d",
    archive: "tgz",
  },
  "linux-arm64": {
    url: "https://github.com/cloudflare/cloudflared/releases/download/2026.10.4/cloudflared-linux-arm64",
    sha256: "2b7203b4fb0ba28a0c1e12f8855ce2c25f76d266a8d5edafac5540b6812acff6",
    archive: "binary",
  },
  "linux-x64": {
    url: "https://github.com/cloudflare/cloudflared/releases/download/2026.10.4/cloudflared-linux-amd64",
    sha256: "ae5e8add7884b0531d66bbca4570d1de491ff6da51e4ebe7eb160cdf241d9e42",
    archive: "binary",
  },
  "win32-x64": {
    url: "https://github.com/cloudflare/cloudflared/releases/download/2026.10.4/cloudflared-windows-amd64.exe",
    sha256: "411b16d40c8d872243efeb52c550053d00af0a8a97fbb32e730fb8aba429eaa8",
    archive: "binary",
  },
  // Cloudflare publishes no Windows ARM64 build; Windows 11 on ARM runs x64 under emulation.
  "win32-arm64": {
    url: "https://github.com/cloudflare/cloudflared/releases/download/2026.10.4/cloudflared-windows-amd64.exe",
    sha256: "411b16d40c8d872243efeb52c550053d00af0a8a97fbb32e730fb8aba429eaa8",
    archive: "binary",
  },
};

```

## INSTALL_LOCK_RETRY_COUNT (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:139–139](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L139-L139) · SHA-256 `ce98a9cf93a1b64fdaeff6b6238be1b89923332e51ab0b8d4764ce988f2e6893`

```typescript
const INSTALL_LOCK_RETRY_COUNT = 100;
```

## INSTALL_LOCK_RETRY_DELAY (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:140–141](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L140-L141) · SHA-256 `5a43cb35fb6921efa7e693d3ed01320da80523fe27d8733c03915c6b68b934be`

```typescript
const INSTALL_LOCK_RETRY_DELAY = "100 millis";
// Legacy locks have no owner; allow both ten-minute download stages and the install tail.
```

## INSTALL_LOCK_LEGACY_STALE_MS (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:142–142](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L142-L142) · SHA-256 `2806cc6ab882213e27fcfc9ecded8cb5695d520861e96c58c8f3906fb7645f6e`

```typescript
const INSTALL_LOCK_LEGACY_STALE_MS = 30 * 60 * 1_000;
```

## VERSION_PROBE_TIMEOUT (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:143–144](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L143-L144) · SHA-256 `b7819b4e21ef9e7b35b37c4dd8b11b92a4c00ae3ece1ddde9cb0a6ce5ef1563b`

```typescript
const VERSION_PROBE_TIMEOUT = "10 seconds";
// Antivirus scans can hold the first launch of a freshly downloaded binary for 20-30 s.
```

## INSTALL_VALIDATION_TIMEOUT (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:145–146](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L145-L146) · SHA-256 `3628b821ef413dc937518768cf195bf7f7f3ee4d3f3b4833187187c1db1923e8`

```typescript
const INSTALL_VALIDATION_TIMEOUT = "2 minutes";

```

## ACTIVATE_RETRY_COUNT (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:147–147](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L147-L147) · SHA-256 `ccd7991b60244494abba22d72ff0cb6e406a26c2345a7357ac68aed869726f21`

```typescript
const ACTIVATE_RETRY_COUNT = 40;
```

## ACTIVATE_RETRY_DELAY (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:148–149](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L148-L149) · SHA-256 `8935d1b10562a4815551785fa669c2e0912c4f98dbefd73851e9322532ff86cf`

```typescript
const ACTIVATE_RETRY_DELAY = "250 millis";

```

## trimmedString (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:150–160](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L150-L160) · SHA-256 `b738f795c61715f0888dfceae522d135545fcf4e21e9b87c30bbb30bbf6350ab`

```typescript
const trimmedString = (name: string) =>
  Config.String(name).pipe(
    Config.option,
    Config.map(
      Option.flatMap((value) => {
        const trimmed = value.trim();
        return trimmed.length > 0 ? Option.some(trimmed) : Option.none();
      }),
    ),
  );

```

## CloudflaredConfig (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:161–164](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L161-L164) · SHA-256 `754787d2723e159f0358351f3a252e6131e56f152072de777def750d9feb9346`

```typescript
const CloudflaredConfig = Config.all({
  executableOverride: trimmedString(CLOUDFLARED_PATH_ENV_NAME),
});

```

## CloudflaredRelayClientOptions (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:165–169](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L165-L169) · SHA-256 `25ff2c70bdb7daaba387dd89d9012dab59c56fa3fab6058cd1885a514977fd7d`

```typescript
export interface CloudflaredRelayClientOptions {
  readonly baseDir: string;
  readonly releaseAsset?: CloudflaredReleaseAsset;
}

```

## RelayClientShape (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:170–179](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L170-L179) · SHA-256 `7ca48c342b428dcb23b5ef48c8fa4499287a812897db0fb22a00f6523f53ca2b`

```typescript
export interface RelayClientShape {
  readonly resolve: Effect.Effect<RelayClientStatus>;
  readonly install: Effect.Effect<AvailableRelayClient, RelayClientInstallError>;
  readonly installWithProgress: (
    report: (event: RelayClientInstallProgressEvent) => Effect.Effect<void>,
  ) => Effect.Effect<AvailableRelayClient, RelayClientInstallError>;
  /** Removes managed releases older than the pin, except the newest one. Call once the pin has connected. */
  readonly pruneManagedVersions: Effect.Effect<void>;
}

```

## isPinnedManagedRelayClient (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:180–183](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L180-L183) · SHA-256 `f621f86b4c14772949112f1dcf9a55486e65588d7f6af7095af48b0473949517`

```typescript
export function isPinnedManagedRelayClient(client: AvailableRelayClient): boolean {
  return client.source === "managed" && client.version === CLOUDFLARED_VERSION;
}

```

## RelayClient (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:184–187](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L184-L187) · SHA-256 `0d7dd6fd31573a981579f6b9c97f608828b84d1119761a2169d131a70f677679`

```typescript
export class RelayClient extends Context.Service<RelayClient, RelayClientShape>()(
  "@t3tools/shared/relayClient",
) {}

```

## executableFileName (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:188–191](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L188-L191) · SHA-256 `842707e1be8bd832d9569a78c3383de5ff3030b1736f61f4c2b1789b163216cc`

```typescript
function executableFileName(platform: NodeJS.Platform): string {
  return platform === "win32" ? "cloudflared.exe" : "cloudflared";
}

```

## resolveReleaseAsset (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:192–198](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L192-L198) · SHA-256 `d4a3d035842317b62c36f01b3592fcaa054203b2c930bb4c98e9f0b859f09d6e`

```typescript
function resolveReleaseAsset(
  platform: NodeJS.Platform,
  arch: string,
): CloudflaredReleaseAsset | null {
  return CLOUDFLARED_RELEASE_ASSETS[`${platform}-${arch}`] ?? null;
}

```

## VERSION_PATTERN (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:199–200](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L199-L200) · SHA-256 `4e9fbeae080ac0a2a0a77ca532b48803b037403e995e870a1f48f6534936d7ce`

```typescript
const VERSION_PATTERN = /\b(\d{4})\.(\d{1,2})\.(\d+)\b/u;

```

## parseVersion (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:201–205](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L201-L205) · SHA-256 `130ae6bf659990d44a2bd28a1fa345eae33387f9c4729cd9589d55d52871caf5`

```typescript
function parseVersion(value: string): readonly [number, number, number] | null {
  const match = VERSION_PATTERN.exec(value);
  return match ? [Number(match[1]), Number(match[2]), Number(match[3])] : null;
}

```

## compareCloudflaredVersions (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:206–211](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L206-L211) · SHA-256 `2da2906fe17907c481e70099acc9f9a4fba3cb3f6de1c78cfb84caaba40af75c`

```typescript
export function compareCloudflaredVersions(left: string, right: string): number {
  const a = parseVersion(left) ?? [0, 0, 0];
  const b = parseVersion(right) ?? [0, 0, 0];
  return a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
}

```

## parseCloudflaredVersionOutput (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:212–216](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L212-L216) · SHA-256 `016c58d1da5ced5155d2afc6276847ce3869887fb94f115857dccdc0eb9054e1`

```typescript
export function parseCloudflaredVersionOutput(output: string): string | null {
  const version = parseVersion(output);
  return version ? version.join(".") : null;
}

```

## VersionProbeKey (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:217–222](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L217-L222) · SHA-256 `90861a7b9f1d555cbff14ad30f28885c7dfe2ac1c6b83106273ce30c68995d3c`

```typescript
class VersionProbeKey extends Data.Class<{
  readonly executablePath: string;
  readonly size: number;
  readonly mtimeMillis: number;
}> {}

```

## isLockContention (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:223–232](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L223-L232) · SHA-256 `bd0e9368d471e70c52afe644c994a0d0b78955cd0883de1d6ea4ae317fdb2164`

```typescript
function isLockContention(error: PlatformError.PlatformError): boolean {
  const code = (error.reason.cause as NodeJS.ErrnoException | undefined)?.code;
  return (
    error.reason._tag === "AlreadyExists" ||
    error.reason._tag === "BadResource" ||
    code === "ENOTEMPTY" ||
    isWindowsRenameLock(error)
  );
}

```

## parseLockOwnerPid (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:233–239](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L233-L239) · SHA-256 `8cc4a5365fb5553f5864dbab56418f65c711b0dc829ae7847d96705d8cb79bb2`

```typescript
function parseLockOwnerPid(owner: string): number | null {
  const separator = owner.indexOf("-");
  if (separator <= 0) return null;
  const pid = Number(owner.slice(0, separator));
  return Number.isSafeInteger(pid) && pid > 0 ? pid : null;
}

```

## processIsAlive (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:240–248](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L240-L248) · SHA-256 `39b56735b938b67fa132c369437d5fed4ed073f9b670f352577a884657f7565d`

```typescript
function processIsAlive(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return (error as { readonly code?: unknown }).code !== "ESRCH";
  }
}

```

## wrapInstallFailure (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:249–267](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L249-L267) · SHA-256 `163af26debcf1ed670dd90791f3505f2c1c48a551dfcea7f0e05a20293a08301`

```typescript
const wrapInstallFailure =
  (
    reason: RelayClientInstallError["reason"],
    message: string,
  ): (<E, R>(
    effect: Effect.Effect<void, E, R>,
  ) => Effect.Effect<void, RelayClientInstallError, R>) =>
  (effect) =>
    effect.pipe(
      Effect.mapError(
        (cause) =>
          new RelayClientInstallError({
            reason,
            message,
            cause,
          }),
      ),
    );

```

## makeCloudflaredRelayClient (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:268–724](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L268-L724) · SHA-256 `8dcd330d1c6b66c43fc562e3dc84eb8281920527fc66f5b029405a5a2aae0f3f`

```typescript
export const makeCloudflaredRelayClient = Effect.fn("cloudflared.make")(function* (
  options: CloudflaredRelayClientOptions,
): Effect.fn.Return<
  RelayClientShape,
  never,
  | ChildProcessSpawner.ChildProcessSpawner
  | SecureRandom.SecureRandom
  | Digest.Digest
  | FileSystem.FileSystem
  | HttpClient.HttpClient
  | Path.Path
> {
  const random = yield* SecureRandom.SecureRandom;
  const digest = yield* Digest.Digest;
  const fileSystem = yield* FileSystem.FileSystem;
  const httpClient = yield* HttpClient.HttpClient;
  const path = yield* Path.Path;
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner;
  const installSemaphore = yield* Semaphore.make(1);
  const platform = yield* HostProcess.Platform;
  const arch = yield* HostProcess.Architecture;
  const releaseAsset = options.releaseAsset ?? resolveReleaseAsset(platform, arch);
  const loadCloudflaredConfig = Effect.suspend(() => CloudflaredConfig).pipe(Effect.orDie);
  const managedRoot = path.join(options.baseDir, "tools", "cloudflared");
  const managedPathFor = (version: string) =>
    path.join(managedRoot, version, `${platform}-${arch}`, executableFileName(platform));
  const managedPath = managedPathFor(CLOUDFLARED_VERSION);

  const isExecutableFile = Effect.fn("cloudflared.isExecutableFile")(function* (
    executablePath: string,
  ) {
    const info = yield* fileSystem.stat(executablePath).pipe(Effect.option);
    if (Option.isNone(info) || info.value.type !== "File") return false;
    return platform === "win32" || (info.value.mode & 0o111) !== 0;
  });

  const runVersionProbe = Effect.fn("cloudflared.runVersionProbe")(function* (
    executablePath: string,
    timeout: Duration.Input,
  ) {
    return yield* spawner
      .string(ChildProcess.make(executablePath, ["version"], { stdin: "ignore", stderr: "ignore" }))
      .pipe(
        Effect.map(parseCloudflaredVersionOutput),
        Effect.timeoutOption(timeout),
        Effect.map(Option.getOrNull),
        Effect.orElseSucceed(() => null),
      );
  });

  // Cache successful version probes per file revision; do not let transient failures hide valid binaries.
  const versionCache = yield* Cache.makeWith(
    (key: VersionProbeKey) => runVersionProbe(key.executablePath, VERSION_PROBE_TIMEOUT),
    {
      capacity: 16,
      timeToLive: (exit) =>
        Exit.isSuccess(exit) && exit.value !== null ? Duration.infinity : Duration.zero,
    },
  );
  const probeVersion = Effect.fn("cloudflared.probeVersion")(function* (executablePath: string) {
    const info = yield* fileSystem.stat(executablePath).pipe(Effect.option);
    if (Option.isNone(info) || info.value.type !== "File") return null;
    if (platform !== "win32" && (info.value.mode & 0o111) === 0) return null;
    return yield* Cache.get(
      versionCache,
      new VersionProbeKey({
        executablePath,
        size: Number(info.value.size),
        mtimeMillis: Option.getOrUndefined(info.value.mtime)?.getTime() ?? 0,
      }),
    );
  });

  const compatibleCandidate = Effect.fn("cloudflared.compatibleCandidate")(function* (
    executablePath: string,
    source: RelayClientExecutableSource,
    expectedVersion?: string,
  ) {
    const version = yield* probeVersion(executablePath);
    if (version === null || compareCloudflaredVersions(version, CLOUDFLARED_MIN_VERSION) < 0) {
      return null;
    }
    if (expectedVersion !== undefined && version !== expectedVersion) {
      yield* Effect.logWarning("Ignoring a managed relay client that reports another version", {
        executablePath,
        expectedVersion,
        version,
      });
      return null;
    }
    return { status: "available", executablePath, source, version } satisfies AvailableRelayClient;
  });

  // Newer managed folders may belong to another server; never use or prune them.
  const olderManagedVersions = Effect.gen(function* () {
    const entries = yield* fileSystem
      .readDirectory(managedRoot)
      .pipe(Effect.orElseSucceed(() => []));
    return entries
      .filter(
        (entry) =>
          parseVersion(entry) !== null &&
          compareCloudflaredVersions(entry, CLOUDFLARED_VERSION) < 0,
      )
      .sort((left, right) => compareCloudflaredVersions(right, left));
  });

  const resolvePathExecutable = Effect.gen(function* () {
    // Read hydrated PATH directly; ConfigProvider may have cached it before fixPath.
    const rawPathValue = (yield* HostProcess.Environment).PATH;
    // POSIX keeps the raw value, so trimming never turns " :/bin" into an empty entry.
    const pathValue = platform === "win32" ? rawPathValue?.trim() : rawPathValue;
    if (!pathValue) return null;
    const delimiter = platform === "win32" ? ";" : ":";
    const cwd = yield* HostProcess.WorkingDirectory;
    for (const directory of pathValue.split(delimiter)) {
      // POSIX shells search the working directory for an empty entry. Resolve it now: the
      // connector may be launched from elsewhere.
      const workingDirectoryEntry = directory === "" && platform !== "win32";
      const trimmed = directory.trim().replace(/^"|"$/gu, "");
      if (trimmed.length === 0 && !workingDirectoryEntry) continue;
      const candidate = workingDirectoryEntry
        ? path.resolve(cwd, executableFileName(platform))
        : path.join(trimmed, executableFileName(platform));
      if (!(yield* isExecutableFile(candidate))) continue;
      const available = yield* compatibleCandidate(candidate, "path");
      if (available) return available;
      yield* Effect.logWarning("Skipping an incompatible relay client on PATH", {
        executablePath: candidate,
        minimumVersion: CLOUDFLARED_MIN_VERSION,
      });
    }
    return null;
  });

  const missingStatus: RelayClientStatus = { status: "missing", version: CLOUDFLARED_VERSION };
  const unsupportedStatus: RelayClientStatus = {
    status: "unsupported",
    platform,
    arch,
    version: CLOUDFLARED_VERSION,
  };
  const resolve: RelayClientShape["resolve"] = Effect.gen(function* () {
    const config = yield* loadCloudflaredConfig;
    if (Option.isSome(config.executableOverride)) {
      const override = yield* compatibleCandidate(config.executableOverride.value, "override");
      if (override) return override;
      yield* Effect.logWarning(
        `${CLOUDFLARED_PATH_ENV_NAME} must point to cloudflared ${CLOUDFLARED_MIN_VERSION} or newer`,
        { executablePath: config.executableOverride.value },
      );
      return missingStatus;
    }
    const pinned = yield* compatibleCandidate(managedPath, "managed");
    if (pinned) return pinned;
    for (const version of yield* olderManagedVersions) {
      const older = yield* compatibleCandidate(managedPathFor(version), "managed");
      if (older) return older;
    }
    const pathExecutable = yield* resolvePathExecutable;
    if (pathExecutable) return pathExecutable;
    return releaseAsset ? missingStatus : unsupportedStatus;
  }).pipe(Effect.withSpan("cloudflared.resolve"));

  const pruneManagedVersions: RelayClientShape["pruneManagedVersions"] = Effect.gen(function* () {
    // Retain the newest older release for rollback or older servers that cannot redownload it.
    for (const version of (yield* olderManagedVersions).slice(1)) {
      // Windows cannot delete another server's running connector; retry next prune.
      yield* fileSystem.remove(path.join(managedRoot, version), { recursive: true }).pipe(
        Effect.tap(() => Effect.logInfo("Removed an older managed relay client", { version })),
        Effect.catch((cause) =>
          Effect.logDebug("Could not remove an older managed relay client", { version, cause }),
        ),
      );
    }
  }).pipe(Effect.withSpan("cloudflared.pruneManagedVersions"));

  // Node can finish an in-flight rename after interruption. Wait for each attempt before
  // releasing the install scope, while keeping Windows retry delays interruptible.
  const renameWhenUnlocked = (from: string, to: string) =>
    fileSystem.rename(from, to).pipe(
      Effect.uninterruptible,
      Effect.retry({
        times: ACTIVATE_RETRY_COUNT,
        schedule: Schedule.spaced(ACTIVATE_RETRY_DELAY),
        while: (error) => platform === "win32" && isWindowsRenameLock(error),
      }),
    );

  const runCommand = Effect.fn("cloudflared.runCommand")(function* (
    command: string,
    args: ReadonlyArray<string>,
  ) {
    const child = yield* spawner.spawn(
      ChildProcess.make(command, args, {
        shell: false,
        stdout: "ignore",
        stderr: "ignore",
      }),
    );
    const exitCode = Number(yield* child.exitCode);
    if (exitCode !== 0) {
      return yield* new CloudflaredCommandError({ command, exitCode });
    }
  });

  const downloadAsset = Effect.fn("cloudflared.downloadAsset")(function* (
    asset: CloudflaredReleaseAsset,
    report: (stage: RelayClientInstallProgressStage) => Effect.Effect<void>,
  ) {
    yield* report("downloading");
    const response = yield* httpClient.execute(HttpClientRequest.get(asset.url)).pipe(
      Effect.timeout(CLOUDFLARED_DOWNLOAD_TIMEOUT),
      Effect.flatMap(HttpClientResponse.filterStatusOk),
      Effect.mapError(
        (cause) =>
          new RelayClientInstallError({
            reason: "download_failed",
            message: "Could not download the relay client.",
            cause,
          }),
      ),
    );
    const bytes = new Uint8Array(
      yield* response.arrayBuffer.pipe(
        Effect.timeout(CLOUDFLARED_DOWNLOAD_TIMEOUT),
        Effect.mapError(
          (cause) =>
            new RelayClientInstallError({
              reason: "download_failed",
              message: "Could not read the downloaded relay client binary.",
              cause,
            }),
        ),
      ),
    );
    yield* report("verifying");
    const checksum = yield* digest.digest(Digest.sha256, bytes).pipe(
      Effect.mapError(
        (cause) =>
          new RelayClientInstallError({
            reason: "validation_failed",
            message: "Could not verify the downloaded relay client checksum.",
            cause,
          }),
      ),
    );
    if (Hex.encode(checksum) !== asset.sha256) {
      return yield* new RelayClientInstallError({
        reason: "invalid_checksum",
        message: "Downloaded relay client checksum did not match the pinned release.",
      });
    }
    return bytes;
  });

  const removeEmptyLock = (lockPath: string) =>
    Effect.tryPromise({
      try: () => NodeFSP.rmdir(lockPath),
      catch: (cause) => new RelayClientLockRemoveError({ lockPath, cause }),
    }).pipe(Effect.ignore);

  const releaseOwnedLock = Effect.fn("cloudflared.releaseOwnedLock")(function* (
    lockPath: string,
    owner: string,
  ) {
    yield* fileSystem.remove(path.join(lockPath, owner), { force: true }).pipe(Effect.ignore);
    // A replacement contains a different owner entry, so rmdir cannot remove it.
    yield* removeEmptyLock(lockPath);
  });

  const acquireInstallLock = Effect.fn("cloudflared.acquireInstallLock")(function* (
    lockPath: string,
  ) {
    const owner = `${process.pid}-${yield* random.uuidV4()}`;
    const candidate = yield* Effect.acquireRelease(
      fileSystem.makeTempDirectory({ directory: path.dirname(lockPath), prefix: ".lock-" }),
      (directory) =>
        fileSystem.remove(directory, { recursive: true, force: true }).pipe(Effect.ignore),
    );
    yield* fileSystem.writeFileString(path.join(candidate, owner), "");
    for (let attempt = 0; attempt < INSTALL_LOCK_RETRY_COUNT; attempt += 1) {
      const acquired = yield* Effect.acquireRelease(
        // Publish a populated directory atomically, with no ownerless acquisition window.
        fileSystem.rename(candidate, lockPath),
        () => releaseOwnedLock(lockPath, owner),
      ).pipe(
        Effect.as(true),
        Effect.catchIf(isLockContention, () => Effect.succeed(false)),
      );
      if (acquired) return;

      const lockInfo = yield* fileSystem.stat(lockPath).pipe(Effect.option);
      if (Option.isNone(lockInfo)) continue;
      if (lockInfo.value.type === "Directory") {
        const owners = yield* fileSystem
          .readDirectory(lockPath)
          .pipe(Effect.orElseSucceed(() => []));
        let recovered = owners.length === 0;
        for (const entry of owners) {
          const pid = parseLockOwnerPid(entry);
          if (pid !== null && !processIsAlive(pid)) {
            yield* releaseOwnedLock(lockPath, entry);
            recovered = true;
          }
        }
        if (recovered) {
          yield* removeEmptyLock(lockPath);
          continue;
        }
      } else {
        const now = yield* Clock.currentTimeMillis;
        const mtime = lockInfo.value.mtime;
        if (Option.isSome(mtime) && now - mtime.value.getTime() > INSTALL_LOCK_LEGACY_STALE_MS) {
          // Nonrecursive removal also refuses a populated directory that replaced this file.
          yield* fileSystem.remove(lockPath, { force: true }).pipe(Effect.ignore);
          continue;
        }
      }
      yield* Effect.sleep(INSTALL_LOCK_RETRY_DELAY);
    }
    return yield* new RelayClientInstallError({
      reason: "install_locked",
      message: "Another relay client installation is still in progress.",
    });
  });

  const installUnlocked = Effect.fn("cloudflared.installUnlocked")(function* (
    report: (stage: RelayClientInstallProgressStage) => Effect.Effect<void>,
  ) {
    yield* report("checking");
    const config = yield* loadCloudflaredConfig;
    if (Option.isSome(config.executableOverride)) {
      const override = yield* compatibleCandidate(config.executableOverride.value, "override");
      if (override) return override;
      return yield* new RelayClientInstallError({
        reason: "override_missing",
        message: `${CLOUDFLARED_PATH_ENV_NAME} must point to cloudflared ${CLOUDFLARED_MIN_VERSION} or newer.`,
      });
    }
    const existing = yield* compatibleCandidate(managedPath, "managed", CLOUDFLARED_VERSION);
    if (existing) return existing;
    if (!releaseAsset) {
      return yield* new RelayClientInstallError({
        reason: "unsupported_platform",
        message: `T3 Code does not provide a managed relay client binary for ${platform}-${arch}.`,
      });
    }

    const managedDirectory = path.dirname(managedPath);
    const lockPath = `${managedPath}.lock`;
    yield* fileSystem
      .makeDirectory(managedDirectory, { recursive: true })
      .pipe(
        wrapInstallFailure("write_failed", "Could not create the relay client tool directory."),
      );
    yield* report("waiting_for_lock");
    yield* acquireInstallLock(lockPath).pipe(
      Effect.catchTags({
        PlatformError: (cause) =>
          Effect.fail(
            new RelayClientInstallError({
              reason: "write_failed",
              message: "Could not acquire the relay client installation lock.",
              cause,
            }),
          ),
      }),
    );
    return yield* Effect.gen(function* () {
      const afterLock = yield* compatibleCandidate(managedPath, "managed", CLOUDFLARED_VERSION);
      if (afterLock) return afterLock;

      const tempDirectory = yield* fileSystem.makeTempDirectoryScoped({
        directory: managedDirectory,
        prefix: ".install-",
      });
      const archivePath = path.join(
        tempDirectory,
        releaseAsset.archive === "tgz" ? "cloudflared.tgz" : executableFileName(platform),
      );
      const download = yield* downloadAsset(releaseAsset, report);
      yield* report("installing");
      yield* fileSystem
        .writeFile(archivePath, download)
        .pipe(wrapInstallFailure("write_failed", "Could not write the relay client download."));

      const executablePath = path.join(tempDirectory, executableFileName(platform));
      if (releaseAsset.archive === "tgz") {
        yield* runCommand("tar", ["-xzf", archivePath, "-C", tempDirectory]).pipe(
          wrapInstallFailure("write_failed", "Could not extract the relay client."),
        );
      }
      if (platform !== "win32") {
        yield* fileSystem
          .chmod(executablePath, 0o755)
          .pipe(wrapInstallFailure("write_failed", "Could not make the relay client executable."));
      }
      yield* report("validating");
      // Verify the pin so mislabeled assets cannot cause repeated redownloads.
      const installedVersion = yield* runVersionProbe(executablePath, INSTALL_VALIDATION_TIMEOUT);
      if (installedVersion !== CLOUDFLARED_VERSION) {
        return yield* new RelayClientInstallError({
          reason: "validation_failed",
          message:
            installedVersion === null
              ? "The downloaded relay client binary did not run."
              : `The downloaded relay client reports version ${installedVersion}, not ${CLOUDFLARED_VERSION}.`,
        });
      }

      const stagedPath = `${managedPath}.${yield* random.uuidV4()}.tmp`;
      yield* report("activating");
      yield* Effect.addFinalizer(() =>
        fileSystem.remove(stagedPath, { force: true }).pipe(Effect.ignore),
      );
      yield* renameWhenUnlocked(executablePath, stagedPath).pipe(
        wrapInstallFailure("write_failed", "Could not stage the relay client."),
      );
      yield* renameWhenUnlocked(stagedPath, managedPath).pipe(
        wrapInstallFailure("write_failed", "Could not activate the relay client."),
      );
      return {
        status: "available",
        executablePath: managedPath,
        source: "managed",
        version: CLOUDFLARED_VERSION,
      } satisfies AvailableRelayClient;
    }).pipe(
      Effect.scoped,
      Effect.catchIf(
        (cause) => !isRelayClientInstallError(cause),
        (cause) =>
          Effect.fail(
            new RelayClientInstallError({
              reason: "write_failed",
              message: "Could not install the relay client.",
              cause,
            }),
          ),
      ),
    );
  });
  const installWithProgress: RelayClientShape["installWithProgress"] = (report) =>
    installSemaphore.withPermit(
      installUnlocked((stage) =>
        report({
          type: "progress",
          stage,
        }),
      ).pipe(Effect.scoped),
    );
  const install = installWithProgress(() => Effect.void);

  return RelayClient.of({ resolve, install, installWithProgress, pruneManagedVersions });
});

```

## layerCloudflared (relayClient.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayClient.ts:725–726](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayClient.ts#L725-L726) · SHA-256 `97a02baee8875ea947af6286f22dd4d57c093656837dc9f9fbc937682af42fc8`

```typescript
export const layerCloudflared = (options: CloudflaredRelayClientOptions) =>
  Layer.effect(RelayClient, makeCloudflaredRelayClient(options));
```

## RELAY_LINK_PROOF_TYP (relayJwt.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayJwt.ts:11–11](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayJwt.ts#L11-L11) · SHA-256 `958829ddde02c855ce23ef5e96b58f6ca53a3948fbee27f7369ddc5533cb0372`

```typescript
export const RELAY_LINK_PROOF_TYP = "t3-env-link+jwt";
```

## RELAY_MINT_REQUEST_TYP (relayJwt.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayJwt.ts:12–12](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayJwt.ts#L12-L12) · SHA-256 `5def41f9364be56d423338ed8f33824b31da8bca52d34eec715e1c44c954764e`

```typescript
export const RELAY_MINT_REQUEST_TYP = "t3-cloud-mint+jwt";
```

## RELAY_HEALTH_REQUEST_TYP (relayJwt.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayJwt.ts:13–13](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayJwt.ts#L13-L13) · SHA-256 `6b3b73034e3d8824826d7adb79b87ed7b2879c69ec54f56ccd8db0f7e15a45d5`

```typescript
export const RELAY_HEALTH_REQUEST_TYP = "t3-cloud-health+jwt";
```

## RELAY_MINT_RESPONSE_TYP (relayJwt.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayJwt.ts:14–14](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayJwt.ts#L14-L14) · SHA-256 `fc197fd46281dd0c481775262fe70c9a7c9d537a220d47e5712f1925dddf3cf3`

```typescript
export const RELAY_MINT_RESPONSE_TYP = "t3-env-mint+jwt";
```

## RELAY_HEALTH_RESPONSE_TYP (relayJwt.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayJwt.ts:15–15](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayJwt.ts#L15-L15) · SHA-256 `30ca182d90203a2a4b11806d1e9d3ef438298bda08fb3297c0dd304f85f7ebda`

```typescript
export const RELAY_HEALTH_RESPONSE_TYP = "t3-env-health+jwt";
```

## RELAY_ACTIVITY_PUBLISH_TYP (relayJwt.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayJwt.ts:16–16](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayJwt.ts#L16-L16) · SHA-256 `fd546822a53906d139c94e7197aec1cf8e24f60abf3855f8b1d4ecd2dfd611bf`

```typescript
export const RELAY_ACTIVITY_PUBLISH_TYP = "t3-env-activity+jwt";
```

## RELAY_MANAGED_TUNNEL_RECOVERY_TYP (relayJwt.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayJwt.ts:17–17](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayJwt.ts#L17-L17) · SHA-256 `b6b31210c9d0368933af776ece579095f7e4a1dd2fed956e1c93b65cedfe1775`

```typescript
export const RELAY_MANAGED_TUNNEL_RECOVERY_TYP = "t3-env-managed-tunnel-recovery+jwt";
```

## RELAY_HOOK_DELIVERY_TYP (relayJwt.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayJwt.ts:18–18](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayJwt.ts#L18-L18) · SHA-256 `e7043c7b19aa5423e8027e5022cd6324c303ac8bb4bc15a21032a7dda08fa297`

```typescript
export const RELAY_HOOK_DELIVERY_TYP = "t3-relay-hook-delivery+jwt";
```

## RELAY_HOOK_DELIVERY_HEADER (relayJwt.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayJwt.ts:19–20](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayJwt.ts#L19-L20) · SHA-256 `2b17a822cd4d7c399822453f476077e25bf2514ff0b55ef9dd92996597d1044c`

```typescript
export const RELAY_HOOK_DELIVERY_HEADER = "x-t3-relay-delivery";

```

## RelayJwtError (relayJwt.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayJwt.ts:21–44](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayJwt.ts#L21-L44) · SHA-256 `c0723b53980d99b028d394f7cea4f06f01293501fab8f09e74e53738a992a2fc`

```typescript
export class RelayJwtError extends Schema.TaggedError<RelayJwtError>()("RelayJwtError", {
  operation: Schema.Literals(["sign", "verify", "decode"]),
  typ: Schema.optional(Schema.String),
  issuer: Schema.optional(Schema.String),
  audience: Schema.optional(Schema.String),
  cause: Schema.Defect(),
}) {
  override get message(): string {
    return this.typ === undefined
      ? `Failed to ${this.operation} relay JWT.`
      : `Failed to ${this.operation} relay JWT of type "${this.typ}".`;
  }

  static diagnosticCode(error: RelayJwtError): string {
    if (JoseError.isJoseError(error.cause)) {
      const reason = error.cause.reason;
      return reason._tag === "ClaimValidationFailed"
        ? `${reason._tag}.${reason.claim}.${reason.reason}`
        : reason._tag;
    }
    return Schema.isSchemaError(error.cause) ? "SchemaError" : "unknown";
  }
}

```

## RelayJwtClaims (relayJwt.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayJwt.ts:45–46](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayJwt.ts#L45-L46) · SHA-256 `ff30d7a918ce747a069f874f65cfe316aff4586bfd6585ac2889693ba92872fa`

```typescript
export type RelayJwtClaims = Readonly<Record<string, Schema.Json>>;

```

## normalizeRelayIssuer (relayJwt.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayJwt.ts:47–51](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayJwt.ts#L47-L51) · SHA-256 `c2ce39ac472f02d422a6101c506d03350686d7bc38cd37b99f0427ffedc33e84`

```typescript
export function normalizeRelayIssuer(value: string): string {
  return value.trim().replace(/\/+$/gu, "");
}

/** Reads claims without verifying them. Never authorize on the result. */
```

## decodeRelayJwt (relayJwt.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayJwt.ts:52–60](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayJwt.ts#L52-L60) · SHA-256 `933ca58dd30d4a2dc0cd574ba00148a3a2c1f8154360ebc95bdeaa277ff9a3e4`

```typescript
export const decodeRelayJwt = Effect.fn("relayJwt.decode")(function* (
  token: string,
): Effect.fn.Return<RelayJwtClaims, RelayJwtError> {
  const unverified = yield* Jwt.decodeUnverified(token).pipe(
    Effect.mapError((cause) => new RelayJwtError({ operation: "decode", cause })),
  );
  return unverified.claims;
});

```

## normalizePem (relayJwt.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayJwt.ts:61–65](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayJwt.ts#L61-L65) · SHA-256 `6c00e216c0ae9b915ee7f341ee20b043a35f0e2dee5e5dca66c7c99087c860e8`

```typescript
function normalizePem(value: string): string {
  return value.replace(/\\n/gu, "\n").trim();
}

/** Parses a PKCS#8 PEM relay signing key once, for callers that sign repeatedly. */
```

## importRelayPrivateKey (relayJwt.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayJwt.ts:66–69](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayJwt.ts#L66-L69) · SHA-256 `5da2bccf516667e8e8733a7fe0c0cc559167b3d8189e38fbac0ea3727b932ba4`

```typescript
export const importRelayPrivateKey = (pem: string) =>
  Jwk.importPkcs8(Redacted.make(normalizePem(pem)), "EdDSA");

/** Parses an SPKI PEM relay verification key once, for callers that verify repeatedly. */
```

## importRelayPublicKey (relayJwt.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayJwt.ts:70–72](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayJwt.ts#L70-L72) · SHA-256 `b5725c6f59b3c7d2747f86c4dc06af329ae8317c4f161d5ec41652fbb8b378e9`

```typescript
export const importRelayPublicKey = (pem: string) => Jwk.importSpki(normalizePem(pem), "EdDSA");

// A parsed key carries its own algorithm; relay JWTs are EdDSA only.
```

## requireEdDsa (relayJwt.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayJwt.ts:73–77](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayJwt.ts#L73-L77) · SHA-256 `88e8250701880879e190d4004078161e6169b2c476bdce4b1a6b1a77f51a6b82`

```typescript
const requireEdDsa = <K extends Jwk.PrivateKey | Jwk.PublicKey>(key: K) =>
  key.algorithm === "EdDSA"
    ? Effect.succeed(key)
    : Effect.fail(new JoseError.JoseError({ reason: new JoseError.AlgorithmNotAllowed() }));

```

## signRelayJwt (relayJwt.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayJwt.ts:78–95](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayJwt.ts#L78-L95) · SHA-256 `d117de9fb64069f7f96ef94255aaa1abe71fd4bc1947045fa6904bcfafaef2e5`

```typescript
export const signRelayJwt = Effect.fn("relayJwt.sign")(function* (input: {
  readonly privateKey: string | Jwk.PrivateKey;
  readonly typ: string;
  readonly payload: Readonly<Record<string, unknown>>;
}): Effect.fn.Return<string, RelayJwtError, Signature.Signature> {
  const privateKey = input.privateKey;
  const token = yield* (
    typeof privateKey === "string" ? importRelayPrivateKey(privateKey) : requireEdDsa(privateKey)
  ).pipe(
    Effect.flatMap((key) =>
      Jws.sign(new TextEncoder().encode(JSON.stringify(input.payload)), key, { typ: input.typ }),
    ),
    Effect.mapError((cause) => new RelayJwtError({ operation: "sign", typ: input.typ, cause })),
  );
  return Redacted.value(token);
});

/** Verifies an EdDSA relay JWT against the ambient `Clock` and decodes its claims. */
```

## verifyRelayJwt (relayJwt.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relayJwt.ts:96–132](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relayJwt.ts#L96-L132) · SHA-256 `bce51c8989fcb79475b740d2b9591748a8fe4c65e42233f1bed99e96aa8dd7b5`

```typescript
export const verifyRelayJwt = Effect.fn("relayJwt.verify")(function* <A>(
  schema: Schema.ConstraintDecoder<A>,
  input: {
    readonly publicKey: string | Jwk.PublicKey;
    readonly token: string;
    readonly typ: string;
    readonly issuer: string;
    readonly audience: string;
    readonly maxTokenAge?: Duration.Input;
  },
): Effect.fn.Return<A, RelayJwtError, Signature.Signature> {
  const publicKey = input.publicKey;
  const verified = yield* (
    typeof publicKey === "string" ? importRelayPublicKey(publicKey) : requireEdDsa(publicKey)
  ).pipe(
    Effect.flatMap((key) =>
      Jwt.verify(schema, input.token, key, {
        typ: input.typ,
        issuer: input.issuer,
        audience: input.audience,
        maxTokenAge: input.maxTokenAge ?? "5 minutes",
        clockTolerance: "60 seconds",
      }),
    ),
    Effect.mapError(
      (cause) =>
        new RelayJwtError({
          operation: "verify",
          typ: input.typ,
          issuer: input.issuer,
          audience: input.audience,
          cause,
        }),
    ),
  );
  return verified.claims;
});
```

## isRecord (relaySigning.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relaySigning.ts:1–4](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relaySigning.ts#L1-L4) · SHA-256 `f8157d8b022240ed738d3d1e5e65d4f714872a820130d56275d2b743de7e1c19`

```typescript
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

```

## stableStringify (relaySigning.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/relaySigning.ts:5–19](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/relaySigning.ts#L5-L19) · SHA-256 `d60e3cc2dbf5386e3cd73d857afbc03efebca4930f8248a391844935f8c10994`

```typescript
export function stableStringify(value: unknown): string {
  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(",")}]`;
  }
  if (isRecord(value)) {
    return `{${Object.entries(value)
      .filter(([, entryValue]) => entryValue !== undefined)
      // Code-unit order, not localeCompare: signatures and RFC 7638 thumbprints
      // must match across machines whatever their OS locale.
      .sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0))
      .map(([key, entryValue]) => `${JSON.stringify(key)}:${stableStringify(entryValue)}`)
      .join(",")}}`;
  }
  return JSON.stringify(value) ?? "null";
}
```

## CONNECT_AUTH_STATE_PARAM (connectAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/connectAuth.ts:3–3](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/connectAuth.ts#L3-L3) · SHA-256 `f7b31ee60c35196bba61d470306d8bda98ac7553cdef03a1016191f8d6dac209`

```typescript
const CONNECT_AUTH_STATE_PARAM = "state";
```

## CONNECT_AUTH_CHALLENGE_PARAM (connectAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/connectAuth.ts:4–4](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/connectAuth.ts#L4-L4) · SHA-256 `c7fd2676e5b03ab19c2e12b12b931c20e186bc09670a103e02688c26390a8c0c`

```typescript
const CONNECT_AUTH_CHALLENGE_PARAM = "challenge";
```

## CONNECT_AUTH_PORT_PARAM (connectAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/connectAuth.ts:5–5](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/connectAuth.ts#L5-L5) · SHA-256 `3fb463e244daf42b778ab316e501aecbfb67b70a2d08076ebcdbef836200039c`

```typescript
const CONNECT_AUTH_PORT_PARAM = "port";
```

## CONNECT_LOOPBACK_CALLBACK_PATH (connectAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/connectAuth.ts:6–7](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/connectAuth.ts#L6-L7) · SHA-256 `e35c8ac37d780be8dfa42a9b781d49216c8d5a8e05c11d1b603fc689e2ee07fc`

```typescript
const CONNECT_LOOPBACK_CALLBACK_PATH = "/callback";

```

## CONNECT_AUTHORIZE_PATH (connectAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/connectAuth.ts:8–9](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/connectAuth.ts#L8-L9) · SHA-256 `24c0e276c4aa6bb14bcc0f56635c172f9f439d95dbe58698219be739043ee87d`

```typescript
const CONNECT_AUTHORIZE_PATH = "/connect";

```

## DEFAULT_HOSTED_APP_URL (connectAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/connectAuth.ts:10–11](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/connectAuth.ts#L10-L11) · SHA-256 `e038d60f8215db48b2c630277d9ec5e3791603f314bf281c7b286c11b581b35d`

```typescript
export const DEFAULT_HOSTED_APP_URL = "https://app.t3.codes";

```

## CONNECT_OAUTH_SCOPES (connectAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/connectAuth.ts:12–13](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/connectAuth.ts#L12-L13) · SHA-256 `03fcc5a599c64386d12756c4085e08ef67ff33fd9edd1308ffe07dbf24cd91d9`

```typescript
export const CONNECT_OAUTH_SCOPES = ["openid", "profile", "email", "offline_access"] as const;

```

## ConnectAuthorizeRequest (connectAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/connectAuth.ts:14–20](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/connectAuth.ts#L14-L20) · SHA-256 `a559e8bafac8837d13d9c171de7dd5e2cb93ed5bb1859f50f401ccf594b93ecf`

```typescript
export interface ConnectAuthorizeRequest {
  readonly state: string;
  readonly challenge: string;
  readonly loopbackPort: number;
}

/** Route through /connect because Clerk's signed-out redirect can lose OAuth query parameters. */
```

## buildConnectAuthorizeRequestUrl (connectAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/connectAuth.ts:21–35](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/connectAuth.ts#L21-L35) · SHA-256 `6a8b99a24e62021dabb803605f75d89988d806a31a67a9a28411c72940347739`

```typescript
export function buildConnectAuthorizeRequestUrl(input: {
  readonly hostedAppUrl: string;
  readonly state: string;
  readonly challenge: string;
  readonly loopbackPort: number;
}): string {
  const url = new URL(CONNECT_AUTHORIZE_PATH, input.hostedAppUrl);
  url.hash = new URLSearchParams([
    [CONNECT_AUTH_STATE_PARAM, input.state],
    [CONNECT_AUTH_CHALLENGE_PARAM, input.challenge],
    [CONNECT_AUTH_PORT_PARAM, String(input.loopbackPort)],
  ]).toString();
  return url.toString();
}

```

## readConnectAuthorizeRequest (connectAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/connectAuth.ts:36–46](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/connectAuth.ts#L36-L46) · SHA-256 `0bbfcbc027ff1a4d4d44b6a9d2217c8785f6a41f60eb7d62ef86220bc1c90987`

```typescript
export function readConnectAuthorizeRequest(url: URL): ConnectAuthorizeRequest | null {
  const params = readHashParams(url);
  const state = params.get(CONNECT_AUTH_STATE_PARAM)?.trim() ?? "";
  const challenge = params.get(CONNECT_AUTH_CHALLENGE_PARAM)?.trim() ?? "";
  const loopbackPort = parseLoopbackPort(params.get(CONNECT_AUTH_PORT_PARAM)?.trim() ?? "");
  if (!state || !challenge || loopbackPort === null) {
    return null;
  }
  return { state, challenge, loopbackPort };
}

```

## parseLoopbackPort (connectAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/connectAuth.ts:47–55](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/connectAuth.ts#L47-L55) · SHA-256 `a5ab01c643ca1a8c4f95a1aa1be480a1c5e63c65745079abd81004a43ef249aa`

```typescript
function parseLoopbackPort(value: string): number | null {
  if (!/^\d{1,5}$/.test(value)) {
    return null;
  }
  const port = Number(value);
  return port >= 1 && port <= 65535 ? port : null;
}

/** Must match the loopback redirect URI registered on the Clerk CLI OAuth app. */
```

## connectLoopbackRedirectUri (connectAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/connectAuth.ts:56–59](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/connectAuth.ts#L56-L59) · SHA-256 `43694469a0de1ea4b3cc7d6f70fa844a4c5925fb0174fc3cc485acce69abc317`

```typescript
export function connectLoopbackRedirectUri(port: number): string {
  return `http://127.0.0.1:${port}${CONNECT_LOOPBACK_CALLBACK_PATH}`;
}

```

## buildConnectClerkAuthorizeUrl (connectAuth.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/connectAuth.ts:60–77](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/connectAuth.ts#L60-L77) · SHA-256 `a190af4a07873c99fef73d004a54dd271321fbc6bacf061e27ff4bf6cafc033b`

```typescript
export function buildConnectClerkAuthorizeUrl(input: {
  readonly authorizationEndpoint: string;
  readonly clientId: string;
  readonly redirectUri: string;
  readonly scopes: ReadonlyArray<string>;
  readonly state: string;
  readonly challenge: string;
}): string {
  const url = new URL(input.authorizationEndpoint);
  url.searchParams.set("client_id", input.clientId);
  url.searchParams.set("redirect_uri", input.redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", input.scopes.join(" "));
  url.searchParams.set("state", input.state);
  url.searchParams.set("code_challenge", input.challenge);
  url.searchParams.set("code_challenge_method", "S256");
  return url.toString();
}
```

## CLI_RELEASE_REPOSITORY (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:6–6](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L6-L6) · SHA-256 `22d905f66349e3068b39a07b1b03dcb5966bb418e3ab91c325cbadd9c306be8a`

```typescript
const CLI_RELEASE_REPOSITORY = "pingdotgg/t3code";
```

## CLI_RELEASES_PAGE_URL (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:7–7](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L7-L7) · SHA-256 `2c6e99e8a3b9d4bfc36fd3d704d3293e320e16195f7b5248e7d45e4bad84e0a0`

```typescript
export const CLI_RELEASES_PAGE_URL = `https://github.com/${CLI_RELEASE_REPOSITORY}/releases`;
```

## CLI_RELEASE_CHECKSUMS_FILE (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:8–8](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L8-L8) · SHA-256 `bb1a18f2bb34ed83e9dae434da0a1b08eaf1e253f884d726f6f6c2779e93dc05`

```typescript
export const CLI_RELEASE_CHECKSUMS_FILE = "SHA256SUMS";
```

## CLI_RELEASE_BASE_URL_ENV (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:9–13](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L9-L13) · SHA-256 `1dc6324c653f9ac2adf3a5e2a1385ef92c4bf5a8ce557c4ec3a5b1a2a0bbabe4`

```typescript
export const CLI_RELEASE_BASE_URL_ENV = "T3CODE_RELEASE_BASE_URL";

// Keep archive keys aligned with the Linux matrix, Windows ARM64 build, and cli_archive rows in release.yml,
// and with the SSH runner's host check in packages/ssh/src/tunnel.ts.
// Node single-executables do not support darwin-x64 and segfault at startup.
```

## CLI_ARCHIVE_PLATFORM_KEYS (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:14–20](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L14-L20) · SHA-256 `b28b367faf5b5b98d422ad6eb152738d42f121d909f3a9a2494d67f5e1250884`

```typescript
const CLI_ARCHIVE_PLATFORM_KEYS = [
  "darwin-arm64",
  "linux-arm64",
  "linux-x64",
  "win32-arm64",
  "win32-x64",
] as const;
```

## CliArchivePlatformKey (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:21–22](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L21-L22) · SHA-256 `27c829c59c3a832e99089c763a902855acbb3d082a1ab3e90360d662d2c44819`

```typescript
export type CliArchivePlatformKey = (typeof CLI_ARCHIVE_PLATFORM_KEYS)[number];

```

## cliArchivePlatformKey (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:23–31](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L23-L31) · SHA-256 `86d1b3598f05dbc7ec1b8e24192e7d4a72d4e61560ca928c46d1e79ec5ce05ae`

```typescript
export function cliArchivePlatformKey(
  platform: NodeJS.Platform,
  arch: string,
): CliArchivePlatformKey | undefined {
  const key = `${platform}-${arch}`;
  return CLI_ARCHIVE_PLATFORM_KEYS.find((candidate) => candidate === key);
}

/** Use System32 bsdtar on Windows; Git-for-Windows GNU tar cannot open zip archives. */
```

## cliArchiveTarCommand (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:32–40](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L32-L40) · SHA-256 `241bbc83aa51399bdc6f46316d6b8ff86862704fa8f28fd9775be9ecb3d6f602`

```typescript
export function cliArchiveTarCommand(
  platform: NodeJS.Platform,
  env: Readonly<Record<string, string | undefined>>,
): string {
  if (platform !== "win32") return "tar";
  const systemRoot = env["SystemRoot"] ?? env["windir"] ?? "C:\\Windows";
  return `${systemRoot}\\System32\\tar.exe`;
}

```

## cliArchiveFileName (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:41–44](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L41-L44) · SHA-256 `609afca92631973608b19e94fcd3dfb427ab881d88a6951acba07d133f304d07`

```typescript
export function cliArchiveFileName(version: string, platformKey: CliArchivePlatformKey): string {
  return `t3-${version}-${platformKey}.${platformKey.startsWith("win32") ? "zip" : "tar.gz"}`;
}

```

## CLI_RELEASE_DEFAULT_BASE_URL (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:45–46](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L45-L46) · SHA-256 `8eabb730b139ddb71a3c1dcc2e40dc4bf942e9fe4dac76979326764a1839c247`

```typescript
const CLI_RELEASE_DEFAULT_BASE_URL = `https://github.com/${CLI_RELEASE_REPOSITORY}/releases/download`;

```

## cliReleaseDownloadBaseUrl (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:47–54](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L47-L54) · SHA-256 `c884faddede5be076e545cddf3fa67e86e656b6ba202790a411e3bbd01f261a3`

```typescript
export function cliReleaseDownloadBaseUrl(
  version: string,
  baseUrl: string | undefined = CLI_RELEASE_DEFAULT_BASE_URL,
): string {
  return `${(baseUrl?.trim() || CLI_RELEASE_DEFAULT_BASE_URL).replace(/\/+$/, "")}/v${version}`;
}

/** `segments` added to `baseUrl`'s path, keeping its query, such as a signed mirror URL's token. */
```

## releaseAssetUrl (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:55–61](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L55-L61) · SHA-256 `bb476661f04cbded3c9efde15f069d6adac54b0488b7185fb8af6eae0a4213af`

```typescript
export function releaseAssetUrl(baseUrl: string, ...segments: ReadonlyArray<string>): string {
  const url = new URL(baseUrl);
  url.pathname = [url.pathname.replace(/\/+$/, ""), ...segments.map(encodeURIComponent)].join("/");
  return url.toString();
}

/** A file of release `version`, from `baseUrl` laid out as GitHub's release downloads. */
```

## cliReleaseAssetUrl (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:62–69](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L62-L69) · SHA-256 `aca7593f60c48a85d12d16d6166969fa65ed9fe900730b6085249a00813ddb6f`

```typescript
export function cliReleaseAssetUrl(
  version: string,
  fileName: string,
  baseUrl: string | undefined = CLI_RELEASE_DEFAULT_BASE_URL,
): string {
  return releaseAssetUrl(baseUrl?.trim() || CLI_RELEASE_DEFAULT_BASE_URL, `v${version}`, fileName);
}

```

## parseChecksums (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:70–80](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L70-L80) · SHA-256 `2faf7aeab01ed5343c428b30d070bf7bd2523ef8904ec4dbfccfc5fcc049840e`

```typescript
export function parseChecksums(text: string): ReadonlyMap<string, string> {
  const checksums = new Map<string, string>();
  for (const line of text.split(/\r?\n/)) {
    const match = /^([0-9a-fA-F]{64})\s+\*?(\S.*)$/.exec(line.trim());
    if (match?.[1] !== undefined && match[2] !== undefined) {
      checksums.set(match[2], match[1].toLowerCase());
    }
  }
  return checksums;
}

```

## CliReleaseChannel (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:81–81](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L81-L81) · SHA-256 `a60d3d81950685064ad7be2ca2b380cdc9142dbb4ca41f6a042278071240d9d2`

```typescript
export type CliReleaseChannel = "stable" | "nightly" | "preview";
```

## CLI_RELEASE_CHANNELS (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:82–87](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L82-L87) · SHA-256 `0a243473b8335b639b6b5c5e76f52b774560b8aa024c04b5495c06011373e0b4`

```typescript
export const CLI_RELEASE_CHANNELS: ReadonlyArray<CliReleaseChannel> = [
  "stable",
  "nightly",
  "preview",
];

```

## cliReleaseChannelOf (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:88–94](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L88-L94) · SHA-256 `7a41cea973a61a2bc277aa81ab9f4f6e60469095327dc739785afa52cf9e8d84`

```typescript
export function cliReleaseChannelOf(version: string): CliReleaseChannel {
  const channel = /^[^-+]+-(nightly|preview)\.\d{8}\.\d+$/.exec(version)?.[1];
  return channel === "nightly" || channel === "preview" ? channel : "stable";
}

/** Whether updating between these versions crosses Stable and Nightly. Preview builds cross nothing.
 * Hosts refuse a crossing outside a track switch, which checks the database first. */
```

## crossesReleaseTrack (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:95–101](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L95-L101) · SHA-256 `50b3cfff9cb7d4a2060b5902aefa6d6c2d0652215720a9a97a176d6dd44b577c`

```typescript
export function crossesReleaseTrack(fromVersion: string, toVersion: string): boolean {
  const from = cliReleaseChannelOf(fromVersion);
  const to = cliReleaseChannelOf(toVersion);
  return from !== to && from !== "preview" && to !== "preview";
}

/** The desktop update track a build belongs to. Preview builds have no feed and read as Stable. */
```

## desktopUpdateChannelOf (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:102–109](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L102-L109) · SHA-256 `5f3aefe85663269018e26d0f1b2ad2598c36fcd102f3a6615aad8734165f888e`

```typescript
export function desktopUpdateChannelOf(version: string): "latest" | "nightly" {
  return cliReleaseChannelOf(version) === "nightly" ? "nightly" : "latest";
}

/**
 * The update feed file a desktop app on this platform reads, which an update mirror publishes at
 * its root beside the release's CLI archives.
 */
```

## updateFeedFileName (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:110–122](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L110-L122) · SHA-256 `d5e7139ad5ea420e37bc0ac55d7eea8ae9ff445c1534bf8702333cad1f3e39ed`

```typescript
export function updateFeedFileName(
  channel: "latest" | "nightly",
  platform: NodeJS.Platform,
  arch: string,
): string {
  if (platform === "darwin") return `${channel}-mac.yml`;
  if (platform === "linux")
    return arch === "arm64" ? `${channel}-linux-arm64.yml` : `${channel}-linux.yml`;
  return `${channel}.yml`;
}

/** Whether a track switch may install `found` after its database check cleared `checked`: any build
 * on the switch's track at least as new, since later releases only add migrations. */
```

## acceptsTrackSwitchRelease (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:123–134](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L123-L134) · SHA-256 `a6642d036881d54fd527ed406bd2a51b3ab6e2306c0e5193e3f0290aa2393a05`

```typescript
export function acceptsTrackSwitchRelease(
  found: string,
  channel: "latest" | "nightly",
  checked: string,
): boolean {
  return (
    cliReleaseChannelOf(found) === (channel === "nightly" ? "nightly" : "stable") &&
    compareSemverVersions(found, checked) >= 0
  );
}

/** Page until the channel matches; nightlies can push preview/stable releases past the first page. */
```

## cliReleaseIndexPageUrl (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:135–139](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L135-L139) · SHA-256 `c2be35ef199628f9e8c66d6acb8f4e228987f43acdafb6ffc0cbb06602fd1a43`

```typescript
export function cliReleaseIndexPageUrl(page: number): string {
  return `https://api.github.com/repos/${CLI_RELEASE_REPOSITORY}/releases?per_page=100&page=${page}`;
}

/** Draft assets are not downloadable. */
```

## newestCliReleaseVersion (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:140–155](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L140-L155) · SHA-256 `cd1bbf11f9c7cdf9dfbdacee9d35aa896d3e8252d96e5d52b292722fd55977ce`

```typescript
export function newestCliReleaseVersion(
  releases: ReadonlyArray<{
    readonly tag_name: string;
    readonly draft?: boolean | undefined;
  }>,
  channel: CliReleaseChannel,
): string | undefined {
  for (const release of releases) {
    if (release.draft) continue;
    const version = /^v(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)$/.exec(release.tag_name)?.[1];
    if (version === undefined) continue;
    if (cliReleaseChannelOf(version) === channel) return version;
  }
  return undefined;
}

```

## NpmReleaseMigrationManifest (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:156–158](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L156-L158) · SHA-256 `ed7661a875d26a4d6f1d10253f3f38c437c4edfb1b3a1485db8b4c0556743f7b`

```typescript
const NpmReleaseMigrationManifest = Schema.Struct({
  t3code: Schema.Struct({ databaseMigration: Schema.Int }),
});
```

## decodeNpmReleaseMigrationManifest (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:159–161](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L159-L161) · SHA-256 `725269855b5ce206ce59c7c0ca4153afb6bec6783ea740b5814a8ce8ce78d8a6`

```typescript
const decodeNpmReleaseMigrationManifest = Schema.decodeUnknownOption(NpmReleaseMigrationManifest);

/** Highest database migration a release's server knows, from its npm `t3` manifest. */
```

## npmReleaseDatabaseMigration (cliRelease.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[packages/shared/src/cliRelease.ts:162–165](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/shared/src/cliRelease.ts#L162-L165) · SHA-256 `99454cfc333805bbfef5345153b6e7c5ee32e4c6a1d7223b8169ea5ca0e951ac`

```typescript
export function npmReleaseDatabaseMigration(manifest: unknown): number | undefined {
  return Option.getOrUndefined(decodeNpmReleaseMigrationManifest(manifest))?.t3code
    .databaseMigration;
}
```

## trimNonEmptyOption (DesktopConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/app/DesktopConfig.ts:6–10](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/app/DesktopConfig.ts#L6-L10) · SHA-256 `b1e458bcb80817e9b737c15ca7199b83d292044775f8be9c45b40a56df587a74`

```typescript
const trimNonEmptyOption = (value: string): Option.Option<string> => {
  const trimmed = value.trim();
  return trimmed.length > 0 ? Option.some(trimmed) : Option.none();
};

```

## trimmedString (DesktopConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/app/DesktopConfig.ts:11–13](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/app/DesktopConfig.ts#L11-L13) · SHA-256 `be0b10f5372567c7d807154561e2406364dcfed6a0002b1356f8464fabb1ed17`

```typescript
export const trimmedString = (name: string) =>
  Config.String(name).pipe(Config.option, Config.map(Option.flatMap(trimNonEmptyOption)));

```

## optionalBoolean (DesktopConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/app/DesktopConfig.ts:14–16](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/app/DesktopConfig.ts#L14-L16) · SHA-256 `e5baadbf0671429b2f6ef00ffb5a7d23784b7c978499c9b3c5ef3aede75d8153`

```typescript
const optionalBoolean = (name: string) =>
  Config.Boolean(name).pipe(Config.option, Config.map(Option.getOrElse(() => false)));

```

## commaSeparatedStrings (DesktopConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/app/DesktopConfig.ts:17–30](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/app/DesktopConfig.ts#L17-L30) · SHA-256 `eb5154420b4e98287a5ad4878671b001dc6858dc0e2ae7270ea2956d60ad4e49`

```typescript
const commaSeparatedStrings = (name: string) =>
  trimmedString(name).pipe(
    Config.map(
      Option.match({
        onNone: () => [],
        onSome: (value) =>
          value
            .split(",")
            .map((entry) => entry.trim())
            .filter((entry) => entry.length > 0),
      }),
    ),
  );

```

## compactEnv (DesktopConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/app/DesktopConfig.ts:31–35](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/app/DesktopConfig.ts#L31-L35) · SHA-256 `9697f58dd083bdfda5aa5a4c2573be48c0e301650a98bc75bbb3a4c7d5c56920`

```typescript
const compactEnv = (env: Readonly<Record<string, string | undefined>>): Record<string, string> =>
  Object.fromEntries(
    Object.entries(env).filter((entry): entry is [string, string] => entry[1] !== undefined),
  );

```

## DesktopConfig (DesktopConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/app/DesktopConfig.ts:36–66](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/app/DesktopConfig.ts#L36-L66) · SHA-256 `b070eb57d8deca67fcbfd2d99f355a681b549e8b68423bd7de9a57e1cc686381`

```typescript
export const DesktopConfig = Config.all({
  appDataDirectory: trimmedString("APPDATA"),
  xdgConfigHome: trimmedString("XDG_CONFIG_HOME"),
  xdgDataHome: trimmedString("XDG_DATA_HOME"),
  t3Home: trimmedString("T3CODE_HOME"),
  devServerUrl: Config.URL("VITE_DEV_SERVER_URL").pipe(Config.option),
  appUserModelIdOverride: trimmedString("T3CODE_DESKTOP_APP_USER_MODEL_ID"),
  devRemoteT3ServerEntryPath: trimmedString("T3CODE_DEV_REMOTE_T3_SERVER_ENTRY_PATH"),
  configuredBackendPort: Config.Port("T3CODE_PORT").pipe(Config.option),
  commitHashOverride: trimmedString("T3CODE_COMMIT_HASH"),
  desktopLanHostOverride: trimmedString("T3CODE_DESKTOP_LAN_HOST"),
  desktopHttpsEndpointUrls: commaSeparatedStrings("T3CODE_DESKTOP_HTTPS_ENDPOINTS"),
  otlpTracesUrl: trimmedString("T3CODE_OTLP_TRACES_URL"),
  otlpMetricsUrl: trimmedString("T3CODE_OTLP_METRICS_URL"),
  otlpLogsUrl: trimmedString("T3CODE_OTLP_LOGS_URL"),
  otlpExportIntervalMs: Config.Int("T3CODE_OTLP_EXPORT_INTERVAL_MS").pipe(
    Config.withDefault(10_000),
  ),
  otlpHeaders: Config.schema(OtlpHeadersFromString, "T3CODE_OTLP_HEADERS").pipe(Config.option),
  otlpProtocol: Config.schema(OtlpProtocol, "T3CODE_OTLP_PROTOCOL").pipe(
    Config.withDefault("http/json"),
  ),
  desktopLauncherPath: trimmedString("T3CODE_DESKTOP_LAUNCHER_PATH"),
  appImagePath: trimmedString("APPIMAGE"),
  disableAutoUpdate: optionalBoolean("T3CODE_DISABLE_AUTO_UPDATE"),
  mockUpdates: optionalBoolean("T3CODE_DESKTOP_MOCK_UPDATES"),
  mockUpdateServerPort: Config.Port("T3CODE_DESKTOP_MOCK_UPDATE_SERVER_PORT").pipe(
    Config.withDefault(3000),
  ),
});

```

## layerTest (DesktopConfig.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/app/DesktopConfig.ts:67–68](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/app/DesktopConfig.ts#L67-L68) · SHA-256 `43576ae4955eff12c5d10b9af7bcd8906cf01041a40081714d701d16adabd9bb`

```typescript
export const layerTest = (env: Readonly<Record<string, string | undefined>>) =>
  ConfigProvider.layer(ConfigProvider.fromEnv({ env: compactEnv(env) }));
```

## MakeDesktopEnvironmentInput (DesktopEnvironment.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/app/DesktopEnvironment.ts:21–32](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/app/DesktopEnvironment.ts#L21-L32) · SHA-256 `abd32a0eec1b3911ce9859c935df8eb23599f23af6d4c4fb59a97643cb9f50de`

```typescript
export interface MakeDesktopEnvironmentInput {
  readonly dirname: string;
  readonly homeDirectory: string;
  readonly platform: NodeJS.Platform;
  readonly processArch: string;
  readonly appVersion: string;
  readonly appPath: string;
  readonly isPackaged: boolean;
  readonly resourcesPath: string;
  readonly runningUnderArm64Translation: boolean;
}

```

## DesktopEnvironment (DesktopEnvironment.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/app/DesktopEnvironment.ts:33–88](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/app/DesktopEnvironment.ts#L33-L88) · SHA-256 `5639d445b6762d1b5bd1f34c92b64538967c1e03d30d40d48bbcdd5200c2df1a`

```typescript
export class DesktopEnvironment extends Context.Service<
  DesktopEnvironment,
  {
    readonly path: Path.Path;
    readonly dirname: string;
    readonly platform: NodeJS.Platform;
    readonly processArch: string;
    readonly isPackaged: boolean;
    readonly isDevelopment: boolean;
    readonly appVersion: string;
    readonly appPath: string;
    readonly resourcesPath: string;
    readonly homeDirectory: string;
    readonly appDataDirectory: string;
    readonly baseDir: string;
    readonly stateDir: string;
    readonly desktopSettingsPath: string;
    readonly clientSettingsPath: string;
    readonly savedEnvironmentRegistryPath: string;
    readonly serverSettingsPath: string;
    readonly logDir: string;
    readonly browserArtifactsDir: string;
    readonly rootDir: string;
    readonly appRoot: string;
    readonly serverRoot: string;
    readonly backendEntryPath: string;
    readonly clientAssetsDir: string;
    readonly backendCwd: string;
    readonly preloadPath: string;
    readonly previewPickPreloadPath: string;
    readonly compileCachePath: string;
    readonly appUpdateYmlPath: string;
    readonly devServerUrl: Option.Option<URL>;
    readonly devRemoteT3ServerEntryPath: Option.Option<string>;
    readonly configuredBackendPort: Option.Option<number>;
    readonly commitHashOverride: Option.Option<string>;
    readonly otlpTracesUrl: Option.Option<string>;
    readonly otlpMetricsUrl: Option.Option<string>;
    readonly otlpLogsUrl: Option.Option<string>;
    readonly otlpExportIntervalMs: number;
    readonly otlpHeaders: Option.Option<Record<string, string>>;
    readonly otlpProtocol: OtlpProtocol;
    readonly branding: DesktopAppBranding;
    readonly displayName: string;
    readonly appUserModelId: string;
    readonly linuxDesktopEntryName: string;
    readonly linuxApplicationsDir: string;
    readonly desktopLauncherPath: Option.Option<string>;
    readonly appImagePath: Option.Option<string>;
    readonly defaultDesktopSettings: DesktopAppSettings.DesktopSettings;
    readonly runtimeInfo: DesktopRuntimeInfo;
    readonly resolvePickFolderDefaultPath: (rawOptions: unknown) => Option.Option<string>;
    readonly resolveResourcePathCandidates: (fileName: string) => readonly string[];
  }
>()("@t3tools/desktop/app/DesktopEnvironment") {}

```

## APP_BASE_NAME (DesktopEnvironment.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/app/DesktopEnvironment.ts:89–90](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/app/DesktopEnvironment.ts#L89-L90) · SHA-256 `a701b7e6195f83597e88e769c21af181921875e05065a2e01645289d15da1109`

```typescript
const APP_BASE_NAME = "T3 Code";

```

## resolveDesktopAppStageLabel (DesktopEnvironment.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/app/DesktopEnvironment.ts:91–101](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/app/DesktopEnvironment.ts#L91-L101) · SHA-256 `e05006292580bc4419cfbd883b4c6f3e8ea1cc643577dd77fe29b768351b58e1`

```typescript
function resolveDesktopAppStageLabel(input: {
  readonly isDevelopment: boolean;
  readonly appVersion: string;
}): DesktopAppStageLabel {
  if (input.isDevelopment) {
    return "Dev";
  }

  return isNightlyDesktopVersion(input.appVersion) ? "Nightly" : "Beta";
}

```

## resolveDesktopAppBranding (DesktopEnvironment.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/app/DesktopEnvironment.ts:102–113](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/app/DesktopEnvironment.ts#L102-L113) · SHA-256 `9831138c759631f8ccf701a14ce0aae79bbe43bca4eee3a3e32f5ad33f1b310c`

```typescript
export function resolveDesktopAppBranding(input: {
  readonly isDevelopment: boolean;
  readonly appVersion: string;
}): DesktopAppBranding {
  const stageLabel = resolveDesktopAppStageLabel(input);
  return {
    baseName: APP_BASE_NAME,
    stageLabel,
    displayName: `${APP_BASE_NAME} (${stageLabel})`,
  };
}

```

## normalizeDesktopArch (DesktopEnvironment.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/app/DesktopEnvironment.ts:114–119](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/app/DesktopEnvironment.ts#L114-L119) · SHA-256 `24c2c052e0a5654773645f2efa560bac52c65564b7956d9c66b825b3b0fea947`

```typescript
function normalizeDesktopArch(arch: string): DesktopRuntimeArch {
  if (arch === "arm64") return "arm64";
  if (arch === "x64") return "x64";
  return "other";
}

```

## resolveDesktopRuntimeInfo (DesktopEnvironment.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/app/DesktopEnvironment.ts:120–143](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/app/DesktopEnvironment.ts#L120-L143) · SHA-256 `8b9eb1355605226057290e1eeb0f9a83d67c8f520f82f5e069c92a978ba0e385`

```typescript
function resolveDesktopRuntimeInfo(input: {
  readonly platform: NodeJS.Platform;
  readonly processArch: string;
  readonly runningUnderArm64Translation: boolean;
}): DesktopRuntimeInfo {
  const appArch = normalizeDesktopArch(input.processArch);

  if (input.platform !== "darwin") {
    return {
      hostArch: appArch,
      appArch,
      runningUnderArm64Translation: false,
    };
  }

  const hostArch = appArch === "arm64" || input.runningUnderArm64Translation ? "arm64" : appArch;

  return {
    hostArch,
    appArch,
    runningUnderArm64Translation: input.runningUnderArm64Translation,
  };
}

```

## make (DesktopEnvironment.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/app/DesktopEnvironment.ts:144–278](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/app/DesktopEnvironment.ts#L144-L278) · SHA-256 `b839b2a1eb1852bcc315407afb4f652dc91e870fbbadcf495f4527d6d65571b4`

```typescript
const make = Effect.fn("desktop.environment.make")(function* (
  input: MakeDesktopEnvironmentInput,
): Effect.fn.Return<DesktopEnvironment["Service"], Config.ConfigError, Path.Path> {
  const path = yield* Path.Path;
  const config = yield* DesktopConfig.DesktopConfig;
  const homeDirectory = input.homeDirectory;
  const devServerUrl = config.devServerUrl;
  const isDevelopment = Option.isSome(devServerUrl);
  const appDataDirectory =
    input.platform === "win32"
      ? Option.getOrElse(config.appDataDirectory, () =>
          path.join(homeDirectory, "AppData", "Roaming"),
        )
      : input.platform === "darwin"
        ? path.join(homeDirectory, "Library", "Application Support")
        : Option.getOrElse(config.xdgConfigHome, () => path.join(homeDirectory, ".config"));
  const baseDir = resolveDesktopBaseDir({
    homeDirectory,
    joinPath: path.join,
    t3Home: config.t3Home,
  });
  const rootDir = path.resolve(input.dirname, "../../..");
  const appRoot = input.isPackaged ? input.appPath : rootDir;
  const serverRoot =
    input.isPackaged && input.platform === "win32"
      ? path.join(input.resourcesPath, "server.asar")
      : appRoot;
  const branding = resolveDesktopAppBranding({
    isDevelopment,
    appVersion: input.appVersion,
  });
  const displayName = branding.displayName;
  const stateDir = resolveDesktopStateDir({
    baseDir,
    isDevelopment,
    joinPath: path.join,
    t3Home: config.t3Home,
  });
  const linuxApplicationsDir = path.join(
    Option.getOrElse(config.xdgDataHome, () => path.join(homeDirectory, ".local", "share")),
    "applications",
  );
  const resourcesPath = input.resourcesPath;

  return DesktopEnvironment.of({
    path,
    dirname: input.dirname,
    platform: input.platform,
    processArch: input.processArch,
    isPackaged: input.isPackaged,
    isDevelopment,
    appVersion: input.appVersion,
    appPath: input.appPath,
    resourcesPath,
    homeDirectory,
    appDataDirectory,
    baseDir,
    stateDir,
    desktopSettingsPath: path.join(stateDir, "desktop-settings.json"),
    clientSettingsPath: path.join(stateDir, "client-settings.json"),
    savedEnvironmentRegistryPath: path.join(stateDir, "saved-environments.json"),
    serverSettingsPath: path.join(stateDir, "settings.json"),
    logDir: path.join(stateDir, "logs"),
    browserArtifactsDir: path.join(stateDir, "browser-artifacts"),
    rootDir,
    appRoot,
    serverRoot,
    backendEntryPath: path.join(serverRoot, "apps/server/dist/bin.mjs"),
    clientAssetsDir: path.join(serverRoot, "apps/server/dist/client"),
    backendCwd: input.isPackaged ? homeDirectory : appRoot,
    preloadPath: path.join(input.dirname, "preload.cjs"),
    previewPickPreloadPath: path.join(input.dirname, "preview-pick-preload.cjs"),
    compileCachePath: path.join(input.dirname, "compileCache.cjs"),
    appUpdateYmlPath: input.isPackaged
      ? path.join(resourcesPath, "app-update.yml")
      : path.join(input.appPath, "dev-app-update.yml"),
    devServerUrl,
    devRemoteT3ServerEntryPath: config.devRemoteT3ServerEntryPath,
    configuredBackendPort: config.configuredBackendPort,
    commitHashOverride: config.commitHashOverride,
    otlpTracesUrl: config.otlpTracesUrl,
    otlpMetricsUrl: config.otlpMetricsUrl,
    otlpLogsUrl: config.otlpLogsUrl,
    otlpExportIntervalMs: config.otlpExportIntervalMs,
    otlpHeaders: config.otlpHeaders,
    otlpProtocol: config.otlpProtocol,
    branding,
    displayName,
    appUserModelId: Option.getOrElse(config.appUserModelIdOverride, () =>
      isDevelopment ? "com.t3tools.t3code.dev" : "com.t3tools.t3code",
    ),
    linuxDesktopEntryName: resolveLinuxDesktopEntryName(isDevelopment),
    linuxApplicationsDir,
    desktopLauncherPath: config.desktopLauncherPath,
    appImagePath: config.appImagePath,
    defaultDesktopSettings: DesktopAppSettings.resolveDefaultDesktopSettings(input.appVersion),
    runtimeInfo: resolveDesktopRuntimeInfo({
      platform: input.platform,
      processArch: input.processArch,
      runningUnderArm64Translation: input.runningUnderArm64Translation,
    }),
    resolvePickFolderDefaultPath: (rawOptions) => {
      if (typeof rawOptions !== "object" || rawOptions === null) {
        return Option.none();
      }

      const { initialPath } = rawOptions as { initialPath?: unknown };
      if (typeof initialPath !== "string") {
        return Option.none();
      }

      const trimmedPath = initialPath.trim();
      if (trimmedPath.length === 0) {
        return Option.none();
      }

      if (trimmedPath === "~") {
        return Option.some(homeDirectory);
      }

      if (trimmedPath.startsWith("~/") || trimmedPath.startsWith("~\\")) {
        return Option.some(path.join(homeDirectory, trimmedPath.slice(2)));
      }

      return Option.some(path.resolve(trimmedPath));
    },
    resolveResourcePathCandidates: (fileName) => [
      path.join(input.dirname, "../resources", fileName),
      path.join(input.dirname, "../prod-resources", fileName),
      path.join(resourcesPath, "resources", fileName),
      path.join(resourcesPath, fileName),
    ],
  });
});

```

## layer (DesktopEnvironment.ts)

Public endpoint, T3 Connect relay/tunnel, and update configuration source. Relay and Clerk origins can be supplied by build-time or runtime values; no installed endpoint is inferred.

**When:** Cloud/T3 Connect/analytics/update feature enabled and configured; actual destinations require a runtime capture.

[apps/desktop/src/app/DesktopEnvironment.ts:279–280](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/desktop/src/app/DesktopEnvironment.ts#L279-L280) · SHA-256 `ae52d3b8f331f2e6816488a7c84ee6beb592d86563a3cf3393c62296d7f0a9c3`

```typescript
export const layer = (input: MakeDesktopEnvironmentInput) =>
  Layer.effect(DesktopEnvironment, make(input));
```
