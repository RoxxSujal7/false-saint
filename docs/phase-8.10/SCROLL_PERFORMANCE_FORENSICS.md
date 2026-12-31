# Phase 8.10 — Scroll Performance Forensics

Baseline 3× repeated profiling (`docs/phase-8.10/comparisons/scroll_profile_baseline.json`) across `local_desktop` (`1916×1046`), `local_mobile` (`390×844`, `dpr: 2`), and `live_desktop` (`1916×1046`) on real AMD Radeon D3D11.

## 3× Median Baseline Summary
| Config & Scenario | `effFps` | `p50 / p95` (ms) | `>16.67%` | `Layout` (count / ms) | `UpdateLayoutTree` (count / ms) | `rAF` (ms) | `LT` (≥50 ms) |
|---|---:|---|---:|---:|---:|---:|---:|
| **Local Desktop `A_downward`** | `14.9` | `13.9 / 373.16` | `37.08%` | `120× / 58.96` | `176× / 211.59` | `2,364.11` | `22` |
| **Local Desktop `B_slow_deliberate`** | `81.2` | `7.1 / 21.0` | `12.72%` | **`358× / 139.32`** | **`649× / 484.03`** | `1,092.56` | `4` |
| **Local Desktop `C_rapid`** | `60.2` | `13.9 / 34.59` | `31.03%` | `104× / 62.09` | `171× / 190.36` | `466.96` | `1` |
| **Local Desktop `D_reverse`** | `54.2` | `14.0 / 34.7` | `39.08%` | **`296× / 215.07`** | **`533× / 744.07`** | `1,025.50` | `2` |
| **Local Mobile `A_downward`** | `13.3` | `13.9 / 527.8` | `29.63%` | `110× / 68.58` | `161× / 185.41` | `1,987.12` | `28` |
| **Local Mobile `B_slow_deliberate`** | `110.6` | `7.0 / 13.95` | `2.66%` | **`480× / 131.89`** | **`920× / 526.23`** | `832.26` | `6` |
| **Local Mobile `C_rapid`** | `111.9` | `7.0 / 14.0` | `2.34%` | `186× / 56.0` | `230× / 196.77` | `539.18` | `1` |
| **Local Mobile `D_reverse`** | `121.7` | `7.0 / 14.0` | `1.03%` | **`625× / 194.38`** | **`1,184× / 684.60`** | `929.04` | `1` |
| **Live Desktop `A_downward`** | `17.1` | `27.8 / 208.9` | `84.44%` | `75× / 89.15` | `291× / 299.7` | `879.95` | `23` |
| **Live Desktop `B_slow_deliberate`** | `37.9` | `20.9 / 58.58` | `73.03%` | **`53× / 59.55`** | `546× / 334.26` | `819.07` | `6` |
| **Live Desktop `C_rapid`** | `57.1` | `13.9 / 33.23` | `44.19%` | `71× / 41.73` | `123× / 114.15` | `227.83` | `1` |
| **Live Desktop `D_reverse`** | `42.5` | `20.8 / 48.8` | `56.86%` | **`81× / 111.69`** | `487× / 548.92` | `665.53` | `6` |

**Primary forensic discovery:** On steady-state scrolling (`B_slow_deliberate`, `D_reverse`), Local triggered **`3.7×–6.8×` more `Layout` passes** than Live (`358×` vs `53×`, `296×` vs `81×`), directly driven by interleaved read→write→read cycles and unconditional per-frame CSS custom-property writes inside `src/main.ts` `loop()` and `updateRevealWords()`.
