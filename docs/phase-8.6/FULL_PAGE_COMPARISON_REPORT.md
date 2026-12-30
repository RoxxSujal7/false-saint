# Phase 8.6 — Full-Page Comparison Report

Summary of verified desktop (`1916×1046`) comparisons using identical `y_crop = 48` normalization:

| Target | Metric | P8.5 | **P8.6** | **Change** | Evidence |
|---|---|---:|---:|---:|---|
| **Turn `SC-46` Ring Crop** | `MAE` / `PixSim` / `SSIM` / `ColorHist` | `29.64` / `88.38%` / `35.08%` / `38.48%` | **`24.12` / `90.54%` / `50.55%` / `64.42%`** | **`-5.52` / `+2.16 pp` / `+15.47 pp` / `+25.94 pp`** | `p86_turn_ring_compare.jpg` |
| **Turn Full Frame (`tp=0.56`)** | `MAE` / `PixSim` / `SSIM` / `ColorHist` | — | **`22.22` / `91.29%` / `51.70%` / `85.74%`** | Verified settled | `p86-local-turn-settled-tp56.png` |
| **Footer `SC-45`** | `MAE` / `PixSim` / `SSIM` / `ColorHist` | `29.02` / `88.62%` / `53.01%` / `73.60%` | **`26.89` / `89.45%` / `53.68%` / `86.46%`** | **`-2.13` / `+0.83 pp` / `+0.67 pp` / `+12.86 pp`** | `p86_footer_compare.jpg` |
| **Hero Settled** | `MAE` / `PixSim` / `SSIM` / `ColorHist` | `22.10` / `91.33%` / `60.37%` / `91.59%` | **`22.46` / `91.19%` / `60.80%` / `91.52%`** | `SSIM +0.43 pp` | `p86_hero_compare.jpg` |
| **Hero Reverse Return** | `MAE` / `PixSim` / `SSIM` / `ColorHist` | `22.36` vs Live | **`4.55` / `98.21%` / `93.38%` / `99.77%`** *(self-consistency)* | Verified exact restore | `p86-local-hero-after-reverse.png` |

## Remaining Honest Visual Differences
1. Proprietary Hero/Creed 3D winged bust mesh (`H2` / `VF-014`).
2. `#turn` reveal seam (`--turn-seam`) leaves a slight top black bar at `tp = 0.56` until deeper dwell; Live `live_turn_62.png` is fully open with zero top band.
3. `#stage` sticky flow dwell (`1,046px` Local vs `1,569px` Live).
4. Mobile `390×844` Turn caption and Footer `GO TO` text overlap the 3D Cross slightly vertically (`p86-local-390x844-turn.png`, `p86-local-390x844-footer.png`).
