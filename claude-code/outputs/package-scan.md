# Claude Code package scan

Everything the Claude Code release ships besides the JavaScript the other pages read: every file in the darwin-arm64 package and the npm wrapper, the code signing, entitlements and linking of the native binary, the interesting strings in its native code, and the native addons and other files embedded in it. Each new release is compared with this one, so a new permission, endpoint, flag, addon or codename shows up the day the release ships. The `__BUN` section, which holds the JavaScript, is left out of the string scan. Credential-looking strings are never shown; only their kind and a hash.

Source: Claude Code 2.1.358, `@anthropic-ai/claude-code-darwin-arm64`; paths are relative to the release folder (`package/` is the platform package, `wrapper/package/` the npm wrapper). `__BUN`: 273,350,656 bytes at offset 65339392.

## Security-relevant surface

**Sensitive entitlements** (5):

- `com.apple.security.automation.apple-events`: 1 binary (`claude`)
- `com.apple.security.cs.allow-jit`: 1 binary (`claude`)
- `com.apple.security.cs.allow-unsigned-executable-memory`: 1 binary (`claude`)
- `com.apple.security.cs.disable-library-validation`: 1 binary (`claude`)
- `com.apple.security.device.audio-input`: 1 binary (`claude`)

**Privileged helpers, update feeds, ATS and environment** (0).

**Launch items, XPC services, sandbox profiles, certificates and installers** (0).

**Signed without the hardened runtime (executables)** (0).

**Unsigned Mach-O files** (0).

**Credential-looking strings (value withheld)** (0).

## Entitlements and privacy prompts

### claude

- `package/claude`: team `Q6L2SF6YDW`, identifier `com.anthropic.claude-code`, flags `runtime`

Entitlements:

- `com.apple.security.automation.apple-events`
- `com.apple.security.cs.allow-jit`
- `com.apple.security.cs.allow-unsigned-executable-memory`
- `com.apple.security.cs.disable-library-validation`
- `com.apple.security.device.audio-input`

## Bundles, helpers and launch items

| Bundle | Identifier | Notes |
| --- | --- | --- |

## Endpoints and hosts

Strings in first-party native code. URLs:

- `package/claude` (301): `http://.css`, `http://.jpg`, `http://certs.apple.com/devidg2.der02`, `http://crbug.com/1138528`, `http://crl.apple.com/root.crl0`, `http://crl.apple.com/timestamp.crl0`, `http://crl.certigna.fr/certignarootca.crl01`, `http://crl.dhimyotis.com/certignarootca.crl0`, `http://github.com/zsh-users`, `http://ocsp.accv.es0`, `http://ocsp.apple.com/ocsp03-applerootca0`, `http://ocsp.apple.com/ocsp03-devidg2010`, `http://s3.amazonaws.com/doc/2006-03-01/`, `http://www.accv.es/fileadmin/Archivos/certificados/raizaccv1.crt0`, `http://www.accv.es/legislacion_c.htm0U`, `http://www.apple.com/appleca0`, `http://www.cert.fnmt.es/dpcs/0`, `http://www.css`, `http://www.d-trust.net/crl/d-trust_root_class_3_ca_2_2009.crl0`, `http://www.d-trust.net/crl/d-trust_root_class_3_ca_2_ev_2009.crl0`, `http://www.firmaprofesional.com/cps0`, `http://www.hortcut`, `http://www.icon`, `http://www.interpretation`, `http://www.language`, `http://www.style`, `http://www.text-decoration`, `http://www.wencodeURIComponent`, `http://www.years`, `http://zsh.sourceforge.net/Doc/Release/Completion-System.html`, `https://bun.com/docs/api/http`, `https://bun.com/docs/api/httpBun.serve`, `https://bun.com/docs/api/httpSNI`, `https://bun.com/docs/compiler/compatibility`, `https://bun.com/docs/compiler/compatibility#built-in-objects-are-read-only`, `https://bun.com/docs/compiler/debugging#run-your-tests-compiled`, `https://bun.com/favicon.ico`, `https://bun.reportaotCompiled`, `https://bun.sh/docs/test/snapshots`, `https://crbug.com/1161355`, `https://crbug.com/1214923`, `https://crbug.com/1237175`, `https://crbug.com/1313172`, `https://crbug.com/333424893`, `https://crbug.com/341254292`, `https://crbug.com/341991439`, `https://crbug.com/342701242`, `https://crbug.com/348701956`, `https://crbug.com/356905061`, `https://crbug.com/379551588`, `https://crbug.com/379673383`, `https://crbug.com/381000081`, `https://crbug.com/381214487`, `https://crbug.com/381969450`, `https://crbug.com/387000529`, `https://crbug.com/392606604`, `https://crbug.com/407109055`, `https://crbug.com/407109056`, `https://crbug.com/411656647`, `https://crbug.com/412761228`, … (241 more in the JSON)
- `package/claude (__BUN) /$bunfs/root/voice-call.node` (3): `http://www.ietf.org/id/draft-holmer-rmcat-transport-wide-cc-extensions-01`, `http://www.webrtc.org/experiments/rtp-hdrext/abs-capture-time`, `http://www.webrtc.org/experiments/rtp-hdrext/video-content-type`

Hosts:

- none found

API paths:

- none found

## Flags and environment variables

Environment-variable-shaped strings:

- `package/claude` (162): `ALL_PROXY`, `BUN_AOT_EFFECTS_NET_GOES_ON`, `BUN_AOT_ORDER_OUT`, `BUN_AOT_VERBOSE`, `BUN_ASSUME_PERFECT_INCREMENTAL`, `BUN_BE_BUN`, `BUN_BYTECODE_DIGEST_OUT`, `BUN_BYTECODE_ORDER_NAMES_OUT`, `BUN_BYTECODE_ORDER_OUT`, `BUN_CHROME_PATH`, `BUN_CONFIG_CONNECT_ATTEMPT_DELAY_MS`, `BUN_CONFIG_HTTP_IDLE_TIMEOUT`, `BUN_CONFIG_VERBOSE_FETCH`, `BUN_CONFIG_WS_CLOSE_TIMEOUT`, `BUN_CONFIG_WS_HANDSHAKE_TIMEOUT`, `BUN_CRASH_REPORT_URL`, `BUN_DEBUG_TEST_AOT_WORDS`, `BUN_DEBUG_WEBGPU_HELPER_OUTPUT`, `BUN_DESTRUCT_VM_ON_EXIT`, `BUN_DISABLE_STOP_IF_NECESSARY_TIMER`, `BUN_DISABLE_STORE_AST_HEAP`, `BUN_DISABLE_TRANSPILER`, `BUN_ENABLE_CRASH_REPORTING`, `BUN_ENABLE_EXPERIMENTAL_SHELL_BUILTINS`, `BUN_FEATURE_FLAG_DISABLE_ASYNC_TRANSPILER`, `BUN_FEATURE_FLAG_DISABLE_DECODING_KERNELS`, `BUN_FEATURE_FLAG_DISABLE_DNS_CACHE`, `BUN_FEATURE_FLAG_DISABLE_IO_POOL`, `BUN_FEATURE_FLAG_DISABLE_RESOLVE_BENEATH`, `BUN_FEATURE_FLAG_DISABLE_SIMD_SOURCEMAP`, `BUN_FEATURE_FLAG_DISABLE_STANDALONE_MADVISE`, `BUN_FEATURE_FLAG_EXPERIMENTAL_BAKE`, `BUN_FEATURE_FLAG_EXPERIMENTAL_HTTP2_CLIENT`, `BUN_FEATURE_FLAG_EXPERIMENTAL_HTTP3_CLIENT`, `BUN_FEATURE_FLAG_FORCE_IO_POOL`, `BUN_FEATURE_FLAG_INTERNAL_FOR_TESTING`, `BUN_FEATURE_FLAG_NO_ORPHANS`, `BUN_GARBAGE_COLLECTOR_LEVEL`, `BUN_GC_TIMER_DISABLE`, `BUN_GC_TIMER_INTERVAL`, `BUN_IDLE_GC_SECONDS`, `BUN_INSPECT`, `BUN_INSPECT_CONNECT_TO`, `BUN_INSPECT_PRELOAD`, `BUN_INSTALL_CACHE_DIR`, `BUN_INSTRUMENTS`, `BUN_INTERNAL_WEBGPU_HELPER`, `BUN_INTERNAL_WEBVIEW_HOST`, `BUN_NO_CODESIGN_MACHO_BINARY`, `BUN_OPTIONS`, `BUN_PLUGIN_NAME`, `BUN_RUNTIME_TRANSPILER_CACHE_PATH`, `BUN_TCC_OPTIONS`, `BUN_THREADPOOL_STATS`, `BUN_TLS_EXTRA_DISTRUSTED_KEYS`, `BUN_TLS_REFUSE_DISTRUSTED_KEYS`, `BUN_TMPDIR`, `BUN_WATCHER_TRACE`, `CIPHER_HAS_NO_OBJECT_IDENTIFIER`, `CIPHER_IS_NULL`, `CIPHER_LIB`, `CIPHER_MISMATCH_ON_EARLY_DATA`, `CIPHER_OR_HASH_UNAVAILABLE`, `CIRRUS_CI`, `CI_APP_ID`, `CI_BUILD_ID`, `CI_BUILD_NUMBER`, `CI_COMMIT_SHA`, `CI_JOB_URL`, `CI_NAME`, `CI_XCODE_PROJECT`, `DYLD_INSERT_LIBRARIES`, `DYLD_ROOT_PATH`, `FORCE_COLOR`, `GITHUB_REPOSITORY`, `GITHUB_RUN_ID`, `GITHUB_SERVER_URL`, `GITHUB_SHA`, `GITHUB_WORKSPACE`, `GITLAB_CI`, … (82 more in the JSON)
- `package/claude (__BUN) /$bunfs/root/computer-use-input.node` (3): `RUST_BACH`, `RUST_LIBH`, `RUST_MINH`

Flag-shaped strings (enable, feature, gate, experiment, beta, internal…):

- `package/claude` (73): `allow_alpha_to_coverage_not_blendable`, `chromium_disable_uniformity_analysis`, `chromium_internal_input_attachments`, `chromium_testing_shipped_with_killswitch`, `console.debug`, `core-features-and-limits`, `d3d11_disable_cpu_buffers`, `d3d11_disable_fence`, `d3d11_disable_map_on_default_buffers`, `d3d12_disable_relaxed_buffer_texture_copy_alignment_for_compressed_formats`, `d3d12_dont_use_not_zeroed_heap_flag_on_textures_as_commited_resources`, `d3d12_force_enable_subgroup_matrix_on_buggy_intel_drivers`, `d3d12_replace_add_with_minus_when_dst_factor_is_zero_and_src_factor_is_dst_alpha`, `d3d_disable_ieee_strictness`, `dawn-internal-usages`, `debug_nghttp2`, `debug_node`, `disable_active_migration`, `disable_base_instance`, `disable_base_vertex`, `disable_bind_group_layout_entry_array_size`, `disable_blob_cache`, `disable_demote_to_helper`, `disable_indexed_draw_buffers`, `disable_lazy_clear_for_mapped_at_creation_buffer`, `disable_polyfills_on_integer_div_and_mod`, `disable_resource_suballocation`, `disable_robustness`, `disable_sample_variables`, `disable_sub_allocation_for_2d_texture_with_copy_dst_or_render_attachment`, `disable_symbol_renaming`, `disable_timestamp_query_conversion`, `disable_transient_attachment`, `disable_workgroup_init`, `dst-alpha`, `emit_hlsl_debug_symbols`, `enable-new-dtags`, `enable_immediate_error_handling`, `enable_integer_range_analysis_in_robustness`, `enable_lto`, `enable_pgo_generate`, `enable_pgo_use`, `enable_renderdoc_process_injection`, `enable_shader_print`, `enable_spirv_validation`, `enable_subgroups_intel_gen9`, `enable_thin_lto`, `enable_tint_ir_validation_asserts`, `expose_wgsl_experimental_features`, `expose_wgsl_testing_features`, `is_canary`, `itp-debug`, `llint_internal_function_call_trampoline`, `llint_internal_function_construct_trampoline`, `loop_osr_entry_gate`, `metal_disable_module_constant_f16`, `metal_disable_sampler_compare`, `metal_disable_timestamp_period_estimation`, `metal_enable_tensors`, `metal_enable_vertex_pulling`, … (13 more in the JSON)
- `package/claude (__BUN) /$bunfs/root/computer-use-swift.node` (1): `menu_item_disabled`

## Notable strings

Model and product names:

- `package/claude (__BUN) /$bunfs/root/voice-call.node` (1): `opus-1.5.2`

Sandbox profile text:

- `package/claude` (12): `(import.meta.url,[`, `, wasn't compiled with your tests: the build couldn't follow the path that loads it. Import that file by a constant path, or put its path together from import.meta.dir: import(import.meta.dir + "/folder/" + name)`, `export const db = new Database(import.meta.path);`, `export const db = new Database(readFileSync(import.meta.path));`, `export var __require = /* @__PURE__ */ createRequire(import.meta.url);`, `if ((import.meta.env.DEV || import.meta.env.STATIC) && (method = mod.getStaticProps)) {`, `if (import.meta.env.DEV && process.env.VERBOSE_SSR)`, `if (import.meta.env.DEV) assertReactComponent(Layout);`, `if (import.meta.env.DEV) assertReactComponent(Page);`, `if (import.meta.env.STATIC) {`, `let countMatches = (regex, str) => {`, `while (RegExpPrototypeExec(regex, str) !== null)`

SQL:

- none found

File-system locations:

- `package/claude` (22): `/Applications/Atom.app/Contents/Resources/app/atom.sh`, `/Applications/VSCodium.app/Contents/Resources/app/bin/code`, `/Applications/Xcode.app/Contents/Developer/Platforms/MacOSX.platform/Developer/SDKs/MacOSX.sdk`, `/Library/Developer/CommandLineTools/SDKs/MacOSX.sdk`, `/Library/Developer/CommandLineTools/SDKs/MacOSX.sdk/usr/lib:/Applications/Xcode.app/Developer/SDKs/MacOSX.sdk/usr/lib`, `/Library/LaunchAgents/bun.cron.`, `/System/Library/`, `/dev/fd`, `/dev/null`, `/dev/tty`, `/etc/ssl/cert.pem`, `/etc/ssl/certs`, `/opt/homebrew/include`, `/opt/homebrew/lib`, `/usr/bin:/bin`, `/usr/local/include`, `/usr/local/lib`, `/usr/local/lib/tcc`, `/usr/local/share/ugrep/patterns`, `/var/empty`, `Failed to find a private temporary directory for the logsFailed to create plist fileFailed to write plistFailed to create ~/Library/LaunchAgents directory`, `Library/Caches/bun/@t@vitestmid > len`
- `package/claude (__BUN) /$bunfs/root/computer-use-swift.node` (8): `/Applications/Xcode_26.6.app/Contents/Developer/Toolchains/XcodeDefault.xctoolchain/usr/lib/swift-6.2/macosx`, `/System/Applications`, `/System/Applications/`, `/System/Applications/Utilities`, `/System/Library/`, `/System/Library/CoreServices/`, `/System/Library/CoreServices/screencaptureui.app/`, `/System/Library/ExtensionKit/Extensions/`

Prose strings (kept as hashes, shown in full only when new): `package/claude` 8290; `package/claude (__BUN) /$bunfs/root/audio-capture.node` 17; `package/claude (__BUN) /$bunfs/root/computer-use-input.node` 110; `package/claude (__BUN) /$bunfs/root/computer-use-swift.node` 8; `package/claude (__BUN) /$bunfs/root/voice-call.node` 181.

## Linking

Run-path search paths (1 binaries):

- `package/claude (__BUN) /$bunfs/root/computer-use-swift.node`: `/Applications/Xcode_26.6.app/Contents/Developer/Toolchains/XcodeDefault.xctoolchain/usr/lib/swift-6.2/macosx`, `/usr/lib/swift`, `@loader_path`

Libraries loaded from outside the system, rpath, loader or executable paths:

- `package/claude (__BUN) /$bunfs/root/computer-use-input.node`: `/Users/<build user>/work/apps/apps/packages/desktop/computer-use-input/target/aarch64-apple-darwin/release/deps/libcomputer_use_input.dylib`
- `package/claude (__BUN) /$bunfs/root/computer-use-input.node`: `/Users/<build user>/work/apps/apps/packages/desktop/computer-use-input/target/x86_64-apple-darwin/release/deps/libcomputer_use_input.dylib`

## Bundled dependencies

None found as node_modules package.json files.

Rust crates compiled into first-party binaries (from source paths in panic locations):

- none found

## File inventory

6 files, 324.2 MB. Kinds in the first table are listed file by file in the JSON; the rest are counted and hashed as a group.

| Kind | Files | MB |
| --- | ---: | ---: |
| config | 2 | 0.0 |
| document (grouped) | 2 | 0.0 |
| macho-executable | 1 | 324.0 |
| web-code (grouped) | 1 | 0.2 |

Mach-O files:

| File | Kind | Architectures | Team | Third party |
| --- | --- | --- | --- | --- |
| `package/claude` | macho-executable | arm64 | Q6L2SF6YDW | no |
| `package/claude (__BUN) /$bunfs/root/audio-capture.node` | embedded | arm64 | not set | no |
| `package/claude (__BUN) /$bunfs/root/computer-use-input.node` | embedded | arm64, x86_64 | not set | no |
| `package/claude (__BUN) /$bunfs/root/computer-use-swift.node` | embedded | arm64, x86_64 | not set | no |
| `package/claude (__BUN) /$bunfs/root/voice-call.node` | embedded | arm64 | not set | no |

## Embedded in the binary (not JavaScript)

158 files are embedded in the `__BUN` section besides the JavaScript: 151 zst, 2 asset, 4 node-addon, 1 (none). Native addons are analysed above like any other binary; every file is hashed, so a new, removed or changed one shows in the next release's diff.

- Native addon `/$bunfs/root/audio-capture.node`: 438,064 bytes, SHA-256 `18c68f81c53733ac`
- Native addon `/$bunfs/root/computer-use-input.node`: 3,213,856 bytes, SHA-256 `9763875ea72da0ef`
- Native addon `/$bunfs/root/computer-use-swift.node`: 4,562,856 bytes, SHA-256 `67d7c59ecce49bc6`
- Native addon `/$bunfs/root/voice-call.node`: 2,181,792 bytes, SHA-256 `223627fee5ee70f5`
