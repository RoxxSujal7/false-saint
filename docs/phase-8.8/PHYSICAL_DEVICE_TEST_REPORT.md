# Phase 8.8 — Physical Mobile Device Test Report

**PHYSICAL DEVICE TESTING: `NOT RUN`**

- **Reason:** Android `adb` CLI is **not installed** in this Windows environment (`Get-Command adb` returned nothing), and no physical Android or iOS device is attached or paired for live hardware testing.
- **What was run instead (NOT equivalent to real phones):**
  - Headless desktop Chrome `159.0.8154.113` responsive viewport checks across `430×932`, `390×844`, and `360×800` (`overflowX: false` on all 9 viewports).
  - Lighthouse `12.6.1` mobile emulation against both Local (`:4173`) and Live (`falsesaint.space`) with `provided` throttling (see `LIGHTHOUSE_CORE_WEB_VITALS_REPORT.md`).
  - Post-fix `.fc-links a` target-size verification at `390×844` (`[24, 24, 24, 24, 24]px`).
- **Open items requiring physical hardware before production sign-off:**
  - Real touch/scroll inertia and sticky positioning (`#turn`, `#stage`, `#creed`) on iOS Safari & Android Chrome.
  - Real GPU frame pacing, shader compile stall, thermal throttling, and battery impact on mid-tier mobile GPUs.
  - Web Audio autoplay unlock on real iOS silent-mode switch and mobile Chrome audio policies.
  - Visual clipping under real browser chrome (`100svh` vs `100dvh` dynamic address bars).
