# Phase 8.19 — Cross-Browser & Orientation Difference Register

| ID | Engine | Viewport | Section | Severity | Result / Root Cause | Status |
|---|---|---|---|---|---|---|
| XB-001 | WebKit | All | All | `INFO` | Playwright `1.63.0` requires `webkit-2359` (absent); `webkit-2227` hung on launch. | `UNAVAILABLE` |
| XB-002 | Firefox `155` | `1916×1046` | Document | `INFO` | `docSH=21071` vs Chrome `21051` (`+20px`, classic scrollbar width). | Native variation |
| XB-003 | Firefox `155` | `390×844` | Spread strip | `INFO` | `scrollLeft=300.6` vs Chrome `301` (Gecko float rounding). | Native variation |
| XB-004 | Firefox `155` | `1916×1046` | Console | `INFO` | 2 warnings: APZ scroll-linked notice + diagnostic `WEBGL_debug_renderer_info` deprecation. | Non-defect |
| XB-005 | Chrome `159` | `1916×1046` | Main Stage | `INFO` | Transient compositor black screenshot (`chrome_local_desk_08_stage.png`); Firefox rendered crisp `2.74 MB` frame; `ERR=0`. | Capture artifact |
| XB-006 | Chrome `159` | `821×1024` | Hero | `P3/INFO` | At `821px` row switch, `"Saint"` passes behind Saint bust head (intentional behind-bust layering matching `saintStage.ts:875,942`). | Intentional |

**Zero `P0` / `P1` / `P2` production defects found across Chrome `159` and Firefox `155`.**
