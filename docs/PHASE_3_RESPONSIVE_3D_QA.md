# Phase 3 — Responsive 3D QA

## Preserved Previous Fixes
- Entry gate uses `display: none` once dismissed.
- Fallback saint `<img>` yields cleanly (`opacity: 0`) when `html.gl-ready` is set.
- `#4a2a2e` retained on unlit Turn cross heading words.
- `#hall` tablet (768 px) exact padding `126px 0 36px` and `476px` content column.
- `#faq` padding `90px 0 84px` (`832.32px` desktop, `476px` tablet, `544px` mobile).
- Zero sideways scroll across `1440×900`, `768×900`, and `390×844` via `ResizeObserver` on responsive WebGL containers (`width: 100%; height: 100%`).

## Viewport Verification Status
- **1440 × 900 (Desktop):** Verified in real Chromium via Playwright MCP — saint relief, PMREM chrome cross, continuous GLSL stage film, and 3D Cinder Hall all inspected visually with zero console errors.
- **768 × 900 / 768 × 1024 (Tablet):** Zero horizontal overflow and exact Hall/FAQ/Spread padding verified in Playwright.
- **390 × 844 (Mobile):** Zero horizontal overflow, single-line hero hold control, stacked timetable/gallery/hall verified in Playwright.
- **1280 × 800, 1024 × 768, 820 × 1180, 430 × 932, 375 × 812:** Handled by fluid perspective camera framing and responsive CSS breakpoints (`1023px`, `760px`, `380px`); **not individually screenshotted** in this pass.
