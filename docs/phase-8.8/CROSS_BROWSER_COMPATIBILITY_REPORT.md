# Phase 8.8 — Cross-Browser Compatibility Report

Evidence saved in `docs/phase-8.8/comparisons/cross_browser_report.json` with visual captures `xb_{chrome,chromium,firefox}_{turn,footer}.png`.

| Browser | Engine / GPU Backend | Version | Status | WebGL2 | Canvases | Fonts | CSS Supports* | `.smr` filter / `.smf` backface | `.smk` Kbd Flip | Overflow X | `scrollH` (`1280×720` / test vp) | Page Errors |
|---|---|---|---|---|---:|---:|---|---|---|---|---:|---:|
| **Google Chrome** | ANGLE AMD Radeon D3D11 | `159.0.8154.113` | **PASS** | `true` | `8` | `8` | `5/5` | `none` / `hidden` | `true` | `false` | `16,228 px` | `0` |
| **Playwright Chromium** | ANGLE Vulkan SwiftShader | `153.0.8010.12` | **PASS** | `true` | `8` | `8` | `5/5` | `none` / `hidden` | `true` | `false` | `16,228 px` | `0` |
| **Playwright Firefox** | ANGLE Radeon R9 200 D3D11 | `155.0` | **PASS** | `true` | `8` | `8` | `5/5` | `none` / `hidden` | `true` | `false` | `16,231 px` | `0` |
| **Playwright WebKit** | N/A | N/A | **NOT RUN** | — | — | — | — | — | — | — | — | — |

*\*CSS supports checked (`5/5` on all passing browsers): `clip-path`, `position: sticky`, `transform-style: preserve-3d`, `backface-visibility: hidden`, `mix-blend-mode: screen`.*

## Notes
- **Firefox visual spot-check:** `xb_firefox_turn.png` and `xb_firefox_footer.png` render WebGL2 gunmetal Cross + extruded crimson 3D orbital glyphs cleanly with zero backface/filter regressions (`scrollHeight` within `3px` of Chrome/Chromium: `16,231` vs `16,228`).
- **WebKit blocker (honest):** Playwright failed to launch WebKit because its pinned expected executable `C:\Users\sujal\AppData\Local\ms-playwright\webkit-2359\Playwright.exe` does not exist on disk (an older `webkit-2227` build is present). No extra browser binary was downloaded unasked.
- **Microsoft Edge / system Firefox:** Not separately installed on this host.
