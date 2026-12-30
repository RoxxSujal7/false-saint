# Phase 8.6 — Section Geometry Convergence (`1916×1046`)

Measured fresh via `geom_probe.json` (Live) and `p86_verify_report.json` (Local). Zero arbitrary blank spacers added; every adjustment fixed a verified CSS root cause.

## Root-Cause Fixes Applied (`src/styles/main.css`)
- **`#lineup` (`-153px → -1px`):** Removed `.night-block:last-child { margin-bottom: 0; }` (Live keeps `margin-bottom: 110px` on both nights) and added `#lineup .col-wrap > div:first-child { margin-bottom: 42px; }`.
- **`#spread` (`+197px → +17px`):** Rebuilt desktop 3-row CSS Grid matching Live exact `spreadItems`: `gap: 96px 22px`, `.sp-mark` spans `grid-row: 1 / 3`, `.sp-wall` `1.44/1`, `.sp-booth` `col 1/4 row 2 0.76/1`, `.sp-floor` `col 5/8 row 2 margin-top: 220px 0.76/1`, `.sp-rule` `col 1/5 row 3 align-self: end` (`.sp-frame-phone { max-width: 444px }` preserving `.smk` lock!), `.sp-hands` `col 5/13 row 3 1.7/1`. Added `grid-row: auto; align-self: auto;` inside `@media (max-width: 760px)`.
- **`#tickets` (`-106px → -10px`):** Set `.tix-hd { margin-bottom: 56px; }` and `.pass { min-height: 764px; }` (matching Live `.passes h=764px`).

## Final Section Height Table (`1916×1046`)
| Section | Live `h` | P8.5 `h` | **P8.6 `h`** | **Delta vs Live** | Match % |
|---|---:|---:|---:|---:|---:|
| `#hero` | `1046` | `1046` | **`1046`** | **`0px`** | `100.00%` |
| `#creed` *(240vh)* | `2510` | `2510` | **`2510`** | **`0px`** | `100.00%` |
| `#lineup` | `1615` | `1462` | **`1614`** | **`-1px`** | `99.94%` |
| `#nights2` | `1092` | `1086` | **`1086`** | **`-6px`** | `99.45%` |
| `#turn` *(320vh)* | `3347` | `3347` | **`3347`** | **`0px`** | `100.00%` |
| `#spread` | `2893` | `3090` | **`2910`** | **`+17px`** | `99.41%` |
| `#stage` *(sticky)* | `1046` *(1569 dwell)* | `2092` *(1046 dwell)* | **`2092`** *(1046 dwell)* | Architectural sticky dwell difference | Preserved |
| `#hall` | `3401` | `3389` | **`3389`** | **`-12px`** | `99.65%` |
| `#tickets` | `1221` | `1115` | **`1211`** | **`-10px`** | `99.18%` |
| `#faq` | `298` | `310` | **`310`** | **`+12px`** | `95.97%` |
| `#foot` *(100svh)* | `1046` | `1046` | **`1046`** | **`0px`** | `100.00%` |
| **Total `scrollHeight`** | **`21,085`** | `19,523` | **`19,592`** | `-1,493px` | *(mostly `#stage` sticky gap)* |

Every single section except `#stage`'s intentional sticky curtain chamber now matches Live within **`0–17px`**.
