# Phase 8.5 — Section Geometry Forensics

Fresh native `1916×1046` DOM measurements (`docs/phase-8.5/comparisons/p85_forensics_geom_foot_turn.json`).

## 1. Live vs Local Pre-Edit Geometry
| Section | Live `top / h` | Local P8.4 `top / h` | Delta `h` | Exact Root Cause Verified |
|---|---:|---:|---:|---|
| `#hero` | `0 / 1046` | `0 / 1046` | `0` | Exact match |
| `#creed` | `1046 / 2510` | `1046 / 2510` | `0` | Exact match (`240vh`) |
| `#lineup` | `3556 / 1615` | `3556 / 1280` | **`-335px`** | Live `padding: 146.44px 0 107.08px`, `.row h=85px` (vs `73px`), `.night margin-bottom: 110px` (vs `mt: 38px`) |
| `#nights2` | `5171 / 1092` | `4836 / 1068` | **`-24px`** | Live `padding: 20.92px 0 104.6px` (vs `18px 0 90px`) |
| `#turn` | `6263 / 3347` | `5904 / 3347` | `0` | Exact match (`320vh`) |
| `#spread` | `9611 / 2893` | `9251 / 3177` | **`+284px`** | Live `.cols gap: 96px 22px (h=2435)`, `padding: 104.6px 24px 96px`; Local `.spread-grid h=2752` due to excess `.sp-floor`/`.sp-rule`/`.sp-mark` top margins |
| `#stage` | `12504 / 1046` *(sticky)* | `12428 / 2092` *(sticky+curtain)* | Visual `1046` | Live uses `2615px` flow gap (`15119 - 12504`) minus `-1046px` margin-top (`1569px` dwell); Local uses `200vh` chamber minus `-100vh` overlap |
| `#hall` | `15119 / 3401` | `13474 / 2368` | **`-1033px`** | Live `#hlw h=3010px` + `padding: 146.44px 26px 41.84px`; Local `#hallScroll min-height: 190vh (1987px)` + `padding: 120px 26px 72px` |
| `#tickets` | `18520 / 1221` | `15841 / 1090` | **`-131px`** | Live `.passes h=764px` + `padding: 104.6px 26px 95px`; Local `.passes h=659px` (`min-height: 560px`) |
| `#faq` | `19742 / 298` | `16931 / 352` | **`+54px`** | Live `padding: 0 0 125.52px`; Local `padding: 84px 0 84px` |
| `#foot` | `0 / 1046` *(sticky)* | `0 / 1046` *(sticky)* | `0` | Exact height; Live `background: transparent` revealing `#gl`, `.fm 390.86px` (`h=313px`) |

**Total `scrollHeight`:** Live `21,085px` vs Local P8.4 `18,380px` (`-2,705px`, `-12.8%`).
