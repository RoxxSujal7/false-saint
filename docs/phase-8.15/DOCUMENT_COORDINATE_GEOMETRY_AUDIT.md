# Phase 8.15 — Document-Coordinate Geometry Audit

Machine-readable source: [p815_document_geometry.json](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/p815_document_geometry.json) and [p815_after_verification.json](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/p815_after_verification.json).

Measured at canonical desktop viewport **`1916 × 1046`**, DPR `1`, post-gate click (`#gq`), fonts ready, identical headless Chromium D3D11 environment.

## Whole-Document Box Metrics (Before vs After Phase 8.15)

| Metric | Live (`falsesaint.space`) | Local Before (P8.14) | Local After (P8.15) | Δ Before vs Live | Δ After vs Live |
|---|---:|---:|---:|---:|---:|
| `documentElement.scrollHeight` | **`21,085 px`** | `21,179 px` | **`21,103 px`** | `+94 px` | **`+18 px` (`0.08%`)** |
| `body.scrollHeight` | `21,085 px` | `21,179 px` | `21,103 px` | `+94 px` | **`+18 px`** |
| `body.getBoundingClientRect().height` | `21,085.17 px` | `21,102.63 px` | `21,102.63 px` | `+17.46 px` | **`+17.46 px`** |
| `docSH - bodyRectH` | **`-0.17 px`** | **`+76.38 px`** | **`+0.38 px`** | `+76.55 px` | **`+0.55 px` (sub-pixel rounding only)** |
| `main.getBoundingClientRect().bottom` | `20,039.17 px` | `20,056.63 px` | `20,056.63 px` | `+17.46 px` | `+17.46 px` |
| `#foot` `overflow` | `hidden` | `visible` | **`hidden`** | mismatch | **exact match** |
| `#foot` `scrollHeight` / `clientHeight` | `1,069 / 1,046` (clipped) | `1,122 / 1,045` (leaked!) | `1,122 / 1,045` (clipped) | `+76.38 px` leaked | **0 px leaked** |

## Key Structural Observations
1. **Main Stage container ownership:** Live wraps `#stage` in `div.stw` (`3,661.00 px`, `relative`), while Local uses `section#stage` (`3,661.00 px`, `relative`) — **0.00 px** difference.
2. **Stage-to-Hall overlap:** Both Live and Local apply `margin-top: -1046px` on `SECTION#hall` (`gap: -1046.00 px` between Stage bottom and Hall top on both).
3. **Every section's positioning mode matches Live identically:** `#hero..#faq` are `position: relative`, `#foot` is `position: sticky; bottom: 0;`.
4. **Zero unexpected `body` direct children affect flow:** `#cur`, `#gl`, `#gate`, `.skip-link`, `#bar`, `#menu`, `#plr` are `fixed`; `.hero-wordmark-layer` is `absolute` (`0..1046px`). Only `<main id="main">` and `<footer id="foot">` contribute to document height.
5. **Sum of exact section `rectH` diffs:** `0 + 0 - 6.89 + 8.69 + 0 + 25.16 + 0 - 4.36 + 2.38 - 7.52 + 0 = +17.46 px` — matching `bodyRectH` diff (`21,102.63 - 21,085.17 = +17.46 px`) **to `0.00 px`!**
