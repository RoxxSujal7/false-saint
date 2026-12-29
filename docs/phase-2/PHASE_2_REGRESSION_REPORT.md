# Phase 2 — Build, Font, Console & Regression Report

## 1. TypeScript & Production Build
- `npx tsc --noEmit` → **PASS** (exit `0`, 0 errors)
- `npm run build` → **PASS** (`vite v6.4.6`, built in `2.57s`):
  - `dist/index.html`: `20.46 kB` (gzip `5.23 kB`)
  - `dist/assets/index-ivdYCRZS.css`: `31.95 kB` (gzip `7.39 kB`)
  - `dist/assets/index-CgC-L0Pp.js`: `578.83 kB` (gzip `150.37 kB`)
  - Pre-existing Vite chunk-size warning (>500 kB due to Three.js bundle; code-splitting deferred to later phase).

## 2. Relative Font URL Verification (`FS-017`)
All 8 `@font-face` entries in `dist/assets/*.css` were verified directly:
```text
url(../assets/fonts/AzeretMono-t.woff2)
url(../assets/fonts/FS-A-t.woff2)
url(../assets/fonts/Inter-Regular-t.woff2)
url(../assets/fonts/Inter-Medium-t.woff2)
url(../assets/fonts/InterDisplay-Medium-t.woff2)
url(../assets/fonts/InterDisplay-SemiBold-t.woff2)
url(../assets/fonts/InterDisplay-Bold-t.woff2)
url(../assets/fonts/PirataOne-t.woff2)
```
Vite 6 with `base: './'` already emits valid relative `../assets/fonts/*.woff2` URLs! In Chromium, `document.fonts` reports **`8 / 8` loaded** (`M:100 900`, `XA:400`, `I:400`, `I:500`, `D:500`, `D:600`, `D:700`, `G:400`).

## 3. Browser Console & Network Verification
- **Console errors:** `0`
- **Console warnings:** `0`
- **Network requests (`static: true`):** All 26 requests returned HTTP `200 OK` or `304 Not Modified`. Zero `404` or failed requests.

## 4. Functional Regression Checks
| Check | Result |
|---|---|
| Gate dismiss via `transitionend` | **PASS** (`gateHidden: true`, `display: none`, `html.gate-lock: false`) |
| White scrollbar gutter during `gate-lock` | **PASS** (`p2-01-gate.png`) |
| Custom cursor reset after gate dismissal | **PASS** (`curBig: false`, `curText: ""`) |
| `#turnCrossText` reveal `0 → 22/22 → 0` | **PASS** (`4 → 11 → 18 → 22 → 11 → 0`) |
| `#creedh` reveal & reverse | **PASS** (`12 → 18 → 25 → 0`) |
| `#stageTitle` reveal & reverse | **PASS** (`0 → 10 → 18 → 0`) |
| Audio start/pause/resume/switch/close | **PASS** |
| Audio playback DOM mutations (`650ms`) | **PASS** (`0` childList/characterData, `0` attr mutations) |
| Hold button removed & hero collisions fixed | **PASS** (`holdBtnExists: false`, all 8 viewports clean) |
| Mobile wordmark layering & visibility | **PASS** (`p2-resp-390-v2.png`, `p2-resp-375-v2.png`) |
| Relative font loading (`8/8`) | **PASS** |

## 5. Checks Not Run / Limitations
- Audible Web Audio output verification (headless Chromium environment).
- Long-run SPA heap snapshot delta test (single-page static site).
- Live OS `prefers-reduced-motion` toggle event firing during active session (verified via source & `MediaQueryList` binding).
- Automated E2E test suite (deferred to Phase 6 per Phase 2 boundary).
- Real mobile hardware touch scroll/drag test.
