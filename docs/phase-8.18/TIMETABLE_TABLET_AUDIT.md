# Phase 8.18 — Timetable Tablet Audit (`768×1024@1x`)

- Pre-fix `before_local_768_05_timetable.png`: side-by-side `366px` cards wrapped guest names (`ILSE/BRANDT`, `VOSS B2B/SENN`, `ODILE/VARGA`, `KESSLER/DRAY`) and clipped `LIVE` against the chalk oval (`ttH=635px` vs Live `430.8px`).
- Live itself clips `VOSS B2B SEI` at `768px` — intentionally NOT reproduced.
- Tablet-only fix (`761–1023px`): `.room-card { padding: 26px 18px 32px; min-height: 440px; }`, `.slot-item { grid-template-columns: clamp(70px, 7.6vw, 80px) minmax(0, 1fr); gap: 10px; }`, `.slot-guest .slot-time, .slot-guest .slot-name { font-size: clamp(23px, 3.2vw, 34px); }`.
- Verified across all 8 tablet widths: `ttOv = False`, `ttH = 440px`, `1023px` guest time track `77.7px >= maxTime 72.6px`, Day tab toggle (`aria-selected="true"`) PASS.
- Score: **`89.90% → 96.00%` (`+6.10 pp`)**.
