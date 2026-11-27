# T3 Code MCP parameter schemas

Release v0.1.14-nightly.20261127.5345, commit `4c72563d949f4aa022c7b10e5c2fea3464e17a9d`. Pinned public source evidence, not observed model delivery. Runtime settings and tool capabilities control activation. Templates retain upstream substitutions; no local values or private sessions are inputs.

## TrimmedString (baseSchemas.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/baseSchemas.ts:14–23](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/baseSchemas.ts#L14-L23) · SHA-256 `27a020b928fade0440348e15aa4e7b44cae8e537d57d235f014bace6de38382a`

```typescript
export const TrimmedString = Schema.String.pipe(
  Schema.decodeTo(
    Schema.String,
    SchemaTransformation.transformEffect({
      decode: (value) => Effect.succeed(trim(value)),
      encode: (value) => Effect.succeed(trim(value)),
    }),
  ),
);
// `make` and encode see untrimmed values; `isNonEmpty` would accept whitespace that encodes to an invalid empty string.
```

## TrimmedNonEmptyString (baseSchemas.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/baseSchemas.ts:29–32](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/baseSchemas.ts#L29-L32) · SHA-256 `d51e1a5f7492a93b7814a97b4c110d6c6c2df4d66192d94d817985ab21838a32`

```typescript
export const TrimmedNonEmptyString = TrimmedString.check(isNonBlank);

// Git forbids ASCII space and control characters in ref names but allows Unicode whitespace such
// as U+00A0 and U+3000, which `String.prototype.trim` would strip from a name's edges.
```

## PROVIDER_SEND_TURN_SUPPORTED_IMAGE_MIME_TYPES (chatAttachment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/chatAttachment.ts:18–23](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/chatAttachment.ts#L18-L23) · SHA-256 `949db264b547ca4fd3601eb9d371bf8621f8bb17026f2c3fe6b485f6f59c040b`

```typescript
export const PROVIDER_SEND_TURN_SUPPORTED_IMAGE_MIME_TYPES = [
  "image/gif",
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;
```

## NonNegativeInt (baseSchemas.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/baseSchemas.ts:64–64](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/baseSchemas.ts#L64-L64) · SHA-256 `04a08014f9d9268c0dde4115e053b07efe082da1b4c852ea5c683b73c4cb4aa6`

```typescript
export const NonNegativeInt = Schema.Int.check(Schema.isGreaterThanOrEqualTo(0));
```

## PROVIDER_SEND_TURN_MAX_IMAGE_BYTES (chatAttachment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/chatAttachment.ts:15–15](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/chatAttachment.ts#L15-L15) · SHA-256 `65e0da4fffab30b993d2c62bfeaf8982c28301cf17e777591b0815c42911b9db`

```typescript
export const PROVIDER_SEND_TURN_MAX_IMAGE_BYTES = 10 * 1024 * 1024;
```

## ImageAttachmentCreateUploadUrlInput (assets.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/assets.ts:110–119](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/assets.ts#L110-L119) · SHA-256 `1f35c1b072741933f38b3dbbdcf354997e2e6ea89520e7cb8e78c8210d47d657`

```typescript
const ImageAttachmentCreateUploadUrlInput = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal("image")),
  name: TrimmedNonEmptyString.check(Schema.isMaxLength(255)),
  mimeType: Schema.Literals(PROVIDER_SEND_TURN_SUPPORTED_IMAGE_MIME_TYPES),
  sizeBytes: NonNegativeInt.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(PROVIDER_SEND_TURN_MAX_IMAGE_BYTES),
  ),
});

```

## PROVIDER_SEND_TURN_MAX_FILE_BYTES (chatAttachment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/chatAttachment.ts:17–17](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/chatAttachment.ts#L17-L17) · SHA-256 `7b336472e9a7228bff608f943906ed19274392fd2fa6412d5aca931532b89fe6`

```typescript
export const PROVIDER_SEND_TURN_MAX_FILE_BYTES = 50 * 1024 * 1024;
```

## FileAttachmentCreateUploadUrlInput (assets.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/assets.ts:120–129](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/assets.ts#L120-L129) · SHA-256 `4511e09b5d158e7391a0b55a157ff2002ed5fe4f7d5f56e2799d490482c8c223`

```typescript
const FileAttachmentCreateUploadUrlInput = Schema.Struct({
  type: Schema.Literal("file"),
  name: TrimmedNonEmptyString.check(Schema.isMaxLength(255)),
  mimeType: TrimmedNonEmptyString.check(Schema.isMaxLength(100)),
  sizeBytes: NonNegativeInt.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(PROVIDER_SEND_TURN_MAX_FILE_BYTES),
  ),
});

```

## AttachmentCreateUploadUrlInput (assets.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/assets.ts:130–133](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/assets.ts#L130-L133) · SHA-256 `f735470e2471a0a31c19eb7aed1aadc7f524ac37d0d3bff28e47903f8d9e20eb`

```typescript
export const AttachmentCreateUploadUrlInput = Schema.Union([
  ImageAttachmentCreateUploadUrlInput,
  FileAttachmentCreateUploadUrlInput,
]);
```

## AttachmentDeleteInput (assets.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/assets.ts:146–148](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/assets.ts#L146-L148) · SHA-256 `10f163bd78bdc020bbedf12540fbcdc841e02892ad3ffbe0dd21b6b8ae01fac8`

```typescript
export const AttachmentDeleteInput = Schema.Struct({
  attachmentId: TrimmedNonEmptyString.check(Schema.isMaxLength(256)),
});
```

## ThreadId (baseSchemas.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/baseSchemas.ts:291–291](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/baseSchemas.ts#L291-L291) · SHA-256 `0433a4dc744a1c3e0fd926488610c88b67459680a10c8e6f4a9acdaaa7f8ecca`

```typescript
export const ThreadId = makeEntityId("ThreadId");
```

## CHAT_ATTACHMENT_ID_MAX_CHARS (chatAttachment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/chatAttachment.ts:32–33](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/chatAttachment.ts#L32-L33) · SHA-256 `9757be766b5b394619d7399c78cf5720192b070bb0a2a8332f25b5da3de29372`

```typescript
const CHAT_ATTACHMENT_ID_MAX_CHARS = 128;

```

## ChatAttachmentId (chatAttachment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/chatAttachment.ts:34–37](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/chatAttachment.ts#L34-L37) · SHA-256 `621f1f26c3a4cf46ff29c514d47791666c1b8863ecfb9ba3b561f9479d8544c6`

```typescript
export const ChatAttachmentId = TrimmedNonEmptyString.check(
  Schema.isMaxLength(CHAT_ATTACHMENT_ID_MAX_CHARS),
  Schema.isPattern(/^[a-z0-9_-]+$/i),
);
```

## IsoDateTime (baseSchemas.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/baseSchemas.ts:78–78](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/baseSchemas.ts#L78-L78) · SHA-256 `6fc58c43db789df4b248bd8044e3729748b04f70569ae082d7a75049253ad204`

```typescript
export const IsoDateTime = Schema.String;
```

## SNAP_SHOT_ACCESSIBLE_TEXT_MAX_CHARS (chatAttachment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/chatAttachment.ts:40–40](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/chatAttachment.ts#L40-L40) · SHA-256 `18699c1e8ec573731f3cd09f4935d64b0904c64a2a5025793c7fb2abb871ed38`

```typescript
export const SNAP_SHOT_ACCESSIBLE_TEXT_MAX_CHARS = 32_000;
```

## PositiveInt (baseSchemas.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/baseSchemas.ts:65–65](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/baseSchemas.ts#L65-L65) · SHA-256 `4cb3d4a5d22965a9fd473090cb79745b9ee90271e866cf2f05f8a9f018a538ee`

```typescript
export const PositiveInt = Schema.Int.check(Schema.isGreaterThanOrEqualTo(1));
```

## SnapShotAccessibilityBounds (chatAttachment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/chatAttachment.ts:44–50](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/chatAttachment.ts#L44-L50) · SHA-256 `8e4a598c44bcc786035f1d135cb439e835fce76a31530a8b098f8ed870ad7439`

```typescript
const SnapShotAccessibilityBounds = Schema.Struct({
  x: NonNegativeInt,
  y: NonNegativeInt,
  width: PositiveInt,
  height: PositiveInt,
});

```

## SnapShotAccessibilityState (chatAttachment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/chatAttachment.ts:51–62](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/chatAttachment.ts#L51-L62) · SHA-256 `1bdc8da8c423b7a60533427b27dceb6ad5da02b46b2efd7630a693334c30daa4`

```typescript
const SnapShotAccessibilityState = Schema.Struct({
  active: Schema.optional(Schema.Boolean),
  busy: Schema.optional(Schema.Boolean),
  checked: Schema.optional(Schema.Literals(["on", "off", "mixed"])),
  editable: Schema.optional(Schema.Boolean),
  enabled: Schema.optional(Schema.Boolean),
  expanded: Schema.optional(Schema.Boolean),
  focused: Schema.optional(Schema.Boolean),
  selected: Schema.optional(Schema.Boolean),
  visible: Schema.optional(Schema.Boolean),
});

```

## SnapShotAccessibilityNode (chatAttachment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/chatAttachment.ts:63–73](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/chatAttachment.ts#L63-L73) · SHA-256 `13bc6a8891d9e6c8f08fb0af400ae40d6ef48aa2866690c9bb2803e5ef0ccc36`

```typescript
export interface SnapShotAccessibilityNode {
  readonly role: string;
  readonly name?: string;
  readonly value?: string;
  readonly description?: string;
  readonly bounds: typeof SnapShotAccessibilityBounds.Type | null;
  readonly state?: typeof SnapShotAccessibilityState.Type;
  readonly actions?: Array<string>;
  readonly children: Array<SnapShotAccessibilityNode>;
}

```

## SnapShotAccessibilityWire (chatAttachment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/chatAttachment.ts:93–107](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/chatAttachment.ts#L93-L107) · SHA-256 `e116e1384741df31b427c27b7047a12954b0afb986cf7a2fe459443dc09d14c4`

```typescript
const SnapShotAccessibilityWire = Schema.Union([
  Schema.Struct({
    format: Schema.Literal("flat-text"),
    text: TrimmedNonEmptyString.check(Schema.isMaxLength(SNAP_SHOT_ACCESSIBLE_TEXT_MAX_CHARS)),
    truncated: Schema.Boolean,
  }),
  Schema.Struct({
    format: Schema.Literal("element-tree"),
    coordinateSpace: Schema.Literal("captured-image"),
    imageSize: Schema.Struct({ width: PositiveInt, height: PositiveInt }),
    truncated: Schema.Boolean,
    root: SnapShotAccessibilityNode,
  }),
]);

```

## SNAP_SHOT_ACCESSIBILITY_MAX_NODES (chatAttachment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/chatAttachment.ts:41–41](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/chatAttachment.ts#L41-L41) · SHA-256 `5c55b739ab9dc2b02c98732df30159a8f6faa3dfb79e1f6bc65313e40d847da1`

```typescript
export const SNAP_SHOT_ACCESSIBILITY_MAX_NODES = 10_000;
```

## SNAP_SHOT_ACCESSIBILITY_MAX_SERIALIZED_CHARS (chatAttachment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/chatAttachment.ts:42–43](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/chatAttachment.ts#L42-L43) · SHA-256 `d1af9a628eaec3837a01e3cac4eb7d6bd44a48c7a469e96a1b767c4e565fa88a`

```typescript
export const SNAP_SHOT_ACCESSIBILITY_MAX_SERIALIZED_CHARS = 32_000;

```

## SnapShotAccessibility (chatAttachment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/chatAttachment.ts:108–126](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/chatAttachment.ts#L108-L126) · SHA-256 `6e188c9f6ebde6918b563e24a537632877d645b2e0205802c7621061c6f9a3f9`

```typescript
export const SnapShotAccessibility = SnapShotAccessibilityWire.check(
  Schema.makeFilter((accessibility: typeof SnapShotAccessibilityWire.Type) => {
    if (accessibility.format === "flat-text") return undefined;
    let nodes = 0;
    const stack = [accessibility.root];
    while (stack.length > 0) {
      const node = stack.pop()!;
      nodes += 1;
      if (nodes > SNAP_SHOT_ACCESSIBILITY_MAX_NODES) {
        return `Accessibility trees must not exceed ${SNAP_SHOT_ACCESSIBILITY_MAX_NODES} nodes.`;
      }
      stack.push(...node.children);
    }
    return (
      JSON.stringify(accessibility).length <= SNAP_SHOT_ACCESSIBILITY_MAX_SERIALIZED_CHARS ||
      `Accessibility trees must not exceed ${SNAP_SHOT_ACCESSIBILITY_MAX_SERIALIZED_CHARS} serialized characters.`
    );
  }),
);
```

## SnapShotSource (chatAttachment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/chatAttachment.ts:129–145](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/chatAttachment.ts#L129-L145) · SHA-256 `a185f749c986e6e0b82d085b39bff4fe7c2a93c7421a054b47e2cf373a4f6507`

```typescript
export const SnapShotSource = Schema.Struct({
  kind: Schema.Literal("snap-shot"),
  capturedAt: IsoDateTime,
  appName: TrimmedNonEmptyString.check(Schema.isMaxLength(255)),
  windowTitle: TrimmedString.check(Schema.isMaxLength(1_000)),
  accessibleText: Schema.optional(
    TrimmedNonEmptyString.check(Schema.isMaxLength(SNAP_SHOT_ACCESSIBLE_TEXT_MAX_CHARS)),
  ),
  accessibility: Schema.optional(SnapShotAccessibility),
  appIdentifier: Schema.optional(TrimmedNonEmptyString.check(Schema.isMaxLength(255))),
  appIconDataUrl: Schema.optional(
    TrimmedNonEmptyString.check(
      Schema.isMaxLength(100_000),
      Schema.isPattern(/^data:image\/png;base64,/i),
    ),
  ),
});
```

## ChatImageAttachment (chatAttachment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/chatAttachment.ts:148–155](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/chatAttachment.ts#L148-L155) · SHA-256 `1868080baf7f57ab036d1c4ae05d14c807e1f40ab1c6fe4f2273b1c2fb95bb80`

```typescript
export const ChatImageAttachment = Schema.Struct({
  type: Schema.Literal("image"),
  id: ChatAttachmentId,
  name: TrimmedNonEmptyString.check(Schema.isMaxLength(255)),
  mimeType: TrimmedNonEmptyString.check(Schema.isMaxLength(100), Schema.isPattern(/^image\//i)),
  sizeBytes: NonNegativeInt.check(Schema.isLessThanOrEqualTo(PROVIDER_SEND_TURN_MAX_IMAGE_BYTES)),
  source: Schema.optional(SnapShotSource),
});
```

## PastedTextAttachmentSource (chatAttachment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/chatAttachment.ts:158–158](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/chatAttachment.ts#L158-L158) · SHA-256 `9ce4e219af93621e621a894bdd49626fe7805058d3c861eee9fc3ca5c20ef5e2`

```typescript
export const PastedTextAttachmentSource = Schema.TaggedStruct("pasted-text", {});
```

## ChatFileAttachment (chatAttachment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/chatAttachment.ts:161–172](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/chatAttachment.ts#L161-L172) · SHA-256 `f9fdadea03c0b3cb5274c4670dbc7768702832ca290652c41e5b4dad5dad8dac`

```typescript
export const ChatFileAttachment = Schema.Struct({
  type: Schema.Literal("file"),
  id: ChatAttachmentId,
  name: TrimmedNonEmptyString.check(Schema.isMaxLength(255)),
  mimeType: TrimmedNonEmptyString.check(Schema.isMaxLength(100)),
  sizeBytes: NonNegativeInt.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(PROVIDER_SEND_TURN_MAX_FILE_BYTES),
  ),
  /** Keep path-only so agents inspect selectively without consuming the context folding preserves. */
  source: Schema.optional(PastedTextAttachmentSource),
});
```

## McpAttachmentInput (input.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[apps/server/src/mcp/toolkits/attachment/input.ts:6–9](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/toolkits/attachment/input.ts#L6-L9) · SHA-256 `289738913279e720dd60da77348974c0af8bb3f275dd7a4facc1558addea3d71`

```typescript
export const McpAttachmentInput = Schema.Union([
  ChatImageAttachment.mapFields(Struct.omit(["source"])),
  ChatFileAttachment,
]);
```

## DeviceId (device.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/device.ts:172–172](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/device.ts#L172-L172) · SHA-256 `0c8e84f53857e2c65776a377fa01089d463c62e6e4abd65004178616bbb5b6f5`

```typescript
export const DeviceId = TrimmedNonEmptyString.check(Schema.isMaxLength(256));
```

## DevicePlatform (device.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/device.ts:8–8](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/device.ts#L8-L8) · SHA-256 `67059cbbb6e3ce0fa0c59042ae5983d4e9643da2121334093776b10dd0ef489b`

```typescript
export const DevicePlatform = Schema.Literals(["ios", "android"]);
```

## DeviceHostId (device.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/device.ts:11–11](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/device.ts#L11-L11) · SHA-256 `6da6440447ca9aca14858adcdb12e5902c7bcc544b4e3626eaec82c8508db009`

```typescript
export const DeviceHostId = TrimmedNonEmptyString.check(Schema.isMaxLength(128));
```

## DeviceToolOpenInput (device.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/device.ts:644–658](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/device.ts#L644-L658) · SHA-256 `29e524304177cc2f874de10531566cc0491ffeb9fd018c475e130c05aabbc997`

```typescript
export const DeviceToolOpenInput = Schema.Struct({
  deviceId: Schema.optional(
    DeviceId.annotate({
      description: "Device id from `device_list`. Default: the booted or last used device.",
    }),
  ),
  platform: Schema.optional(
    DevicePlatform.annotate({
      description: "Needed with no `deviceId` when both platforms exist.",
    }),
  ),
  hostId: Schema.optional(
    DeviceHostId.annotate({ description: "Host from `device_list`. Default local." }),
  ),
});
```

## DeviceToolTargetInput (device.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/device.ts:672–679](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/device.ts#L672-L679) · SHA-256 `58a9ddfd676315d5db301b9548476c8230acc08791281ddbddfd81e5928f46d4`

```typescript
export const DeviceToolTargetInput = Schema.Struct({
  deviceId: Schema.optional(
    DeviceId.annotate({
      description: "Device. Default: the last one opened here.",
    }),
  ),
  hostId: Schema.optional(DeviceHostId),
});
```

## DeviceToolCloseInput (device.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/device.ts:693–705](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/device.ts#L693-L705) · SHA-256 `680f5ed7e88dea4379f3b99904d167973977f732ee91b66f1f20f2cf36f8a15c`

```typescript
export const DeviceToolCloseInput = Schema.Struct({
  deviceId: Schema.optional(
    DeviceId.annotate({
      description: "Device to close. None: close all here.",
    }),
  ),
  hostId: Schema.optional(DeviceHostId),
  shutdown: Schema.optional(
    Schema.Boolean.annotate({
      description: "Also turn it off. Default false.",
    }),
  ),
});
```

## EnvironmentId (baseSchemas.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/baseSchemas.ts:295–295](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/baseSchemas.ts#L295-L295) · SHA-256 `be3e6b8ec15a6566a1d8562d680d74d4979b7cd3b760c409a83d32969bef5f53`

```typescript
export const EnvironmentId = makeEntityId("EnvironmentId");
```

## OrchestratorMcpEnvironmentTarget (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:339–348](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L339-L348) · SHA-256 `fd12830e6b68522724b73b255d9aa9d50dcb260d484f97321a9a544c60714778`

```typescript
export const OrchestratorMcpEnvironmentTarget = Schema.optional(
  EnvironmentId.annotate({
    description:
      "Linked environment to act in. Omit for this one. Ids are then that environment's.",
  }),
);

// Codex hides `minimum` and `maximum` from the model, so a value above the maximum clamps on
// decode instead of failing the call; pagination returns the rest. Values below 1 still fail:
// 0 asks for nothing, and answering it with one item would be a different request.
```

## ProviderInstanceId (providerInstance.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/providerInstance.ts:22–22](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/providerInstance.ts#L22-L22) · SHA-256 `3b2fd02b608ab5aab43e93eb95714db7a4a1d6fcbe616ec7e9d7c1e3055e32a9`

```typescript
export const ProviderInstanceId = slugSchema.pipe(Schema.brand("ProviderInstanceId"));
```

## ModelFavorite (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:370–373](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L370-L373) · SHA-256 `12d56fea80cdab4fbb50b0fe832ffb23f873ee7c2ab51ae07010188cdb0c050e`

```typescript
export const ModelFavorite = Schema.Struct({
  provider: ProviderInstanceId,
  model: TrimmedNonEmptyString,
});
```

## ModelFavorites (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:374–374](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L374-L374) · SHA-256 `cc726c6d46e7b98189db28f3aaf5e369f87910eb5876abc2d9649d6580910718`

```typescript
export const ModelFavorites = Schema.Array(ModelFavorite);
```

## ProviderModelPreferences (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:375–381](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L375-L381) · SHA-256 `2273dc2445bc4c2a1bdec435fabff3198987983a718b99ace56cd769a3a4697f`

```typescript
export const ProviderModelPreferences = Schema.Record(
  ProviderInstanceId,
  Schema.Struct({
    hiddenModels: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
    modelOrder: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
  }),
);
```

## WorktreeKeepWhen (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1182–1186](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1182-L1186) · SHA-256 `d5adc25bfec9dce11c2524d3ab8a9a179dc04330fa11c4cb00757d7c35c4b040`

```typescript
export const WorktreeKeepWhen = Schema.Literals([
  "any-local-files",
  "uncommitted-changes",
  "tracked-changes",
]);
```

## StorageRetentionDays (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1175–1177](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1175-L1177) · SHA-256 `855a3452b328febd56794c98a6891a78aea47066dc586897868594e54207be6b`

```typescript
const StorageRetentionDays = Schema.NullOr(
  Schema.Int.check(Schema.isBetween({ minimum: 1, maximum: 3650 })),
);
```

## SettledWorktreeRetentionDays (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1178–1181](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1178-L1181) · SHA-256 `0fc16cc44528e40fa322a1ec5e60eda34f5ae752e64fb475376569c12f856e24`

```typescript
const SettledWorktreeRetentionDays = Schema.NullOr(
  Schema.Int.check(Schema.isBetween({ minimum: 0, maximum: 3650 })),
);

```

## ResponseStreamingMode (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1168–1168](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1168-L1168) · SHA-256 `0c9f2cc10c7d65ce12510aa7a9404e16474c88cb1ea7d34a8178998158a0d8c1`

```typescript
export const ResponseStreamingMode = Schema.Literals(["turn", "paragraph"]);
```

## AgentFeedbackMode (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1172–1172](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1172-L1172) · SHA-256 `dbbf906a0e8e1ebb1a96712e91ceaa0644610af5011ff380495ebd49cc38beb6`

```typescript
export const AgentFeedbackMode = Schema.Literals(["off", "on-request", "auto"]);
```

## SecretProviderSlug (secretReference.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/secretReference.ts:8–12](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/secretReference.ts#L8-L12) · SHA-256 `9a16ccbcfb638fff170ceb4378bd43da9e307cbc2dc1f51aa54e696f5f7bebef`

```typescript
export const SecretProviderSlug = TrimmedNonEmptyString.check(
  Schema.isMaxLength(64),
  Schema.isPattern(/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/),
);

```

## SecretProviderId (secretReference.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/secretReference.ts:13–13](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/secretReference.ts#L13-L13) · SHA-256 `96b2c20d27438ba7316a536fd555a150af4053b8f3a95e036b6d27a09b1b2ae0`

```typescript
export const SecretProviderId = SecretProviderSlug.pipe(Schema.brand("SecretProviderId"));
```

## SecretReferencePath (secretReference.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/secretReference.ts:17–22](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/secretReference.ts#L17-L22) · SHA-256 `3df1e716bd58879275434eb906912e65e8d7ac81ffe2db331719ff773ebd4a18`

```typescript
export const SecretReferencePath = TrimmedNonEmptyString.check(
  Schema.isMaxLength(1024),
  Schema.isPattern(/^[^\r\n]+$/),
);

/** Points at a secret held by a configured secret provider; the secret itself is never stored. */
```

## SecretReference (secretReference.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/secretReference.ts:23–26](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/secretReference.ts#L23-L26) · SHA-256 `62dbb34713100b2aa37ba1712ced6e92efaac1743b88bc294801663c342e6da5`

```typescript
export const SecretReference = Schema.Struct({
  provider: SecretProviderId,
  reference: SecretReferencePath,
});
```

## SettingsSecretValue (settingsSecretValue.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settingsSecretValue.ts:14–16](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settingsSecretValue.ts#L14-L16) · SHA-256 `eea87d157957462cfd8afcaf95db1fd0f79e4716486101bf0eac5619f1da545c`

```typescript
export const SettingsSecretValue = Schema.Union([TrimmedString, SecretReference]).pipe(
  Schema.annotateKey({ settingsSecret: true, settingsSecretReference: true }),
);
```

## SpeechAcceleration (speech.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/speech.ts:101–105](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/speech.ts#L101-L105) · SHA-256 `77e5156ad4ba97db4e91f4414952ee7be6fa78f4c919906642707570882f9b5c`

```typescript
export const SpeechAcceleration = Schema.Union([
  Schema.Literal("auto"),
  Schema.Literal("cpu"),
  Schema.String.check(Schema.isPattern(/^gpu:.+/), Schema.isMaxLength(500)),
]);
```

## SpeechModelUnloadTimeout (speech.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/speech.ts:108–116](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/speech.ts#L108-L116) · SHA-256 `fcc656bc2a9d9cdde74a84f488dd83de924b4fc7768c74fea67c3af5e3ad14a4`

```typescript
export const SpeechModelUnloadTimeout = Schema.Literals([
  "never",
  "immediately",
  "min_2",
  "min_5",
  "min_10",
  "min_15",
  "hour_1",
]);
```

## SpeechCustomWord (speech.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/speech.ts:83–83](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/speech.ts#L83-L83) · SHA-256 `15ce9dfd3f0bb3b0380574f60852be50a8baeab789ad8bfb6f0d5b7e5bd92eaf`

```typescript
const SpeechCustomWord = Schema.String.check(Schema.isMinLength(1), Schema.isMaxLength(50));
```

## SpeechCustomWords (speech.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/speech.ts:84–98](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/speech.ts#L84-L98) · SHA-256 `a3c1b6d311e2e95043688edacf260091cbdf49845018ee48cccbc41e7447a620`

```typescript
export const SpeechCustomWords = Schema.Array(
  Schema.Struct({
    term: SpeechCustomWord,
    aliases: Schema.Array(SpeechCustomWord).check(Schema.isMaxLength(8)),
  }),
).check(
  Schema.isMaxLength(100),
  Schema.makeFilter((entries) => {
    const spellings = entries.flatMap(({ term, aliases }) => [term, ...aliases]);
    const keys = spellings.map((spelling) => spelling.trim().normalize("NFC").toLocaleLowerCase());
    return keys.every(Boolean) && new Set(keys).size === keys.length
      ? true
      : "Dictionary terms and aliases must be unique and nonempty.";
  }),
);
```

## ModelSelectionSource (modelSelection.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/modelSelection.ts:15–21](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/modelSelection.ts#L15-L21) · SHA-256 `bf207e31f8069ff6cb51a96cf0bd68e798eaa7bbef389a8954458d61cfc805b7`

```typescript
const ModelSelectionSource = Schema.Struct({
  provider: Schema.optional(Schema.Unknown),
  instanceId: Schema.optional(Schema.Unknown),
  model: Schema.Unknown,
  options: Schema.optional(Schema.Unknown),
});

```

## ProviderOptionSelectionValue (model.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/model.ts:52–52](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/model.ts#L52-L52) · SHA-256 `3dba1cc4753feae7b8e38edb6bc802acf471f815bd7dfa62cd7b31561b398596`

```typescript
export const ProviderOptionSelectionValue = Schema.Union([TrimmedNonEmptyString, Schema.Boolean]);
```

## ProviderOptionSelection (model.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/model.ts:55–58](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/model.ts#L55-L58) · SHA-256 `2633d64b98df9a68c453ca67ee5d627b0c46d738c9edc1e1b12f754f6b4cc790`

```typescript
export const ProviderOptionSelection = Schema.Struct({
  id: TrimmedNonEmptyString,
  value: ProviderOptionSelectionValue,
});
```

## LegacyProviderOptionSelectionsObject (model.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/model.ts:61–62](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/model.ts#L61-L62) · SHA-256 `103dbb6c53f6b491ad9a376070410d78aa72da263fcbcb7e70a34fdff80cb231`

```typescript
const LegacyProviderOptionSelectionsObject = Schema.Record(Schema.String, Schema.Unknown);

```

## ProviderOptionSelectionsFromLegacyObject (model.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/model.ts:63–72](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/model.ts#L63-L72) · SHA-256 `6e4a40a11523a00e0971c732956c60885192e5638a88853f4650994a8d6b5f14`

```typescript
const ProviderOptionSelectionsFromLegacyObject = LegacyProviderOptionSelectionsObject.pipe(
  Schema.decodeTo(
    Schema.Array(ProviderOptionSelection),
    SchemaTransformation.transformEffect({
      decode: (record) => Effect.succeed(coerceLegacyOptionsObjectToArray(record)),
      encode: (selections) => Effect.succeed(canonicalSelectionsToLegacyObject(selections)),
    }),
  ),
);

```

## ProviderOptionSelections (model.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/model.ts:73–76](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/model.ts#L73-L76) · SHA-256 `1c3164df018b3b6e1ee316b63ba5218c63c9cad9d1bbc3bc14e2c63a45e26914`

```typescript
export const ProviderOptionSelections = Schema.Union([
  Schema.Array(ProviderOptionSelection),
  ProviderOptionSelectionsFromLegacyObject,
]);
```

## ModelSelectionWire (modelSelection.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/modelSelection.ts:9–14](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/modelSelection.ts#L9-L14) · SHA-256 `c60057d5599dffd347dd5bd38ad2b10138fba3b1eb2f2fad043a98e356902826`

```typescript
const ModelSelectionWire = Schema.Struct({
  instanceId: ProviderInstanceId,
  model: TrimmedNonEmptyString,
  options: Schema.optionalKey(ProviderOptionSelections),
});

```

## ModelSelection (modelSelection.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/modelSelection.ts:22–50](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/modelSelection.ts#L22-L50) · SHA-256 `824e73c44e1d7f1fcf731d999072f1a8d27a86079b26a51253d3a55cdb66b1de`

```typescript
export const ModelSelection = ModelSelectionSource.pipe(
  Schema.decodeTo(
    ModelSelectionWire,
    SchemaTransformation.transformEffect({
      decode: (raw) => {
        const instanceIdSource =
          raw.instanceId !== undefined
            ? raw.instanceId
            : typeof raw.provider === "string"
              ? raw.provider
              : undefined;
        const base: Record<string, unknown> = {
          instanceId: instanceIdSource,
          model: raw.model,
        };
        if (raw.options !== undefined && raw.options !== null) base.options = raw.options;
        return Effect.succeed(base as typeof ModelSelectionWire.Encoded);
      },
      encode: (value) => {
        const base: Record<string, unknown> = {
          instanceId: value.instanceId,
          model: value.model,
        };
        if (value.options !== undefined) base.options = value.options;
        return Effect.succeed(base as typeof ModelSelectionSource.Encoded);
      },
    }),
  ),
);
```

## ProjectId (baseSchemas.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/baseSchemas.ts:293–293](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/baseSchemas.ts#L293-L293) · SHA-256 `49740fd89f19e2ffc8105be80f2e016c68078192bec37a35457a7744ccc4a856`

```typescript
export const ProjectId = makeEntityId("ProjectId");
```

## ProjectScriptIcon (project.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/project.ts:26–33](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/project.ts#L26-L33) · SHA-256 `df0edf54dc24c59cf3ff695d67f9688dc7135b044e75a82b2e9946a7d0f3f484`

```typescript
export const ProjectScriptIcon = Schema.Literals([
  "play",
  "test",
  "lint",
  "configure",
  "build",
  "debug",
]);
```

## ProjectScript (project.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/project.ts:36–47](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/project.ts#L36-L47) · SHA-256 `07d96d4d5c3232b0bb151f1d597fd1bb932397a2da1e82d065eaa70bd2c88593`

```typescript
export const ProjectScript = Schema.Struct({
  id: TrimmedNonEmptyString,
  name: TrimmedNonEmptyString,
  command: TrimmedNonEmptyString,
  icon: ProjectScriptIcon,
  runOnWorktreeCreate: Schema.Boolean,
  runOnSettle: Schema.optional(Schema.Boolean),
  stopOnSettle: Schema.optional(Schema.Boolean),
  async: Schema.optional(Schema.Boolean),
  previewUrl: Schema.optional(TrimmedNonEmptyString),
  autoOpenPreview: Schema.optional(Schema.Boolean),
});
```

## RuntimeMode (providerPolicy.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/providerPolicy.ts:25–30](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/providerPolicy.ts#L25-L30) · SHA-256 `a41d8b79b9982ee9b8277e3dea1a2dc2f1418912c6b36ab7433cb3f5251c42ea`

```typescript
export const RuntimeMode = Schema.Literals([
  "approval-required",
  "auto-accept-edits",
  "auto",
  "full-access",
]);
```

## WorktreeCleanupRules (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1189–1200](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1189-L1200) · SHA-256 `552d23c0b6c294c8684ad74c8a4a940f287a7b40ead791de7ae7a8136f0419d9`

```typescript
export const WorktreeCleanupRules = Schema.Struct({
  worktreeKeepWhen: WorktreeKeepWhen.pipe(
    Schema.withDecodingDefault(Effect.succeed("uncommitted-changes")),
  ),
  worktreeAfterDays: StorageRetentionDays,
  worktreeSettledAfterDays: SettledWorktreeRetentionDays.pipe(
    Schema.withDecodingDefault(Effect.succeed(null)),
  ),
  worktreeOnMerge: Schema.Boolean,
  worktreeOnDelete: Schema.Boolean,
  worktreeUnchanged: Schema.Boolean,
});
```

## WorktreeCleanup (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1203–1208](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1203-L1208) · SHA-256 `84484c9219327853b9325554948653201b342e4a6ffb41f8b42f25db62dc99cf`

```typescript
export const WorktreeCleanup = Schema.NullOr(
  Schema.Union([
    Schema.Struct({ mode: Schema.Literal("off") }),
    Schema.Struct({ mode: Schema.Literal("custom"), rules: WorktreeCleanupRules }),
  ]),
);
```

## ThreadEnvMode (environment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/environment.ts:56–56](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/environment.ts#L56-L56) · SHA-256 `6acdb0ca464eda8b31929d797b4668fdc40f42fbe4db7817c68d45237dcda6f3`

```typescript
export const ThreadEnvMode = Schema.Literals(["local", "worktree"]);
```

## ForwardCompatibleOptional (baseSchemas.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/baseSchemas.ts:81–97](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/baseSchemas.ts#L81-L97) · SHA-256 `28536e91af4e4fee0c059bb90433d9d1ef0b31302068da35b833d9b539543fb4`

```typescript
export const ForwardCompatibleOptional = <Value extends Schema.Top>(value: Value) => {
  const decodeValue = Schema.decodeUnknownOption(value as never);
  // Unreadable values drop the key: an own undefined property is not JSON and fails RPC encoding.
  return Schema.optionalKey(Schema.Unknown).pipe(
    Schema.decodeTo(
      Schema.optionalKey(Schema.UndefinedOr(value)),
      SchemaTransformation.transformOptional<Value["Encoded"] | undefined, unknown>({
        decode: (raw) =>
          Option.isSome(raw) && Option.isSome(decodeValue(raw.value))
            ? Option.some(raw.value as Value["Encoded"])
            : Option.none(),
        encode: (raw) => (Option.isSome(raw) && raw.value !== undefined ? raw : Option.none()),
      }),
    ),
  );
};

```

## WorktreeSubmodules (environment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/environment.ts:59–59](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/environment.ts#L59-L59) · SHA-256 `d715da2f0b7ea9586a391251051d91146acbd5d15533ad825f18c79c4592c62e`

```typescript
export const WorktreeSubmodules = Schema.Literals(["recursive", "top-level", "none"]);
```

## SourceControlWritingStyleMode (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1079–1083](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1079-L1083) · SHA-256 `6faba8da5a2ad7fe349870fd821a522d785b89b9023a6fbdcb00f7e491404d9a`

```typescript
export const SourceControlWritingStyleMode = Schema.Literals([
  "repo_conventions",
  "conventional_commits",
  "custom",
]);
```

## SourceControlWritingStyleSettings (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1086–1094](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1086-L1094) · SHA-256 `5832cb9d3601f5649460318fe903a41129d5da7bd54bf8c4de4a07b6d83d6211`

```typescript
export const SourceControlWritingStyleSettings = Schema.Struct({
  mode: SourceControlWritingStyleMode.pipe(
    Schema.withDecodingDefault(Effect.succeed("repo_conventions" as const)),
  ),
  customInstructions: TrimmedString.pipe(Schema.withDecodingDefault(Effect.succeed(""))),
  followChangeRequestTemplates: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ),
});
```

## LegacySourceControlWritingStyle (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1097–1112](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1097-L1112) · SHA-256 `5af5505a2dc53ce5ecdbc302f5187c137a0c12a04cca12f7acab7f2d8befd946`

```typescript
const LegacySourceControlWritingStyle = TrimmedString.pipe(
  Schema.decodeTo(
    Schema.toType(SourceControlWritingStyleSettings),
    SchemaTransformation.transform({
      decode: (value): SourceControlWritingStyleSettings => ({
        mode: value.length > 0 ? "custom" : "repo_conventions",
        customInstructions: value,
        followChangeRequestTemplates: true,
      }),
      encode: (value) => value.customInstructions,
    }),
  ),
);

// The struct member comes first so encoding uses its defaulted fields: the server strips
// default sub-fields before writing settings.json, and a toType target would reject them.
```

## SourceControlWritingStyleSetting (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1113–1117](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1113-L1117) · SHA-256 `ded0c3000005ce24a1d93aaf47e0d22445c08e3512412f908aec87624abb6419`

```typescript
const SourceControlWritingStyleSetting = Schema.Union([
  SourceControlWritingStyleSettings,
  LegacySourceControlWritingStyle,
]);

```

## BranchNamingMode (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1118–1118](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1118-L1118) · SHA-256 `9a86e68beee780d0a80d6bcf3f11b1c178dbca5126e792ed42febbf8d5a47945`

```typescript
export const BranchNamingMode = Schema.Literals(["static", "semantic", "custom"]);
```

## PullRequestMergeMethod (pullRequest.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/pullRequest.ts:59–64](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/pullRequest.ts#L59-L64) · SHA-256 `ee73dcfc58357f045c7d7f5feda7bf9028131faea28eb6040456d6a58cd8c15e`

```typescript
export const PullRequestMergeMethod = Schema.Literals([
  "merge",
  "squash",
  "rebase",
  "fast-forward",
]);
```

## MIN_SIDEBAR_AUTO_SETTLE_AFTER_DAYS (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:90–90](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L90-L90) · SHA-256 `a69988e30d5097eb6bdab52416841d7ca1e49cb1f6e085514a43052924dfe601`

```typescript
export const MIN_SIDEBAR_AUTO_SETTLE_AFTER_DAYS = 1;
```

## MAX_SIDEBAR_AUTO_SETTLE_AFTER_DAYS (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:91–91](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L91-L91) · SHA-256 `eb4f99feb1e1131a2eac4970d585a84f5342bb796ec28d4eff2dc6c7d9663aaa`

```typescript
export const MAX_SIDEBAR_AUTO_SETTLE_AFTER_DAYS = 90;
```

## SidebarAutoSettleAfterDays (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:92–97](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L92-L97) · SHA-256 `391587dd4a4b1110bd268e7883f4fb36e063a1813bb5fe0a427024e3102d5c22`

```typescript
export const SidebarAutoSettleAfterDays = Schema.Number.check(
  Schema.isBetween({
    minimum: MIN_SIDEBAR_AUTO_SETTLE_AFTER_DAYS,
    maximum: MAX_SIDEBAR_AUTO_SETTLE_AFTER_DAYS,
  }),
);
```

## ProjectProviderInstanceOverride (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1242–1244](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1242-L1244) · SHA-256 `5595ce4561060149a80a6eecd19e2ee676d5ba5d2297c3f228b443444f94d85f`

```typescript
export const ProjectProviderInstanceOverride = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
});
```

## PROJECT_SCOPED_SERVER_SETTING_KEYS (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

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

## ProjectScopedServerSettingKey (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1240–1241](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1240-L1241) · SHA-256 `79ee4f32b9e4492f87f6168c8c8701dec0825b2259329979a0f3292cfd01196e`

```typescript
export type ProjectScopedServerSettingKey = (typeof PROJECT_SCOPED_SERVER_SETTING_KEYS)[number];

```

## ProjectSettingsOverrides (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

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

## ConfiguredDeviceHostId (device.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/device.ts:17–21](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/device.ts#L17-L21) · SHA-256 `e5215e19d323287b8e14b28c8339603c2d36af85b74988307af6dcf280f7058f`

```typescript
const ConfiguredDeviceHostId = DeviceHostId.check(
  Schema.isPattern(/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/),
  Schema.makeFilter((id) => id !== "local" || "The local host id is reserved."),
);

```

## SshDeviceHostConfig (device.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/device.ts:22–30](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/device.ts#L22-L30) · SHA-256 `8d7afca2e21144156ff11124e7b8c86a8501c9b6953b36c0c030185c24d4250c`

```typescript
export const SshDeviceHostConfig = Schema.Struct({
  // Hosts saved before Expo hosts existed carry no kind.
  kind: Schema.Literal("ssh").pipe(Schema.withDecodingDefaultKey(Effect.succeed("ssh" as const))),
  id: ConfiguredDeviceHostId,
  label: TrimmedNonEmptyString,
  target: TrimmedNonEmptyString.check(Schema.isPattern(/^[^\s-][^\s]*$/)),
  identityFile: Schema.optional(TrimmedNonEmptyString),
  port: Schema.optional(Schema.Int.check(Schema.isBetween({ minimum: 1, maximum: 65535 }))),
});
```

## SshDeviceHostConfigs (device.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/device.ts:108–114](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/device.ts#L108-L114) · SHA-256 `939eb3c24345cd82b761b4cac2937eb855ad6be3ffc3d172a5efa088e9ba0f91`

```typescript
export const SshDeviceHostConfigs = Schema.Array(SshDeviceHostConfig).check(uniqueHostIds);

/**
 * Kept apart from the SSH hosts in settings: servers and clients from before
 * Expo hosts decode `deviceHosts` as SSH hosts and would reject the whole file
 * or snapshot over one Expo entry.
 */
```

## EasDeviceHostConfig (device.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/device.ts:37–69](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/device.ts#L37-L69) · SHA-256 `2566731055a7cfcaf63a01859cf5f97a41f2f206499cb1eb6b5fc10dbd388050`

```typescript
export const EasDeviceHostConfig = Schema.Struct({
  kind: Schema.Literal("eas"),
  id: ConfiguredDeviceHostId,
  label: TrimmedNonEmptyString,
  /** Expo project that sessions run under, when the project's app config does not name one. */
  appId: Schema.optional(TrimmedNonEmptyString),
  /**
   * Expo access token, kept in the secret store, or the secret provider to read
   * it from. When empty the server uses EXPO_TOKEN, then the `eas login` session.
   * This is `secretSetting` from settings.ts, which imports this module.
   */
  accessToken: SettingsSecretValue.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed("")),
    Schema.annotateKey({ settingsSecret: true }),
  ),
  /** Expo Simulators needs a paid Expo account, and allows sessions of at most 115 minutes. */
  maxSessionMinutes: Schema.Int.check(Schema.isBetween({ minimum: 1, maximum: 115 })).pipe(
    Schema.withDecodingDefaultKey(Effect.succeed(30)),
  ),
  idleMinutes: Schema.Int.check(Schema.isBetween({ minimum: 1, maximum: 60 })).pipe(
    Schema.withDecodingDefaultKey(Effect.succeed(10)),
  ),
  maxConcurrentSessions: Schema.Int.check(Schema.isBetween({ minimum: 1, maximum: 20 })).pipe(
    Schema.withDecodingDefaultKey(Effect.succeed(2)),
  ),
}).check(
  // Expo requires the idle limit to be smaller than the session limit.
  Schema.makeFilter(
    (host: { readonly idleMinutes: number; readonly maxSessionMinutes: number }) =>
      host.idleMinutes < host.maxSessionMinutes ||
      "Idle minutes must be smaller than session minutes.",
  ),
);
```

## EasDeviceHostConfigs (device.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/device.ts:115–117](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/device.ts#L115-L117) · SHA-256 `5bea7b8fa72f3a229dc699ade99971f28d16152dcb868be58018a75d87d0b5ef`

```typescript
export const EasDeviceHostConfigs = Schema.Array(EasDeviceHostConfig).check(uniqueHostIds);

/** Kept apart from the other host lists for the same reason as Expo hosts. */
```

## SimlockDeviceHostConfig (device.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/device.ts:76–97](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/device.ts#L76-L97) · SHA-256 `a84043053e07d734eb1d5fd9e95c18b7bcda5d12c06d8e307869c3848da987c4`

```typescript
export const SimlockDeviceHostConfig = Schema.Struct({
  kind: Schema.Literal("simlock"),
  id: ConfiguredDeviceHostId,
  label: TrimmedNonEmptyString,
  /** The gateway's origin, such as https://gateway.example.ts.net:4700. */
  gatewayUrl: TrimmedNonEmptyString.check(Schema.isPattern(/^https?:\/\/[^\s/]+\/?$/)),
  /**
   * Leases, drives, watches, and takes input on its own leases. Kept in the secret store, or the
   * secret provider to read it from.
   */
  agentToken: SettingsSecretValue.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed("")),
    Schema.annotateKey({ settingsSecret: true }),
  ),
  maxLeases: Schema.Int.check(Schema.isBetween({ minimum: 1, maximum: 20 })).pipe(
    Schema.withDecodingDefaultKey(Effect.succeed(2)),
  ),
  /** A lease the Device panel keeps alive ends this long after it started. */
  maxLeaseMinutes: Schema.Int.check(Schema.isBetween({ minimum: 5, maximum: 240 })).pipe(
    Schema.withDecodingDefaultKey(Effect.succeed(60)),
  ),
});
```

## SimlockDeviceHostConfigs (device.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/device.ts:118–119](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/device.ts#L118-L119) · SHA-256 `43ea7318a01b77cff2fca985d10706a68c551b31442db71796c179963493c079`

```typescript
export const SimlockDeviceHostConfigs = Schema.Array(SimlockDeviceHostConfig).check(uniqueHostIds);

```

## IDLE_COMPACTION_MODES (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:787–791](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L787-L791) · SHA-256 `702994c39065697d60260bf50d1b7117a829e25236197e96744952b0c67e3771`

```typescript
export const IDLE_COMPACTION_MODES = [
  { value: "onReturn", label: "When you return" },
  { value: "beforeCacheExpires", label: "Before the cache expires (beta)" },
  { value: "off", label: "Never" },
] as const;
```

## IdleCompactionMode (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:792–792](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L792-L792) · SHA-256 `8c5f0327aae1cfe7b95905328706b122cbc6b065196e42bff2dd2452d216f39b`

```typescript
export const IdleCompactionMode = Schema.Literals(IDLE_COMPACTION_MODES.map((mode) => mode.value));
```

## LegacyCompactIdleThreads (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:797–798](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L797-L798) · SHA-256 `ee3a32a6c11b6553245c7e1ad14cdb8f1a446906cf1dae877015a24bdd655c91`

```typescript
const LegacyCompactIdleThreads = Schema.Union([Schema.Boolean, IdleCompactionMode]);

```

## MAX_SNOOZE_PRESET_MINUTES (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:101–101](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L101-L101) · SHA-256 `c4a31e5070d00ef8a6d3c62dbc8b06ef816d5f2042ad234adf71c5c8140de92c`

```typescript
export const MAX_SNOOZE_PRESET_MINUTES = 30 * 24 * 60;
```

## SnoozePresetDay (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:103–113](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L103-L113) · SHA-256 `db8a7b5c23a0c7761cb1fa335f77e5f316e1ebab5c36c89216d8da5a26cbe32a`

```typescript
export const SnoozePresetDay = Schema.Literals([
  "today",
  "tomorrow",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
]);
```

## SnoozePresetSetting (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:116–126](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L116-L126) · SHA-256 `00542676ce4f01b00852768362ca797f97a1752e59bc434d683489bc3d196075`

```typescript
export const SnoozePresetSetting = Schema.Union([
  Schema.Struct({
    kind: Schema.Literal("after"),
    minutes: Schema.Int.check(Schema.isBetween({ minimum: 1, maximum: MAX_SNOOZE_PRESET_MINUTES })),
  }),
  Schema.Struct({
    kind: Schema.Literal("at"),
    day: SnoozePresetDay,
    time: Schema.String.check(Schema.isPattern(/^([01]\d|2[0-3]):[0-5]\d$/)),
  }),
]);
```

## MAX_SNOOZE_PRESETS (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:102–102](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L102-L102) · SHA-256 `d10e36ec18d67e4536c394adc55c8b9edf5f82ee183eeeff75ea5ff574c9d115`

```typescript
export const MAX_SNOOZE_PRESETS = 8;
```

## SnoozePresetSettings (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:128–130](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L128-L130) · SHA-256 `d06c8ac032bc40485387576dd2efcf91026d6aad80a13bbd5bde6b9546a11696`

```typescript
export const SnoozePresetSettings = Schema.Array(SnoozePresetSetting).check(
  Schema.isMaxLength(MAX_SNOOZE_PRESETS),
);
```

## MAX_WORKFLOW_SKIPPED_RUNS_KEPT (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1391–1391](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1391-L1391) · SHA-256 `08182f81f2c9806268ddbf85a232bee6f52ba7ae2f2ac8b6658eabdea13a075f`

```typescript
export const MAX_WORKFLOW_SKIPPED_RUNS_KEPT = 10_000;
```

## WorkflowSkippedRunsKept (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1392–1395](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1392-L1395) · SHA-256 `32de2c94a0be6f186d88c60b7f27ea35c1ee3bb34ab69f5750898e5ec66d01ad`

```typescript
const WorkflowSkippedRunsKept = Schema.Int.check(
  Schema.isBetween({ minimum: 0, maximum: MAX_WORKFLOW_SKIPPED_RUNS_KEPT }),
);

```

## BackgroundActivityProfileSelection (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1138–1143](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1138-L1143) · SHA-256 `06e1f30920e533b91d09495c53b39f219f2ce7ab14ff517be30ad4eed8c90e09`

```typescript
export const BackgroundActivityProfileSelection = Schema.Literals([
  "balanced",
  "performance",
  "battery-saver",
  "custom",
]);
```

## BackgroundActivityProfile (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1130–1134](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1130-L1134) · SHA-256 `8e11f1de9938c4ac060001c1afb018ec0b774275d475c7ca67f5e074f0d7a291`

```typescript
export const BackgroundActivityProfile = Schema.Literals([
  "balanced",
  "performance",
  "battery-saver",
]);
```

## BackgroundActivityOverrides (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1146–1155](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1146-L1155) · SHA-256 `28b69c25a309d31386681b194d6557f940af97f35c2d0f2decf4e6465acbc613`

```typescript
export const BackgroundActivityOverrides = Schema.Struct({
  automaticGitFetchInterval: Schema.optionalKey(Schema.DurationFromMillis),
  providerHealthRefreshInterval: Schema.optionalKey(Schema.DurationFromMillis),
  hostPowerMonitorActiveInterval: Schema.optionalKey(Schema.DurationFromMillis),
  hostPowerMonitorIdleInterval: Schema.optionalKey(Schema.DurationFromMillis),
  pauseWhenHostLocked: Schema.optionalKey(Schema.Boolean),
  pauseWhenHostLowPower: Schema.optionalKey(Schema.Boolean),
  pauseWhenClientLowPower: Schema.optionalKey(Schema.Boolean),
  pauseWhenOnBattery: Schema.optionalKey(Schema.Boolean),
});
```

## DefaultThemePreference (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:300–301](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L300-L301) · SHA-256 `490ac4621b85db855f1b60f05ad440fae5169ea1ba450bc12a8f016cbe853e2b`

```typescript
export const DefaultThemePreference = Schema.String.check(Schema.isMaxLength(64));
// Excluded from RPC patches so t3 theme set can validate syntax and resolvability.
```

## DefaultAppearancePreference (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:305–305](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L305-L305) · SHA-256 `2417bd058f32a16004904c5d122da144cb76f532ddcfa9a98b9fc83e6c01720c`

```typescript
export const DefaultAppearancePreference = Schema.Literals(["", "light", "dark", "system"]);
```

## ENVIRONMENT_MACHINE_KINDS (environment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/environment.ts:36–44](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/environment.ts#L36-L44) · SHA-256 `7e361a56ffcb5080128e8cf5989fdeeced49eacbf9326cccb6a131ac37080599`

```typescript
export const ENVIRONMENT_MACHINE_KINDS = [
  "server",
  "cloud",
  "linux",
  "desktop",
  "laptop",
  "mac-mini",
  "mac-studio",
] as const;
```

## EnvironmentMachineKind (environment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/environment.ts:45–45](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/environment.ts#L45-L45) · SHA-256 `d8f0e12e45207d08d3f49ed0e7fc406ddbaa540b15fb4617065188698d0dd8e9`

```typescript
export const EnvironmentMachineKind = Schema.Literals(ENVIRONMENT_MACHINE_KINDS);
```

## ModelSelectionPatch (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1853–1858](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1853-L1858) · SHA-256 `2b332e4f717e07b9945304700f48e9e95f383dfa43de8eda10b916d50ad6480d`

```typescript
const ModelSelectionPatch = Schema.Struct({
  instanceId: Schema.optionalKey(ProviderInstanceId),
  model: Schema.optionalKey(TrimmedNonEmptyString),
  options: Schema.optionalKey(ProviderOptionSelections),
});

```

## SourceControlHostSettings (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1069–1069](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1069-L1069) · SHA-256 `1447984008e0b92399d3c71b5133266d14103f3848ca82b165b96256b7af660c`

```typescript
export const SourceControlHostSettings = Schema.Record(Schema.String, Schema.Unknown);
```

## ProviderDriverKind (providerInstance.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/providerInstance.ts:17–17](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/providerInstance.ts#L17-L17) · SHA-256 `720e3b19d47cae7713d7d3da59725b4d7f07cfc486436b833683967a6a7ee4b9`

```typescript
export const ProviderDriverKind = slugSchema.pipe(Schema.brand("ProviderDriverKind"));
```

## ENVIRONMENT_VARIABLE_NAME_MAX_CHARS (providerInstance.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/providerInstance.ts:9–9](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/providerInstance.ts#L9-L9) · SHA-256 `1f79d6c09ab96fba1378ba59d6a192a5e5a1cc7e9e1096e442968401aeb6613f`

```typescript
const ENVIRONMENT_VARIABLE_NAME_MAX_CHARS = 128;
```

## ENVIRONMENT_VARIABLE_NAME_PATTERN (providerInstance.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/providerInstance.ts:10–11](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/providerInstance.ts#L10-L11) · SHA-256 `6e68105a4a8687451372fa99763f6e18cd82133f4de1596638a2c395e05a4147`

```typescript
const ENVIRONMENT_VARIABLE_NAME_PATTERN = /^[a-zA-Z_][a-zA-Z0-9_]*$/;

```

## ProviderInstanceEnvironmentVariableName (providerInstance.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/providerInstance.ts:25–28](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/providerInstance.ts#L25-L28) · SHA-256 `6eb2eedd96006f46d11c7265f513d5c4fab97d8efb21866f72670f21621339b7`

```typescript
export const ProviderInstanceEnvironmentVariableName = TrimmedNonEmptyString.check(
  Schema.isMaxLength(ENVIRONMENT_VARIABLE_NAME_MAX_CHARS),
  Schema.isPattern(ENVIRONMENT_VARIABLE_NAME_PATTERN),
);
```

## StoredProviderInstanceEnvironmentVariable (providerInstance.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/providerInstance.ts:40–47](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/providerInstance.ts#L40-L47) · SHA-256 `cf3f9a1e5ecf5571114c84c644aa456659c1d04a8dd1973d0d88e8192254e3c8`

```typescript
const StoredProviderInstanceEnvironmentVariable = Schema.Struct({
  name: ProviderInstanceEnvironmentVariableName,
  value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(""))),
  sensitive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  valueRedacted: Schema.optionalKey(Schema.Boolean),
  secret: Schema.optionalKey(SecretReference),
});

```

## ProviderInstanceEnvironmentVariableValue (providerInstance.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/providerInstance.ts:32–39](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/providerInstance.ts#L32-L39) · SHA-256 `8ee12271ced6ede0d3fb6fda5f38fb4f51126dcda04324aa466ded015b5360be`

```typescript
const ProviderInstanceEnvironmentVariableValue = Schema.Struct({
  name: ProviderInstanceEnvironmentVariableName,
  value: Schema.Union([Schema.String, SecretReference]),
  sensitive: Schema.Boolean,
  valueRedacted: Schema.optionalKey(Schema.Boolean),
});

// A reference is encoded beside an empty value so older servers and clients still decode it.
```

## ProviderInstanceEnvironmentVariable (providerInstance.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/providerInstance.ts:48–63](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/providerInstance.ts#L48-L63) · SHA-256 `5adccb14143b4b255d59807daf549d296543972bd719d0b8c931627ef0487d0d`

```typescript
export const ProviderInstanceEnvironmentVariable = StoredProviderInstanceEnvironmentVariable.pipe(
  Schema.decodeTo(
    Schema.toType(ProviderInstanceEnvironmentVariableValue),
    SchemaTransformation.transform<
      typeof ProviderInstanceEnvironmentVariableValue.Type,
      typeof StoredProviderInstanceEnvironmentVariable.Type
    >({
      decode: ({ secret, ...variable }) =>
        secret === undefined ? variable : { ...variable, value: secret, sensitive: true },
      encode: ({ value, ...variable }) =>
        typeof value === "string"
          ? { ...variable, value }
          : { ...variable, value: "", secret: value },
    }),
  ),
);
```

## ProviderInstanceEnvironment (providerInstance.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/providerInstance.ts:66–66](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/providerInstance.ts#L66-L66) · SHA-256 `2d180fc040efa3736475f18ff502b72821b23938e7fb9a723784736997d79e27`

```typescript
export const ProviderInstanceEnvironment = Schema.Array(ProviderInstanceEnvironmentVariable);
```

## ProviderInstanceConfig (providerInstance.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/providerInstance.ts:75–82](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/providerInstance.ts#L75-L82) · SHA-256 `b18c44901637197c1e7de73a556f54e223bc3bd47827d2111338c8f44c948252`

```typescript
export const ProviderInstanceConfig = Schema.Struct({
  driver: ProviderDriverKind,
  displayName: Schema.optional(TrimmedNonEmptyString),
  accentColor: Schema.optional(TrimmedNonEmptyString),
  environment: Schema.optionalKey(ProviderInstanceEnvironment),
  enabled: Schema.optionalKey(Schema.Boolean),
  config: Schema.optionalKey(Schema.Unknown),
});
```

## UsageLimitSourceId (usageLimitSourceId.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/usageLimitSourceId.ts:4–4](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/usageLimitSourceId.ts#L4-L4) · SHA-256 `bcbd4761658e190cdf66e630f6b142a6172266483397f9ff34f7b921e76acdab`

```typescript
export const UsageLimitSourceId = Schema.String.pipe(Schema.brand("UsageLimitSourceId"));
```

## UsageLimitSourceConfig (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:968–977](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L968-L977) · SHA-256 `a03e37b0e747272eabe21af5797146ad882faaa1620d5b74f904c8f3b25e49e4`

```typescript
export const UsageLimitSourceConfig = Schema.Struct({
  kind: Schema.Literals(["cliproxy", "http"]),
  label: Schema.optional(TrimmedNonEmptyString),
  url: TrimmedNonEmptyString,
  managementKey: SettingsSecretValue.pipe(
    Schema.withDecodingDefault(Effect.succeed("")),
    secretSetting,
  ),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
});
```

## TextGeneratorKind (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:980–980](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L980-L980) · SHA-256 `4a0d4e8cad30613aa4200dc462c44202b786e287954b66e337e73459fbf4861f`

```typescript
export const TextGeneratorKind = Schema.Literals(["openaiCompatible", "anthropic"]);
```

## TextGeneratorBaseUrl (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:983–1001](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L983-L1001) · SHA-256 `797cf64362172e331f342718d56597e1791f4e95b400bb19e7babb5327d32dbb`

```typescript
const TextGeneratorBaseUrl = TrimmedNonEmptyString.check(
  Schema.isMaxLength(2048),
  Schema.makeFilter((value) => {
    try {
      const url = new URL(value);
      return (
        (url.protocol === "http:" || url.protocol === "https:") &&
        !url.username &&
        !url.password &&
        !url.search &&
        !url.hash
      );
    } catch {
      return false;
    }
  }),
);

/** A model API that only generates text. Its key shares the id namespace with provider instances. */
```

## TextGeneratorConfig (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1002–1008](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1002-L1008) · SHA-256 `9b3e4ad760a8e0e5ad5b7ea7005951be4f2df4600c3799ff9bcd2615b0a559f0`

```typescript
export const TextGeneratorConfig = Schema.Struct({
  kind: TextGeneratorKind,
  label: Schema.optional(TrimmedNonEmptyString),
  baseUrl: TextGeneratorBaseUrl,
  apiKey: SettingsSecretValue.pipe(Schema.withDecodingDefault(Effect.succeed("")), secretSetting),
  enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
});
```

## SecretProviderKind (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1049–1049](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1049-L1049) · SHA-256 `607befb2a915f2f506b55ab20f771ea0e8998db47370d9d17156de2c8d20e870`

```typescript
export const SecretProviderKind = SecretProviderSlug.pipe(Schema.brand("SecretProviderKind"));
```

## SecretProviderConfig (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1055–1059](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1055-L1059) · SHA-256 `ef9a91143f4cc99f244d95f9b645959d50978a65e92c3a564795ac45511284c4`

```typescript
export const SecretProviderConfig = Schema.Struct({
  kind: SecretProviderKind,
  label: TrimmedNonEmptyString,
  config: Schema.optionalKey(Schema.Unknown),
});
```

## SecretProviderLabel (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1052–1054](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1052-L1054) · SHA-256 `c73f50124d722c947217acdc54544059feea15bc9a375f3f11fc612a7b44438d`

```typescript
export const SecretProviderLabel = TrimmedNonEmptyString.check(Schema.isMaxLength(64));

/** Kinds decode their own config; unknown-kind envelopes round-trip verbatim across versions. */
```

## SecretProviderConfigWrite (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1064–1068](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1064-L1068) · SHA-256 `4bb728c6124d3f4c47a245fe5ededdd036edfa07d1c62f886d47a4111cc21571`

```typescript
const SecretProviderConfigWrite = Schema.Struct({
  ...SecretProviderConfig.fields,
  label: SecretProviderLabel,
});

```

## UsageHistoryRetentionDays (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:1396–1400](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L1396-L1400) · SHA-256 `2ed7658095bd06260a57bf2bdc7233261c4bdc0a76b3dcd7985d98d33330bad9`

```typescript
const UsageHistoryRetentionDays = Schema.Union([
  Schema.Int.check(Schema.isGreaterThan(0)),
  Schema.Literal("unlimited"),
]);

```

## UsageModelTokenPrice (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:625–630](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L625-L630) · SHA-256 `3e47fd81280203bef43de0da66077d6fa3857035b1683a6464efe53d1055a0e9`

```typescript
const UsageModelTokenPrice = Schema.Number.check(
  Schema.isFinite(),
  Schema.isGreaterThanOrEqualTo(0),
);

/** Omitted cache rates use the input rate. */
```

## UsageModelPriceOverride (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/settings.ts:631–636](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/settings.ts#L631-L636) · SHA-256 `0443e68de21e564fc86e2ed14c115ce88008cc69945dfc8009646041d035114d`

```typescript
export const UsageModelPriceOverride = Schema.Struct({
  inputCostPerMillionTokens: UsageModelTokenPrice,
  outputCostPerMillionTokens: UsageModelTokenPrice,
  cacheReadCostPerMillionTokens: Schema.optionalKey(UsageModelTokenPrice),
  cacheWriteCostPerMillionTokens: Schema.optionalKey(UsageModelTokenPrice),
});
```

## ServerSettingsPatch (settings.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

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

## HtmlPath (tools.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[apps/server/src/mcp/toolkits/html/tools.ts:23–26](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/toolkits/html/tools.ts#L23-L26) · SHA-256 `e21305e7da999613e55bbdea960cfdf7b942dd1b6f18e7f6ed0bb3e6e0e71a90`

```typescript
const HtmlPath = Schema.String.annotate({
  description: "Absolute .html file path.",
});

```

## Html (tools.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[apps/server/src/mcp/toolkits/html/tools.ts:19–22](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/toolkits/html/tools.ts#L19-L22) · SHA-256 `c428b415958126a2193d9f0f163782bd052b19d7b5f69f09d2dbbb4a69276120`

```typescript
const Html = Schema.String.check(Schema.isMinLength(1), Schema.isMaxLength(512_000)).annotate({
  description: "Inline HTML.",
});

```

## IssueListState (issue.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/issue.ts:67–67](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/issue.ts#L67-L67) · SHA-256 `52b82686f2cc077949d90bed7efd622facb971516448f862feff5413c34c133f`

```typescript
export const IssueListState = Schema.Literals(["all", "open", "closed"]);
```

## RepositoryIdentityLocator (environment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/environment.ts:246–250](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/environment.ts#L246-L250) · SHA-256 `af1577292e9fa9e5e852138c4967ab873bfa49d40630309240aaf8b916ea0fb1`

```typescript
export const RepositoryIdentityLocator = Schema.Struct({
  source: Schema.Literal("git-remote"),
  remoteName: TrimmedNonEmptyString,
  remoteUrl: TrimmedNonEmptyString,
});
```

## SourceControlProviderKind (sourceControl.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/sourceControl.ts:6–9](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/sourceControl.ts#L6-L9) · SHA-256 `d0fa6783042e7de56444cb3fe9d94eead3d87e7170687f1ec9dc62cfad7943f5`

```typescript
export const SourceControlProviderKind = TrimmedNonEmptyString.check(
  Schema.isMaxLength(64),
  Schema.isPattern(/^[a-z][a-z0-9-]*$/),
).pipe(Schema.brand("SourceControlProviderKind"));
```

## RepositoryOrigin (environment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/environment.ts:253–257](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/environment.ts#L253-L257) · SHA-256 `5b0de76b460fccc2395c3fb614dbab94825afce6bc2cf9a33f1b7850549d0042`

```typescript
export const RepositoryOrigin = Schema.Struct({
  canonicalKey: TrimmedNonEmptyString,
  remoteUrl: Schema.optionalKey(TrimmedNonEmptyString),
  displayName: Schema.optionalKey(TrimmedNonEmptyString),
});
```

## RepositoryIdentity (environment.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/environment.ts:260–271](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/environment.ts#L260-L271) · SHA-256 `a2db582d95d05a8b39e321c5fedc30011b6ebe4481b1c9fb5681c3b154c721ce`

```typescript
export const RepositoryIdentity = Schema.Struct({
  canonicalKey: TrimmedNonEmptyString,
  locator: RepositoryIdentityLocator,
  webUrl: Schema.optionalKey(TrimmedNonEmptyString),
  /** Work tree root, or the git dir for a bare repository. */
  rootPath: Schema.optionalKey(TrimmedNonEmptyString),
  displayName: Schema.optionalKey(TrimmedNonEmptyString),
  provider: Schema.optionalKey(SourceControlProviderKind),
  owner: Schema.optionalKey(TrimmedNonEmptyString),
  name: Schema.optionalKey(TrimmedNonEmptyString),
  origin: Schema.optionalKey(RepositoryOrigin),
});
```

## UnknownUnionMember (baseSchemas.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/baseSchemas.ts:182–191](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/baseSchemas.ts#L182-L191) · SHA-256 `a0c5ef52ec3d0ed986af0d27bd655c1a0291ab3cc9178b16bab5960165373a81`

```typescript
export class UnknownUnionMember<Tag extends string = string> {
  readonly tag: Tag;
  readonly value: string;
  constructor(tag: Tag, value: string) {
    this.tag = tag;
    this.value = value;
  }
}

/** Unknown members are decode-only; encoding one fails. */
```

## ForwardCompatibleUnion (baseSchemas.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/baseSchemas.ts:192–218](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/baseSchemas.ts#L192-L218) · SHA-256 `c4404c7df171b4565556fb87a9f1f1b7264a1270df67bd3cd48a915adaacb19a`

```typescript
export const ForwardCompatibleUnion = <
  const Members extends ReadonlyArray<Schema.Top & { readonly fields: object }>,
  const Tag extends string,
>(
  members: Members,
  tag: Tag,
) => {
  const known = knownTags(members, tag);
  const unknownMember = Schema.Struct({
    [tag]: Schema.String.check(
      Schema.makeFilter(
        (value: string) => !known.has(value) || `A known ${tag} must decode in full.`,
      ),
    ),
  } as Record<Tag, Schema.String>).pipe(
    Schema.decodeTo(Schema.instanceOf(UnknownUnionMember<Tag>), {
      decode: SchemaGetter.transform(
        (raw: Record<string, string>) => new UnknownUnionMember(tag, raw[tag]!),
      ),
      encode: SchemaGetter.forbidden(() => `Unknown ${tag} values are never sent.`),
    }),
  );
  return Schema.Union([...members, unknownMember]) as unknown as ForwardCompatibleUnion<
    Members,
    Tag
  >;
};
```

## ProjectLucideIconName (project.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/project.ts:98–102](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/project.ts#L98-L102) · SHA-256 `604dfd908e1971153e1f81ce735ceb145189f7e86f319e1f52c34174a630432a`

```typescript
const ProjectLucideIconName = TrimmedNonEmptyString.check(
  Schema.isMaxLength(64),
  Schema.isPattern(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
);

```

## ProjectIconColor (project.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/project.ts:76–95](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/project.ts#L76-L95) · SHA-256 `bdea6694c6040ac1dcf21a6f8a6833a0ec17f516bb42c71f5eb88a3c69a90d94`

```typescript
export const ProjectIconColor = Schema.Literals([
  "gray",
  "red",
  "orange",
  "amber",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "blue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "pink",
  "rose",
]);
```

## ProjectLucideIcon (project.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/project.ts:111–115](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/project.ts#L111-L115) · SHA-256 `f66873de49518e08b67fdcd39ee6b56ee3708a50e4fa3dbf7e6d6deac3ac39e4`

```typescript
const ProjectLucideIcon = Schema.Struct({
  kind: Schema.Literal("lucide"),
  name: ProjectLucideIconName,
  color: ProjectIconColor,
});
```

## ProjectEmoji (project.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/project.ts:103–105](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/project.ts#L103-L105) · SHA-256 `510cf6fc64704f1110877aaae6f4d7c771e88e90bc7e9fbc11334ce79b69b735`

```typescript
const ProjectEmoji = TrimmedNonEmptyString.check(Schema.isMaxLength(32));

// Grapheme-count validation belongs to the server command boundary, not snapshot decoding.
```

## ProjectEmojiIcon (project.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/project.ts:116–119](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/project.ts#L116-L119) · SHA-256 `bba34b8a567ba85ea8cc34efb195eda0a5fefadcb4a294b56bf2a68862f9578d`

```typescript
const ProjectEmojiIcon = Schema.Struct({
  kind: Schema.Literal("emoji"),
  emoji: ProjectEmoji,
});
```

## ProjectMonogramText (project.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/project.ts:106–110](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/project.ts#L106-L110) · SHA-256 `ac6e5f10ec2c5b59c2a9206c61b0072942fe598e057b5d25f818180278714d1c`

```typescript
export const ProjectMonogramText = TrimmedNonEmptyString.check(
  Schema.isMaxLength(32),
  Schema.isPattern(/^[\p{L}\p{N}][\p{L}\p{N}\p{M}\u200c\u200d]*$/u),
);

```

## ProjectMonogramIcon (project.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/project.ts:120–124](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/project.ts#L120-L124) · SHA-256 `08cd97a709b87c4e6f08c3c949ae442e15ab989b7e4a672f78020805f885c0b8`

```typescript
const ProjectMonogramIcon = Schema.Struct({
  kind: Schema.Literal("monogram"),
  text: ProjectMonogramText,
  color: ProjectIconColor,
});
```

## ProjectIconOverride (project.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/project.ts:131–135](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/project.ts#L131-L135) · SHA-256 `4aa3419702f7a8d9ff3284def9e486e08ba147107c591f8c1d1d84ef27906dad`

```typescript
export const ProjectIconOverride = Schema.Union([
  ProjectLucideIcon,
  ProjectEmojiIcon,
  ProjectMonogramIcon,
]);
```

## ProjectIconMember (project.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/project.ts:148–149](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/project.ts#L148-L149) · SHA-256 `636e234ccf00b7d4399c9b83f54a6e5fed1b091e8e6519754c4085f6471fd622`

```typescript
type ProjectIconMember = (typeof projectIconMembers)[number]["Type"];

```

## ReceivedProjectIcon (project.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/project.ts:168–180](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/project.ts#L168-L180) · SHA-256 `062e4be051693f8ef5b1195197a2e6dc87319065631e8e9470c487526b9f67d2`

```typescript
export const ReceivedProjectIcon = ForwardCompatibleUnion(projectIconMembers, "kind").pipe(
  Schema.decodeTo(
    Schema.NullOr(Schema.toType(ProjectIconOverride)),
    SchemaTransformation.transform<
      ProjectIconOverride | null,
      ProjectIconMember | UnknownUnionMember<"kind">
    >({
      decode: (icon) => (isUnknownUnionMember(icon) ? null : fromLegacyMonogram(icon)),
      encode: (icon) => icon as ProjectIconMember,
    }),
  ),
);

```

## ProjectTrackedFolder (project.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/project.ts:56–64](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/project.ts#L56-L64) · SHA-256 `42fe06b2037e205bd1085694d4f80506a788e90e85274f74ce362bbee6ef67e7`

```typescript
export const ProjectTrackedFolder = Schema.Struct({
  path: TrimmedNonEmptyString,
  name: TrimmedNonEmptyString.check(Schema.isMaxLength(128)),
  /**
   * The server found this repository inside the project folder and keeps the entry in step with
   * the disk. Absent on a folder someone added.
   */
  discovered: Schema.optional(Schema.Boolean),
});
```

## PROJECT_TRACKED_FOLDERS_MAX (project.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/project.ts:50–55](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/project.ts#L50-L55) · SHA-256 `c39c238da06c032c5676e2fc06e13770949030e6672d4e0d10875298d3976cfa`

```typescript
export const PROJECT_TRACKED_FOLDERS_MAX = 128;

/**
 * A folder the project works in besides its home folder. Paths are absolute and only mean
 * something on the project's own environment. Git folders get their own history and review.
 */
```

## ProjectTrackedFolders (project.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/project.ts:72–75](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/project.ts#L72-L75) · SHA-256 `90f1300a45c136b62e028f7281bac9a6e77caed0c007b52f0669fb13cba4a2dc`

```typescript
export const ProjectTrackedFolders = Schema.Array(ProjectTrackedFolder).check(
  Schema.isMaxLength(PROJECT_TRACKED_FOLDERS_MAX),
);

```

## Project (project.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/project.ts:181–200](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/project.ts#L181-L200) · SHA-256 `18440df7631de61ae043997195874cf5002dec1d83a41e40bca0652713913bcc`

```typescript
export const Project = Schema.Struct({
  id: ProjectId,
  title: TrimmedNonEmptyString,
  workspaceRoot: TrimmedNonEmptyString,
  repositoryIdentity: Schema.optional(Schema.NullOr(RepositoryIdentity)),
  faviconPath: Schema.optional(Schema.NullOr(TrimmedNonEmptyString)),
  projectIcon: Schema.optional(Schema.NullOr(ReceivedProjectIcon)),
  defaultModelSelection: Schema.NullOr(ModelSelection),
  defaultThreadEnvMode: Schema.optional(Schema.NullOr(ThreadEnvMode)),
  // Opt-in because background sync performs network I/O and may move the checkout.
  autoPull: Schema.optional(Schema.Boolean),
  scripts: Schema.Array(ProjectScript),
  // Absent from older servers; that means a single-folder project.
  trackedFolders: Schema.optional(ProjectTrackedFolders),
  pinnedAt: Schema.optional(Schema.NullOr(IsoDateTime)),
  archivedAt: Schema.optional(Schema.NullOr(IsoDateTime)),
  createdAt: IsoDateTime,
  updatedAt: IsoDateTime,
  deletedAt: Schema.NullOr(IsoDateTime),
});
```

## IssueTargetInput (tools.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[apps/server/src/mcp/toolkits/issues/tools.ts:40–56](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/toolkits/issues/tools.ts#L40-L56) · SHA-256 `718dfb170bdd314b01755b63347556d1b76b7cdd297f50bf80913f88cceff3c8`

```typescript
export const IssueTargetInput = Schema.Struct({
  url: Schema.optional(
    TrimmedNonEmptyString.annotate({
      description: "The issue's web URL. Preferred when you have it.",
    }),
  ),
  key: Schema.optional(
    TrimmedNonEmptyString.annotate({
      description: "The issue's key in the project's tracker, such as its number.",
    }),
  ),
  projectId: Schema.optional(
    ProjectId.annotate({
      description: "Project whose tracker holds key. Defaults to this thread's project.",
    }),
  ),
});
```

## ThreadTargetInput (tools.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[apps/server/src/mcp/toolkits/issues/tools.ts:59–64](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/toolkits/issues/tools.ts#L59-L64) · SHA-256 `7d266110a9f1c15772a18c9b66b14671ae68918105aedba5548dac652115ae9d`

```typescript
const ThreadTargetInput = Schema.Struct({
  threadId: Schema.optional(
    ThreadId.annotate({ description: "Thread to act on. Omit for this thread." }),
  ),
});

```

## OrchestratorMcpCapabilitiesInput (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:644–651](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L644-L651) · SHA-256 `ab346d693b7f1f4c5bdc3d7f6d28472c79e148296b1fc122708055d48f23aaa0`

```typescript
export const OrchestratorMcpCapabilitiesInput = Schema.Struct({
  environmentId: OrchestratorMcpEnvironmentTarget,
  search: Schema.optional(
    TrimmedNonEmptyString.check(Schema.isMaxLength(200)).annotate({
      description: "Match model ids and labels. Replaces the short list.",
    }),
  ),
});
```

## OrchestratorMcpPrompt (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:48–48](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L48-L48) · SHA-256 `f21e4c2fe2bbf76cee99bd82f7e71f42c08c47e8bfae53d8189bd88bfd8b84e9`

```typescript
const OrchestratorMcpPrompt = TrimmedNonEmptyString.check(Schema.isMaxLength(120_000));
```

## OrchestratorMcpTargetOptionsFromRecord (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:75–91](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L75-L91) · SHA-256 `cdad1a65f9cf1b324c43cd8086b5111adb217732b1949cb83bb87cb5f666ab87`

```typescript
const OrchestratorMcpTargetOptionsFromRecord = Schema.Record(
  Schema.String,
  ProviderOptionSelectionValue,
).pipe(
  Schema.decodeTo(
    Schema.Array(ProviderOptionSelection),
    SchemaTransformation.transformEffect({
      decode: (record) =>
        Effect.succeed(Object.entries(record).map(([id, value]) => ({ id, value }))),
      encode: (selections: ReadonlyArray<ProviderOptionSelection>) =>
        Effect.succeed(
          Object.fromEntries(selections.map((selection) => [selection.id, selection.value])),
        ),
    }),
  ),
);

```

## OrchestratorMcpTargetOptions (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:92–95](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L92-L95) · SHA-256 `df4334a95235698d7ed69c23ac49eb91ba7cf81625073879d2694f0d4702b476`

```typescript
export const OrchestratorMcpTargetOptions = Schema.Union([
  Schema.Array(ProviderOptionSelection),
  OrchestratorMcpTargetOptionsFromRecord,
]);
```

## OrchestratorMcpTarget (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:98–128](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L98-L128) · SHA-256 `c3acd0310c743c96e14914a634d6528952932fd29fe9f13aa00c6c34281b8f1d`

```typescript
export const OrchestratorMcpTarget = Schema.Struct({
  providerInstanceId: Schema.optional(
    ProviderInstanceId.annotate({
      description: "Provider instance id from `orchestrator_capabilities`.",
    }),
  ),
  driverKind: Schema.optional(
    ProviderDriverKind.annotate({
      description: "Prefer `providerInstanceId`.",
    }),
  ),
  model: Schema.optional(TrimmedNonEmptyString),
  options: Schema.optional(
    OrchestratorMcpTargetOptions.annotate({
      description:
        "Ids vary by provider; see `orchestrator_capabilities`. Given values override inherited. [] or {} clears.",
    }),
  ),
  environmentId: Schema.optional(
    EnvironmentId.annotate({
      description:
        "Linked environment to run in. Provider and model default to yours; others come from `orchestrator_capabilities` with this `environmentId`.",
    }),
  ),
  projectId: Schema.optional(
    ProjectId.annotate({
      description:
        "With `environmentId`: its project to run in. Default: the one with this project's repository.",
    }),
  ),
});
```

## OrchestratorMcpTitle (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:49–49](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L49-L49) · SHA-256 `dabe3966b00122c41c6dfaa7660f68b728cc1253d925caa8b3865be2ef053b9e`

```typescript
const OrchestratorMcpTitle = TrimmedNonEmptyString.check(Schema.isMaxLength(512));
```

## OrchestratorMcpTaskRole (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:140–147](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L140-L147) · SHA-256 `948fb83712bccef6d56d832266745df35329a93b7e20d406555ffbc264a26661`

```typescript
export const OrchestratorMcpTaskRole = Schema.Literals([
  "implementation",
  "research",
  "review",
  "design",
  "test",
  "general",
]);
```

## OrchestratorMcpClientRequestId (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:50–60](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L50-L60) · SHA-256 `fa77991ae04e9768329e24b84ef59ed75c6eb4ac741ecfb6d3a949ffa36eafef`

```typescript
export const OrchestratorMcpClientRequestId = TrimmedNonEmptyString.check(Schema.isMaxLength(256))
  .check(
    Schema.makeFilter((value) =>
      hasOnlyPairedSurrogates(value)
        ? true
        : "clientRequestId must contain valid paired Unicode surrogates.",
    ),
  )
  .annotate({ description: "Reuse it to retry the same call. A new call gets a new key." });

// OpenCode 1.15 serializes nested MCP union objects as JSON strings; decode that form at the boundary.
```

## OrchestratorMcpRuntimeMode (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:131–131](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L131-L131) · SHA-256 `cdef7179328cc8a5938d8c3a0098ae91fbdc77d719aab77ebd2e2a9d7b236ace`

```typescript
export const OrchestratorMcpRuntimeMode = Schema.Union([Schema.Literal("inherit"), RuntimeMode]);
```

## ProviderInteractionMode (providerPolicy.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/providerPolicy.ts:45–45](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/providerPolicy.ts#L45-L45) · SHA-256 `c8325b191917b546d0a43208afd1c16bd4211e03d0ea68d5eed037a15a76766a`

```typescript
export const ProviderInteractionMode = Schema.Literals(["default", "plan"]);
```

## OrchestratorMcpInteractionMode (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:134–137](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L134-L137) · SHA-256 `b3cbbcbaf7db6e82352dc6ebd2fbb70d4646c189a93f31806b46421357505027`

```typescript
export const OrchestratorMcpInteractionMode = Schema.Union([
  Schema.Literal("inherit"),
  ProviderInteractionMode,
]);
```

## OrchestratorMcpDelegateTaskInput (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:171–202](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L171-L202) · SHA-256 `b98ddf58e8082bfca6af1730aa1683b2e80a5ba131e0daf4be04f28438dffc93`

```typescript
export const OrchestratorMcpDelegateTaskInput = Schema.Struct({
  task: OrchestratorMcpPrompt,
  // Some providers send the whole target object as JSON text.
  target: Schema.optional(
    Schema.Union([OrchestratorMcpTarget, Schema.fromJsonString(OrchestratorMcpTarget)]),
  ),
  title: Schema.optional(OrchestratorMcpTitle),
  role: Schema.optional(OrchestratorMcpTaskRole),
  isolation: Schema.optional(
    Schema.Literals(["shared", "worktree"]).annotate({
      description:
        "'shared' (default): parent checkout. 'worktree': new prepared checkout from the parent commit, for a separate checkout or PR per child. Uncommitted edits stay out.",
    }),
  ),
  mode: Schema.optional(
    Schema.Literals(["async", "wait"]).annotate({
      description:
        "Default 'async'. 'wait' only if this turn needs the result. A question or approval ends the wait.",
    }),
  ),
  timeoutMs: Schema.optional(Schema.Finite).annotate({
    description: "Mode 'wait' only. At most 45 s. A timeout does not cancel the child.",
  }),
  clientRequestId: Schema.optional(OrchestratorMcpClientRequestId),
  runtimeMode: Schema.optional(
    OrchestratorMcpRuntimeMode.annotate({
      description:
        "Omit unless the user asks for a supervised child. Narrow modes pause for human approval, not read-only. Above yours is rejected.",
    }),
  ),
  interactionMode: Schema.optional(OrchestratorMcpInteractionMode),
});
```

## NodeId (baseSchemas.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/baseSchemas.ts:309–309](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/baseSchemas.ts#L309-L309) · SHA-256 `a620e6f3ba9cfeac16558916925db6faae125e81466311b5df99b40d704891fb`

```typescript
export const NodeId = makeEntityId("NodeId");
```

## OrchestratorMcpTaskStatusInput (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:260–262](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L260-L262) · SHA-256 `e861e121406978e4a4b3891512b34b3e053c6a9484bd2cd99c2f4f3d480c210f`

```typescript
export const OrchestratorMcpTaskStatusInput = Schema.Struct({
  taskId: NodeId,
});
```

## OrchestratorMcpTaskCancelInput (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:265–269](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L265-L269) · SHA-256 `436417111b0a667639ee4a23d4108fa3e772e0710f8916e81d9407e35d6a4f97`

```typescript
export const OrchestratorMcpTaskCancelInput = Schema.Struct({
  taskId: NodeId,
  reason: Schema.optional(Schema.String.check(Schema.isMaxLength(2_000))),
  clientRequestId: Schema.optional(OrchestratorMcpClientRequestId),
});
```

## OrchestrationV2StopWorkflowInput (orchestrationV2.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestrationV2.ts:4522–4525](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestrationV2.ts#L4522-L4525) · SHA-256 `e26f6f51e72a7148d5b08883b0f6236377202691e1ab71e16c0b5d63b32d6368`

```typescript
export const OrchestrationV2StopWorkflowInput = Schema.Struct({
  threadId: ThreadId,
  subagentId: NodeId,
});
```

## OrchestratorMcpProjectTarget (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:328–338](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L328-L338) · SHA-256 `82888a479f625fe0f717a22db5d7646cff6039d340f33e8c6cfdad4965331a4b`

```typescript
const OrchestratorMcpProjectTarget = Schema.optional(
  ProjectId.annotate({
    description: "Project to use. Default: your thread's project. Required outside a thread.",
  }),
);

/**
 * A linked environment to act in instead of this one. The tools that take it
 * forward the call there, where the link's access and the caller's own modes
 * both apply.
 */
```

## ScheduledTaskIntervalMs (scheduledTask.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/scheduledTask.ts:27–28](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/scheduledTask.ts#L27-L28) · SHA-256 `3d1cfd71936a135ec2edf858241b1b1c485f629664e3b490f9dd1d29acba808c`

```typescript
const ScheduledTaskIntervalMs = Schema.Int.check(Schema.isGreaterThan(0));

```

## MIN_SCHEDULED_TASK_INTERVAL_MS (scheduledTask.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/scheduledTask.ts:25–26](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/scheduledTask.ts#L25-L26) · SHA-256 `dd1b38e6215224d71ec84a4e8bb88dc152fcc68092474aafaa88d9db971578cc`

```typescript
export const MIN_SCHEDULED_TASK_INTERVAL_MS = 60_000;

```

## TimeOfDay (scheduledTask.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/scheduledTask.ts:21–24](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/scheduledTask.ts#L21-L24) · SHA-256 `e92af22420b124ead5ea66c5a8a21eda26c0e100e1751294bf7466fd62b15745`

```typescript
const TimeOfDay = TrimmedNonEmptyString.check(
  Schema.isPattern(/^([01]?\d|2[0-3]):([0-5]\d)$/),
).annotate({ description: "Local time as HH:MM, such as 09:30." });

```

## ScheduledTaskFixedTimeSchedule (scheduledTask.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/scheduledTask.ts:34–47](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/scheduledTask.ts#L34-L47) · SHA-256 `c2bf714764b6dc7cdcbc7463c49b9c12e4f59d4160d6414dd5c45a41eb6db5da`

```typescript
const ScheduledTaskFixedTimeSchedule = Schema.Struct({
  type: Schema.Literal("fixed_time"),
  timeOfDay: TimeOfDay,
  weekdays: Schema.optional(
    Schema.Array(
      Schema.Int.check(Schema.isBetween({ minimum: 0, maximum: 6 })).annotate({
        description: "Weekday. 0 is Sunday, 6 is Saturday.",
      }),
    ).annotate({
      description: "Default: every day.",
    }),
  ),
});

```

## ScheduledTaskOnceSchedule (scheduledTask.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/scheduledTask.ts:67–75](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/scheduledTask.ts#L67-L75) · SHA-256 `780098dad02faf28dd967887ea49c9e7dedb76b84093193c6cfc31cff30c2d54`

```typescript
const ScheduledTaskOnceSchedule = Schema.Struct({
  type: Schema.Literal("once"),
  runAt: TrimmedNonEmptyString.check(
    Schema.makeFilter(
      (value) => isIsoWithOffset(value) || "Expected an ISO date and time with an offset.",
    ),
  ),
});

```

## ScheduledTaskWebhookSignatureFields (scheduledTask.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/scheduledTask.ts:76–85](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/scheduledTask.ts#L76-L85) · SHA-256 `9b0587a4d229c55e94b0ee7a7a0dd6881c5b4e7ef8158bd644979108f6dfeae6`

```typescript
const ScheduledTaskWebhookSignatureFields = {
  header: TrimmedNonEmptyString.annotate({
    description: "Header with the signature, such as x-hub-signature-256.",
  }),
  encoding: Schema.Literals(["hex", "base64"]),
  prefix: Schema.String.annotate({
    description: "Text before the digest, such as 'sha256='. Empty for none.",
  }),
};

```

## SecretRef (baseSchemas.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/baseSchemas.ts:358–358](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/baseSchemas.ts#L358-L358) · SHA-256 `c25cd98cb9d7060faec3409735a04938d2600da6bc6bf57a9f19d324839e5686`

```typescript
export const SecretRef = makeEntityId("SecretRef");
```

## MAX_WEBHOOK_DELIVERY_AGE_MINUTES (scheduledTask.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/scheduledTask.ts:92–93](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/scheduledTask.ts#L92-L93) · SHA-256 `1c1b4ad66958fc496d3d004187d0340e1f9b945e3ac5a57fb429b1fcfc8b2a40`

```typescript
export const MAX_WEBHOOK_DELIVERY_AGE_MINUTES = 24 * 60;

```

## WebhookMaxDeliveryAgeMinutes (scheduledTask.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/scheduledTask.ts:94–99](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/scheduledTask.ts#L94-L99) · SHA-256 `3580e8df63123eb611a7bf0cc9e1512f005878ac98956a5e58e849d8b7919e55`

```typescript
const WebhookMaxDeliveryAgeMinutes = Schema.Int.check(
  Schema.isBetween({ minimum: 1, maximum: MAX_WEBHOOK_DELIVERY_AGE_MINUTES }),
).annotate({
  description: "Skip requests held offline over this many minutes. Omit to run all.",
});

```

## WebhookDedupeTemplate (scheduledTask.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/scheduledTask.ts:107–108](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/scheduledTask.ts#L107-L108) · SHA-256 `0a1410b5b66f011e3a0bbb4f804de0b237f9fe31bd0d3d1d360a43a46adb531b`

```typescript
const WebhookDedupeTemplate = Schema.String.check(Schema.makeFilter(isWebhookDedupeTemplate));

```

## ScheduledTaskWebhookDedupe (scheduledTask.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/scheduledTask.ts:109–118](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/scheduledTask.ts#L109-L118) · SHA-256 `75ee48d950d3425073dbfdd36541c1a6d8a01d43d0e594ae74ef7b521e17ba25`

```typescript
const ScheduledTaskWebhookDedupe = Schema.Struct({
  replayKey: Schema.optional(WebhookDedupeTemplate),
  coalesceKey: Schema.optional(WebhookDedupeTemplate),
  coalesceWindowSeconds: Schema.optional(
    Schema.Int.check(Schema.isBetween({ minimum: 10, maximum: 3600 })),
  ),
}).annotate({
  description: "Replay and coalesce key templates. Window in seconds, default 120.",
});

```

## WebhookFilterPath (scheduledTask.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/scheduledTask.ts:121–128](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/scheduledTask.ts#L121-L128) · SHA-256 `db96569ae89a20966e40484b7066314f153d2ad8faf82cbc2347450eaf487f75`

```typescript
const WebhookFilterPath = TrimmedNonEmptyString.check(
  Schema.isPattern(/^(body|headers|query)(\.|$)/),
);

/**
 * Forms edit an `in` list as comma-separated text, so a value that has no
 * comma and no surrounding whitespace survives that round trip unchanged.
 */
```

## WebhookFilterListValue (scheduledTask.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/scheduledTask.ts:129–132](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/scheduledTask.ts#L129-L132) · SHA-256 `7221ef38b433a56a5fab29d1b8c486ed01d7d27fe10f6209eeb8aaae1cd114c0`

```typescript
const WebhookFilterListValue = Schema.String.check(
  Schema.isPattern(/^[^,\s](?:[^,]*[^,\s])?$/),
).annotate({ description: "Non-empty, without commas or surrounding whitespace." });

```

## ScheduledTaskWebhookFilter (scheduledTask.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/scheduledTask.ts:133–148](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/scheduledTask.ts#L133-L148) · SHA-256 `ae642c784bc23aa25df6f93ba267fdb7e8d438c25e6196148c119f0e2bf97b97`

```typescript
export const ScheduledTaskWebhookFilter = Schema.Union([
  Schema.Struct({
    path: WebhookFilterPath,
    op: Schema.Literals(["equals", "notEquals", "startsWith"]),
    value: Schema.String,
  }),
  Schema.Struct({
    path: WebhookFilterPath,
    op: Schema.Literal("in"),
    value: Schema.Array(WebhookFilterListValue).check(Schema.isMinLength(1)),
  }),
  Schema.Struct({ path: WebhookFilterPath, op: Schema.Literal("exists") }),
]).annotate({
  description:
    "Path: `headers.x-event` or `body.action`. String compare. Objects pass only 'exists'. A `[]` segment matches any array item. `notEquals` passes only if no item equals.",
});
```

## MAX_WEBHOOK_FILTERS (scheduledTask.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/scheduledTask.ts:119–120](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/scheduledTask.ts#L119-L120) · SHA-256 `9c71d944383e62ab4e6b7777431165c8cd61b7dbba2d44bebc2b630591fff095`

```typescript
export const MAX_WEBHOOK_FILTERS = 16;

```

## ScheduledTaskWebhookFilters (scheduledTask.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/scheduledTask.ts:152–157](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/scheduledTask.ts#L152-L157) · SHA-256 `44ab568c9362d5ed0b7617e4b76341b0e24b5b63fcc3d66f65fee55e0ad61d39`

```typescript
const ScheduledTaskWebhookFilters = Schema.Array(ScheduledTaskWebhookFilter)
  .check(Schema.isMaxLength(MAX_WEBHOOK_FILTERS))
  .annotate({
    description: "All must match. Max 16. Omitted: keep stored. [] clears.",
  });

```

## ScheduledTaskUpsertWebhookSchedule (scheduledTask.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/scheduledTask.ts:168–193](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/scheduledTask.ts#L168-L193) · SHA-256 `b2e4389e9b5c40f9946f8b89d222c996f5dc646b6b0d7a24d043a6770f827000`

```typescript
const ScheduledTaskUpsertWebhookSchedule = Schema.Struct({
  type: Schema.Literal("webhook"),
  signature: Schema.optional(
    Schema.NullOr(
      Schema.Struct({
        ...ScheduledTaskWebhookSignatureFields,
        secret: Schema.optional(TrimmedNonEmptyString).annotate({
          description: "Default: stored secret.",
        }),
        secretRef: Schema.optional(SecretRef).annotate({
          description: "From `request_secret`. Instead of `secret`. Spent by this save.",
        }),
      }),
    ),
  ).annotate({
    description: "Omit for URL token only.",
  }),
  maxDeliveryAgeMinutes: Schema.optional(Schema.NullOr(WebhookMaxDeliveryAgeMinutes)),
  dedupe: Schema.optional(ScheduledTaskWebhookDedupe),
  filters: Schema.optional(ScheduledTaskWebhookFilters),
}).annotate({
  description:
    "Run per webhook request. Prompt can use {{body.path}}, {{headers.name}}, {{query.name}}, {{body}}, {{request}}.",
});

/** Accept legacy sub-minute schedules so users can still manage them. */
```

## ScheduledTaskUpsertSchedule (scheduledTask.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/scheduledTask.ts:202–214](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/scheduledTask.ts#L202-L214) · SHA-256 `0a6e0f31c61664b30b4e8bd22a5c115ed3e583e8fb1480a355e8acaca46cc203`

```typescript
export const ScheduledTaskUpsertSchedule = Schema.Union([
  Schema.Struct({
    type: Schema.Literal("interval"),
    everyMs: ScheduledTaskIntervalMs.check(
      Schema.isGreaterThanOrEqualTo(MIN_SCHEDULED_TASK_INTERVAL_MS),
    ).annotate({
      description: "Min 60000.",
    }),
  }),
  ScheduledTaskFixedTimeSchedule,
  ScheduledTaskOnceSchedule,
  ScheduledTaskUpsertWebhookSchedule,
]);
```

## OrchestratorMcpScheduleFromJsonString (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:61–66](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L61-L66) · SHA-256 `cc5631580dcf6ec080db50916ec69eb7c239e8d03a96a4370c780e59b61c4ddd`

```typescript
const OrchestratorMcpScheduleFromJsonString = Schema.fromJsonString(
  ScheduledTaskUpsertSchedule,
).annotate({
  description: "JSON-text schedule. Prefer the object form.",
});

```

## OrchestratorMcpSchedule (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:67–74](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L67-L74) · SHA-256 `7eca67a4883680ef7537b93cae839e7dda9b0f8c1731f51be5358c62299e2ffd`

```typescript
const OrchestratorMcpSchedule = Schema.Union([
  ScheduledTaskUpsertSchedule,
  OrchestratorMcpScheduleFromJsonString,
]).annotate({
  description:
    "Trigger: {type:'interval',everyMs}, {type:'fixed_time',timeOfDay,weekdays?}, {type:'once',runAt}, or {type:'webhook'}.",
});

```

## OrchestratorMcpScheduleTaskInput (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:724–744](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L724-L744) · SHA-256 `19363795c6536ecffe47d430c1e3f249b24f291e08aea7d589cc3faab2360343`

```typescript
export const OrchestratorMcpScheduleTaskInput = Schema.Struct({
  environmentId: OrchestratorMcpEnvironmentTarget,
  projectId: OrchestratorMcpProjectTarget,
  prompt: OrchestratorMcpPrompt,
  schedule: OrchestratorMcpSchedule,
  title: Schema.optional(OrchestratorMcpTitle),
  enabled: Schema.optional(Schema.Boolean.annotate({ description: "Default true." })),
  bindToCurrentThread: Schema.optional(
    Schema.Boolean.annotate({
      description:
        "Post here, else new thread per run. Unset: true in own project, else false; updates keep it.",
    }),
  ),
  freshSession: Schema.optional(
    Schema.Boolean.annotate({
      description:
        "Runs share one thread but each starts a fresh session. Unbound: the first run makes the thread.",
    }),
  ),
  clientRequestId: Schema.optional(OrchestratorMcpClientRequestId),
});
```

## ScheduledTaskId (baseSchemas.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/baseSchemas.ts:356–357](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/baseSchemas.ts#L356-L357) · SHA-256 `07b71711e59d32ace0530cf93ce310e384d8e7931c013d9411eafbe71258bd58`

```typescript
export const ScheduledTaskId = makeEntityId("ScheduledTaskId");
/** A one-use handle to a secret the user entered for an agent; the agent never sees the value. */
```

## OrchestratorMcpSaveScheduledTaskInput (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:748–753](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L748-L753) · SHA-256 `f19d1d11bd57289f9c9f1725fc47906def603c857fa33f28798c4e4125d6a8fe`

```typescript
export const OrchestratorMcpSaveScheduledTaskInput = Schema.Struct({
  ...OrchestratorMcpScheduleTaskInput.fields,
  scheduledTaskId: Schema.optional(ScheduledTaskId),
  prompt: Schema.optional(OrchestratorMcpPrompt),
  schedule: Schema.optional(OrchestratorMcpSchedule),
});
```

## OrchestratorMcpListScheduledTasksInput (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:782–790](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L782-L790) · SHA-256 `a3eea24f6560103879c6079e7931159a5e6cd3b2afe084134c53c4489449c7ba`

```typescript
export const OrchestratorMcpListScheduledTasksInput = Schema.Struct({
  environmentId: OrchestratorMcpEnvironmentTarget,
  projectId: Schema.optional(
    ProjectId.annotate({
      description: "Default: your thread's project, or all outside a thread.",
    }),
  ),
  scheduledTaskId: Schema.optional(ScheduledTaskId),
});
```

## OrchestratorMcpDeleteScheduledTaskInput (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:973–976](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L973-L976) · SHA-256 `f0375a734a4ba2a1e568e20b898cf2a6a4c3f466cfb663e085d0a0b92d721979`

```typescript
export const OrchestratorMcpDeleteScheduledTaskInput = Schema.Struct({
  environmentId: OrchestratorMcpEnvironmentTarget,
  scheduledTaskId: ScheduledTaskId,
});
```

## RequestSecretFields (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:818–836](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L818-L836) · SHA-256 `dcbd16476df1144cf5172500cd93313276ae2576ec3cf9eb11187af626757102`

```typescript
const RequestSecretFields = Schema.Array(
  Schema.Struct({
    name: TrimmedNonEmptyString.check(Schema.isPattern(/^[A-Za-z][A-Za-z0-9_]{0,31}$/)),
    label: TrimmedNonEmptyString,
    placeholder: Schema.optional(TrimmedNonEmptyString),
    secret: Schema.optional(Schema.Boolean).annotate({
      description: "false shows the typed value, e.g. an email.",
    }),
  }),
)
  .check(Schema.isMinLength(1), Schema.isMaxLength(8))
  .check(
    Schema.makeFilter((fields) =>
      new Set(fields.map((field) => field.name)).size === fields.length
        ? true
        : "Field names must be unique.",
    ),
  );

```

## PastedSecretValue (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:814–817](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L814-L817) · SHA-256 `87c9128ec904aa9059fed36c3f73f60316fee2ebdab645a8a41d6fe511601c42`

```typescript
const PastedSecretValue = Schema.String.check(
  Schema.makeFilter((value: string) => value.length > 0, { expected: "a non-empty string" }),
);

```

## OrchestratorMcpRequestSecretInput (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:837–871](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L837-L871) · SHA-256 `ee8068823e1f8951e9190b21529d6bbd7f85116443105bd3412dba1aaddfccbb`

```typescript
export const OrchestratorMcpRequestSecretInput = Schema.Struct({
  label: TrimmedNonEmptyString.annotate({
    description: "Card title, such as 'GitHub webhook secret'.",
  }),
  reason: TrimmedNonEmptyString.annotate({
    description: "What it is for and where to get it. A link goes in `url`.",
  }),
  url: Schema.optional(
    TrimmedNonEmptyString.check(
      Schema.makeFilter((value) => secretRequestPageUrl(value) !== null, {
        expected: "an http(s) URL",
      }),
    ),
  ).annotate({
    description: "Sign-in or setup page for the value. Shown as a button.",
  }),
  placeholder: Schema.optional(TrimmedNonEmptyString),
  delivery: Schema.optional(Schema.Literals(["secretRef", "file"])).annotate({
    description: "secretRef (default) for a T3 tool; file for a command.",
  }),
  fields: Schema.optional(RequestSecretFields).annotate({
    description:
      'Values only the user has, in one card, e.g. email + password, with delivery "file". Returns `files` by name.',
  }),
  value: Schema.optional(PastedSecretValue).annotate({
    description: "Pasted in this thread; no card.",
  }),
  /** Default 10 minutes. */
  timeoutMs: Schema.optional(
    Schema.Int.check(Schema.isBetween({ minimum: 1_000, maximum: 60 * 60 * 1_000 })),
  ),
  clientRequestId: Schema.optional(OrchestratorMcpClientRequestId).annotate({
    description: "Retry key.",
  }),
});
```

## OrchestratorMcpCreateThreadRequest (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:278–284](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L278-L284) · SHA-256 `e02abeb633e155f75935628ab7e83b232c4742cc6a3e305a8cc584e8c380df2e`

```typescript
export const OrchestratorMcpCreateThreadRequest = Schema.Struct({
  prompt: Schema.optional(OrchestratorMcpPrompt),
  title: Schema.optional(OrchestratorMcpTitle),
  target: Schema.optional(OrchestratorMcpTarget),
  runtimeMode: Schema.optional(OrchestratorMcpRuntimeMode),
  interactionMode: Schema.optional(OrchestratorMcpInteractionMode),
});
```

## OrchestratorMcpCreateThreadsInput (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:287–293](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L287-L293) · SHA-256 `78cc1d7326bbce8d85abb656de4dc6e3c0be1987e57183d31e57ca04837ab740`

```typescript
export const OrchestratorMcpCreateThreadsInput = Schema.Struct({
  threads: Schema.Array(OrchestratorMcpCreateThreadRequest).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(20),
  ),
  clientRequestId: Schema.optional(OrchestratorMcpClientRequestId),
});
```

## OrchestrationV2RunStatus (orchestrationV2.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestrationV2.ts:719–730](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestrationV2.ts#L719-L730) · SHA-256 `9e7f695cc11c47b122e368c6c6f06820399c7242f40e3caae11f383d17d1fb92`

```typescript
export const OrchestrationV2RunStatus = Schema.Literals([
  "preparing",
  "queued",
  "starting",
  "running",
  "waiting",
  "completed",
  "interrupted",
  "failed",
  "cancelled",
  "rolled_back",
]);
```

## OrchestratorMcpThreadStatus (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:322–325](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L322-L325) · SHA-256 `a98c395ebefbef873eee017f6a61864c2cdcd65c082f9b21b0fe5389a1c862d8`

```typescript
export const OrchestratorMcpThreadStatus = Schema.Union([
  Schema.Literal("idle"),
  OrchestrationV2RunStatus,
]);
```

## OrchestratorMcpThreadListInput (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:360–373](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L360-L373) · SHA-256 `062551c334ea2c2485e7b68e07460401f69a964eaff116530905276e9470fcb1`

```typescript
export const OrchestratorMcpThreadListInput = Schema.Struct({
  environmentId: OrchestratorMcpEnvironmentTarget,
  projectId: OrchestratorMcpProjectTarget,
  allProjects: Schema.optional(Schema.Boolean),
  statuses: Schema.optional(
    Schema.Array(OrchestratorMcpThreadStatus).check(Schema.isMaxLength(10)),
  ),
  titleContains: Schema.optional(TrimmedNonEmptyString.check(Schema.isMaxLength(256))),
  settled: Schema.optional(Schema.Boolean),
  snoozed: Schema.optional(Schema.Boolean),
  includeSubagents: Schema.optional(Schema.Boolean),
  cursor: Schema.optional(NonNegativeInt),
  limit: Schema.optional(clampedPositiveInt(100)),
});
```

## TurnItemId (baseSchemas.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/baseSchemas.ts:352–352](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/baseSchemas.ts#L352-L352) · SHA-256 `ee34d9b0251c90ed283291d2479172587f67c56ac4e144e0d068c078e7c3dfa0`

```typescript
export const TurnItemId = makeEntityId("TurnItemId");
```

## OrchestratorMcpThreadReadInput (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:446–459](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L446-L459) · SHA-256 `9cbec1c8321f7bf4d423407974ba2c6a6e75ac9d47dc0c15eae4ec7a9432e395`

```typescript
export const OrchestratorMcpThreadReadInput = Schema.Struct({
  environmentId: OrchestratorMcpEnvironmentTarget,
  threadId: ThreadId,
  itemId: Schema.optional(TurnItemId),
  textOffset: Schema.optional(NonNegativeInt),
  view: Schema.optional(Schema.Literals(["messages", "activity"])),
  afterPosition: Schema.optional(Schema.Int.check(Schema.isGreaterThanOrEqualTo(-1))),
  beforePosition: Schema.optional(NonNegativeInt),
  limit: Schema.optional(clampedPositiveInt(100)).annotate({ description: "Max 100." }),
  runLimit: Schema.optional(clampedPositiveInt(50)).annotate({ description: "Max 50." }),
  maxCharsPerItem: Schema.optional(clampedPositiveInt(20_000)).annotate({
    description: "Max 20000.",
  }),
});
```

## ThreadMetadataMcpAction (threadMetadataMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/threadMetadataMcp.ts:43–43](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/threadMetadataMcp.ts#L43-L43) · SHA-256 `ddabe609cc045bf8c1605bb49eb57da6c4339530c293d57ea68d605e9c756997`

```typescript
export const ThreadMetadataMcpAction = Schema.Literals(["rename", "regenerate_title"]);
```

## ThreadMetadataTitle (threadMetadataMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/threadMetadataMcp.ts:29–32](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/threadMetadataMcp.ts#L29-L32) · SHA-256 `a90ded6b819584ea33725cd7993811c73a7a9f74842256c0a9b96f483045611e`

```typescript
const ThreadMetadataTitle = TrimmedNonEmptyString.check(Schema.isMaxLength(512)).annotate({
  description: "New concise display title. Required only when action is rename.",
});

```

## ThreadMetadataClientRequestId (threadMetadataMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/threadMetadataMcp.ts:33–42](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/threadMetadataMcp.ts#L33-L42) · SHA-256 `4cfb62d3c5a6d75aa8d6f729bded9ca203f467e66732d542d9c59bb2323aecb2`

```typescript
const ThreadMetadataClientRequestId = TrimmedNonEmptyString.check(Schema.isMaxLength(256))
  .check(
    Schema.makeFilter((value) =>
      hasOnlyPairedSurrogates(value)
        ? true
        : "clientRequestId must contain valid paired Unicode surrogates.",
    ),
  )
  .annotate({ description: "Stable idempotency key to reuse when retrying this mutation." });

```

## ThreadMetadataMcpUpdateInput (threadMetadataMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/threadMetadataMcp.ts:46–57](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/threadMetadataMcp.ts#L46-L57) · SHA-256 `d497bb83acacfe9bd70d9b2c61a962523e8e7ec9b53980bad3b02d4a467cb327`

```typescript
export const ThreadMetadataMcpUpdateInput = Schema.Struct({
  threadId: Schema.optional(ThreadId),
  action: ThreadMetadataMcpAction,
  title: Schema.optional(ThreadMetadataTitle),
  clientRequestId: Schema.optional(ThreadMetadataClientRequestId),
}).check(
  Schema.makeFilter((input) =>
    (input.action === "rename") === (input.title !== undefined)
      ? true
      : "rename requires title; regenerate_title does not accept one.",
  ),
);
```

## OrchestratorMcpThreadSendInput (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:553–571](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L553-L571) · SHA-256 `daf9db498f5725438f4c978d69c543cd147c03c08120642b4f65450d97e567ab`

```typescript
export const OrchestratorMcpThreadSendInput = Schema.Struct({
  environmentId: OrchestratorMcpEnvironmentTarget,
  threadId: ThreadId,
  message: OrchestratorMcpPrompt,
  mode: Schema.optional(Schema.Literals(["auto", "queue", "steer", "restart"])),
  freshContext: Schema.optional(
    Schema.Boolean.annotate({
      description:
        "Start a new provider session without the thread's earlier context, like /clear. Never steers.",
    }),
  ),
  outputSchema: Schema.optional(
    Schema.Record(Schema.String, Schema.Json).annotate({
      description:
        "JSON Schema for a result the turn must return as data, read back as `output` from `t3_thread_wait`. Never steers.",
    }),
  ),
  clientRequestId: Schema.optional(OrchestratorMcpClientRequestId),
});
```

## RunId (baseSchemas.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/baseSchemas.ts:305–305](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/baseSchemas.ts#L305-L305) · SHA-256 `9192f0b6f1b64448e48d2b474bff6c05f4125661a45cc1cac1aaf9533eb23688`

```typescript
export const RunId = makeEntityId("RunId");
```

## OrchestratorMcpThreadWaitInput (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:585–602](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L585-L602) · SHA-256 `b318398fefe24927bb717e696a647f915f6ab5d21c2a52538f1acca0c24d3927`

```typescript
export const OrchestratorMcpThreadWaitInput = Schema.Struct({
  environmentId: OrchestratorMcpEnvironmentTarget,
  threadId: ThreadId,
  runId: Schema.optional(RunId),
  timeoutMs: Schema.optional(Schema.Finite),
  untilDelegatedWorkSettled: Schema.optional(
    Schema.Boolean.annotate({
      description:
        "Also wait for its delegated and background tasks and their completions to settle. `resultRun` then names the run with its final answer.",
    }),
  ),
  untilOutput: Schema.optional(
    Schema.Boolean.annotate({
      description:
        "Also wait for the `output` the run was asked for, which a later turn may submit.",
    }),
  ),
});
```

## OrchestratorMcpThreadInterruptInput (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:618–630](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L618-L630) · SHA-256 `b51e6fbd105c2bd15abea2d4cd36e4090c11c190a562b288c19203fd28b93ddd`

```typescript
export const OrchestratorMcpThreadInterruptInput = Schema.Struct({
  environmentId: OrchestratorMcpEnvironmentTarget,
  threadId: ThreadId,
  runId: Schema.optional(RunId),
  reason: Schema.optional(Schema.String.check(Schema.isMaxLength(2_000))),
  /**
   * Stop the thread as its Stop button does instead: interrupt its running
   * turn whichever run that is, hold its queued messages, end its pull request
   * watches and stop every task it delegated. `runId` is then not used.
   */
  stop: Schema.optional(Schema.Boolean),
  clientRequestId: Schema.optional(OrchestratorMcpClientRequestId),
});
```

## AuthMcpClientAccess (auth.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/auth.ts:270–276](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/auth.ts#L270-L276) · SHA-256 `31c4d87c309336f6e0488ddf936cd86f6c419085e9757c7f6ade9ff61f5538f7`

```typescript
export const AuthMcpClientAccess = Schema.Literals([
  "read-only",
  "approval-required",
  "auto-accept-edits",
  "auto",
  "full-access",
]);
```

## OrchestratorMcpEnvironmentLinkInput (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:904–923](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L904-L923) · SHA-256 `ded2dfabe2f6043319ebe0f21de6411f798ac6ae7ddb3f62a942db431732c821`

```typescript
export const OrchestratorMcpEnvironmentLinkInput = Schema.Struct({
  environmentId: Schema.optional(EnvironmentId).annotate({
    description:
      "The machine, when known, e.g. from a mentioned machine. Otherwise the user picks it in the card.",
  }),
  url: Schema.optional(TrimmedNonEmptyString).annotate({
    description:
      "Only an address the user gave: https, Tailscale, LAN or loopback. Never guess one.",
  }),
  hint: Schema.optional(TrimmedNonEmptyString).annotate({
    description: 'The user\'s words for the machine, e.g. "vps". Preselects it in the card.',
  }),
  reason: Schema.optional(TrimmedNonEmptyString).annotate({
    description: "One sentence for the card.",
  }),
  requestedAccess: Schema.optional(AuthMcpClientAccess).annotate({
    description: "Suggested access. The user picks; default approval-required.",
  }),
  clientRequestId: Schema.optional(OrchestratorMcpClientRequestId),
});
```

## OrchestratorMcpEnvironmentUnlinkInput (orchestratorMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestratorMcp.ts:957–961](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestratorMcp.ts#L957-L961) · SHA-256 `65873958c63f8d9eda239b77959947cb8861ee10a1cc6b72528438867f3b4673`

```typescript
export const OrchestratorMcpEnvironmentUnlinkInput = Schema.Struct({
  environmentId: EnvironmentId.annotate({
    description: "The linked environment to forget, from t3_environment_links.",
  }),
});
```

## PreviewTabId (preview.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/preview.ts:15–15](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/preview.ts#L15-L15) · SHA-256 `7d85e3a8ccba753d83c49349af66f2ad9c02a78358ed05e11e6d146fcc28616e`

```typescript
export const PreviewTabId = TrimmedNonEmptyString.check(Schema.isMaxLength(128));
```

## PreviewAutomationTabTargetFields (previewAutomation.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/previewAutomation.ts:58–61](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/previewAutomation.ts#L58-L61) · SHA-256 `1c965246bd86016f408e79adcd604bab3e480e47eb19e3b96d89d60678c7df1b`

```typescript
const PreviewAutomationTabTargetFields = {
  tabId: Schema.optional(PreviewTabId),
};

```

## PreviewAutomationTabTargetInput (previewAutomation.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/previewAutomation.ts:62–62](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/previewAutomation.ts#L62-L62) · SHA-256 `f528674aa7d62cfe6919220e649150176bcdad03ad35a7e581908f8a4c8932de`

```typescript
export const PreviewAutomationTabTargetInput = Schema.Struct(PreviewAutomationTabTargetFields);
```

## BoundedUrl (previewAutomation.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/previewAutomation.ts:15–17](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/previewAutomation.ts#L15-L17) · SHA-256 `603bdac352981dd731d3d151406c8af18c8b7ef69309eff59e42f0b86ac42032`

```typescript
const BoundedUrl = Schema.String.check(Schema.isTrimmed())
  .check(Schema.isNonEmpty())
  .check(Schema.isMaxLength(2048));
```

## URL_GUIDANCE (previewAutomation.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/previewAutomation.ts:18–18](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/previewAutomation.ts#L18-L18) · SHA-256 `05b735c55c25c1bdd6916ef60e2f509888c0addcab3c8c0694e00077738d30f0`

```typescript
const URL_GUIDANCE = "Absolute http(s) URL, or a bare host (https; http for loopback).";
```

## PROFILE_GUIDANCE (previewAutomation.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/previewAutomation.ts:19–20](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/previewAutomation.ts#L19-L20) · SHA-256 `7b1ab912ccc08befa314d0b876c842425d20e48677fa7ec7f001fdb7fb8809d4`

```typescript
const PROFILE_GUIDANCE =
  "Profile id or name from preview_status, for a new tab. Default: the user's. A tab keeps its profile.";
```

## PreviewAutomationOpenInput (previewAutomation.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/previewAutomation.ts:153–182](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/previewAutomation.ts#L153-L182) · SHA-256 `4f37212d31a0e4dd1a4aa6a529babf6d82be012bc5e087d5573620a9357725fa`

```typescript
export const PreviewAutomationOpenInput = Schema.Struct({
  ...PreviewAutomationTabTargetFields,
  url: Schema.optional(BoundedUrl).annotate({
    description: `First page URL. ${URL_GUIDANCE} Omit to open a blank tab.`,
  }),
  open: Schema.optional(
    Schema.Boolean.annotate({
      description: "Show the preview to the user. Default true. False for background only.",
    }),
  ),
  show: Schema.optional(
    Schema.Boolean.annotate({
      description: "Old alias for `open`.",
    }),
  ),
  reuseExistingTab: Schema.optional(
    Schema.Boolean.annotate({
      description: "Reuse `tabId`, or your current tab. Default true. False makes a new tab.",
    }),
  ),
  profileId: Schema.optional(TrimmedNonEmptyString.check(Schema.isMaxLength(64))).annotate({
    description: PROFILE_GUIDANCE,
  }),
}).check(
  Schema.makeFilter(
    (input) =>
      !(input.tabId !== undefined && input.reuseExistingTab === false) ||
      "tabId cannot be combined with reuseExistingTab=false.",
  ),
);
```

## BrowserNavigationTarget (previewAutomation.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/previewAutomation.ts:185–208](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/previewAutomation.ts#L185-L208) · SHA-256 `5ea90395c4c05acf82506e148d4132618fd15aadc77323d3a3391358b717979e`

```typescript
export const BrowserNavigationTarget = Schema.Union([
  Schema.Struct({
    kind: Schema.Literal("url"),
    url: BoundedUrl.annotate({
      description: `Website URL. ${URL_GUIDANCE}`,
    }),
  }),
  Schema.Struct({
    kind: Schema.Literal("environment-port"),
    port: Schema.Int.check(Schema.isGreaterThan(0))
      .check(Schema.isLessThan(65_536))
      .annotate({ description: "Dev-server port here." }),
    protocol: Schema.optional(
      Schema.Literals(["http", "https"]).annotate({
        description: "Default http.",
      }),
    ),
    path: Schema.optional(
      Schema.String.annotate({
        description: "Path, query, and fragment, such as /settings?tab=account.",
      }),
    ),
  }),
]);
```

## EnvironmentPortTarget (tools.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[apps/server/src/mcp/toolkits/preview/tools.ts:75–76](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/toolkits/preview/tools.ts#L75-L76) · SHA-256 `8038db016fcc136e8914e561398f2d7408f6c66ae4596e432d88f6f1bd846daa`

```typescript
const EnvironmentPortTarget = BrowserNavigationTarget.members[1];

```

## PreviewAutomationDialogInput (previewAutomation.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/previewAutomation.ts:145–150](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/previewAutomation.ts#L145-L150) · SHA-256 `a05f6151b5553faa78b44cb52b9fd2c7f47d285561ede4ad4fc79cddbaab9b72`

```typescript
export const PreviewAutomationDialogInput = Schema.Struct({
  ...PreviewAutomationTabTargetFields,
  accept: Schema.Boolean,
  promptText: Schema.optional(Schema.String),
  authChallengeId: Schema.optional(Schema.String),
});
```

## OptionalTimeoutMs (previewAutomation.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/previewAutomation.ts:21–24](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/previewAutomation.ts#L21-L24) · SHA-256 `3529858dae7ff9f15df5554fdd1f5c0024369cad54e3c6563a2eeef6c284b291`

```typescript
const OptionalTimeoutMs = Schema.optional(
  Schema.Int.check(Schema.isGreaterThan(0)).check(Schema.isLessThanOrEqualTo(60_000)),
).annotate({ description: "Default 15000." });

```

## PreviewAutomationNavigateInput (previewAutomation.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/previewAutomation.ts:211–227](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/previewAutomation.ts#L211-L227) · SHA-256 `d280063000292d73205c36aaf7c0098e6ac36266ebe27972ee26c2619c8a099a`

```typescript
export const PreviewAutomationNavigateInput = Schema.Struct({
  ...PreviewAutomationTabTargetFields,
  url: Schema.optional(BoundedUrl).annotate({
    description: `Website URL. ${URL_GUIDANCE} For public pages.`,
  }),
  target: Schema.optional(BrowserNavigationTarget),
  readiness: Schema.optional(Schema.Literals(["load", "domContentLoaded", "none"])).annotate({
    description: "Default 'load'. 'none': return at once.",
  }),
  timeoutMs: OptionalTimeoutMs,
}).check(
  Schema.makeFilter(
    (input) =>
      Number(input.url !== undefined) + Number(input.target !== undefined) === 1 ||
      "Provide exactly one of url or target.",
  ),
);
```

## PREVIEW_VIEWPORT_PRESET_IDS (preview.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/preview.ts:48–67](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/preview.ts#L48-L67) · SHA-256 `f70b1e591282ecec5144bc64319be9f97016bd6114dd5d71dc4afcf277b3a92e`

```typescript
export const PREVIEW_VIEWPORT_PRESET_IDS = [
  "iphone-se",
  "iphone-xr",
  "iphone-12-pro",
  "iphone-14-pro-max",
  "pixel-7",
  "samsung-galaxy-s8-plus",
  "samsung-galaxy-s20-ultra",
  "ipad-mini",
  "ipad-air",
  "ipad-pro",
  "surface-pro-7",
  "surface-duo",
  "galaxy-z-fold-5",
  "asus-zenbook-fold",
  "samsung-galaxy-a51-71",
  "nest-hub",
  "nest-hub-max",
] as const;

```

## PreviewViewportPresetId (preview.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/preview.ts:68–68](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/preview.ts#L68-L68) · SHA-256 `9ec4c1045c1e38802df749d98ce9c975e9e7fb1bc304c27e682dc2f290789d93`

```typescript
export const PreviewViewportPresetId = Schema.Literals(PREVIEW_VIEWPORT_PRESET_IDS);
```

## PREVIEW_VIEWPORT_MIN_DIMENSION (preview.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/preview.ts:18–18](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/preview.ts#L18-L18) · SHA-256 `9861c777671661a74071c7de06cdf5b5b62f8c0e5c974c8369ee0ec788526508`

```typescript
export const PREVIEW_VIEWPORT_MIN_DIMENSION = 240;
```

## PREVIEW_VIEWPORT_MAX_DIMENSION (preview.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/preview.ts:19–19](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/preview.ts#L19-L19) · SHA-256 `764dffdc16fda2612d44f26f7bd3e08a9a60cbcf1ea94c971bb12a475efe6a31`

```typescript
export const PREVIEW_VIEWPORT_MAX_DIMENSION = 3840;
```

## PreviewViewportDimension (preview.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/preview.ts:22–28](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/preview.ts#L22-L28) · SHA-256 `5390f48fa5b504911b24a2fce564ac78c1890562ae614926103d30ca069c7f4b`

```typescript
const PreviewViewportDimension = Schema.Int.check(
  Schema.isBetween({
    minimum: PREVIEW_VIEWPORT_MIN_DIMENSION,
    maximum: PREVIEW_VIEWPORT_MAX_DIMENSION,
  }),
);

```

## PreviewViewportSize (preview.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/preview.ts:35–38](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/preview.ts#L35-L38) · SHA-256 `d063cf81af121c121df7e53c784a24eb5c4e3bf728c4ab73b84d0e6a176346f4`

```typescript
export const PreviewViewportSize = Schema.Struct({
  width: PreviewViewportDimension,
  height: PreviewViewportDimension,
}).check(viewportAreaFilter);
```

## PREVIEW_VIEWPORT_MAX_AREA (preview.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/preview.ts:20–21](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/preview.ts#L20-L21) · SHA-256 `0237718bc8d5c6fe563470b20068c3b4e7c9445caac2b42a0f1785e6a7291c87`

```typescript
export const PREVIEW_VIEWPORT_MAX_AREA = 3840 * 2160;

```

## PreviewAutomationResizeInput (previewAutomation.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/previewAutomation.ts:230–261](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/previewAutomation.ts#L230-L261) · SHA-256 `26406c122a017e3c785b8bffb64d77fd589306002d02b5798807066429d9c6c1`

```typescript
export const PreviewAutomationResizeInput = Schema.Struct({
  ...PreviewAutomationTabTargetFields,
  mode: Schema.Literals(["fill", "freeform", "preset"]),
  preset: Schema.optional(PreviewViewportPresetId),
  width: Schema.optional(PreviewViewportSize.fields.width),
  height: Schema.optional(PreviewViewportSize.fields.height),
  orientation: Schema.optional(Schema.Literals(["portrait", "landscape"])),
  timeoutMs: OptionalTimeoutMs,
}).check(
  Schema.makeFilter((input) => {
    const hasPreset = input.preset !== undefined;
    const hasWidth = input.width !== undefined;
    const hasHeight = input.height !== undefined;
    if (hasWidth !== hasHeight) return "Custom dimensions require both width and height.";
    if (input.mode === "fill") {
      return !hasPreset && !hasWidth && input.orientation === undefined
        ? true
        : "Fill mode does not accept a preset, dimensions, or orientation.";
    }
    if (input.mode === "freeform") {
      if (!hasWidth || !hasHeight || hasPreset || input.orientation !== undefined) {
        return "Freeform mode requires width and height and does not accept a preset or orientation.";
      }
    } else if (!hasPreset || hasWidth || hasHeight) {
      return "Preset mode requires a preset and does not accept custom dimensions.";
    }
    if (hasWidth && hasHeight && input.width! * input.height! > PREVIEW_VIEWPORT_MAX_AREA) {
      return `Custom viewport area must not exceed ${PREVIEW_VIEWPORT_MAX_AREA} pixels.`;
    }
    return true;
  }),
);
```

## PreviewAutomationColorScheme (previewAutomation.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/previewAutomation.ts:274–274](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/previewAutomation.ts#L274-L274) · SHA-256 `b91fa35f0e44e99c1e481b5d4ab08065c2b3acdaf3081d28e5d7685a934c511c`

```typescript
export const PreviewAutomationColorScheme = Schema.Literals(["system", "light", "dark"]);
```

## PreviewAutomationSetColorSchemeInput (previewAutomation.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/previewAutomation.ts:277–280](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/previewAutomation.ts#L277-L280) · SHA-256 `9f7e366c97119480a8f24a8bfefa8836b7b4b57907b8055dc390800e744a8c71`

```typescript
export const PreviewAutomationSetColorSchemeInput = Schema.Struct({
  ...PreviewAutomationTabTargetFields,
  colorScheme: PreviewAutomationColorScheme,
});
```

## Locator (previewAutomation.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/previewAutomation.ts:290–290](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/previewAutomation.ts#L290-L290) · SHA-256 `712867376cf0943ae5257ad2a1ff465ccfae385bb15c6798f54889b73aff4fc4`

```typescript
const Locator = TrimmedNonEmptyString;
```

## LegacySelector (previewAutomation.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/previewAutomation.ts:291–292](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/previewAutomation.ts#L291-L292) · SHA-256 `86477eddfc082d9f7d56622f07744223013f6e0105310160ef2850e5607bc6fa`

```typescript
const LegacySelector = TrimmedNonEmptyString;

```

## PreviewAutomationPressInput (previewAutomation.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/previewAutomation.ts:407–411](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/previewAutomation.ts#L407-L411) · SHA-256 `7239261eeb5d26f4f4122087b8a5de2346a5a25911663a827ab4e01ef628441a`

```typescript
export const PreviewAutomationPressInput = Schema.Struct({
  ...PreviewAutomationTabTargetFields,
  key: Schema.String.check(Schema.isTrimmed()).check(Schema.isNonEmpty()),
  modifiers: Schema.optional(Schema.Array(Schema.Literals(["Alt", "Control", "Meta", "Shift"]))),
});
```

## PreviewAutomationActInput (previewAutomation.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/previewAutomation.ts:444–473](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/previewAutomation.ts#L444-L473) · SHA-256 `6e4cb1f5999f7d944e7e7df1a7f15b096dd090344acee1789ac7587783ccd688`

```typescript
export const PreviewAutomationActInput = Schema.Struct({
  action: Schema.Literals([
    "click",
    "type",
    "hover",
    "select",
    "drag",
    "upload",
    "press",
    "scroll",
  ]),
  ...PreviewAutomationTabTargetFields,
  locator: Schema.optional(Locator),
  selector: Schema.optional(LegacySelector),
  x: Schema.optional(Schema.Finite),
  y: Schema.optional(Schema.Finite),
  button: Schema.optional(Schema.Literals(["left", "right", "middle"])),
  clickCount: Schema.optional(Schema.Int),
  text: Schema.optional(Schema.String),
  clear: Schema.optional(Schema.Boolean),
  values: Schema.optional(Schema.Array(Schema.String)),
  source: Schema.optional(Locator),
  target: Schema.optional(Locator),
  paths: Schema.optional(Schema.Array(Schema.String)),
  key: Schema.optional(Schema.String),
  modifiers: PreviewAutomationPressInput.fields.modifiers,
  deltaX: Schema.optional(Schema.Finite),
  deltaY: Schema.optional(Schema.Finite),
  timeoutMs: Schema.optional(Schema.Int),
});
```

## PreviewAutomationEvaluateInput (previewAutomation.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/previewAutomation.ts:476–482](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/previewAutomation.ts#L476-L482) · SHA-256 `4fad186c23447d5da23788d513dd34684c96d987ba5278eaaa7c36e04e6f8f19`

```typescript
export const PreviewAutomationEvaluateInput = Schema.Struct({
  ...PreviewAutomationTabTargetFields,
  expression: Schema.String.check(Schema.isTrimmed())
    .check(Schema.isNonEmpty())
    .check(Schema.isMaxLength(64_000)),
  awaitPromise: Schema.optional(Schema.Boolean.annotate({ description: "Default true." })),
});
```

## PreviewAutomationWaitForInput (previewAutomation.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/previewAutomation.ts:485–507](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/previewAutomation.ts#L485-L507) · SHA-256 `ce00850215158cdc633384b8cff4eead94a84b92c80fd8d332cc4e602974933c`

```typescript
export const PreviewAutomationWaitForInput = Schema.Struct({
  ...PreviewAutomationTabTargetFields,
  selector: Schema.optional(LegacySelector),
  locator: Schema.optional(Locator),
  text: Schema.optional(TrimmedNonEmptyString).annotate({
    description: "Case counts.",
  }),
  urlIncludes: Schema.optional(TrimmedNonEmptyString),
  timeoutMs: OptionalTimeoutMs,
}).check(
  Schema.makeFilter((input) => {
    if (input.selector !== undefined && input.locator !== undefined) {
      return "Provide at most one of selector or locator.";
    }
    return (
      input.selector !== undefined ||
      input.locator !== undefined ||
      input.text !== undefined ||
      input.urlIncludes !== undefined ||
      "Provide at least one wait condition."
    );
  }),
);
```

## ProjectAddedFolders (project.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/project.ts:68–71](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/project.ts#L68-L71) · SHA-256 `9f9df4ab149d1c53943821e07e120a876d29bfce25110858e36d7692e2004d75`

```typescript
export const ProjectAddedFolders = Schema.Array(
  ProjectTrackedFolder.mapFields(Struct.omit(["discovered"])),
).check(Schema.isMaxLength(PROJECT_TRACKED_FOLDERS_MAX));

```

## ProjectCreatePayload (project.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/project.ts:209–216](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/project.ts#L209-L216) · SHA-256 `ba6ff731bae37b8b50c611e9f7aa2f0294958ece9580914b6c123c8012d44130`

```typescript
export const ProjectCreatePayload = Schema.Struct({
  title: TrimmedNonEmptyString,
  workspaceRoot: TrimmedNonEmptyString,
  createWorkspaceRootIfMissing: Schema.optional(Schema.Boolean),
  defaultModelSelection: Schema.optional(Schema.NullOr(ModelSelection)),
  scripts: Schema.optional(Schema.Array(ProjectScript)),
  trackedFolders: Schema.optional(ProjectAddedFolders),
});
```

## ProjectUpdatePayload (project.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/project.ts:219–239](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/project.ts#L219-L239) · SHA-256 `c2f2f4419f2b449869481124249b2bc9b85f63b6954f3865c0d2f7c2099100c2`

```typescript
export const ProjectUpdatePayload = Schema.Struct({
  title: Schema.optional(TrimmedNonEmptyString),
  workspaceRoot: Schema.optional(TrimmedNonEmptyString),
  defaultModelSelection: Schema.optional(Schema.NullOr(ModelSelection)),
  autoPull: Schema.optional(Schema.Boolean),
  projectIcon: Schema.optional(Schema.NullOr(ProjectIconOverride)),
  faviconPath: Schema.optional(Schema.NullOr(TrimmedNonEmptyString)),
  defaultThreadEnvMode: Schema.optional(Schema.NullOr(ThreadEnvMode)),
  scripts: Schema.optional(Schema.Array(ProjectScript)),
  trackedFolders: Schema.optional(
    ProjectAddedFolders.annotate({
      description: "Extra folders by absolute path. Replaces the whole list.",
    }),
  ),
  pinned: Schema.optional(Schema.Boolean),
  archived: Schema.optional(
    Schema.Boolean.annotate({
      description: "Threads and files are kept.",
    }),
  ),
});
```

## SourceControlCloneProtocol (sourceControl.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/sourceControl.ts:51–51](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/sourceControl.ts#L51-L51) · SHA-256 `a2d4c5ef6ea77b21f46bca3e1d9aeb20038e8705d5ee3b897b33f0a91987e59c`

```typescript
export const SourceControlCloneProtocol = Schema.Literals(["auto", "ssh", "https"]);
```

## SourceControlCloneRepositoryInput (sourceControl.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/sourceControl.ts:69–75](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/sourceControl.ts#L69-L75) · SHA-256 `605ecb62ec3c52e685d8cb725579598c352ff749b9faf059a40118a96220309e`

```typescript
export const SourceControlCloneRepositoryInput = Schema.Struct({
  provider: Schema.optional(SourceControlProviderKind),
  repository: Schema.optional(TrimmedNonEmptyString),
  remoteUrl: Schema.optional(TrimmedNonEmptyString),
  destinationPath: TrimmedNonEmptyString,
  protocol: Schema.optional(SourceControlCloneProtocol),
});
```

## GitRefName (baseSchemas.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/baseSchemas.ts:54–63](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/baseSchemas.ts#L54-L63) · SHA-256 `79e0529d8957e7b70a90281047054036567d3c78426c369aa25bcda993e5e758`

```typescript
export const GitRefName = Schema.String.pipe(
  Schema.decodeTo(
    Schema.String,
    SchemaTransformation.transformEffect({
      decode: (value) => Effect.succeed(trimAsciiWhitespace(value)),
      encode: (value) => Effect.succeed(trimAsciiWhitespace(value)),
    }),
  ),
).check(isNonBlankGitRefName);

```

## OrchestrationV2ThreadLaunchWorkspaceStrategy (orchestrationV2.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestrationV2.ts:785–808](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestrationV2.ts#L785-L808) · SHA-256 `31b7c93ad7b208ea2f27fcfcaf09781393c15a259d63e486444b3b3dcadc7f37`

```typescript
export const OrchestrationV2ThreadLaunchWorkspaceStrategy = Schema.Union([
  Schema.Struct({
    type: Schema.Literal("root"),
    branch: Schema.optional(GitRefName),
  }),
  Schema.Struct({
    type: Schema.Literal("existing_worktree"),
    worktreePath: TrimmedNonEmptyString,
    branch: Schema.optional(GitRefName),
  }),
  Schema.Struct({
    type: Schema.Literal("worktree"),
    baseRef: GitRefName,
    branch: Schema.optional(GitRefName),
    startFromOrigin: Schema.optional(Schema.Boolean),
    repositories: Schema.optional(
      Schema.Array(Schema.Struct({ path: TrimmedNonEmptyString }))
        .check(Schema.isMaxLength(PROJECT_TRACKED_FOLDERS_MAX))
        .annotate({
          description: "Tracked Git folders to give a worktree. Default: all, or none above 8.",
        }),
    ),
  }),
]);
```

## OrchestrationV2DelegatedFrom (orchestrationV2.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestrationV2.ts:146–150](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestrationV2.ts#L146-L150) · SHA-256 `8c46a9946365d6aeb444cad2c981d14605944f94d90f8c5d10fa0a469aaa22f0`

```typescript
export const OrchestrationV2DelegatedFrom = Schema.Struct({
  environmentId: EnvironmentId,
  threadId: ThreadId,
  title: Schema.String,
});
```

## OrchestrationV2WorkflowOrigin (orchestrationV2.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestrationV2.ts:169–174](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestrationV2.ts#L169-L174) · SHA-256 `f3ac6ca4f0ef6b36fcdb95bb9aec4ecdf1c1b8505822d5ddebe98bfe3c54c061`

```typescript
export const OrchestrationV2WorkflowOrigin = Schema.Struct({
  environmentId: EnvironmentId,
  runId: TrimmedNonEmptyString,
  workflow: TrimmedNonEmptyString,
  step: TrimmedNonEmptyString,
});
```

## PullRequestTargetInput (tools.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[apps/server/src/mcp/toolkits/pullRequests/tools.ts:62–85](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/toolkits/pullRequests/tools.ts#L62-L85) · SHA-256 `c87567d7ab2e027e03b997077e299554441921d78146518cac8b81ff5775f9c8`

```typescript
export const PullRequestTargetInput = Schema.Struct({
  environmentId: OrchestratorMcpEnvironmentTarget,
  threadId: Schema.optional(
    ThreadId.annotate({
      description: "Thread. Default: this thread.",
    }),
  ),
  url: Schema.optional(TrimmedNonEmptyString),
  repository: Schema.optional(
    TrimmedNonEmptyString.annotate({
      description: "With `number`, when no `url`.",
    }),
  ),
  number: Schema.optional(
    PositiveInt.annotate({
      description: "With `repository`, when no `url`.",
    }),
  ),
  host: Schema.optional(
    TrimmedNonEmptyString.annotate({
      description: "Default: this project's host.",
    }),
  ),
});
```

## PullRequestState (pullRequest.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/pullRequest.ts:21–21](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/pullRequest.ts#L21-L21) · SHA-256 `d2a49f7eb57369974bf36659546ae67a749027b6c799305dc8fdb3be8774d2c4`

```typescript
export const PullRequestState = Schema.Literals(["open", "closed", "merged"]);
```

## PullRequestWatchUntil (threadPullRequest.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/threadPullRequest.ts:131–131](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/threadPullRequest.ts#L131-L131) · SHA-256 `4dcd08a95847837254b15c6cb74e33c7a013764ce912a474367b0113c01c8a83`

```typescript
export const PullRequestWatchUntil = Schema.Literals(["checks", "merged"]);
```

## WatchPullRequestInput (tools.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[apps/server/src/mcp/toolkits/pullRequests/tools.ts:396–405](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/toolkits/pullRequests/tools.ts#L396-L405) · SHA-256 `590f54f202a4889ba2a76061f1e66f08cda2f60b488edb9e656fe0cb2e3b7d1b`

```typescript
const WatchPullRequestInput = Schema.Struct({
  ...PullRequestTargetInput.fields,
  until: Schema.optional(
    PullRequestWatchUntil.annotate({
      description:
        'How long this thread stays working. Omit to keep the current value; a new watch starts at "checks". "checks": until checks finish, for a PR you hand to the user. "merged": until it merges, closes or is unwatched, when you act on it yourself, such as merging after approval.',
    }),
  ),
});

```

## GuideTarget (tools.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[apps/server/src/mcp/toolkits/pullRequests/tools.ts:435–441](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/toolkits/pullRequests/tools.ts#L435-L441) · SHA-256 `8503aa89ec5aa9e368c478cc4fcd1a36067ff9b1af0e7d53392551fbdc418ef2`

```typescript
const GuideTarget = Schema.Struct({
  url: PullRequestTargetInput.fields.url,
  repository: PullRequestTargetInput.fields.repository,
  number: PullRequestTargetInput.fields.number,
  host: PullRequestTargetInput.fields.host,
});

```

## ThreadPullRequestInput (tools.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[apps/server/src/mcp/toolkits/pullRequests/tools.ts:500–504](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/toolkits/pullRequests/tools.ts#L500-L504) · SHA-256 `5831632636dc578c3f4bf08f3e9ea0a6e32508b56e17e33f1daf77726a64ccac`

```typescript
export const ThreadPullRequestInput = Schema.Struct({
  environmentId: OrchestratorMcpEnvironmentTarget,
  number: Schema.optional(PositiveInt.annotate({ description: "Default: the branch's PR." })),
  repository: Schema.optional(TrimmedNonEmptyString),
});
```

## PullRequestReadSection (tools.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[apps/server/src/mcp/toolkits/pullRequests/tools.ts:507–513](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/toolkits/pullRequests/tools.ts#L507-L513) · SHA-256 `d6126c52a54b3b2ff4b8485c641c63e0f23cea043d1d582c199f36aa306bd8c3`

```typescript
export const PullRequestReadSection = Schema.Literals([
  "body",
  "checks",
  "threads",
  "comments",
  "diff",
]);
```

## PullRequestListState (pullRequest.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/pullRequest.ts:24–24](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/pullRequest.ts#L24-L24) · SHA-256 `e1870048bc45687811a016f2f63a0c1729292b9b1d35f72e62a0e3923c941fd6`

```typescript
export const PullRequestListState = Schema.Literals(["all", "open", "closed", "merged"]);
```

## PullRequestInvolvement (pullRequest.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/pullRequest.ts:18–18](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/pullRequest.ts#L18-L18) · SHA-256 `39574c9b0237b1ce1a2b8a2608a06e843f9b530b76f68e6b1b3e34847aafdc5b`

```typescript
export const PullRequestInvolvement = Schema.Literals(["all", "reviewing", "authored"]);
```

## UpdateNames (tools.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[apps/server/src/mcp/toolkits/pullRequests/tools.ts:705–709](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/toolkits/pullRequests/tools.ts#L705-L709) · SHA-256 `bd70fee76fbb6b89b548b2c15dfb252775473266bd95dcdeb7200f766ac353b7`

```typescript
const UpdateNames = Schema.Array(TrimmedNonEmptyString).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(25),
);

```

## PullRequestReviewVerdict (pullRequest.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/pullRequest.ts:174–174](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/pullRequest.ts#L174-L174) · SHA-256 `63822d50ac0d69b2a98658e7c2130ffae8bb7019c584ecb60a9a5fd2b03f8776`

```typescript
export const PullRequestReviewVerdict = Schema.Literals(["comment", "approve", "request-changes"]);
```

## ReviewLineComment (tools.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[apps/server/src/mcp/toolkits/pullRequests/tools.ts:756–766](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/toolkits/pullRequests/tools.ts#L756-L766) · SHA-256 `33ec30266cebb2770c63b5baeb76048ffd6b7510cdf353a5c6c1a1482f510c98`

```typescript
export const ReviewLineComment = Schema.Struct({
  path: TrimmedNonEmptyString,
  line: PositiveInt,
  startLine: Schema.optional(PositiveInt),
  side: Schema.optional(
    Schema.Literals(["new", "old"]).annotate({
      description: "Default new. old: line numbers in the base, for removed lines.",
    }),
  ),
  body: TrimmedNonEmptyString,
});
```

## EnvironmentThemeId (server.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/server.ts:664–666](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/server.ts#L664-L666) · SHA-256 `3b7510c3dd94a8045cb9601d6a57dd694671b40b177d33126b9c3d0899b28c82`

```typescript
export const EnvironmentThemeId = Schema.String.check(
  Schema.isPattern(/^(?!(?:system|light|dark)$)[a-z0-9](?:[a-z0-9-]{0,47})$/),
);
```

## EnvironmentThemeFile (server.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/server.ts:694–694](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/server.ts#L694-L694) · SHA-256 `7dd8e95ce0fad38ff63ba126427387438322f85dfffb0bd681631c393f35c23d`

```typescript
export const EnvironmentThemeFile = Schema.Struct(environmentThemeFields);
```

## Appearance (tools.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[apps/server/src/mcp/toolkits/theme/tools.ts:14–15](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/toolkits/theme/tools.ts#L14-L15) · SHA-256 `b0de76f13fb299ecfde5d936b9ba0623e68aa2cbf01a652698769ec8102ebeb6`

```typescript
const Appearance = Schema.Literals(["light", "dark", "system"]);

```

## QUEUE_READ_ACTIONS (tools.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[apps/server/src/mcp/toolkits/thread/tools.ts:84–84](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/toolkits/thread/tools.ts#L84-L84) · SHA-256 `5691274bbcb400c5dd73bec8a7f37397c7e78108da97d04b6aa099709bb1f74a`

```typescript
const QUEUE_READ_ACTIONS = ["list", "read"] as const;
```

## RuntimeRequestId (baseSchemas.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/baseSchemas.ts:354–354](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/baseSchemas.ts#L354-L354) · SHA-256 `2048262aa1627c28140d5f9c19ba0a17f3190f6ac8fbda04d542f2a395705d6e`

```typescript
export const RuntimeRequestId = makeEntityId("RuntimeRequestId");
```

## ProviderUserInputAnswers (providerPolicy.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/providerPolicy.ts:92–92](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/providerPolicy.ts#L92-L92) · SHA-256 `6cfe33c77cd434af1be7f1ad716549e31d9a8ae5b0a56f355ed40c647fdf5e44`

```typescript
export const ProviderUserInputAnswers = Schema.Record(Schema.String, Schema.Unknown);
```

## CheckpointId (baseSchemas.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/baseSchemas.ts:365–365](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/baseSchemas.ts#L365-L365) · SHA-256 `75f22708330903428249ca43ae113c46a4c59109b62a4fa01b1333aa8df23ee3`

```typescript
export const CheckpointId = makeEntityId("CheckpointId");
```

## OrchestrationV2ThreadForkSourcePoint (orchestrationV2.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/orchestrationV2.ts:227–231](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/orchestrationV2.ts#L227-L231) · SHA-256 `f665744c8a837a3b1b6e383bc93ba23511b9683095ebaa8f8e06e4396fc38676`

```typescript
export const OrchestrationV2ThreadForkSourcePoint = Schema.Union([
  Schema.Struct({ type: Schema.Literal("latest_stable") }),
  Schema.Struct({ type: Schema.Literal("run"), runId: RunId }),
  Schema.Struct({ type: Schema.Literal("checkpoint"), checkpointId: CheckpointId }),
]);
```

## THREAD_SEARCH_QUERY_MAX_LENGTH (threadSearch.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/threadSearch.ts:16–19](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/threadSearch.ts#L16-L19) · SHA-256 `1200047ef268447ffbd25a142c1c238aec3638f3d92f34015b99857ee719f3b6`

```typescript
export const THREAD_SEARCH_QUERY_MAX_LENGTH = 200;

// The server's SQLite client is synchronous and single-connection. Bound both
// scan input and response size so a search cannot monopolize that connection.
```

## OrchestrationSearchThreadsInput (threadSearch.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/threadSearch.ts:20–26](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/threadSearch.ts#L20-L26) · SHA-256 `d98a67d71bb1af4dc4115900daf1959c533e20dc84cb0b18689f4db5564652af`

```typescript
export const OrchestrationSearchThreadsInput = Schema.Struct({
  query: TrimmedString.check(
    Schema.isMinLength(2),
    Schema.isMaxLength(THREAD_SEARCH_QUERY_MAX_LENGTH),
  ),
  limit: Schema.optionalKey(Schema.Int.check(Schema.isBetween({ minimum: 1, maximum: 50 }))),
});
```

## WORKFLOW_READ_ACTIONS (tools.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[apps/server/src/mcp/toolkits/workflow/tools.ts:11–13](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/toolkits/workflow/tools.ts#L11-L13) · SHA-256 `b0f33e94e1419c391684e4b3f4690b7f4bd8e36c52c63605c274bfe0ffd33b90`

```typescript
export const WORKFLOW_READ_ACTIONS = ["list", "read", "questions", "store"] as const;

// Wait names, store keys and channels match exactly, so they keep their spaces.
```

## WorkflowRunStatus (workflow.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/workflow.ts:6–15](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/workflow.ts#L6-L15) · SHA-256 `d4164f0757607abb437de6df39974c54f6876cf566e494a01fc84d368f8020dc`

```typescript
export const WorkflowRunStatus = Schema.Literals([
  "running",
  "waiting",
  "paused",
  "completed",
  "stopped",
  /** Ended by the workflow as not its to do. Lists leave these out unless asked. */
  "skipped",
  "cancelled",
]);
```

## ExactName (tools.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[apps/server/src/mcp/toolkits/workflow/tools.ts:14–17](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/apps/server/src/mcp/toolkits/workflow/tools.ts#L14-L17) · SHA-256 `02c9e30e8c845145d198d2ea722df321e5b5f5acfe829c500a3fdbbf9b314dd0`

```typescript
const ExactName = Schema.String.check(
  Schema.makeFilter((name: string) => name.trim().length > 0, { expected: "a non-blank string" }),
);

```

## WorktreeMcpHandoffInput (worktreeMcp.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/worktreeMcp.ts:6–29](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/worktreeMcp.ts#L6-L29) · SHA-256 `d47788819fcbadeedc988d3a96c602493802d38294736e237407bbb3f17d9876`

```typescript
export const WorktreeMcpHandoffInput = Schema.Struct({
  branch: GitRefName,
  baseRef: Schema.optional(
    GitRefName.annotate({
      description: "Default: checked-out branch.",
    }),
  ),
  startFromOrigin: Schema.optional(
    Schema.Boolean.annotate({
      description:
        "True: fetch, start from the remote ref; check `startedFromOrigin`. Default: server setting.",
    }),
  ),
  runSetupScript: Schema.optional(
    Schema.Boolean.annotate({
      description: "Default true.",
    }),
  ),
  continuationPrompt: Schema.optional(
    TrimmedNonEmptyString.check(Schema.isMaxLength(120_000)).annotate({
      description: "Work to resume in the worktree next turn. Omitted: thread waits.",
    }),
  ),
});
```

## TrimmedNonEmptyStringSchema (git.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/git.ts:15–15](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/git.ts#L15-L15) · SHA-256 `3e038624b7aeb32a01543979a11a0c46eb885ff5104580c2be45da15c91e2757`

```typescript
const TrimmedNonEmptyStringSchema = TrimmedNonEmptyString;
```

## GIT_LIST_BRANCHES_MAX_LIMIT (git.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/git.ts:17–18](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/git.ts#L17-L18) · SHA-256 `168dfd060dbcf7840d7b0bc4c4c9a8553e4b09059fcf4bb2ccdaf42bbfa6e88e`

```typescript
const GIT_LIST_BRANCHES_MAX_LIMIT = 200;

```

## VcsListRefsInput (git.ts)

Complete Effect/TypeScript parameter-schema source, including annotations and dependent schema links. Not a captured wire schema.

**When:** Referenced by a T3 MCP tool parameter schema, directly or transitively; availability follows the tool registry and per-launch capabilities.

[packages/contracts/src/git.ts:146–156](https://github.com/pingdotgg/t3code/blob/4c72563d949f4aa022c7b10e5c2fea3464e17a9d/packages/contracts/src/git.ts#L146-L156) · SHA-256 `839faa4045399bb4921d6ea44bf33b7fdc1f919e08c0f12ea22ac6a538f4b313`

```typescript
export const VcsListRefsInput = Schema.Struct({
  cwd: TrimmedNonEmptyStringSchema,
  query: Schema.optional(TrimmedNonEmptyStringSchema.check(Schema.isMaxLength(256))),
  cursor: Schema.optional(NonNegativeInt),
  includeMatchingRemoteRefs: Schema.optional(Schema.Boolean),
  refKind: Schema.optional(Schema.Literals(["all", "local", "remote"])),
  refresh: Schema.optional(Schema.Boolean),
  limit: Schema.optional(
    PositiveInt.check(Schema.isLessThanOrEqualTo(GIT_LIST_BRANCHES_MAX_LIMIT)),
  ),
});
```
