# Phase 8.13 — Visual Likeness Scorecard

Formula preserved identically: **`0.20*Layout + 0.20*Geom + 0.15*Light + 0.15*Assets + 0.10*Type + 0.10*Decor + 0.10*UI`**.

| # | Section | P8.12 | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **P8.13** | Δ | Confidence | Evidence |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| 1 | Opening Gate | `96.35%` | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `0.00` | High | Unchanged control |
| 2 | Hero | `93.60%` | 97 | 92 | 96 | 84 | 96 | 97 | 95 | **`93.60%`** | `0.00` | High | Live `div.curt` wipe documented; mesh-capped (`Assets: 84`) |
| 3 | Creed | `91.25%` | 97 | 88 | 95 | 76 | 98 | 94 | 94 | **`91.25%`** | `0.00` | High | P8.12 fixes intact; mesh-capped (`Assets: 76`) |
| 4 | **Lineup** | `94.85%` | 97 | 95 | 95 | 90 | **98** | 95 | 96 | **`95.05%`** | **`+0.20`** | High | Exact `54px/55.08px/-2.43px` + specificity fix (`33px` at `360px`) |
| 5 | **Timetable** | `95.80%` | **98** | 96 | 96 | 94 | **98** | 96 | **97** | **`96.40%`** | **`+0.60`** | High | Exact 3-line `918×165` (`0 px`/`0 color` diff!), `48px` tabs, `.slot-spray` fix, `MAE -3.01` |
| 6 | Turn (`320vh`) | `96.95%` | 97 | 98 | 96 | 97 | 96 | 97 | 97 | **`96.95%`** | `0.00` | High | Un-curtained Live `tp=0.56` captured! Exact `464×165` headline; kept conservative on Cross specular nuance |
| 7 | Spread / `THE MARK` | `95.30%` | 97 | 96 | 94 | 95 | 94 | 96 | 95 | **`95.30%`** | `0.00` | High | `.spread-hd` exact `724px` match |
| 8 | Main Stage (`350vh`) | `96.60%` | 98 | 98 | 96 | 96 | 96 | 96 | 96 | **`96.60%`** | `0.00` | High | Live `.stw` `3661px == Local #stage 3661px` (`0 px`!) |
| 9 | Cinder Hall | `95.20%` | 96 | 95 | 95 | 95 | 95 | 95 | 95 | **`95.20%`** | `0.00` | High | Height `3397px` vs Live `3401px` (`-4px`) |
| 10 | **Tickets** | `95.60%` | **98** | 97 | 95 | 94 | **96** | 95 | 95 | **`95.95%`** | **`+0.35`** | High | Settled `MAE 19.68 → 18.60 (-1.08)`, `SSIM 70.89% → 73.09% (+2.20 pp)` |
| 11 | **FAQ & Footer** | `95.80%` | 96 | 97 | 96 | 95 | **96** | 94 | 96 | **`95.85%`** | **`+0.05`** | Medium* | Exact `26px/26.52px/52px` FAQ (`-8px` vs Live); Live Footer GL honestly quarantined |

## Overall Desktop Visual Likeness (Equal-Weight Mean of 11 Sections)
- **Previous (P8.12):** `1047.30 / 11 =` **`95.21%`**
- **New (P8.13):** `1048.50 / 11 =` **`95.32%`** (**`+0.11 pp`**, purely evidence-backed CSS typography/layout improvements!)
- **Remaining Honest Caps:** Proprietary 3D winged Saint bust mesh (`Assets: 84%` Hero, `76%` Creed); Live Footer Cross headless unrendered; frozen copy differences.
