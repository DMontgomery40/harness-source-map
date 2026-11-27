# Antigravity Binwalk scan

Binwalk 3 signature-scans every Antigravity-owned binary and archive in the pinned desktop DMG installation (`Antigravity.app`) and standalone CLI/ACP binary, supplemented by Mach-O section parsing, ASAR unpacking, and embedded payload carving for what standard signatures miss (such as the embedded arm64 `ripgrep` Mach-O executable inside `language_server`).

Source: Antigravity desktop 2.35.2 (CL 1029311855) and Antigravity CLI 1.5.13; Binwalk 3.1.0. Paths below are relative to their distribution roots.

Shipped client bytes prove local code and embedded payloads. They do not prove remote server prompts, model routing, retention or activation.

## Target manifest

| Relative path | Role | Size | Findings |
| --- | --- | ---: | --- |
| `desktop/Contents/MacOS/Antigravity` | desktop Electron launcher | 52,880 bytes | 0 signatures; 0 structured |
| `desktop/Contents/Resources/app.asar` | desktop Electron application archive | 6,729,546 bytes | 7 signatures; 1 structured |
| `desktop/Contents/Resources/default_app.asar` | Electron default fallback archive | 110,862 bytes | 7 signatures; 0 structured |
| `desktop/Contents/Resources/bin/language_server` | Antigravity Go Language Server & agent runtime | 197,343,440 bytes | 90 signatures; 48 structured; 6 carved payload groups |
| `desktop/Contents/Resources/bin/agy-desktop-rtc` | WebRTC desktop streaming helper | 10,573,520 bytes | 3 signatures; 0 structured |
| `desktop/Contents/Resources/bin/agy-desktop-helper` | macOS Computer Use & accessibility helper | 1,296,608 bytes | 0 signatures; 0 structured |
| `desktop/Contents/Resources/bin/agy-desktop-script` | Computer Use script execution helper | 129,280 bytes | 0 signatures; 0 structured |
| `desktop/Contents/Resources/bin/cable_ble_scanner` | WebAuthn caBLE v2 BLE scanner | 114,624 bytes | 0 signatures; 0 structured |
| `cli/antigravity` | Standalone Antigravity CLI / ACP Go binary | 227,120,336 bytes | 100 signatures; 52 structured; 11 carved payload groups |

Signatures across scanned targets: aes_sbox 6, copyright 20, gzip 43, jboot_stag 1, pem_certificate 45, pem_private_key 2, png 4, rar 4, sha256 3, svg 73, vxworks_symtab 2, zip 4. Complete offsets, carved and decoded SHA-256 values and Mach-O section tables are in `binwalk-scan.json`.

## Hidden embedded payloads carved from Go runtimes

### `desktop/Contents/Resources/bin/language_server`

- **Embedded IANA timezone database (tzdata)** at `0x3EF68FA` (408,467 bytes compressed, 345,989 bytes uncompressed, 598 entries, SHA-256 `b2d18a7c8fa81420…`). Largest entries: `Asia/Hebron` (2,968 B), `Asia/Gaza` (2,950 B), `America/St_Johns` (1,878 B), `Canada/Newfoundland` (1,878 B), `America/Chicago` (1,754 B), `CST6CDT` (1,754 B).
- **Embedded Jetbox / Jetski Web UI bundle (index.html, main.js, page_agent_bundle.js, page_facade_bundle.js, Shiki/PDF workers, voice MP3s)** at `0x97B895D` (6,163,766 bytes compressed, 20,291,384 bytes uncompressed, 548 entries, SHA-256 `13cd3683cf72ff54…`). Largest entries: `main.js` (12,798,822 B), `workers/shiki_worker.js` (2,765,189 B), `workers/pdf.worker.mjs` (1,035,022 B), `compiled_tailwind.css` (368,901 B), `workers/pdf.min.mjs` (367,733 B), `page_agent_bundle.js` (144,621 B).
- **Embedded TypeScript Language Server (lib/_tsserver.js)** at `0x959E13B` (2,205,730 bytes compressed → 13,066,240 bytes tar, 113 entries, decoded SHA-256 `5f48f1891a35d2b2…`). Sample entries: `lib/_tsserver.js`, `lib/lib.d.ts`, `lib/lib.decorators.d.ts`, `lib/lib.decorators.legacy.d.ts`, `lib/lib.dom.asynciterable.d.ts`, `lib/lib.dom.d.ts`.
- **Embedded Python 3.13 runtime** at `0xA49C4D3` (22,034,834 bytes compressed → 59,187,200 bytes tar, 1478 entries, decoded SHA-256 `437f731e1f3f1131…`). Sample entries: `python/`, `python/BUILDINFO`, `python/bin/`, `python/bin/pydoc3`, `python/bin/pydoc3.13`, `python/bin/python`.
- **Embedded gzipped protobuf FileDescriptorProto entries (17)**: `errorspb/testing.proto`, `errorspb/hintdetail.proto`, `google/protobuf/empty.proto`, `errorspb/markers.proto`, `errorspb/tags.proto`, `google/protobuf/field_mask.proto`, `google/protobuf/duration.proto`, `google/protobuf/any.proto`, `google/protobuf/source_context.proto`, `google/protobuf/timestamp.proto`, `google/protobuf/wrappers.proto`, `google/protobuf/struct.proto`, `google/protobuf/api.proto`, `errorspb/errors.proto`, `google/protobuf/type.proto`, `gogo.proto`, `descriptor.proto`.
- **Embedded ripgrep (rg) Mach-O arm64 executable** at `0x9D99693` (7,351,872 bytes, SHA-256 `d88fb892ccb98fd4…`; not flagged by default Binwalk signatures). Linked libraries: `/usr/lib/libc++.1.dylib`, `/System/Library/Frameworks/Foundation.framework/Versions/C/Foundation`, `/usr/lib/libobjc.A.dylib`, `/usr/lib/libSystem.B.dylib`.

Key Mach-O sections: `__TEXT.__text` (56,035,848 B @ 0xF80), `__TEXT.__rodata` (12,580,473 B @ 0x3574820), `__TEXT.__lrodata_gopcln` (57,673,538 B @ 0x4173EA0), `__TEXT.__cstring` (167,851 B @ 0x78745E4), `__DATA_CONST.__rodata` (4,994,232 B @ 0x79B5200), `__DATA.__noptrdata` (39,317,729 B @ 0x9439300), `__DATA.__data` (1,060,080 B @ 0xB9B8400).

### `cli/antigravity`

- **Embedded IANA timezone database (tzdata)** at `0x45F48F8` (408,467 bytes compressed, 345,989 bytes uncompressed, 598 entries, SHA-256 `b2d18a7c8fa81420…`). Largest entries: `Asia/Hebron` (2,968 B), `Asia/Gaza` (2,950 B), `America/St_Johns` (1,878 B), `Canada/Newfoundland` (1,878 B), `America/Chicago` (1,754 B), `CST6CDT` (1,754 B).
- **Embedded Jetbox / Jetski Web UI bundle (index.html, main.js, page_agent_bundle.js, page_facade_bundle.js, Shiki/PDF workers, voice MP3s)** at `0xB404B7E` (6,103,685 bytes compressed, 20,082,057 bytes uncompressed, 548 entries, SHA-256 `9c65d48dc419017f…`). Largest entries: `main.js` (12,601,793 B), `workers/shiki_worker.js` (2,765,189 B), `workers/pdf.worker.mjs` (1,035,022 B), `workers/pdf.min.mjs` (367,733 B), `compiled_tailwind.css` (357,824 B), `prism_bundle.js` (144,298 B).
- **Embedded gzipped TrueType/OpenType font** at `0xB006808` (276,564 bytes compressed → 521,588 bytes, magic `00010000`, decoded SHA-256 `60a0e8ef0c04dd5d…`).
- **Embedded gzipped TrueType/OpenType font** at `0xB04A05C` (300,665 bytes compressed → 597,880 bytes, magic `00010000`, decoded SHA-256 `393269dbab8899f9…`).
- **Embedded gzipped TrueType/OpenType font** at `0xB0936D5` (303,855 bytes compressed → 565,016 bytes, magic `00010000`, decoded SHA-256 `5942266ed398b155…`).
- **Embedded gzipped TrueType/OpenType font** at `0xB0DD9C4` (307,382 bytes compressed → 578,976 bytes, magic `00010000`, decoded SHA-256 `a5de79f0fe863ea0…`).
- **Embedded gzipped TrueType/OpenType font** at `0xB128A7A` (792,802 bytes compressed → 1,517,976 bytes, magic `00010000`, decoded SHA-256 `562551b15b836e6e…`).
- **Embedded TypeScript Language Server (lib/_tsserver.js)** at `0xB1EA35C` (2,205,730 bytes compressed → 13,066,240 bytes tar, 113 entries, decoded SHA-256 `5f48f1891a35d2b2…`). Sample entries: `lib/_tsserver.js`, `lib/lib.d.ts`, `lib/lib.decorators.d.ts`, `lib/lib.decorators.legacy.d.ts`, `lib/lib.dom.asynciterable.d.ts`, `lib/lib.dom.d.ts`.
- **Embedded Python 3.13 runtime** at `0xC0D9C43` (22,034,834 bytes compressed → 59,187,200 bytes tar, 1478 entries, decoded SHA-256 `437f731e1f3f1131…`). Sample entries: `python/`, `python/BUILDINFO`, `python/bin/`, `python/bin/pydoc3`, `python/bin/pydoc3.13`, `python/bin/python`.
- **Embedded gzipped protobuf FileDescriptorProto entries (17)**: `errorspb/testing.proto`, `errorspb/hintdetail.proto`, `google/protobuf/empty.proto`, `errorspb/markers.proto`, `errorspb/tags.proto`, `google/protobuf/field_mask.proto`, `google/protobuf/duration.proto`, `google/protobuf/any.proto`, `google/protobuf/source_context.proto`, `google/protobuf/timestamp.proto`, `google/protobuf/wrappers.proto`, `google/protobuf/struct.proto`, `google/protobuf/api.proto`, `errorspb/errors.proto`, `google/protobuf/type.proto`, `gogo.proto`, `descriptor.proto`.
- **Embedded ripgrep (rg) Mach-O arm64 executable** at `0xB9D6E03` (7,351,872 bytes, SHA-256 `d88fb892ccb98fd4…`; not flagged by default Binwalk signatures). Linked libraries: `/usr/lib/libc++.1.dylib`, `/System/Library/Frameworks/Foundation.framework/Versions/C/Foundation`, `/usr/lib/libobjc.A.dylib`, `/usr/lib/libSystem.B.dylib`.

Key Mach-O sections: `__TEXT.__text` (61,590,536 B @ 0x11C0), `__TEXT.__rodata` (14,695,161 B @ 0x3AC0D60), `__TEXT.__lrodata_gopcln` (77,576,251 B @ 0x48C4860), `__TEXT.__cstring` (173,087 B @ 0x92C009C), `__DATA_CONST.__rodata` (5,237,016 B @ 0x9406320), `__DATA.__noptrdata` (42,715,137 B @ 0xAD39360), `__DATA.__data` (1,179,632 B @ 0xD5F5B80).

## ASAR boundaries

- `desktop/Contents/Resources/app.asar`: 1167 archived entries and 377 unpacked siblings; data begins at 0x4B80C, archive SHA-256 `e057115571cf5085…`.
- `desktop/Contents/Resources/default_app.asar`: 13 archived entries and 0 unpacked siblings; data begins at 0xD04, archive SHA-256 `0eb2491b0a9ac947…`.

## Reproduce

```sh
node antigravity/extract/acquire.mjs --desktop /Applications/Antigravity.app
BINWALK_BIN=/opt/homebrew/bin/binwalk node antigravity/extract/binwalk-scan.mjs
```
