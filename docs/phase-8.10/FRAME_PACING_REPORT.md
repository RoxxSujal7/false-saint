# Phase 8.10 — Frame-Pacing Report

## Refresh-Bucket & GPU-Clock Note (Honest Measurement Limits)
The host display/compositor runs at **`144 Hz` (`6.94 ms` vblank step)**. Even with `--disable-gpu-vsync`, `rAF` intervals cluster sharply at integer multiples: `7.0 ms` (`144 Hz`), `13.9 ms` (`72 Hz`), `20.8 ms` (`48 Hz`), and `27.8 ms` (`36 Hz`). In addition, `GPUTaskMs` on untouched WebGL shaders drifted from `3,368 ms` → `5,015 ms` (`+49%`) between sessions on `local_mobile A_downward` due to Windows laptop GPU clock/thermal state.

## Final Post-Review 3× Medians (`scroll_profile_after_final.json`)
| Config & Scenario | `effFps` | `p50` (ms) | `p75` (ms) | `p95` (ms) | `p99` (ms) | `>16.67%` | `>33.33%` |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Local Desktop `A_downward`** | `11.8` | `20.7` | `21.0` | **`192.55`** | `1,382.29` | `51.52%` | `15.07%` |
| **Local Desktop `B_slow_deliberate`** | `41.6` | `14.1` | `21.1` | `42.51` | `216.39` | `45.45%` | `13.64%` |
| **Local Desktop `C_rapid`** | `51.3` | `20.45` | `21.0` | `40.63` | `55.67` | `52.56%` | `10.26%` |
| **Local Desktop `D_reverse`** | `44.1` | `20.8` | `27.7` | `41.7` | `81.0` | `59.03%` | `14.62%` |
| **Local Mobile `A_downward`** | `11.3` | `21.0` | `27.9` | **`387.42`** | `1,460.68` | `75.56%` | `17.78%` |
| **Local Mobile `B_slow_deliberate`** | `50.1` | `13.7` | `14.1` | `27.7` | `57.96` | `20.98%` | `3.41%` |
| **Local Mobile `C_rapid`** | `90.2` | `7.0` | `13.8` | `27.8` | `37.28` | `13.43%` | `1.49%` |
| **Local Mobile `D_reverse`** | `60.3` | `14.0` | `20.8` | `27.8` | `42.48` | `35.53%` | `2.08%` |

- **Honest verdict on FPS/p50:** Raw FPS/p50 change is **`INCONCLUSIVE`** due to `144 Hz` vblank quantization and session-level GPU clock drift. `A_downward` `p95` improved sharply (`373.16 → 192.55 ms` Desktop **`-48.4%`**, `527.8 → 387.42 ms` Mobile **`-26.6%`**).
