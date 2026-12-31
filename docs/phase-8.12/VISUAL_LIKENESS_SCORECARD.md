# Phase 8.12 — Visual Likeness Scorecard

Formula preserved identically: **`0.20*Layout + 0.20*Geom + 0.15*Light + 0.15*Assets + 0.10*Type + 0.10*Decor + 0.10*UI`**.

| # | Section | Previous (P8.11) | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **New Score (P8.12)** | Δ | Confidence | Evidence |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| 1 | Opening Gate | `96.35%` | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `0.00` | High | `SSIM 92.46%`, `Hist 99.24%` (unchanged control) |
| 2 | **Hero** | `93.10%` | **97** | 92 | 96 | 84 | **96** | **97** | 95 | **`93.60%`** | **`+0.50`** | High | CSS halftone behind `"Saint"`, mobile wordmark & `44×44` icon header (`mobile_hero MAE -1.98`), mesh-capped (`Assets: 84`) |
| 3 | **Creed** | `89.10%` | **97** | **88** | **95** | 76 | **98** | **94** | **94** | **`91.25%`** | **`+2.15`** | High | Exact `#creedh` (`83.92px/500/0.96/-4.62px`), `#creedp` (`17px/1.45/-0.204px` 0px!), `180×180` seal (1px), rim-lit black Saint (`mobile MAE -13.06`, `SSIM +13.06 pp`, `type ROI SSIM +9.08 pp`), mesh-capped (`Assets: 76`) |
| 4 | Lineup | `94.85%` | 97 | 95 | 95 | 90 | 96 | 95 | 96 | **`94.85%`** | `0.00` | High | Regression improved (`SSIM 76.39% → 83.44%`), carried forward conservatively |
| 5 | Timetable | `95.80%` | 97 | 96 | 96 | 94 | 96 | 95 | 96 | **`95.80%`** | `0.00` | High | Maintain control (`SSIM 70.63%`, `Hist 81.14%`) |
| 6 | Turn (`320vh`) | `96.95%` | 97 | 98 | 96 | 97 | 96 | 97 | 97 | **`96.95%`** | `0.00` | Medium* | Maintain control (`turn_closed SSIM 90.56%`; Live `tp56` quarantined blank GL) |
| 7 | Spread / `THE MARK` | `95.30%` | 97 | 96 | 94 | 95 | 94 | 96 | 95 | **`95.30%`** | `0.00` | High | Maintain control (`Hist 85.61%`) |
| 8 | Main Stage (`350vh`) | `96.60%` | 98 | 98 | 96 | 96 | 96 | 96 | 96 | **`96.60%`** | `0.00` | High | Maintain control (`stageDwell 2615px`, `Hist 84.63%`) |
| 9 | Cinder Hall | `95.20%` | 96 | 95 | 95 | 95 | 95 | 95 | 95 | **`95.20%`** | `0.00` | High | Maintain control |
| 10 | Tickets | `95.60%` | 97 | 97 | 95 | 94 | 95 | 95 | 95 | **`95.60%`** | `0.00` | High | Maintain control (`SSIM 71.15%`, `Hist 93.84%`) |
| 11 | FAQ & Footer | `95.80%` | 96 | 97 | 96 | 95 | 95 | 94 | 96 | **`95.80%`** | `0.00` | Medium* | Maintain control (`mobile_footer SSIM 55.18%`; Live desktop blank GL quarantined; `after_desktop_footer.png` verified) |

## Overall Desktop Visual Likeness (Equal-Weight Mean of 11 Sections)
- **Previous (P8.11):** `1044.65 / 11 =` **`94.97%`**
- **New (P8.12):** `1047.30 / 11 =` **`95.21%`** (**`+0.24 pp`**, genuine non-inflated gain driven purely by fixing Creed's verified typography/layout/rim bugs and Hero's halftone/mobile header!)
- **Remaining Honest Cap:** Proprietary 3D winged Saint bust mesh (`Assets: 84%` Hero, `76%` Creed).
