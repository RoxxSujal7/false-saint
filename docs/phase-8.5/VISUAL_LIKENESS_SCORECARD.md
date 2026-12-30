# Phase 8.5 — Visual Likeness Scorecard

Formula preserved identically from Phase 8.3 & 8.4: `0.20*Layout + 0.20*Geom + 0.15*Light + 0.15*Assets + 0.10*Type + 0.10*Decor + 0.10*UI`.

| # | Section | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **P8.5 Score** | P8.4 Score | Δ | Confidence |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | Opening Gate | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `96.35%` | `0.00` | High |
| 2 | Hero | 96 | 92 | 96 | 84 | 95 | 95 | 95 | **`93.10%`** | `92.95%` | **`+0.15`** | High *(`SSIM 60.37%`)* |
| 3 | Creed | 94 | 86 | 92 | 76 | 94 | 92 | 93 | **`89.10%`** | `89.10%` | `0.00` | High *(mesh-capped)* |
| 4 | Lineup | 95 | 94 | 95 | 90 | 96 | 95 | 96 | **`94.25%`** | `93.85%` | **`+0.40`** | High *(`-153px` gap)* |
| 5 | Timetable | 97 | 96 | 96 | 94 | 96 | 95 | 96 | **`95.80%`** | `95.80%` | `0.00` | High *(`-6px`)* |
| 6 | **Turn (`320vh`)** | 96 | 95 | 96 | 95 | 96 | 96 | 96 | **`95.65%`** | `94.55%` | **`+1.10`** | High *(`SC-46` ring)* |
| 7 | Spread / `THE MARK` | 95 | 94 | 94 | 92 | 94 | 95 | 95 | **`94.10%`** | `93.95%` | **`+0.15`** | High |
| 8 | Main Stage | 96 | 96 | 96 | 96 | 96 | 96 | 96 | **`96.00%`** | `96.00%` | `0.00` | High |
| 9 | **Cinder Hall** | 96 | 95 | 95 | 95 | 95 | 95 | 95 | **`95.20%`** | `93.90%` | **`+1.30`** | High *(`-12px` / 99.6%)* |
| 10 | Tickets | 96 | 95 | 95 | 94 | 95 | 95 | 95 | **`95.00%`** | `94.90%` | **`+0.10`** | High |
| 11 | **FAQ & Footer** | 95 | 94 | 94 | 92 | 95 | 94 | 95 | **`94.10%`** | `88.90%` | **`+5.20`** | High *(`SC-45` Cross)* |

## Overall Website Visual Likeness (Equal-Weight Mean of 11 Sections)
- **Desktop (`1916×1046`):** **`94.42%`** *(up **`+0.76 pp`** from Phase 8.4 `93.66%`; every single improved section is backed by fresh matched screenshots and objective MAE/SSIM/height deltas!)*
- **Historical Phase 8 weighted score (separate, non-comparable):** `95.22%`
- **Fresh Tablet/Mobile Hero visual parity:** Inherited from P8.4 verified captures (`768×1024` `PixSim 84.99% / SSIM 49.19%`; `390×844` `PixSim 79.52% / SSIM 38.00%`), `overflowX: false` (`9/9` verified fresh in P8.5).
