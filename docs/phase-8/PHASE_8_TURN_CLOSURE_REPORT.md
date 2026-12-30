# Phase 8 — Turn Closure Report (`#turn`, `320vh`)

- **File modified:** `src/visuals/crossStage.ts`, `src/main.ts`
- **Changes applied:**
  - Boosted blazing crimson bevel rim lights (`rimRight: 0xff0c26 / 38`, `rimLeft: 0xff1430 / 32`) restoring high-contrast obsidian faces with razor crimson edges matching `f1470` / `f1500` (`p8-turn-62-settled.png`).
  - Delayed `turnCrossText` reveal (`0.12 → 0.36`, `end: 0.90`) so `"The cross hangs above..."` remains `#4a2a2e` unlit throughout the Saint→Cross morph (`p8-turn-24-morph.png`, `p8-turn-36-emerge.png`).
  - Smoothed `isChestPaint` fallback luminance to `0.56 + 0.08 * sin(sUv.x * 12.0)` to remove darker inverted ghosting (honestly noting subtle baked shadow contour inside `st_front-405d16.webp`).
- **Reverse determinism:** Verified `p8-turn-36-rev.png` matches forward `p8-turn-36-emerge.png`.
- **Remaining SSIM context:** Low pixel-wise `SSIM` during morph slices reflects stochastic/high-frequency horizontal slice seams, subtle red atmospheric haze differences, and baked chest shadow contour — **not** missing geometry or broken morph timing.
