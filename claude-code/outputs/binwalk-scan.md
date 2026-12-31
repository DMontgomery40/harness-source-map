# Binwalk scan of the Claude Code binary (this release)

Every embedded payload binwalk 3.1.0 reports in the Claude Code 2.1.358 native binary for macOS arm64, regenerated for each release. Each payload is carved at binwalk's offset and size, hashed, decompressed when it is compressed, identified by its structure, and placed relative to the `__BUN` section, which holds the embedded JavaScript and assets the rest of this site is extracted from. A new, removed or changed payload between releases is reported by the watcher.

## Scanned file

| File | Size | SHA-256 | __BUN section | Signatures | Findings |
| --- | ---: | --- | --- | --- | ---: |
| `@anthropic-ai/claude-code-darwin-arm64@2.1.358/package/claude` | 339,743,312 | `82c0947e258f` | `0x3E50000`, 273,350,656 bytes | copyright 10, crc32 2, pem_certificate 1, pem_public_key 2, sha256 2, svg 3, zstd 45 | 48 |

Signatures counted only (svg, png, jpeg, gif, riff, copyright, sha256, crc32, aes_sbox) are icons, license text and hash-constant tables; each is still hashed and diffed release to release. SVG images are counted by this scanner's bounded search because binwalk runs with `-x svg` (its SVG check takes minutes on this binary's JavaScript).

## Findings

| Offset | Signature | Size | Decoded | SHA-256 | Where | Identified as |
| --- | --- | ---: | ---: | --- | --- | --- |
| `0x341DCF6` (54648054) | zstd | 71,074 | 477,676 | `29a1fdc1d90278d9` | outside __BUN | text |
| `0x3438BE5` (54758373) | zstd | 27,865 | 136,143 | `81f544e2477507c5` | outside __BUN | text |
| `0x4C80626` (80217638) | pem_public_key | 3,594 |  | `7e4eb0538ab9fd78` | __BUN | PEM public key |
| `0x52D4DEB` (86855147) | pem_certificate | 708 |  | `22df5ef459b53617` | __BUN | PEM certificate |
| `0x5823622` (92419618) | pem_public_key | 800 |  | `395759c1f7449ef4` | __BUN | PEM public key |
| `0x1370BE57` (326155863) | zstd | 36,889 | 114,586 | `b07229d1d83a1b0a` | __BUN: `/$bunfs/root/SKILL-0fe5d0db.md.zst` | text |
| `0x13715E3F` (326196799) | zstd | 16,016 | 46,264 | `d8792aadbbb2647e` | __BUN: `/$bunfs/root/SKILL-46c69701.md.zst` | text |
| `0x1371DF29` (326229801) | zstd | 22,620 | 63,157 | `44510e5a823441cb` | __BUN: `/$bunfs/root/SKILL-96b56c8f.md.zst` | text |
| `0x13729761` (326276961) | zstd | 22,550 | 77,701 | `28741c61afcb33b0` | __BUN: `/$bunfs/root/SKILL-f6ba43b4.md.zst` | text |
| `0x1372EF78` (326299512) | zstd | 20,174 | 54,161 | `5ac9200e9392d72f` | __BUN: `/$bunfs/root/SKILL-fa8af37f.md.zst` | text |
| `0x13746548` (326395208) | zstd | 9,515 | 38,063 | `b7d078b5beb32e8f` | __BUN: `/$bunfs/root/artifact-plan.html-80a36a32.txt.zst` | text |
| `0x13748A74` (326404724) | zstd | 16,239 | 53,333 | `448ce9d817c2b696` | __BUN: `/$bunfs/root/artifact-publish.mjs-5952098c.txt.zst` | text |
| `0x1374C9E4` (326420964) | zstd | 15,593 | 54,315 | `263e3dcb5805da6f` | __BUN: `/$bunfs/root/async-tools-c66222e9.md.zst` | text |
| `0x137513C2` (326439874) | zstd | 20,549 | 55,552 | `a059223b668ad5be` | __BUN: `/$bunfs/root/build-eval-615675d1.md.zst` | text |
| `0x13759332` (326472498) | zstd | 17,169 | 58,768 | `76872c05883b8792` | __BUN: `/$bunfs/root/causes-8ec93c5f.md.zst` | text |
| `0x1375D644` (326489668) | zstd | 64,449 | 208,522 | `48444a82d4edcb5b` | __BUN: `/$bunfs/root/chart.umd.min.js` | text |
| `0x1376D206` (326554118) | zstd | 14,771 | 44,325 | `32e2b0cccb83a912` | __BUN: `/$bunfs/root/classifiers-66b92fba.md.zst` | text |
| `0x13770BBA` (326568890) | zstd | 245,054 | 1,068,494 | `f4267a79ac92217a` | __BUN: `/$bunfs/root/claude-code.d.ts-49630be7.txt.zst` | text; contains svg 1 |
| `0x137AED84` (326823300) | zstd | 16,957 | 49,934 | `2752c23f4e1b3899` | __BUN: `/$bunfs/root/compare.mjs-792ecde6.txt.zst` | text |
| `0x137B6855` (326854741) | zstd | 12,383 | 31,933 | `ed930c960c16c3ff` | __BUN: `/$bunfs/root/cost-hillclimb-d420dcfb.md.zst` | text |
| `0x137B98B5` (326867125) | zstd | 21,117 | 61,601 | `883438211bce2a3c` | __BUN: `/$bunfs/root/cost-optimization-b4c40acb.md.zst` | text |
| `0x137C381E` (326907934) | zstd | 21,051 | 74,250 | `fbb860d9cca8a4c0` | __BUN: `/$bunfs/root/drop_block_probe-65a73e96.py.zst` | text |
| `0x137CCE79` (326946425) | zstd | 19,085 | 61,531 | `0bf452671d4aba25` | __BUN: `/$bunfs/root/eligibility-ed8dc8e7.py.zst` | text |
| `0x137D9E1F` (326999583) | zstd | 25,471 | 70,933 | `af143b0916b85bc0` | __BUN: `/$bunfs/root/eval-hillclimb-94ba6732.md.zst` | text |
| `0x137E0DFC` (327028220) | zstd | 21,685 | 70,978 | `2f5524cfa1e6b502` | __BUN: `/$bunfs/root/explain-47627e6e.md.zst` | text |
| `0x137E8913` (327059731) | zstd | 16,104 | 45,655 | `ab302c45c2c975b5` | __BUN: `/$bunfs/root/handover-1c517ace.py.zst` | text |
| `0x137EC7FC` (327075836) | zstd | 25,921 | 81,456 | `bbebf94acaaeed01` | __BUN: `/$bunfs/root/harness-audit-888cb4ad.md.zst` | text |
| `0x137F2D3E` (327101758) | zstd | 172,595 | 605,830 | `63cf49adc02537d3` | __BUN: `/$bunfs/root/hljsBundle.generated.min.js` | text; contains copyright 1 |
| `0x138241DD` (327303645) | zstd | 12,561 | 35,729 | `abf0b16ae4ee6aa6` | __BUN: `/$bunfs/root/latency-optimization-a7b6f672.md.zst` | text |
| `0x138272EF` (327316207) | zstd | 17,738 | 60,790 | `f582ba72931fc014` | __BUN: `/$bunfs/root/latency_probe-db87bb05.py.zst` | text |
| `0x138356A0` (327374496) | zstd | 38,418 | 529,364 | `7e8f355a1b70df7d` | __BUN: `/$bunfs/root/lib-es2023.json-6c2f4b81.txt.zst` | JSON object; contains copyright 1 |
| `0x13842736` (327427894) | zstd | 14,144 | 52,236 | `975ef2eb73b3071c` | __BUN: `/$bunfs/root/make-colors.js-f2408860.txt.zst` | text |
| `0x1385309C` (327495836) | zstd | 21,689 | 76,531 | `b68da81a5f5430af` | __BUN: `/$bunfs/root/managed-agents-multiagent-04e5e15c.md.zst` | text |
| `0x1386FD34` (327613748) | zstd | 109,829 | 435,140 | `b9399b25b52f122b` | __BUN: `/$bunfs/root/model-migration-6d1913ca.md.zst` | text |
| `0x1388C24D` (327729741) | zstd | 19,181 | 63,152 | `d2e32f491496bc00` | __BUN: `/$bunfs/root/opentelemetry-e81844d3.md.zst` | text |
| `0x13891E12` (327753234) | zstd | 19,832 | 58,686 | `4c68a6af169a95ad` | __BUN: `/$bunfs/root/package-build.mjs-b44c905d.txt.zst` | text |
| `0x1389BFF0` (327794672) | zstd | 32,274 | 97,412 | `5bc3c297efdb9d28` | __BUN: `/$bunfs/root/permissions_external-39003ea1.txt.zst` | text; contains copyright 1 |
| `0x138A58D5` (327833813) | zstd | 29,619 | 86,604 | `eb60baa5741da628` | __BUN: `/$bunfs/root/plugin-eval-3753254c.md.zst` | text |
| `0x138ADF1E` (327868190) | zstd | 27,343 | 105,295 | `1de97283e3772bde` | __BUN: `/$bunfs/root/prefix_diff-233f00c7.py.zst` | text |
| `0x138B49EE` (327895534) | zstd | 21,299 | 64,838 | `303449849e0a31ba` | __BUN: `/$bunfs/root/preserved-thinking-migration-9f458f78.md.zst` | text |
| `0x138BC2D1` (327926481) | zstd | 37,609 | 125,893 | `8ddc5bc9702139d5` | __BUN: `/$bunfs/root/profile_check-ddb621a5.py.zst` | text |
| `0x138C55BB` (327964091) | zstd | 34,630 | 104,183 | `5197fc5bf3de10af` | __BUN: `/$bunfs/root/prompt-audit-6e06eadd.md.zst` | text |
| `0x138D3D46` (328023366) | zstd | 44,821 | 139,271 | `11245b71d8695f74` | __BUN: `/$bunfs/root/reference-ec7a1dc1.md.zst` | text |
| `0x138E8F7E` (328109950) | zstd | 16,949 | 66,797 | `12cfb4c4a1a42d37` | __BUN: `/$bunfs/root/shell.prelude.js-c8c710f7.txt.zst` | text |
| `0x138FDC40` (328195136) | zstd | 19,709 | 59,632 | `67aef2b8d334a2bb` | __BUN: `/$bunfs/root/tool-use-concepts-3ca4769d.md.zst` | text |
| `0x13903AD4` (328219348) | zstd | 13,090 | 142,194 | `be3f7621257ebaba` | __BUN: `/$bunfs/root/tools-external.d.ts-4804b65a.txt.zst` | text |
| `0x13906DF7` (328232439) | zstd | 12,792 | 39,880 | `6f0f4fd347983e4d` | __BUN: `/$bunfs/root/tune-73fcb134.md.zst` | text |
| `0x13909FF0` (328245232) | zstd | 12,642 | 33,820 | `871db55ae73e7f47` | __BUN: `/$bunfs/root/user-profiles-47542671.md.zst` | text |

## Reproduce

In the unpacked `@anthropic-ai/claude-code-darwin-arm64` package:

```sh
binwalk -x svg -l claude.json package/claude
binwalk -x svg -e -C extract-claude package/claude
```

Regenerated by `claude-code/extract/binwalk-scan.mjs`.
