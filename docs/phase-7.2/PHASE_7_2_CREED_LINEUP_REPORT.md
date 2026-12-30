# Phase 7.2 — Creed → Lineup Report (`P72-03`)

- **File modified:** `src/visuals/saintStage.ts`
- **Previous score:** `89.9%`
- **Root cause:** Entering Lineup kept `targetY` at `-0.72`, cropping the Saint wings low compared with `10_lineup_idle_31s_f0935.jpg`.
- **Fix applied:** Added smooth `+lineupEnter * 0.22` vertical lift (desktop only) so the crimson winged Saint lingers behind both Friday & Saturday rows before the `28`-band horizontal scanline dissolve sweeps out ahead of `#nights2`.
- **Evidence:** `screenshots/local-after/p72-lineup-idle.png` (**`PixSim 95.0%`, `ColorHist 98.1%`, `SSIM 28.8%`** vs `f0935`) and `screenshots/local-after/p72-lineup-dissolve.png` (crisp 28-band horizontal scanline dissolve above Timetable).
