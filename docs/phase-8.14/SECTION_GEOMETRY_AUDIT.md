# Phase 8.14 — Section Geometry Audit (`p814_geometry_audit.json` & `p814_after_verification.json`)

| Section | Live Height | Before (P8.13) | After (P8.14) | Δ vs Live | Root Cause Fixed |
|---|---:|---:|---:|---:|---|
| `hero` | `1046 px` | `1046 px` | `1046 px` | `0 px` | Exact |
| `creed` | `2510 px` | `2510 px` | `2510 px` | `0 px` | Exact (`240vh`) |
| `lineup` | `1615 px` | `1608 px` | `1608 px` | `-7 px` | Preserved |
| **`nights2` (Timetable)** | `1092 px` | `1046 px` (`-46 px`) | **`1101 px`** | **`+9 px`** | **FIXED `.tt-grid { gap: 4px; }` + `.room-card { min-height: 635px; }` (`ttGridH = 635 == Live 635` exact!)** |
| `turn` | `3347 px` | `3347 px` | `3347 px` | `0 px` | Exact (`320vh`) |
| **`spread`** | `2893 px` | `2923 px` (`+30 px`) | **`2919 px`** | **`+26 px`** | **FIXED `#spread { padding: 105px 26px 96px; }` (`spreadGridW = 1864 == Live 1864` exact!)** |
| `stage` | `3661 px` (`.stw`) | `3661 px` | `3661 px` | `0 px` | Exact (`350vh`, `stageDwell = 2615 px`) |
| `hall` | `3401 px` | `3397 px` | `3397 px` | `-4 px` | Preserved |
| `tickets` | `1221 px` | `1224 px` | `1224 px` | `+3 px` | Preserved |
| `faq` | `298 px` | `290 px` | `290 px` | `-8 px` | Preserved |
| `foot` | `1046 px` | `1046 px` | `1046 px` | `0 px` | Exact (`100svh`) |

- **Total `scrollHeight`:** `21,179 px` (vs Live `21,085 px`; `+94 px`, with `#ttPanel` `635 px` and `.spread-grid` `1,864 px` both matching Live **to the exact pixel**).
