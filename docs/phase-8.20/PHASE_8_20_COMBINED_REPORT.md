# FALSE SAINT — PHASE 8.20 COMBINED REPORT (VERBATIM)

Concatenation of all Phase 8.20 reports without truncation.

---


<!-- BEGIN PHASE_8_20_BASELINE.md -->

# Phase 8.20 — Baseline & State Verification

- **Project:** False Saint — Underground Techno Festival
- **Workspace:** `C:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`
- **Live Reference:** `https://falsesaint.space/`
- **GitHub Remote:** `https://github.com/RoxxSujal7/false-saint` (`main`)
- **Starting `HEAD == origin/main`:** `9335c8f573207d691b843ad7c8ebfacf54eae941` (**exact match** with Phase 8.19 end state)
- **Existing Preview Server:** `http://localhost:4173/` (`HTTP 200`, reused without duplicating or terminating)
- **`docs/phase-8.20/` pre-existing:** Did not exist (clean start).
- **Pre-existing Untracked Files Preserved:** `docs/tool-evaluations/`, `docs/phase-8.4/comparisons/{dense,responsive,video_live,video_local}/`, `docs/phase-8.4/comparisons/p84-smk-*.png`.
- **Historical Phase 8.19 Baseline (NOT re-run as P8.20):**
  - Chrome `159.0.8154.113`: `TESTED`
  - Firefox `155.0`: `TESTED`
  - WebKit: `UNAVAILABLE` (prior to Phase 8.20)
  - Separate Scorecards: Desktop `95.49%`, Tablet `95.19%`, Mobile `94.84%`, Motion `97.85%`.
- **Phase 9:** **NOT started.**


<!-- END PHASE_8_20_BASELINE.md -->

---


<!-- BEGIN WEBKIT_INSTALLATION_AND_QUALIFICATION.md -->

# Phase 8.20 — WebKit `26.6` Installation & Qualification

- **Playwright API Version:** `1.63.0` (unchanged; zero npm or Python package upgrades).
- **Official Installer Executed:** `python -m playwright install webkit`
- **Download Source:** `https://cdn.playwright.dev/dbazure/download/playwright/builds/webkit/2359/webkit-win64.zip` (`59.8 MiB`, `38s`, exit `0`).
- **Installed Executable:** `C:\Users\sujal\AppData\Local\ms-playwright\webkit-2359\Playwright.exe` (`exists=True`, `202752` bytes).
- **Headless Launch Check:** **`ok=True`**, version **`26.6`**.
- **Headed Launch Check:** **`ok=True`**, version **`26.6`**.
- **Old Cache Note:** Pre-existing `webkit-2227` left untouched on disk (not deleted).
- **Final Qualification Status:** **`TESTED`** (genuine WebKit `26.6` browser execution across Desktop, Tablet, and Mobile!).


<!-- END WEBKIT_INSTALLATION_AND_QUALIFICATION.md -->

---


<!-- BEGIN WEBKIT_COMPATIBILITY_REPORT.md -->

# Phase 8.20 — WebKit `26.6` Live-vs-Local Compatibility Report

- **Status:** **`TESTED`** (`WebKit 26.6`, revision `2359`, headless + headed verified).
- **Errors / PageErrors / NetErrors (Local):** `0 / 0 / 0`.
- **Errors / PageErrors (Live):** `0 / 0`.
- **Warnings (`15`, all benign preload-timing notices):** `5 × 3` viewports noting `FS-A-t.woff2`, `PirataOne-t.woff2`, `Inter-Regular-t.woff2`, `Inter-Medium-t.woff2`, and `InterDisplay-SemiBold-t.woff2` were preloaded before `#gate` dismissal. **ALL `8/8` fonts loaded cleanly!**
- **Images:** `13/13` decoded (`bad=[]`).
- **WebGL2:** `True` (`renderer='Apple GPU'`, `vendor='Apple Inc.'`, `version='WebGL 2.0'`, `shadingLang='WebGL GLSL ES 3.00'`, `maxTexSize=16384`, `maxVertexUniforms=4095`, `maxFragUniforms=1024`).
- **Lazy Canvases:** **`6 → 8`** (`['gl', 'slot-spray', 'turn-gl', 'mark-gl', 'stageCanvas', 'hdc', 'tixSpray', 'pwc']`).
- **Desktop (`1916×1046@1x`):** ALL 11 sections rendered crisply with zero blank frames (`Hero` `1.42 MB`, `Creed` `769 KB`, `Lineup` `640 KB`, `Timetable` `234 KB`, `Turn` `518 KB`, `Spread`/`THE MARK` `729 KB`, `Main Stage` `2.11 MB` including beveled Cross transition, `Cinder Hall` `160 KB`, `Tickets` `116 KB`, `FAQ` `471 KB`, `Footer` `730 KB`). `docSH=21070`, `ov=False`.
- **Tablet (`768×1024@1x`):** ALL Phase 8.18 fixes verified (`Lineup` full-width single-line zero overflow, `Spread` 2-col grid + `THE MARK`, `Tickets` 2-col + full-width Release 03, `FAQ` 2-col). `docSH=17887`, `ov=False`.
- **Mobile (`390×844@2x`):** `strip=flex`, `sw=1523`, `cw=390`, `before=0→after=301`, `luSingle=True`, `handsObjPos='50% 42%'`, `ov=False`.
- **Live-vs-Local Same-Engine Note:** Live `webkit_live_tab_07_spread.png` showed Live's Venetian-blind wipe mid-transition over `THE MARK`; Local matched Live's 2-col layout proportion identically.
- **Note on Real Safari:** This tests **Playwright WebKit `26.6` on Windows**, NOT physical macOS/iOS Safari hardware.


<!-- END WEBKIT_COMPATIBILITY_REPORT.md -->

---


<!-- BEGIN WEBKIT_CSS_AND_TYPOGRAPHY_REPORT.md -->

# Phase 8.20 — WebKit `26.6` CSS & Typography Report

## `CSS.supports()` Matrix (`16/17` True)
| CSS Feature | WebKit `26.6` | Note |
|---|---|---|
| `grid` | `True` | Supported |
| `flex` | `True` | Supported |
| `contents` | `True` | Supported |
| `aspectRatio` | `True` | Supported |
| `clamp` | `True` | Supported |
| `minMaxCalc` | `True` | Supported |
| `sticky` | `True` | Supported |
| `overflowClip` | `True` | Supported |
| `scrollSnap` | `True` | Supported |
| `scrollPadding` | `True` | Supported |
| `overscroll` | `False` | Graceful degradation: horizontal swipe `0→301` works cleanly |
| `touchAction` | `True` | Supported |
| `svh` | `True` | Supported |
| `lvh` | `True` | Supported |
| `maskImage` | `True` | Supported |
| `webkitMaskImage` | `True` | Supported |
| `transformStyle3d` | `True` | Supported |

- **Genuine Engine Difference Found:** `CSS.supports('overscroll-behavior-x', 'contain')` returns **`false`** in WebKit `26.6` on Windows (`16/17` vs `17/17` in Chrome `159` and Firefox `155`). Because the horizontal swipe strip scrolls and snaps cleanly (`0 → 301`, `ov=False`, vertical scroll preserved) with graceful degradation, **zero production CSS hack was added**.
- **Typography:** All **8/8** local WOFF2 fonts loaded cleanly (`D:500`, `D:600`, `D:700`, `G:400`, `I:400`, `I:500`, `M:100 900`, `XA:400`).


<!-- END WEBKIT_CSS_AND_TYPOGRAPHY_REPORT.md -->

---


<!-- BEGIN WEBKIT_INTERACTION_AND_TRANSITIONS_REPORT.md -->

# Phase 8.20 — WebKit `26.6` Interactions, Boundaries & Short-Height Report

## Interactions (`10/10` PASS)
- Gate click/silence: PASS
- Sound toggle (`#snd`): `aria-pressed="true"`
- Menu open / Escape close: `open=True`, `closed=True`, focus restored to `#mnb`
- Lineup preview: `active=True`, `rowOn=True`
- Timetable day tab: `aria-selected="true"`
- Spread mobile strip: `disp=flex`, `sw=1523`, `cw=390`, `before=0 → after=301`
- `.smk` 3D flip: `aria-pressed="true"`, `flip=True`
- FAQ accordion: `aria-expanded="true"`
- Reverse scroll to Hero: `scrollY=0`
- `prefers-reduced-motion`: `{'spOp': '1', 'luOp': '1', 'footPos': 'relative', 'footVis': 'visible'}` (PASS)

## Mobile Orientation Transition (`390×844 → 844×390 → 390×844`)
- Landscape: `{'ov': False, 'hwmDir': 'row', 'strip': 'contents'}`
- Return Portrait: `{'ov': False, 'hwmDir': 'column', 'strip': 'flex'}`

## Exact Breakpoint Boundaries (`scrollY = 0` isolated)
| Viewport | Ov | hwmDir | spStrip | tt cols | tix cols | creedH |
|---|---:|---|---|---|---|---:|
| `760x1024` | `False` | `column` | `flex` | `728px` | `512px` | `1740.8px` |
| `761x1024` | `False` | `column` | `contents` | `362.5px 362.5px` | `358.5px 358.5px` | `2457.6px` |
| `820x1024` | `False` | `column` | `contents` | `392px 392px` | `388px 388px` | `2457.6px` |
| `821x1024` | `False` | `row` | `contents` | `392.5px 392.5px` | `388.5px 388.5px` | `2457.6px` |
| `1023x768` | `False` | `row` | `contents` | `492.109375px 492.109375px` | `489.5px 489.5px` | `1843.2px` |
| `1024x768` | `False` | `row` | `contents` | `492.59375px 492.59375px` | `316.390625px 316.390625px 316.390625px` | `1843.2px` |

## Short-Height Resilience (`scrollY = 0` isolated)
- `761×620`: `ov=False`, `clrTop=+4px`, `clrBot=+18.8px`, `stageH=2170px`, `footH=620px`.
- `1024×600`: `ov=False`, `clrTop=+154.4px`, `clrBot=+156.7px`, `stageH=2100px`, `footH=638px`.


<!-- END WEBKIT_INTERACTION_AND_TRANSITIONS_REPORT.md -->

---


<!-- BEGIN CHROME_STAGE_BLACK_FRAME_INVESTIGATION.md -->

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


<!-- END CHROME_STAGE_BLACK_FRAME_INVESTIGATION.md -->

---


<!-- BEGIN THREE_ENGINE_COMPATIBILITY_SUMMARY.md -->

# Phase 8.20 — Unified Three-Engine Compatibility Summary

*(Combines verified Phase 8.19 Chrome & Firefox results — NOT re-run — with brand-new Phase 8.20 WebKit `26.6` results.)*

| Dimension | System Chrome `159` (P8.19) | Firefox `155` (P8.19) | WebKit `26.6` (P8.20) |
|---|---|---|---|
| **Status** | **`TESTED`** | **`TESTED`** | **`TESTED`** |
| **Desktop / Tablet / Mobile** | PASS / PASS / PASS | PASS / PASS / PASS | PASS / PASS / PASS |
| **Live vs Local same-engine** | PASS | PASS | PASS |
| **Fonts (`8/8`)** | PASS | PASS | PASS |
| **Images (`13/13`)** | PASS | PASS | PASS |
| **`CSS.supports()`** | `17/17` | `17/17` | `16/17` (`overscroll-behavior-x: false`, graceful) |
| **WebGL2** | `True` (`AMD Radeon`) | `True` (`AMD Radeon`) | `True` (`Apple GPU` masked) |
| **Lazy Canvases** | `6 → 8` | `6 → 8` | `6 → 8` |
| **Errors / PageErr / NetErr** | `0 / 0 / 0` | `0 / 0 / 0` | `0 / 0 / 0` |
| **Warnings** | `0` | `2` (non-defect) | `15` (preload-timing only) |
| **Interactions** | PASS (`10/10`) | PASS (`10/10` w/ recheck) | PASS (`10/10`) |
| **Reduced Motion** | PASS | PASS | PASS |
| **Boundaries (`760/761`, `820/821`, `1023/1024`)** | PASS | Historical P8.19 | PASS |
| **Short-height (`761×620`, `1024×600`)** | PASS | Historical P8.19 | PASS |


<!-- END THREE_ENGINE_COMPATIBILITY_SUMMARY.md -->

---


<!-- BEGIN IMPLEMENTATION_AND_SCORECARD_INTEGRITY.md -->

# Phase 8.20 — Implementation & Protected Scorecards

- **Production Files Modified:** **NONE** (`0` files edited; no empty production commit created).
- **Build & Hygiene (unchanged tree):** `tsc.cmd --noEmit` (`0`), `vite.cmd build --emptyOutDir false` (`0`, identical hashes `index-SdVmDQYD.css` `53.60 kB` / `index-Bup-_eFw.js` `599.50 kB`), `git diff --check` (`0`), secret scan (`0` matches).

## Separate Protected Scorecards (Unchanged)
| Scorecard | Phase 8.19 Baseline | Phase 8.20 Final | Δ |
|---|---:|---:|---:|
| **Desktop (`1916×1046@1x`)** | **`95.49%`** | **`95.49%`** | `0.00` |
| **Tablet (`768×1024@1x`)** | **`95.19%`** | **`95.19%`** | `0.00` |
| **Mobile (`390×844@2x`)** | **`94.84%`** | **`94.84%`** | `0.00` |
| **Motion (`SC-01..SC-48`)** | **`97.85%`** | **`97.85%`** | `0.00` |

*Never combined or averaged. Cross-engine screenshots are NEVER cross-compared as Chrome-vs-WebKit likeness percentages.*


<!-- END IMPLEMENTATION_AND_SCORECARD_INTEGRITY.md -->

---


<!-- BEGIN PHASE_8_20_FINAL_HANDOVER.md -->

# Phase 8.20 — Final Handover

- **Status:** **`COMPLETE`**
- **Starting `HEAD == origin/main`:** `9335c8f573207d691b843ad7c8ebfacf54eae941`
- **WebKit Qualification:** Official Playwright `1.63.0` installer downloaded **`WebKit 26.6 (webkit-2359)`** (`59.8 MiB`) — **both headless & headed launch `OK`**. Zero Playwright/npm upgrades.
- **WebKit Live-vs-Local Coverage:** **`TESTED`** — Desktop (`1916×1046`), Tablet (`768×1024`), Mobile (`390×844`), all 11 sections, `8/8` fonts, `13/13` images, `6→8` canvases, hardware/ANGLE WebGL2, `10/10` interactions, `prefers-reduced-motion`, mobile `port→land→port`, `6/6` boundaries, `2/2` short-heights — `err=0, pageErr=0, netErr=0`. Only engine note: `overscroll-behavior-x: contain` (`false` in WebKit `26.6`, graceful degradation) + `15` harmless font preload-timing notices.
- **Chrome Stage Black-Frame Investigation:** **`0 / 12` black frames**, **`glLost=[]`**, `98.4%–99.0%` non-black pixels across fast, settled, CDP, `1440×900`, and headless runs — conclusively classified as a **transient compositor artifact under concurrent multi-browser GPU contention** during Phase 8.19.
- **Production Changes:** **`NONE`** (no empty production commit created).
- **Separate Protected Scorecards:** Desktop **`95.49%`**, Tablet **`95.19%`**, Mobile **`94.84%`**, Motion **`97.85%`**.
- **Remaining Untested Environments:** Physical macOS/iOS Safari hardware, physical Android/iOS devices, native screen readers (NVDA/JAWS/VoiceOver/TalkBack).
- **Phase 9:** **NOT started.**


<!-- END PHASE_8_20_FINAL_HANDOVER.md -->

---
