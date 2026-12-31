# Phase 8.12 — Live vs Local Comparison Report

## Pre-Fix Quantitative Metrics (`docs/phase-8.12/comparisons/p812_diff_metrics.json`)

| Pair | MAE | RMSE | SSIM% | Hist% | Lum (Live / Local) | Status |
|---|---:|---:|---:|---:|---:|---|
| `desktop_gate_init` | `5.66` | `34.52` | `92.46%` | `99.24%` | `45.3 / 45.0` | Valid |
| `desktop_hero_begin` | `66.89` | `104.88` | `11.29%` | `27.78%` | `45.3 / 34.5` | Quarantined (wipe phase) |
| `desktop_hero_mid` | `29.89` | `65.71` | `36.17%` | `62.47%` | `19.0 / 35.5` | Quarantined (wipe phase) |
| `desktop_hero_complete` | `22.79` | `52.01` | `59.24%` | `76.99%` | `35.5 / 36.1` | Valid |
| `desktop_creed_entry` | `17.62` | `44.00` | `37.26%` | `59.99%` | `13.4 / 8.1` | Valid |
| `desktop_creed_reveal` | `23.60` | `61.03` | `36.19%` | `61.05%` | `17.6 / 10.7` | Valid |
| `desktop_creed_mid` | `28.59` | `72.31` | `36.09%` | `61.98%` | `21.5 / 13.3` | Valid |
| `desktop_creed_exit` | `34.13` | `83.15` | `36.71%` | `65.20%` | `24.4 / 18.1` | Valid |
| `desktop_lineup_init` | `9.16` | `32.67` | `67.46%` | `89.69%` | `7.8 / 7.2` | Valid |
| `desktop_lineup_full` | `8.24` | `30.22` | `76.39%` | `91.21%` | `7.2 / 7.9` | Valid |
| `desktop_timetable_init` | `21.66` | `60.15` | `70.63%` | `81.14%` | `35.7 / 34.6` | Valid |
| `desktop_turn_closed` | `4.86` | `28.44` | `90.56%` | `99.11%` | `4.9 / 4.5` | Valid |
| `desktop_turn_trans` | `22.97` | `50.88` | `15.93%` | `36.09%` | `4.9 / 21.1` | Quarantined (Live blank GL) |
| `desktop_turn_open_tp56` | `17.61` | `40.33` | `15.73%` | `35.98%` | `5.1 / 16.1` | Quarantined (Live blank GL) |
| `desktop_spread_init` | `14.75` | `40.92` | `68.48%` | `85.61%` | `15.0 / 16.4` | Valid |
| `desktop_spread_mid` | `18.28` | `43.58` | `53.53%` | `84.35%` | `15.5 / 20.5` | Valid |
| `desktop_stage_sp35` | `28.25` | `52.02` | `40.98%` | `84.63%` | `37.9 / 34.5` | Valid |
| `desktop_hall_init` | `11.11` | `30.31` | `35.39%` | `64.24%` | `3.5 / 8.0` | Valid (offset note) |
| `desktop_tickets_init` | `19.25` | `56.93` | `71.15%` | `93.84%` | `32.6 / 33.6` | Valid |
| `desktop_faq_open` | `36.05` | `88.97` | `58.00%` | `77.88%` | `48.0 / 52.4` | Valid |
| `desktop_footer` | `22.06` | `64.74` | `55.35%` | `73.20%` | `47.5 / 52.1` | Quarantined (Live blank GL) |
| `mobile_hero` | `51.10` | `94.73` | `46.10%` | `70.78%` | `55.4 / 31.5` | Valid |
| `mobile_creed_mid` | `36.20` | `85.74` | `52.67%` | `91.91%` | `24.8 / 21.9` | Valid |
| `mobile_footer` | `25.09` | `69.28` | `53.27%` | `79.06%` | `18.3 / 22.3` | Valid |

## Post-Fix Before vs After Delta (`p812_after_verification.json`, final build `index-CPvdx65g.js`)

| Pair | MAE B→A (Δ) | SSIM% B→A (Δ) | Hist% B→A (Δ) |
|---|---:|---:|---:|
| **`mobile_creed_mid`** | `36.20 → 23.14` (**`-13.06`**) | `52.67% → 65.73%` (**`+13.06 pp`**) | `91.91% → 93.82%` (**`+1.91 pp`**) |
| **`desktop_creed_exit`** | `34.13 → 29.28` (**`-4.85`**) | `36.71% → 38.22%` (**`+1.51 pp`**) | `65.20% → 65.21%` |
| **`desktop_creed_entry`** | `17.62 → 14.65` (**`-2.97`**) | `37.26% → 38.53%` (**`+1.27 pp`**) | `59.99% → 59.40%` |
| **`desktop_creed_reveal`** | `23.60 → 21.15` (**`-2.45`**) | `36.19% → 36.46%` (**`+0.27 pp`**) | `61.05% → 60.51%` |
| **`desktop_creed_mid`** | `28.59 → 26.30` (**`-2.29`**) | `36.09% → 36.14%` (**`+0.05 pp`**) | `61.98% → 62.23%` |
| **`desktop_lineup_full`** | `8.24 → 7.10` (**`-1.14`**) | `76.39% → 83.44%` (**`+7.05 pp`**) | `91.21% → 93.95%` (**`+2.74 pp`**) |
| **`mobile_hero`** | `51.10 → 49.12` (**`-1.98`**) | `46.10% → 46.63%` (**`+0.53 pp`**) | `70.78% → 70.02%` |
| **`mobile_footer`** | `25.09 → 24.08` (**`-1.01`**) | `53.27% → 55.18%` (**`+1.91 pp`**) | `79.06% → 81.36%` (**`+2.30 pp`**) |
| `desktop_hero_complete` | `22.79 → 22.80` (`+0.01`) | `59.24% → 58.26%` (`-0.98 pp`*) | `76.99% → 77.05%` |

## ROI-Cropped Comparisons (Separating Typography from Artwork)
| ROI | MAE B→A | SSIM% B→A | Lum Live / Local (After) |
|---|---:|---:|---:|
| **`creed_mid_type_left`** `(0,200,1000,900)` | `50.04 → 45.23` (**`-4.81`**) | `24.47% → 33.55%` (**`+9.08 pp`**) | `36.42 / 28.73` |
| **`creed_mid_saint_right`** `(1050,0,1916,1046)` | `21.20 → 20.20` (**`-1.00`**) | `34.15% → 27.15%` | `16.75 / 11.53` |
| `hero_halftone_zone` `(1300,110,1850,420)` | `17.31 → 18.20` | `60.55% → 49.98%`* | `38.27 / 39.94` |

*\*Visual note: Sharper CSS halftone dot phase offset lowers block-pooled SSIM against Live's dot matrix even though visual legibility behind `"Saint"` improved markedly (no smeared haze, zero dots over white letters).*
