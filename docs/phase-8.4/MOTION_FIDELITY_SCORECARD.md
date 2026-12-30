# Phase 8.4 — Motion Fidelity Scorecard

Preserves exact 7-dimension rubric (`Trigger 15%`, `Timing 15%`, `Easing 15%`, `Path 20%`, `Light 10%`, `Continuity 15%`, `Reverse 10%`).

| Dimension | Weight | Score | Weighted | Evidence |
|---|---:|---:|---:|---|
| Trigger accuracy | `15%` | **`97`** | `14.55` | Fixed `#stageTitle` immediate lit state, `.smk` flip, `#ttPanel`/`#spread` triggers |
| Timing | `15%` | **`96`** | `14.40` | `#turn 320vh` / `#creed 240vh` exact; `#hall -1033px` & `#lineup -335px` slightly compress pacing |
| Easing | `15%` | **`96`** | `14.40` | Preserved custom cubic-beziers & linear continuous scroll mappings |
| Movement path & magnitude | `20%` | **`97`** | `19.40` | Fixed `#ttPanel --tpy` (`-7.8%→+7.8%`), `#tt-op` (`1→0`), `#spread --pp` (`-6.6%→+6.6%`), `#stage --dk` (`0.92`) |
| Lighting changes | `10%` | **`96`** | `9.60` | Hero short-range left-shoulder rim, calmer right key, ambient diagonal rose-magenta glow |
| Continuity | `15%` | **`96`** | `14.40` | `(1 - easedShift)` Hero-only bust lift preserves Creed & Lineup continuity |
| Reverse-scroll behaviour | `10%` | **`98`** | `9.80` | Verified `1.00→0.75→0.50→0.25→0.00` determinism across `--tpy`, `--stage-dk`, `#creedp.on`, `#foot.vis` |
| **Total Motion Fidelity** | **`100%`** | — | **`96.55%`** | *(vs P8.3 `96.09%`, **`+0.46 pp`**)* |

*Note: Image SSIM/MAE metrics are reported separately in `VISUAL_LIKENESS_SCORECARD.md` and are NOT blended into motion fidelity.*
