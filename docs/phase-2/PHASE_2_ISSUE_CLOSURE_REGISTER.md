# Phase 2 — Issue Closure Register

| Issue ID | Phase 1 Severity | Status | Evidence / Commit |
|---|---|---|---|
| **FS-003** | P0 | **FIXED** | `868daab` — Sticky `sectionProgress()` drives `#creedh`, `#turnCrossText`, `#stageTitle`. Verified `4 → 11 → 18 → 22 → 11 → 0` on `#turnCrossText` (`p2-06-turn-mid.png`). |
| **FS-005** | P1 | **FIXED** | `868daab` — `clearCursorState()` resets `#cur` on gate close, menu toggle, `mouseleave`, `blur`. Verified `curBig: false`, `curText: ""` (`p2-02-hero.png`). |
| **FS-006** | P1 | **FIXED** | `f48b06b` — Removed unrequested Hold button & orphaned code; zero collisions at `768×1024`, `390×844`, `375×812` (`p2-resp-768.png`, `p2-resp-390-v2.png`, `p2-resp-375-v2.png`). |
| **FS-007** | P1 | **FIXED** | `f48b06b`, `4053b0a` — Moved `.hero-wordmark` into `.hero-wordmark-layer` (`z-index: 0`) behind transparent `#gl` (`z-index: 1`) and lifted mobile wordmark above Saint crown (`top: 11%`). Verified across `1440×900`, `768×1024`, `390×844`, `375×812`. |
| **FS-009** | P1 | **FIXED** | `d80af5e` — Split `subscribe()` vs. `subscribeProgress()`, replaced `innerHTML` writes with `textContent`. Verified `0` DOM mutations over `650ms` active playback. |
| **FS-010** | P2 | **FIXED** | `d80af5e` — Removed `syntheticBeat` leak; returns `0` when muted/suspended; upgraded `AnalyserNode` `fftSize` `256 → 2048` isolating `20–140 Hz`. |
| **FS-011** | P2 | **FIXED** | `d80af5e` — Replaced `setTimeout` step clock with `AudioContext.currentTime` lookahead scheduler (`25ms`/`120ms`); added `cancelScheduledValues` + `setValueAtTime`; reset `stepIndex` on 28s loop wrap; suspended context while muted; added `visibilitychange` re-anchor. |
| **FS-012** | P2 | **FIXED** | `83a9796` — Disposed all owned textures (`tex`, `bumpTex`, `metalTex`, `roughTex`, `ringTex`, `wallTex`, `saintTex`), `envScene` meshes/materials, context-loss cleanup + `webglcontextrestored`, removable listeners across all 4 visual modules. |
| **FS-013** | P2 | **FIXED** | `83a9796` — Tracked & cleared all 3 `setInterval` handles + `rafId` + `ResizeObserver` + `IntersectionObserver` + `visibilitychange` off-screen culling + unified resize ownership. |
| **FS-014** | P2 | **FIXED** | `868daab` — Migrated `#cur` to `translate3d()` + opacity idle pulse, `.mnb-icon b` to `translateY()`, `.hm-detail` to `grid-template-rows: 0fr → 1fr`. |
| **FS-017** | P2 | **NOT REPRODUCED** | `f8941be` — Verified `dist/assets/*.css` already emits valid relative `url(../assets/fonts/*.woff2)` via Vite `base: './'`, and Chromium loads `8/8` fonts (`200`/`304`). Left source untouched rather than breaking Vite's CSS transform. |
| **FS-018** | P2 | **FIXED** | `868daab` — Replaced `setTimeout(680)` with filtered `transitionend` (`gateSound` + `transform`) + `820ms` safety fallback + reduced-motion instant close. |
| **FS-020** | P2 | **FIXED** | `83a9796`, `f8941be` — Dynamic `MediaQueryList` listeners in all 4 visual classes & `bindSmoothLinks()`; wrapped desktop `:hover` rules inside `@media (hover: hover) and (pointer: fine)`. |
| **FS-021** | P3 | **FIXED** | `f8941be` — Removed dead `--d1`/`--d2`/`--d3` tokens and deduplicated `.sec-label`. |
| **FS-023** | P3 | **FIXED** | `f8941be` — Added `color-scheme: dark` and `html.gate-lock`/`html.menu-open` (`p2-01-gate.png`). |
| **FS-028** | P3 | **PARTIALLY FIXED** | Git repository initialized, `.gitignore` added, baseline + Phase 1 + Phase 2 pushed to `origin/main`. Automated E2E test runner/linter/CI intentionally deferred to Phase 6 per Phase 2 boundary. |

### Totals (16 Phase 2 Issues)
- **FIXED:** `14`
- **NOT REPRODUCED:** `1` (`FS-017` — Vite already emits relative paths)
- **PARTIALLY FIXED:** `1` (`FS-028` — Git complete; E2E/CI deferred to Phase 6)
- **BLOCKED:** `0`
