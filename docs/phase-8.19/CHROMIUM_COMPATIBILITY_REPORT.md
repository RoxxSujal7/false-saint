# Phase 8.19 — Chromium / System Chrome `159` Report

- **Status:** **`TESTED`** (`159.0.8154.113`, headed, `ANGLE AMD Radeon(TM) Graphics D3D11`).
- **Errors / Warnings / PageErrors / NetErrors:** `0 / 0 / 0 / 0`.
- **Fonts:** `8/8` loaded (`['D:500', 'D:600', 'D:700', 'G:400', 'I:400', 'I:500', 'M:100 900', 'XA:400']`).
- **Images:** `13/13` decoded (`bad=[]`).
- **Canvases:** `6 → 8` (`['gl', 'slot-spray', 'turn-gl', 'mark-gl', 'stageCanvas', 'hdc', 'tixSpray', 'pwc']`).
- **Desktop `1916×1046`:** `docSH=21051`, `ov=False`.
- **Tablet `768×1024`:** `ov=False`, all P8.18 tablet grids intact.
- **Mobile `390×844`:** `strip=flex`, `sw=1523/cw=390`, `before=0→after=301`, `luSingle=True`, `handsObjPos=50% 42%`.
- **Interactions:** `{'sndPressed': 'true', 'menuOpen': True, 'menuClosed': True, 'focusAfterEsc': 'mnb', 'lineupActive': True, 'tab2Selected': 'true', 'faqExpanded': 'true', 'smkPressed': 'true', 'smkFlipped': True, 'reverseScrollY': 0}` (all PASS).
- **Reduced Motion:** `{'spOp': '1', 'luOp': '1', 'footPos': 'relative', 'footVis': 'visible'}` (PASS).
- **Capture Note:** `chrome_local_desk_08_stage.png` returned a transient compositor black frame on capture despite `ERR=0` and `8/8` canvases; Stage renders crisply in Firefox `155` and prior P8.18 captures.
