# Comparison & Regression Report (Phase 8.3)

## 1. Build & Type Check (`task-2586`)
- **`npx tsc --noEmit`:** **PASS** (`0` errors; caught & removed unused `vh` in `src/main.ts` during first pass)
- **`npm run build` (`vite v6.4.6`):** **PASS** (`4.03s`)
  - `dist/index.html`: `21.74 kB | gzip: 5.56 kB`
  - `dist/assets/index-HhcmbXUR.css`: `47.23 kB | gzip: 10.74 kB`
  - `dist/assets/index-D4-tCYf3.js`: `640.49 kB | gzip: 166.53 kB` *(pre-existing Three.js `>500 kB` chunk warning)*
- **New npm dependencies added:** **`0`**

## 2. Integrity, Canvases & Console (`steps/2590`)
- **Canvas count:** **`8`** (`5` WebGL + `3` 2D, unchanged)
- **Images:** `13 / 13` loaded (`0` broken)
- **Console errors / page errors:** **`0` / `0`** (`[]` / `[]`)

## 3. 9-Viewport Responsive Overflow Matrix (`steps/2590`)
| Viewport | `scrollWidth` | `innerWidth` | `overflowX` | Result |
|---|---:|---:|---|---|
| `1920×1080` | `1905` | `1920` | `false` | **PASS** |
| `1916×1046` | `1901` | `1916` | `false` | **PASS** |
| `1440×900` | `1425` | `1440` | `false` | **PASS** |
| `1280×720` | `1265` | `1280` | `false` | **PASS** |
| `1024×768` | `1009` | `1024` | `false` | **PASS** |
| `768×1024` | `753` | `768` | `false` | **PASS** |
| `430×932` | `415` | `430` | `false` | **PASS** |
| `390×844` | `375` | `390` | `false` | **PASS** |
| `360×800` | `345` | `360` | `false` | **PASS** |

## 4. `prefers-reduced-motion: reduce` Verification (`steps/2590`)
- `rv: false`, `creedPColor: "rgb(255, 255, 255)"`, `stagePy: ""`, `footVis: "visible"` — **PASS**.

## 5. Checks Not Run / Unavailable
- `lighthouse` CLI, `axe-core`, physical mobile device touch testing, fresh live tablet/mobile screenshot capture.
- Full-page `.webm`/`.mp4` video capture of localhost (replaced by multi-position aligned frame telemetry & PNG evidence).
