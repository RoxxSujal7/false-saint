# Phase 8.7 — Motion Fidelity Scorecard

7-dimension rubric preserved identically from Phases 8.3–8.6.

| Dimension | Weight | Score | Weighted | Evidence |
|---|---:|---:|---:|---|
| Trigger accuracy | `15%` | **`97`** | `14.55` | All `SC-01..SC-48` triggers verified |
| Timing | `15%` | **`99`** | `14.85` | **`#stage 3661/3661` (`2615px` dwell)**, total `scrollH +76px` (`99.64%`), all others `0–17px` |
| Easing | `15%` | **`97`** | `14.55` | C0/C1 continuous `#turn` seam + smooth `seamPct ∈ [0, 2]` opacity fade + `dk` at `0.58` |
| Movement path & magnitude | `20%` | **`98`** | `19.60` | Unclipped `#turn` reading plateau, clean mobile `360/390/430` framing |
| Lighting changes | `10%` | **`97`** | `9.70` | Preserved PBR chrome reflections + `--stage-dk` aligned to `#hall` entry |
| Continuity | `15%` | **`98`** | `14.70` | Zero forced `rAF` layout read (`isMobTurn` cached), `+0.06 MB` 5-cycle heap |
| Reverse-scroll behaviour | `10%` | **`99`** | `9.90` | Pure stateless seam math; Hero reverse `MAE 3.79 / PixSim 98.51% / SSIM 94.66%` |
| **Total Motion Fidelity** | **`100%`** | — | **`97.85%`** | *(up **`+0.55 pp`** vs P8.6 `97.30%`)* |
