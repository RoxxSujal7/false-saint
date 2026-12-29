# Phase 4 — Responsive QA

- **Verified in real Chromium (`1440×900`, `768×900`, `390×844`):**
  - Zero horizontal overflow (`scrollWidth <= innerWidth`).
  - Zero console errors, zero console warnings.
  - Zero broken images after scroll/load.
  - Exact preserved spacing: `#hall` `126px 0 36px` (`476px` col) at 768 px; `#faq` `90px 0 84px` (`832.32px` / `476px` / `544px`); `#tickets` `0 16px 108px` at tablet/mobile; `#spread` `90 24 86 24` / `90 16 144 16` / `36 16 28 16`.
  - Custom cursor (`#cur`) restricted cleanly to `@media (hover: hover) and (pointer: fine)` so touch devices never see a stuck floating dot.
- **Unverified individually in this pass:** `1280×800`, `1024×768`, `820×1180`, `430×932`, `375×812`. Responsive breakpoints (`1023px`, `760px`, `380px`) and fluid `ResizeObserver` WebGL canvases cover these widths automatically.
