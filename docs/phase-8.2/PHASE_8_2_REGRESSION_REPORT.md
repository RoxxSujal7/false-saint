# Phase 8.2 — Build, Regression & Browser QA Report

## 1. Build & Type Check (`task-2440`, post-fix)
- **`npx tsc --noEmit`:** **PASS** (`0` errors, strict mode)
- **`npm run build` (`vite v6.4.6`):** **PASS** (`8.82s`)
  - `dist/index.html`: `21.74 kB | gzip: 5.57 kB`
  - `dist/assets/index-Bc3AvCcz.css`: `46.62 kB | gzip: 10.61 kB`
  - `dist/assets/index-COj_FXBz.js`: `639.04 kB | gzip: 166.09 kB` *(pre-existing Three.js `>500 kB` chunk warning)*
- **New npm dependencies added:** **`0`**

## 2. Rendering, Assets & Console (`steps/2421`)
- **Canvas count:** **`8`** (`5` WebGL + `3` 2D, unchanged)
- **Broken images:** **`0`** (`13 / 13` loaded)
- **Console errors / page errors:** **`0` / `0`** (`[]` / `[]`)

## 3. 9-Viewport Responsive Overflow Matrix (`steps/2421`)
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

## 4. `prefers-reduced-motion: reduce` Verification
- `rv: false`, `gplt: "none"`, `svg1: "none"`, `mxs: "none"`, `hzz: "none"`, `htl: "none"`, `footVis: "visible"` — **PASS**.

## 5. Two Bugs Caught & Fixed During Phase 8.2 Visual QA
1. **Inline HTML quote-nesting in `#mxa`:** Double quotes inside `style="mask-image: url(\"...\");"` truncated `maskImage` to `url("")`. Fixed via DOM API (`style.setProperty('mask-image', maskUrl)`). Verified in `p82-menu-cross-3d.png`.
2. **Chromium `preserve-3d` flattening on `.smk .smr`:** `filter: drop-shadow(...)` disabled `backface-visibility: hidden` during `rotateY(180deg)`. Replaced with `box-shadow` directly on `.smf`. Verified in `p82_sticker_flip_strip.jpg`.

## 6. Checks Not Run / Unavailable
- `lighthouse` CLI, `axe-core`, physical mobile device touch testing.
