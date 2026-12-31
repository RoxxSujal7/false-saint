# Phase 8.16 — Spread Frame Geometry Report

## Hidden Offsetting Errors Uncovered in `.spread-grid`
Prior phases saw only a `+23.13 px` total `.spread-grid` height difference (`2,457.86` vs `2,434.73`), masking **three large offsetting row discrepancies**:
- **Row 1 (`sp-wall`):** `+34.52 px` too tall (`1.44/1` vs Live `1.5183:1`).
- **Row 2 (`sp-booth`/`sp-floor`):** **`-27.75 px` too short** (`margin-top: 220px` vs Live **`margin-top: 62.5%` = `278.59 px` headed / `280.94 px` headless**, i.e., **exact `50%` of frame height!**).
- **Row 3 (`sp-hands`):** `+34.02 px` too tall (`1.7/1` vs Live `16/9`).

## Before vs After Frame Comparison (Desktop `1916 × 1046`, DPR `1`)

| Frame | Live Headed (`1849px` grid) | Local Before (P8.15, `1864px`) | Local After (P8.16, `1864px`) | Live `pos` | Local Before `pos` | Local After `pos` |
|---|---|---|---|:---:|:---:|:---:|
| **`sp-wall`** | `913.50 × 601.66` (`1.5183`) | `921.00 × 639.58` (`1.44/1`) | **`921.00 × 605.92` (`1.52/1`)** | `50% 50%` | `50% 50%` | **`50% 50%`** |
| **`sp-booth`** | `445.75 × 557.19` (`4/5`) | `449.50 × 591.44` (`0.76/1`) | **`449.50 × 561.88` (`4/5`)** | `50% 50%` | `50% 50%` | **`50% 50%`** |
| **`sp-floor`** | `445.75 × 557.19` (`4/5`), `mt: 278.59px` | `449.50 × 591.44` (`0.76/1`), `mt: 220px` | **`449.50 × 561.88` (`4/5`), `mt: 62.5%` (`280.94px`)** | **`50% 30%`** | `50% 50%` | **`50% 30%`** |
| **`sp-hands`** | `1225.34 × 689.25` (`16/9`) | `1235.34 × 726.67` (`1.7/1`) | **`1235.34 × 694.88` (`16/9`)** | **`50% 60%`** | `50% 50%` | **`50% 60%`** |

## Exact Row Height Reconstruction (Local After vs Live Headed)
| Row | Live (`1849px` grid) | Local Before (`1864px`) | Local After (`1864px`) | Δ After vs Live Headed |
|---|---:|---:|---:|---:|
| **Row 1** | `634.45 px` | `668.97 px` | **`635.30 px`** | **`+0.85 px`** |
| **Row 2** | `868.58 px` | `840.83 px` | **`872.20 px`** | **`+3.62 px`** |
| **Row 3** | `722.05 px` | `756.06 px` | **`724.27 px`** | **`+2.22 px`** |
| **Gaps (2 × 96)** | `192.00 px` | `192.00 px` | `192.00 px` | `0.00 px` |
| **Total `.spread-grid`** | `2,417.08 px` *(headless `2,434.73`)* | `2,457.86 px` | **`2,423.77 px`** | **`+6.69 px` vs headed / `-10.96 px` vs headless** *(exact `3 × 3.41 = 10.23 px` `capH` diff!)* |

Note on `sp-mark`: spans `grid-row: 1 / 3` (`635.30 + 96 + 872.20 = 1,603.50 px >= 933.16 px`, zero overlap across `761px..1920px`).
