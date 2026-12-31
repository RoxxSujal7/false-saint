# Phase 8.14 — Responsive Regression Report

Verified against `http://localhost:4173/` (`p814_after_verification.json`).

All **9 / 9** viewports passed with `overflowX = false`:
- `1920×1080`, `1916×1046`, `1440×900`, `1280×720`, `1024×768`, `768×1024`, `430×932`, `390×844`, `360×800`.

- Mobile `<=760px` `.room-card { min-height: 0; }` preserved intact (`gap: 4px` stacks vertically cleanly).
- Mobile `<=1023px` & `<=760px` `#spread` padding overrides (`16px`) preserved intact.
- Protected desktop heights: `#creed = 2510 px` (`240vh`), `#turn = 3347 px` (`320vh`), `#stage = 3661 px` (`350vh`, `stageDwell = 2615 px`), `#foot = 1046 px` (`100svh`).
