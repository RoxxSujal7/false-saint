# Phase 8.14 — Visual Likeness Scorecard

Formula preserved identically: **`0.20*Layout + 0.20*Geom + 0.15*Light + 0.15*Assets + 0.10*Type + 0.10*Decor + 0.10*UI`**.

| # | Section | P8.13 | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **P8.14** | Δ | Confidence | Evidence |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| 1 | Opening Gate | `96.35%` | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `0.00` | High | Unchanged control |
| 2 | Hero | `93.60%` | 97 | 92 | 96 | 84 | 96 | 97 | 95 | **`93.60%`** | `0.00` | High | Proprietary mesh cap (`Assets: 84`) |
| 3 | Creed | `91.25%` | 97 | 88 | 95 | 76 | 98 | 94 | 94 | **`91.25%`** | `0.00` | High | Proprietary mesh cap (`Assets: 76`) |
| 4 | Lineup | `95.05%` | 97 | 95 | 95 | 90 | 98 | 95 | 96 | **`95.05%`** | `0.00` | High | Unchanged control |
| 5 | **Timetable** | `96.40%` | **99** | 96 | 96 | 94 | 98 | **97** | 97 | **`96.70%`** | **`+0.30`** | High | **`gap: 4px`, `ttGridH = 635 == Live 635`! `MAE 18.99 → 15.70 (-3.29)`, `SSIM +6.66 pp`!** |
| 6 | **Turn (`320vh`)** | `96.95%` | 97 | 98 | **97** | 97 | 96 | 97 | 97 | **`97.10%`** | **`+0.15`** | High | Turn-only obsidian-gloss (`crop MAE -0.40`, `SSIM +0.55 pp`) |
| 7 | **Spread / `THE MARK`** | `95.30%` *(95.45 calc)* | **98** | 96 | 94 | 95 | 94 | 96 | 95 | **`95.65%`** | **`+0.20`** *(+0.35 w/ recon)* | High | `#spread` `26px` (`spreadGridW 1864 == Live 1864`), `MAE -0.62`, `SSIM +0.70 pp`; `THE MARK` untouched |
| 8 | Main Stage (`350vh`) | `96.60%` *(96.80 calc)* | 98 | 98 | 96 | 96 | 96 | 96 | 96 | **`96.80%`** | `0.00` *(+0.20 recon)* | High | Unchanged (`3661px == Live`) |
| 9 | Cinder Hall | `95.20%` | 96 | 95 | 95 | 95 | 95 | 95 | 95 | **`95.20%`** | `0.00` | High | Unchanged control |
| 10 | Tickets | `95.95%` | 98 | 97 | 95 | 94 | 96 | 95 | 95 | **`95.95%`** | `0.00` | High | Unchanged control |
| 11 | FAQ & Footer | `95.85%` | 96 | 97 | 96 | 95 | 96 | 94 | 96 | **`95.85%`** | `0.00` | Medium* | Headed Live `#gl` alive (`lost: false`), Cross absent; honestly quarantined |

## Overall Desktop Visual Likeness (Equal-Weight Mean of 11 Sections)
- **Previous Reported (P8.13):** `1048.50 / 11 =` **`95.32%`** *(exact formula sum of P8.13 integer cells was `1048.85 / 11 = 95.35%`; Spread & Main Stage carried `-0.15` / `-0.20` historical rounding from P8.7)*
- **True Phase 8.14 Visual Improvement:** Timetable **`+0.30`** + Turn **`+0.15`** + Spread **`+0.20`** = **`+0.65 / 11 = +0.06 pp`**
- **New Exact Formula Mean (P8.14):** `1049.50 / 11 =` **`95.41%`** *(exact `0.00` mismatch across all 11 rows!)*
- **Remaining Honest Caps:** Proprietary 3D winged Saint bust mesh (`Assets: 84%` Hero, `76%` Creed); Live Footer Cross absent even in headed Chrome; frozen copy differences.
