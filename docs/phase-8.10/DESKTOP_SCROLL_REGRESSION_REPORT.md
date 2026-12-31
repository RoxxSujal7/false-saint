# Phase 8.10 — Desktop Scroll Regression Report

Verified at `1916×1046` on AMD Radeon D3D11 (`p810_regression.json`, `scroll_profile_after_final.json`):
- **Errors:** `0` console, `0` page, `0` network.
- **Scenarios A–F:** All passed (`A_downward`, `B_slow_deliberate`, `C_rapid`, `D_reverse`, `E` `[data-go]` nav to `hall`/`tickets`/`faq`, `F` mid-page `#hall` reload with `hdcW: 1030`, `8` canvases).
- **`Layout` / `UpdateLayoutTree` counts:** Down `-17.2%` to `-44.1%` (`Layout`) and `-25.5%` to `-49.8%` (`Style`) across all 4 desktop scenarios.
- **Steady-state GPU idle:** `Turn 57.0 FPS (p50 15.8 / p95 28.3 ms)`, `Footer 57.3 FPS (p50 14.1 / p95 28.8 ms)`.
- **Hall rail sync:** Verified active (`ry: "0px"`, `rh: "228px"`).
- **Protected heights:** `scrollHeight: 21,161 px`, `stageDwell: 2,615 px` (`0 px` delta vs Phase 8.7–8.9).
