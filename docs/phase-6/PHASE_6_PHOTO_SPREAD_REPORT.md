# Phase 6 — Photo Spread & `THE MARK` Report

- **File Modified:** `src/visuals/markStage.ts` (`+14 / -8` lines)
- **Reference Evidence:** `docs/phase-5/video-forensics/keyframes/19_spread_wall_52s_f1560.jpg`

## Fix Applied
- Raised `toneMappingExposure` `1.15 → 1.28`.
- Boosted front steel sheen (`key` `0xf6f8fc`, intensity `4.4`), added subtle cool front-fill `0xd6dce8` (`2.1`), lifted `crossMat.envMapIntensity` to `2.65` and tint to `0xe2e6ee`, and boosted crimson bevel rims slightly (`24 / 28`) while preserving exact geometry, smoke ribbon shader, and etched orbital ring.

## Verification
- Screenshot: `screenshots/p6-spread-mark-after.png`
- Side-by-side: `comparisons/cmp_spread_mark.jpg`
- Metrics: **`PixSim 94.4%`**, **`SSIM 42.3%`**, **`ColorHist 99.8%`**, `Layout 38.7%`
- Section likeness updated honestly: `88% → 93%` (`+5 pp`).
