# Phase 7.2 — Turn Temporal Parity Report (`P72-01`)

- **File modified:** `src/visuals/crossStage.ts`
- **Investigation of the Phase 7.1 `10.7%` SSIM outlier:**
  1. **Temporal state mismatch:** Phase 7.1 compared MP4 `f1440` (`morphT ≈ 0.25`) against local `tp = 0.35` on the old `280vh` height (`morphT ≈ 0.56`).
  2. **GLSL bare-chest bug (`crossStage.ts:251`):** The comment claimed to hide chest graffiti, yet `lum = max(tex.r*0.65, tex.g*0.55 + tex.b*0.45)` evaluated higher on white paint (`1.0`) than on crimson plaster (`0.55`), illuminating `"pray louder"` inside `#turn` instead of hiding it!
- **Fix applied:** Masked white chest paint (`sUv.y < 0.30 && min(g,b) > 0.32`) down to `tex.r * 0.48` crimson plaster tone and lifted `saintPlane` `position.y` (`-0.35 → -0.22`).
- **Matched `y=48` normalized metrics (`comparisons/p72_metrics.json`):**
  - `turn_matched_morph_f1440`: `PixSim` **`90.0% → 91.2%`**, `SSIM` **`10.7% → 17.5%` (`+6.8 pp`)**, `ColorHist` **`86.2% → 92.2%` (`+6.0 pp`)**.
  - `turn_matched_saint_f1410`: **`PixSim 92.8%`**, **`ColorHist 99.5%`**.
  - `turn_matched_emerge_f1470`: **`PixSim 90.5%`**, **`SSIM 18.7%`**, `imgdiff layout 36.5%`.
- **Reverse scroll:** Verified `p72-turn-24-rev.png` matches forward `p72-turn-24-morph.png` deterministically.
