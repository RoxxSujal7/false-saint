# Phase 8.17 — Lineup Mobile Audit (`390 × 844` & `360 × 800`, DPR `2`)

Evidence: `before_live_04_lineup.png`, `before_local_04_lineup.png`, `after_local_mobile_390_04_lineup.png`, `after_local_mobile_360_04_lineup.png`.
- **Pre-edit gap:** Local hid `.artist-room` / `.artist-bpm` and placed `.artist-time` beside `.artist-name`, causing `VOSS B2B / SENN` and `KESSLER / DRAY` to wrap to 2 lines (**`91.65%`**).
- **CSS-only fix (`@media (max-width: 760px)`):** `grid-template-areas: "time room bpm play" "name name name play"` with `clamp(32px, 9.6vw, 48px)` artist names and `13px` meta row.
- **Verified post-edit:** **10 / 10 artists single-line, `overflow: false`** at BOTH `390px` (`h = 34px`) AND `360px` (`h = 32px`)! Score **`91.65% → 95.15%` (`+3.50 pp`)**.
