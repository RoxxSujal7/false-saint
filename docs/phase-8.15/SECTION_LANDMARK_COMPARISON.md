# Phase 8.15 — 22-Landmark Section Comparison (`1916 × 1046`, DPR `1`)

All coordinates measured in document space (`docY = rect.top + window.scrollY`) at `scrollY = 0` (sticky `#foot` measured in bottom-settled state `scrollY = maxScrollY`).

| # | Landmark | Live doc Y | Local doc Y (Before & After) | Cumulative Δ | Section Δ (`rectH`) | Notes |
|---:|---|---:|---:|---:|---:|---|
| 1 | Hero start | `0.00` | `0.00` | `0.00` | — | Exact |
| 2 | Hero end | `1,046.00` | `1,046.00` | `0.00` | `0.00 px` | Exact |
| 3 | Creed start | `1,046.00` | `1,046.00` | `0.00` | — | Exact |
| 4 | Creed end | `3,556.39` | `3,556.39` | `0.00` | `0.00 px` | Exact (`240vh`) |
| 5 | Lineup start | `3,556.39` | `3,556.39` | `0.00` | — | Exact |
| 6 | Lineup end | `5,171.11` | `5,164.22` | **`-6.89`** | `-6.89 px` | **First drift point** (`lineupHd` margin `42` vs `60` offset by `lineupNights` `+14`) |
| 7 | Timetable start | `5,171.11` | `5,164.22` | `-6.89` | — | Inherited from Lineup |
| 8 | Timetable end | `6,263.42` | `6,265.22` | **`+1.80`** | `+8.69 px` | `ttGridH = 635 == Live 634.78` exact! |
| 9 | Turn start | `6,263.42` | `6,265.22` | `+1.80` | — | Inherited |
| 10 | Turn end | `9,610.61` | `9,612.41` | `+1.80` | `0.00 px` | Exact (`320vh`) |
| 11 | Spread start | `9,610.61` | `9,612.41` | `+1.80` | — | Inherited |
| 12 | Spread end | `12,503.97` | `12,530.92` | **`+26.95`** | `+25.16 px` | `spreadGridW = 1,864 == Live 1,864`; intrinsic figure AR diff `+23 px` |
| 13 | Main Stage start | `12,503.97` | `12,530.92` | `+26.95` | — | `.stw` (Live) vs `#stage` (Local) |
| 14 | Main Stage end | `16,164.97` | `16,191.92` | `+26.95` | `0.00 px` | Exact (`350vh`, `dwell = 2,615 px`) |
| 15 | Cinder Hall start | `15,118.97` | `15,145.92` | `+26.95` | — | Identical `-1,046 px` overlap |
| 16 | Cinder Hall end | `18,520.38` | `18,542.97` | **`+22.59`** | `-4.36 px` | `0.13%` diff — insignificant |
| 17 | Tickets start | `18,520.38` | `18,542.97` | `+22.59` | — | Inherited |
| 18 | Tickets end | `19,741.66` | `19,766.63` | **`+24.97`** | `+2.38 px` | `tixPasses`: `764` vs `763.66` (`0.34 px`) |
| 19 | FAQ start | `19,741.66` | `19,766.63` | `+24.97` | — | Inherited |
| 20 | FAQ end | `20,039.17` | `20,056.63` | **`+17.46`** | `-7.52 px` | All 6 rows `52 px` exact; gap `4px` vs `8px` |
| 21 | Footer start (settled) | `20,039.00` | `20,057.00` | `+18.00` | — | Restored from `20,133` after `#foot overflow: hidden`! |
| 22 | Footer end (settled) | `21,085.00` | **`21,103.00`** *(was `21,179`!)* | **`+18.00`** *(was `+94`!)* | `0.00 px` | **`-76 px` phantom overflow eliminated!** |

## Drift Summary
- Drift across the entire `21,085 px` document is **strictly gradual, bounded (`-6.89 px` to `+26.95 px`), and ends at `+17.46 px` (`0.08%`)** — zero sudden jumps after removing `#foot`'s `76.38 px` unclipped descender overflow.
