# Phase 7.2 — Hero → Creed Report (`P72-02`)

- **File modified:** `src/visuals/saintStage.ts`
- **Previous score:** `89.1%`
- **Root cause:** `shiftT` finished only `188px` inside Creed (`creedTop + h * 0.18`), and `targetY` dropped by `-0.72`, tucking the upper wings below the headline earlier than `09_creed_exit_29s_f0878.jpg`.
- **Fix applied:** Extended `shiftT` smoothing window to `creedTop + h * 0.36` and lifted Creed `targetY` offset (`-0.72 → -0.44`).
- **Evidence:** `screenshots/local-after/p72-h2c-mid.png`, `screenshots/local-after/p72-creed-mid.png`, `comparisons/cmp_creed_exit_f0878.jpg` (`PixSim 88.1%`, `ColorHist 96.5%`, `imgdiff layout 45.9%`).
- **Known blocked limitation preserved:** True 3D side-profile geometry (`3W-06 / VF-014`) remains blocked because upstream embeds proprietary mesh data inline in `app-c98d89.js`.
