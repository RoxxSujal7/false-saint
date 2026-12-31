# Phase 8.19 — Firefox `155.0` Compatibility Report

- **Status:** **`TESTED`** (`155.0`, headless & headed launch verified, `ANGLE AMD Radeon R9 200 Series D3D11`, privacy-sanitized string for laptop AMD GPU).
- **Errors / PageErrors / NetErrors:** `0 / 0 / 0`.
- **Warnings (`2`, both non-defect):**
  1. Mozilla informational APZ notice: `"This site appears to use a scroll-linked positioning effect..."`
  2. Probe-only deprecation notice: `"WEBGL_debug_renderer_info is deprecated in Firefox..."` (emitted by our diagnostic script, not app code).
- **Fonts:** `8/8` loaded (`['D:500', 'D:600', 'D:700', 'G:400', 'I:400', 'I:500', 'M:100 900', 'XA:400']`).
- **Images:** `13/13` decoded (`bad=[]`).
- **Canvases:** `6 → 8` (`['gl', 'slot-spray', 'turn-gl', 'mark-gl', 'stageCanvas', 'hdc', 'tixSpray', 'pwc']`).
- **Desktop `1916×1046`:** `docSH=21071` (`+20px` vs Chrome due to classic scrollbar width — zero overflow). Every WebGL2 scene (Hero Saint, Creed Fresnel, Turn obsidian Cross + extruded ring, Main Stage LED wall, `THE MARK`) rendered crisply!
- **Tablet `768×1024`:** Lineup full-width single-line zero overflow, Spread 2-col grid, Timetable, Tickets, FAQ verified visually!
- **Mobile `390×844`:** `strip=flex`, `sw=1523/cw=390`, `after=300.6px` (subpixel float rounding in Gecko), `luSingle=True`, `handsObjPos=50% 42%`.
- **Interaction Recheck:** Initial run logged `lineupActive=False` & `reverseScrollY=147` due to smooth-scroll animation timing. Targeted recheck (`recapture_p819_chrome_ff.py`) confirmed **`btnActive: True, rowOn: True, playText: 'II PAUSE', plrHidden: 'false'`** and **`reverseScrollY: 0`** on instant scroll!
- **Reduced Motion:** `{'spOp': '1', 'luOp': '1', 'footPos': 'relative', 'footVis': 'visible'}` (PASS).
