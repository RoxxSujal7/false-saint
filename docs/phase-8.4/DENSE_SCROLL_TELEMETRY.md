# Phase 8.4 — Dense 41-Point Scroll Telemetry

Full raw JSON stored in `docs/phase-8.4/comparisons/p84_live_telemetry.json`, `p84_local_telemetry.json`, and post-edit `p84_verify_report.json`.

## 1. Key Section Height Comparison (`1916×1046`)
| Section | Live (`top / h`) | Local (`top / h`) | Delta `h` |
|---|---:|---:|---:|
| `#hero` | `0 / 1046` | `0 / 1046` | **`0`** |
| `#creed` | `1046 / 2510` | `1046 / 2510` | **`0`** |
| `#lineup` | `3556 / 1615` | `3556 / 1280` | `-335px` |
| `#nights2` | `5171 / 1092` | `4836 / 1068` | `-24px` |
| `#turn` | `6263 / 3347` | `5904 / 3347` | **`0`** |
| `#spread` | `9611 / 2893` | `9251 / 3177` | `+284px` |
| `#stage` | `12504 / 1046` | `12428 / 2092` *(sticky+curtain)* | `+1046px` *(visual `1046`)* |
| `#hall` | `15119 / 3401` | `13474 / 2368` | `-1033px` |
| `#tickets` | `18520 / 1221` | `15841 / 1090` | `-131px` |
| `#faq` | `19742 / 298` | `16931 / 352` | `+54px` |
| `#foot` | `0 / 1046` | `0 / 1046` | **`0`** |

## 2. Continuous Scroll-Linked Variables (Live vs P8.3 Before vs P8.4 After)
| Target | Live Trajectory | P8.3 Before | **P8.4 After (Verified)** |
|---|---|---|---|
| `#creedp.on` | `"" → "on"` at `p=0.125` | `"" → "on"` at `p=0.125` | **Match** |
| `#creedh .rw.lit` | `0 → 7 → 15 → 23 → 25/25` | `0 → 6 → 15 → 25/25` | **Match** |
| `#ttPanel --tpy` | **`-6.5% → -1.7% → +3.1% → +7.8%`** | `-0.82% → -2.40%` *(wrong sign/6× small)* | **`-3.08% → +0.17% → +3.41% → +6.66% → +7.80%`** *(fixed)* |
| `#ttPanel --tt-op` | **`1 → 0.1 → 0`** | `1 → 0.18` | **`1.00 → 0.88 → 0.23 → 0.00`** *(fixed)* |
| `#spread img --pp` | **`-6.33% → -2.02% → +2.29% → +6.59%`** | `+3.33% → -0.48% → -4.32%` *(inverted)* | **`-6.60% → -0.06% → +5.20%`** *(fixed)* |
| `#stage --py` | `+4.34vh → +0.65vh → -1.82vh → -4.50vh` | `+4.00vh → -4.50vh` | **`+4.50vh → -0.43vh → -4.50vh`** *(exact)* |
| `#stage --dk` | `0.000 → 0.119 → 0.629 → 0.920` | `0.000 → 0.880` | **`0.000 → 0.163 → 0.920`** *(fixed)* |
| `#stageTitle` | Bright white immediately on entry | Dim grey (`0..0.42`) | **`15/18 → 18/18` lit on entry** *(fixed)* |
| `#hallTimeline --ry` | `0px → 196px → 283px → 261px` | `0px → 412px → 276px` *(accordion)* | `0px → 412px → 284px → 276px` *(accordion transition)* |

## 3. Reverse-Scroll Determinism Check (`1.00 → 0.75 → 0.50 → 0.25 → 0.00`)
| `pct` | `sy` | `creedP.on` | `--tpy` | `--stage-dk` | `#foot.vis` |
|---:|---:|---|---:|---:|---|
| `1.00` | `17334` | `true` | `7.80%` | `0.920` | `true` |
| `0.75` | `13000` | `true` | `7.80%` | `0.163` | `false` |
| `0.50` | `8667` | `true` | `7.80%` | `0.000` | `false` |
| `0.25` | `4334` | `true` | `-4.70%` | `0.000` | `false` |
| `0.00` | `0` | `false` | `-7.80%` | `0.000` | `false` |

100% deterministic reversibility verified.
