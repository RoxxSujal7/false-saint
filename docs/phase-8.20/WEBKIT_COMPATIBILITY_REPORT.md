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
