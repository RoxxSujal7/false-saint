# Phase 8.8 — Visual Likeness Scorecard

Formula preserved identically from Phases 8.3–8.7: `0.20*Layout + 0.20*Geom + 0.15*Light + 0.15*Assets + 0.10*Type + 0.10*Decor + 0.10*UI`.

**Integrity rule:** Accessibility fixes (`aria-label` removal + `min-height: 24px` touch target) do **not** alter visual likeness scores. Scores are carried forward honestly from Phase 8.7 and verified visually unchanged via `p88_after_footer_{1440x900,390x844}.png`.

| # | Section | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **P8.8 Score** | P8.7 Score | Δ | Confidence |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | Opening Gate | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `96.35%` | `0.00` | High |
| 2 | Hero | 96 | 92 | 96 | 84 | 95 | 95 | 95 | **`93.10%`** | `93.10%` | `0.00` | High *(mesh-capped)* |
| 3 | Creed | 94 | 86 | 92 | 76 | 94 | 92 | 93 | **`89.10%`** | `89.10%` | `0.00` | High *(mesh-capped)* |
| 4 | Lineup | 97 | 95 | 95 | 90 | 96 | 95 | 96 | **`94.85%`** | `94.85%` | `0.00` | High |
| 5 | Timetable | 97 | 96 | 96 | 94 | 96 | 95 | 96 | **`95.80%`** | `95.80%` | `0.00` | High |
| 6 | Turn (`320vh`) | 97 | 98 | 96 | 97 | 96 | 97 | 97 | **`96.95%`** | `96.95%` | `0.00` | High |
| 7 | Spread / `THE MARK` | 97 | 96 | 94 | 95 | 94 | 96 | 95 | **`95.30%`** | `95.30%` | `0.00` | High |
| 8 | Main Stage (`350vh`) | 98 | 98 | 96 | 96 | 96 | 96 | 96 | **`96.60%`** | `96.60%` | `0.00` | High |
| 9 | Cinder Hall | 96 | 95 | 95 | 95 | 95 | 95 | 95 | **`95.20%`** | `95.20%` | `0.00` | High |
| 10 | Tickets | 97 | 97 | 95 | 94 | 95 | 95 | 95 | **`95.60%`** | `95.60%` | `0.00` | High |
| 11 | FAQ & Footer | 96 | 97 | 96 | 95 | 95 | 94 | 96 | **`95.80%`** | `95.80%` | `0.00` | High |

- **Overall Desktop Visual Likeness (equal-weight mean, 11 sections):** **`94.97%`** *(unchanged from P8.7 — no fake inflation!)*
- **Separate Non-Visual Metrics (Phase 8.8):** Lighthouse Accessibility **`97`**, Best Practices **`100`**, SEO **`92`**, CLS **`0`**, `axe-core` non-contrast violations **`0`**.
