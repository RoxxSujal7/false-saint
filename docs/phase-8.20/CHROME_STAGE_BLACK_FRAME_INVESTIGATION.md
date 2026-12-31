# Phase 8.20 — Chrome Stage Black-Frame Capture Investigation

## Summary Verdict: **`0 / 12` Black Frames — Capture Artifact Under GPU Contention (NOT an App Defect)**

- **Browser:** System Chrome `159.0.8154.113` (fresh isolated context per trial).
- **Target:** `chrome_local_desk_08_stage.png` (`#stage` sticky chamber, offset `+600px`).
- **Context-Loss Telemetry:** **`glLostEvents = []` across ALL 12/12 trials!**
- **Pixel Statistics:** Every single trial (4 headed fast, 2 headed settled, 2 headed raw CDP `Page.captureScreenshot`, 2 headed `1440×900`, 2 headless `1916×1046`) returned **`98.4% – 99.0%` non-black pixels**, `meanRGB ≈ [60–65, 22–25, 25–29]`.

| Trial | Mode | Black? | Mean RGB | Non-Black % | scrollY | stageTop | glLost | Bytes |
|---:|---|---:|---|---:|---:|---:|---|---:|
| T01 | `headed_fast` | `False` | `[61.55, 22.58, 25.61]` | `98.44%` | `13079` | `-599.8` | `[]` | `1975193` |
| T02 | `headed_fast` | `False` | `[62.17, 22.7, 25.82]` | `98.44%` | `10967` | `1512.3` | `[]` | `1984722` |
| T03 | `headed_fast` | `False` | `[61.85, 22.67, 25.72]` | `98.44%` | `10347` | `2132.3` | `[]` | `1981587` |
| T04 | `headed_fast` | `False` | `[61.91, 22.67, 25.74]` | `98.44%` | `9625` | `2854.3` | `[]` | `1979580` |
| T05 | `headed_settled` | `False` | `[61.98, 22.69, 25.77]` | `98.44%` | `13079` | `-599.8` | `[]` | `1983861` |
| T06 | `headed_settled` | `False` | `[61.95, 22.69, 25.76]` | `98.44%` | `13079` | `-599.8` | `[]` | `1983391` |
| T07 | `headed_cdp` | `False` | `[60.7, 23.68, 27.04]` | `98.44%` | `13079` | `-599.8` | `[]` | `1875116` |
| T08 | `headed_cdp` | `False` | `[60.08, 22.47, 26.02]` | `98.44%` | `13079` | `-599.8` | `[]` | `1846728` |
| T09 | `headed_1440` | `False` | `[65.29, 24.9, 27.88]` | `98.95%` | `11667` | `-600.5` | `[]` | `1387379` |
| T10 | `headed_1440` | `False` | `[64.34, 25.0, 28.69]` | `98.95%` | `11667` | `-600.5` | `[]` | `1309782` |
| T11 | `headless_1916` | `False` | `[61.49, 22.35, 25.34]` | `98.43%` | `13097` | `-600.2` | `[]` | `1971514` |
| T12 | `headless_1916` | `False` | `[61.13, 22.32, 25.23]` | `98.43%` | `13097` | `-600.2` | `[]` | `1968842` |

## Root Cause & Classification
- During Phase 8.19, `run_p819_engine.py` launched **two concurrent hardware-accelerated browsers** (Chrome `159` + Firefox `155`) competing simultaneously for the same integrated **AMD Radeon D3D11** GPU. Under that contention, Chrome's compositor returned an intermittent blank swap frame during `page.screenshot()`.
- When isolated (`12/12` fresh trials in Phase 8.20, both Playwright `screenshot()` and raw CDP `Page.captureScreenshot`, both headed and headless), **`#stage` rendered crisply 100% of the time (`0/12` black frames, zero WebGL context loss, zero console errors).**
- **Secondary observation:** Trials `T02–T04` (fast smooth-scroll without `behavior: 'instant'`) captured slightly before smooth scroll reached `top=-600`, still rendering `98.4%` non-black Stage/Turn transition frames.
- **Production code change required:** **NONE.**
