# Phase 8 — Three-Way Comparison Summary

All comparisons use the verified **`y = 48`** MP4 browser-chrome crop (`1916×998`, aspect-safe letterboxing — zero stretching). Automated pixel metrics are reported strictly separate from subjective 6-dimension visual rubric scores.

| Pair | `PixSim` | `SSIM` | `ColorHist` | `imgdiff` Layout (`--mode layout`) |
|---|---:|---:|---:|---:|
| `hero_1916` | `88.0%` | `45.5%` | `94.0%` | `45.9%` |
| `creed_1916` | `88.1%` | `10.2%` | `96.5%` | `45.8%` |
| `lineup_1916` | **`94.9%`** | `28.4%` | **`98.0%`** | `31.0%` |
| `turn_morph_1916` | **`91.3%`** | `17.4%` | `92.2%` | `29.6%` *(↑ `+3.4` vs P7.2)* |
| `turn_emerge_1916` | **`90.6%`** | `19.2%` *(↑ `+0.5`)* | `89.1%` | **`38.3%`** *(↑ `+1.8`)* |
| `turn_settled_1916` | **`91.0%`** | `12.3%` | `91.3%` | **`37.3%`** |

Raw machine-readable data: `comparisons/p8_metrics.json`, side-by-side JPEGs (`cmp_*.jpg`), and layout diff overlays (`diff_*.png`).
