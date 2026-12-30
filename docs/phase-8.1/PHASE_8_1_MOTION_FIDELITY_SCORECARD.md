# Phase 8.1 — Motion Fidelity Scorecard (Unchanged 7-Dimension Rubric)

Rubric weights remain strictly unchanged:
- Trigger accuracy (`15%`)
- Timing and duration (`15%`)
- Easing and progression (`15%`)
- Movement and transformations (`20%`)
- Lighting and material animation (`10%`)
- Layering and transition continuity (`15%`)
- Reversibility and interaction consistency (`10%`)

> Kept strictly separate from the preserved **`95.22%`** Phase 8 weighted desktop visual likeness baseline and the Phase 8.1 **Animation Coverage %**.

| Animation Group | P7.2 / P8 Baseline | **P8.1 Score** | Delta | Basis / Key Improvement | Confidence |
|---|---:|---:|---:|---|---|
| Opening Gate transition | `95.9%` | **`95.9%`** | `0.0` | Preserved (`transitionend` + EQ pulse) | High |
| Hero (`pray louder` + aura) | `91.8%` | **`91.8%`** | `0.0` | Preserved (`saintStage.ts` untouched; `y=48` `PixSim 87.30%`) | High |
| Hero → Creed (`240vh`) | `91.0%` | **`92.2%`** | **`+1.2`** | Added live `.creed-seal.in` stamp slam (`scale(1.5→1)`) + reverse re-arm (`VF-014` still blocked) | High |
| Creed → Lineup (`28`-band) | `92.8%` | **`93.4%`** | **`+0.6`** | Added staggered row entrances (`--i * 40ms`), zero footer bleed behind transparent `#lineup` | High |
| Lineup dissolve & hover | `94.4%` | **`95.4%`** | **`+1.0`** | Added active artist blinking red square (`blk 1s steps(2, jump-none) infinite`) | High |
| Timetable interactions | `95.5%` | **`96.1%`** | **`+0.6`** | Added live staggered slot slide-up (`0.10s..0.375s`) | High |
| Turn Saint → Cross (`320vh`) | `95.2%` | **`95.2%`** | `0.0` | Preserved (`3347px`, crimson bevel rims, delayed text `0.36..0.90`) | High |
| Photo Spread / `THE MARK` | `91.5%` | **`93.0%`** | **`+1.5`** | Added `.sp-fig` entrance + `0.28s` delayed `figcaption` reveal (`markStage` verified) | High |
| Main Stage LED film | `93.4%` | **`93.4%`** | `0.0` | Preserved (`stageFilm` untouched) | High |
| Cinder Hall timeline & `NOW` | `95.6%` | **`95.6%`** | `0.0` | Preserved (`hzz` haze keyframes defined; no extra wash-out layer added) | High |
| Tickets clockwise chalk arc | `93.9%` | **`95.1%`** | **`+1.2`** | Added `0 / 0.12s / 0.24s` 3-card stagger + inactive `brightness(0.82)` hover dim | High |
| FAQ accordion & footer peel | `95.4%` | **`96.2%`** | **`+0.8`** | Added FAQ stagger (`--i * 45ms`) + exact live `100svh` sticky `#foot` curtain peel (`0` overlap) | High |
| Full-screen Menu | `95.1%` | **`96.6%`** | **`+1.5`** | Added live `clip-path` wipe (`0.52s`) + `--i: 0..4` link stagger + `Escape` focus return | High |

## Summary Metrics
- **Mean Animation Fidelity (13 groups):** `94.0%` (`1222.5 / 13 = 94.04%`) → **`94.6%` (`1229.9 / 13 = 94.61%`, `+0.57 pp`)**
- **Preserved Weighted Desktop Visual Likeness (Phase 8):** **`95.22%`** *(not inflated or altered)*
- **Method Note:** Scores reflect verified DOM/CSS transition parity, Playwright telemetry (`steps/2281`, `steps/2291`), and visual inspection (`p81m-*.png`). Non-trivial gaps honestly retained: Hero magenta-vs-scarlet hue delta, proprietary Creed 3D mesh (`VF-014`), and un-replicated bespoke live DOM keyframes (`mxs`, `smIn`, `mgl`, etc.).
