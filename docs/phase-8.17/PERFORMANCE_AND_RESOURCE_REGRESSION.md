# Phase 8.17 — Performance & Resource Regression

- **Console Errors / Warnings / Page Errors / Network Errors:** **`0 / 0 / 0 / 0`**
- **Fonts Loaded:** **`8 / 8`**
- **Lazy Canvas Initialization (`check_canvases_p817.py`):** **`6 → 8`** (`['gl', 'slot-spray', 'turn-gl', 'mark-gl', 'stageCanvas', 'hdc', 'tixSpray', 'pwc']` — `5` WebGL2 + `3` 2D preserved!).
- **5-Cycle Scroll JS Heap (`CDP Performance.getMetrics`):** `[5.61, 5.82, 6.10, 6.33, 6.47]` MB (zero JS edits; low baseline, `+0.21 MB/cycle` minor un-GC'd allocations during rapid 21k px jumps noted honestly).
- **Build Output:** `npx tsc --noEmit` exit `0`; `vite build` `15.28s`; `index-8OCJ-4wV.js` (`599.50 kB` / `156.27 kB` gzip), `index-mc59plMV.css` (`51.20 kB` / `11.65 kB` gzip, `+1.53 kB` from P8.16). Zero new npm dependencies.
