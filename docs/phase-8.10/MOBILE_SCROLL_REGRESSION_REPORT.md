# Phase 8.10 — Mobile Scroll Regression Report

Verified at `390×844` (`dpr: 2`) on Chrome `159.0.8154.113` AMD Radeon D3D11 (`p810_regression.json`, `scroll_profile_after_final.json`):
- **Errors:** `0` console, `0` page, `0` network.
- **`Layout` / `UpdateLayoutTree` counts:** Down `-23.7%` to `-47.9%` (`Layout`) and `-29.1%` to `-54.6%` (`Style`) across all 4 mobile scenarios.
- **`A_downward` long tasks & `p95`:** Long tasks fell `28 → 19` (`-32.1%`), `p95` fell `527.8 → 387.4 ms` (`-26.6%`).
- **`C_rapid` long tasks:** `1 → 0`.
- **`D_reverse` `FnCall` / `rAF`:** Fell `1,990.7 → 1,755.9 ms` (`-11.8%`) and `929.0 → 789.4 ms` (`-15.0%`).
- **Mobile visual check:** `p810_after_footer_390x844.png` clean — zero overflow, `24px` `GO TO` targets, clear Cross separation.
- **Physical device note:** Real Android/iOS touch inertia remains `NOT RUN` (carried over from Phase 8.8; `adb` unavailable).
