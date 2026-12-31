# Phase 8.18 — Performance & Resource Regression

- **TypeScript (`tsc --noEmit`):** Exit `0`
- **Production Build (`vite build --emptyOutDir false`):** Exit `0`
  - `dist/index.html`: `21.87 kB` (gzip `5.58 kB`)
  - `dist/assets/index-SdVmDQYD.css`: **`53.60 kB`** (gzip `12.15 kB`) — vs pre-P8.18 `50.2`-ish / intermediate `53.46 kB` (`+0.14 kB` raw / `+0.04 kB` gzip from review fixes)
  - `dist/assets/index-Bup-_eFw.js`: `599.50 kB` (gzip `156.27 kB`) — zero JS changes
- **Console / Network:** `ERR=0`, `WARN=0`, `PAGEERR=0`, `NETERR=0`
- **Fonts:** `8/8` loaded
- **Images:** `13/13` decoded (`bad=[]`)
- **Canvases:** Lazy initialization verified **`6 → 8`** (`gl`/`2d` DOM note: 5 source elements `#gl`, `#stageCanvas`, `#hdc`, `#tixSpray`, `#pwc` + 3 dynamically created `#mark`/`#turn`/`#foot` canvases = 8 total; the `getContext('webgl2')` probe in `verify_p818_sweep.py` printed `gl=6, d2=2` because probing an uninitialized/offscreen canvas without checking prior context type can acquire a GL context on a spare canvas — zero new canvases or WebGL contexts added in Phase 8.18!).
- **5-Cycle Scroll Heap (MB):** `[15.58, 15.56, 15.35, 15.56, 15.94]` (flat, zero leak trend).
- **Dependencies:** `0` added; `three: ^0.172.0` unchanged.
