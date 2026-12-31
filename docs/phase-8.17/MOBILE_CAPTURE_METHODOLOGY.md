# Phase 8.17 — Mobile Capture Methodology

- **Browser Engine:** Genuine headed System Chrome `159.0.8154.113` (`headless=False`, `is_mobile=True`, `has_touch=True`) for baseline Live vs Local 11-section comparisons (`390 × 844`, DPR `2`).
- **9-Viewport Validation Matrix:** `1920×1080@1x`, `1916×1046@1x`, `1440×900@1x`, `1280×720@1x`, `1024×768@1x`, `768×1024@1x`, `430×932@2x`, `390×844@2x`, `360×800@2x` (`is_mobile=True`, `has_touch=True` on mobile viewports).
- **Traversal & Readiness:** `wait_until="load"`, `document.fonts.ready`, gate dismissal via `.tap()`, progressive section scrolling, `HTMLImageElement.decode()` verification inside `#spread`, real mouse-wheel vertical scroll over horizontal strip, `.tap()` interaction tests.
- **Emulation Disclosure:** All mobile captures are browser-emulated (System Chrome `159`), **NOT** physical iOS/Android hardware tests.
