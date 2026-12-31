# Phase 8.16 — Visual Likeness Scorecard

Formula (exact, verified via Python with `0.00` error per row):
**`0.20 × Layout + 0.20 × Geometry + 0.15 × Lighting + 0.15 × Assets + 0.10 × Typography + 0.10 × Decoration + 0.10 × UI`**

| # | Section | P8.15 | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **P8.16** | Δ | Confidence | Evidence |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| 1 | Opening Gate | `96.35%` | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `0.00` | High | Unchanged control |
| 2 | Hero | `93.60%` | 97 | 92 | 96 | 84 | 96 | 97 | 95 | **`93.60%`** | `0.00` | High | Proprietary mesh cap (`Assets: 84`) |
| 3 | Creed | `91.25%` | 97 | 88 | 95 | 76 | 98 | 94 | 94 | **`91.25%`** | `0.00` | High | Proprietary mesh cap (`Assets: 76`) |
| 4 | Lineup | `95.05%` | 97 | 95 | 95 | 90 | 98 | 95 | 96 | **`95.05%`** | `0.00` | High | Unchanged control |
| 5 | Timetable | `96.70%` | 99 | 96 | 96 | 94 | 98 | 97 | 97 | **`96.70%`** | `0.00` | High | `635 px`, `4 px` gap preserved |
| 6 | Turn (`320vh`) | `97.10%` | 97 | 98 | 97 | 97 | 96 | 97 | 97 | **`97.10%`** | `0.00` | High | Obsidian-gloss preserved |
| 7 | **Spread / `THE MARK`** | `95.65%` | 98 | **98** | 94 | **97** | 94 | 96 | 95 | **`96.35%`** | **`+0.70`** | **High** | **All 4 decoded Live frames matched (`sp-hands` `MAE -20.74` / `SSIM +29.61 pp`, `sp-wall` `+3.82`, `sp-floor` `+3.51`, `sp-booth` `+3.42`); rows within `0.85–3.62 px`!** |
| 8 | Main Stage (`350vh`) | `96.80%` | 98 | 98 | 96 | 96 | 96 | 96 | 96 | **`96.80%`** | `0.00` | High | `3,661 px == Live` preserved |
| 9 | Cinder Hall | `95.20%` | 96 | 95 | 95 | 95 | 95 | 95 | 95 | **`95.20%`** | `0.00` | High | Unchanged control |
| 10 | Tickets | `95.95%` | 98 | 97 | 95 | 94 | 96 | 95 | 95 | **`95.95%`** | `0.00` | High | Unchanged control |
| 11 | FAQ & Footer | `96.05%` | 97 | 97 | 96 | 95 | 96 | 94 | 96 | **`96.05%`** | `0.00` | Medium* | `#foot overflow: hidden` intact; Live Cross quarantined |

## Overall Desktop Visual Likeness (Equal-Weight Mean of 11 Sections)
- **Phase 8.15 Baseline:** `1049.70 / 11 =` **`95.43%`** (`95.427273%`)
- **Phase 8.16 Final:** `1050.40 / 11 =` **`95.49%`** (`95.490909%`)
- **Net Phase 8.16 Gain:** **`+0.06 pp`** (`+0.063636 pp`)
- **Mobile Note:** Desktop mean applies only to `1916 × 1046`; Live mobile uses a horizontal `1/1.3` carousel whereas Local retains its clean vertical stack (`9/9 PASS`).
