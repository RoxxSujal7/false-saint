# Phase 8.18 — Tablet Visual Likeness Scorecard (`768 × 1024`, DPR `1`)

**NEW separate 11-section Tablet baseline** (NOT averaged from or mixed with Desktop `95.49%` or Mobile `94.84%`).
Formula verified programmatically (`0.00` rounding error per row):
**`0.20 × Layout + 0.20 × Geometry + 0.15 × Lighting + 0.15 × Assets + 0.10 × Typography + 0.10 × Decoration + 0.10 × UI`**

| # | Section | Pre-Edit | Layout (20%) | Geom (20%) | Light (15%) | Assets (15%) | Type (10%) | Decor (10%) | UI (10%) | **Final** | Δ | Confidence | Notes |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| 1 | Opening Gate | `96.35%` | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `+0.00` | High | Matched red/black split, ENTER WITH SOUND / IN SILENCE, touch targets intact |
| 2 | Hero | `92.40%` | 95 | 92 | 95 | 84 | 96 | 96 | 94 | **`92.85%`** | `+0.45` | High | Cleared #bar header on 761-820px (top: max(9.5%,76px)); short-height 620px safe; Saint mesh cap remains |
| 3 | Creed | `91.10%` | 97 | 88 | 94 | 76 | 98 | 94 | 94 | **`91.10%`** | `+0.00` | High | Sticky 240vh, seal rotation, typography matched; Saint mesh cap remains |
| 4 | Lineup | `81.30%` | 97 | 96 | 95 | 90 | 97 | 95 | 97 | **`95.25%`** | `+13.95` | High | Resolved +173px overflow & 2-line wrap across 761-1023px; active II Pause fits 80px track; avoids Live overlap bug |
| 5 | Timetable | `89.90%` | 97 | 96 | 96 | 94 | 97 | 96 | 96 | **`96.00%`** | `+6.10` | High | Eliminated 2-line guest wrap & chalk-oval LIVE clip; time col scales clamp(70px,7.6vw,80px); avoids Live clip bug |
| 6 | Turn | `96.35%` | 96 | 97 | 96 | 97 | 96 | 96 | 96 | **`96.35%`** | `+0.00` | High | Obsidian-gloss Cross + 3D extruded ring preserved; sticky 320vh clean at 768px |
| 7 | Spread / THE MARK | `83.60%` | 97 | 97 | 95 | 97 | 96 | 96 | 97 | **`96.50%`** | `+12.90` | High | Exact Live 2-col 761-1023px grid (sp-wall 1:1, booth/floor 4:5 staggered 31.25%, hands 16:9, rule 25%+copy); .smk centered (0.48,0.355) |
| 8 | Main Stage | `96.05%` | 97 | 96 | 96 | 95 | 96 | 96 | 96 | **`96.05%`** | `+0.00` | High | 350vh sticky chamber, closed-eyes projection matched Live 768px closely |
| 9 | Cinder Hall | `94.80%` | 95 | 94 | 95 | 95 | 95 | 95 | 95 | **`94.80%`** | `+0.00` | High | Stacked vis -> tags -> timeline matches Live; room buttons retained for keyboard a11y |
| 10 | Tickets | `88.85%` | 97 | 96 | 95 | 95 | 96 | 96 | 96 | **`95.90%`** | `+7.05` | High | Matched Live 2-col passes + full-width Release 03 (tixH 1722.9 -> 1135.3px) |
| 11 | FAQ & Footer | `94.45%` | 97 | 96 | 95 | 95 | 96 | 96 | 96 | **`95.90%`** | `+1.45` | Medium* | Full-width 2-col FAQ (faqH 199.3 -> 164.0px); #foot overflow:hidden intact; Live Footer Cross quarantined |

## Overall Tablet Visual Likeness (Equal-Weight Mean of 11 Sections)
- **Pre-Edit Tablet Baseline:** `1005.15 / 11 =` **`91.38%`** (`91.377273%`)
- **Final Tablet Mean:** `1047.05 / 11 =` **`95.19%`** (`95.186364%`)
- **Net Phase 8.18 Tablet Gain:** **`+3.81 pp`** (`+3.809091 pp`)
- **Multi-Width Consistency:** Verified across `761, 768, 800, 834, 912, 960, 1022, 1023px` (`ov=False`, `luOv=False`, `ttOv=False`, `.smk` centered `(0.48, 0.355)`).
- **Emulation Note:** Headed System Chrome `159` with touch emulation, not physical tablet hardware.
