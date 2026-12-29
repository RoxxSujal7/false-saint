# Phase 2 — GitHub Baseline & Milestone Commit Log

- **Repository:** https://github.com/RoxxSujal7/false-saint
- **Default / Active Branch:** `main` (tracking `origin/main`)
- **Author Identity (local):** `roxxsujal7 <sujalsah9@gmail.com>`
- **Force-push / History Rewrites:** None

## Pre-Phase 2 Baseline (Verified)

| Commit | Message | Purpose |
|---|---|---|
| `a024fe8cb0122ecaa563ca63db06836d269a67c7` | `chore: add .gitignore and import baseline False Saint project` | Preserved all 57 baseline files (`.gitignore` with `!.env.example`, source, assets, prior docs). Excluded `node_modules/`, `dist/`, `.env*`, logs, `.playwright-mcp/`. |
| `97ca9b77ded9ac517f3fe1878cbd36cd90f6103c` | `docs(phase-1): add forensic audit reports and browser screenshots` | Preserved all 12 Phase 1 reports, combined report, and 29 reference/local screenshots. |

## Phase 2 Implementation Commits

| Milestone | Commit | Message | Issues Covered | Remote Verified |
|---|---|---|---|---|
| 1 — Motion, cursor & gate | `868daab869e855ebc0e66ea37f33492f81045f1f` | `fix(motion): correct sticky reveal progress, cursor, and gate transition` | `FS-003`, `FS-005`, `FS-014`, `FS-018` | Yes (`origin/main`) |
| 2 — Hero stacking & Hold removal | `f48b06b62963cc524b0b6580fe20034564bc883e` | `fix(responsive): remove unrequested hero control and fix mobile stacking` | `FS-006`, `FS-007` | Yes (`origin/main`) |
| 3 — Audio & 60Hz DOM split | `d80af5e32938c3fdc052fb65d07731f7cf0e3316` | `fix(audio): correct analyser state, lookahead scheduler, and DOM updates` | `FS-009`, `FS-010`, `FS-011` | Yes (`origin/main`) |
| 4 — WebGL lifecycle & culling | `83a9796d24aeb6c7b3006b3d4610f804500cfd90` | `fix(webgl): dispose scene resources and pause offscreen rendering` | `FS-012`, `FS-013`, partial `FS-020` | Yes (`origin/main`) |
| 5 — CSS hygiene & hover gating | `f8941be75f4b1c630cbf43d242fce693c90f8db1` | `fix(css): gate hover states, clean tokens, and lock gate scrollbar` | `FS-020`, `FS-021`, `FS-023` | Yes (`origin/main`) |
| 5b — Mobile wordmark framing fix | `4053b0a1eebb8d4a5e4d565b8f67d0621854921f` | `fix(responsive): position mobile hero wordmark above Saint crown` | `FS-007` follow-up | Yes (`origin/main`) |

*Note: Phase 2 documentation commit will be appended and pushed on `main` right after report generation.*

## `.gitignore` & Secret Hygiene
- `.gitignore` excludes `node_modules/`, `dist/`, `dist-ssr/`, `.env`, `.env.*`, logs, OS/editor files, and `.playwright-mcp/`.
- Includes `!.env.example` so safe environment templates can be tracked.
- Pre-baseline secret scan across 40 text files: `0` secret hits, `0` `.env`/credential/key files.

---

# Phase 2 — Implementation Report

**Objective:** Stabilize motion, cursor, gate transition, mobile hero layering, audio engine, 60Hz DOM updates, WebGL resource disposal, off-screen culling, and CSS safety without reconstructing Phase 3–5 3D centrepieces.

## Files Modified (Strict Phase 2 Scope)

- `index.html` — Added `html.gate-lock`, moved `.hero-wordmark` into `.hero-wordmark-layer` before `<canvas id="gl">`, removed `<div class="hero-light-ctrl">`.
- `src/main.ts` — Sticky `sectionProgress()` word reveals (`#creedh`, `#turnCrossText`, `#stageTitle`), immediate cursor clear + `translate3d()`, gate `transitionend` + `820ms` fallback, `.hm-detail` inner wrapper, removed orphaned Hold control code, split `audio.subscribe()` vs. `subscribeProgress()` with zero `innerHTML` churn, tracked & cleared all 3 `setInterval` handles + `rafId` + `ResizeObserver` + `IntersectionObserver` + `visibilitychange` + dynamic `prefers-reduced-motion` scroll behavior + `html.gate-lock`/`html.menu-open`.
- `src/audio/engine.ts` — Removed `syntheticBeat`, upgraded `AnalyserNode` `fftSize` `256 → 2048` with dynamic `20–140 Hz` bin mapping, replaced `setTimeout` step clock with `AudioContext.currentTime` lookahead scheduler (`25ms` interval / `120ms` ahead), reset `stepIndex` on 28s loop wrap, added `cancelScheduledValues` + `setValueAtTime` before ramps, suspended `AudioContext` after mute fade-out, added `visibilitychange` re-anchoring, split `subscribe()` vs. `subscribeProgress()`, cleaned node disconnects in `dispose()`.
- `src/styles/main.css` — Composited `#cur` (`translate3d`), `.mnb-icon b` (`translateY`), `.hm-detail` (`grid-template-rows: 0fr → 1fr`), `.hero-wordmark-layer` (`z-index: 0`) behind `#gl` (`z-index: 1`), mobile wordmark lift above crown (`top: 11%`), removed orphaned Hold rules & dead `--d1`/`--d2`/`--d3` tokens, deduplicated `.sec-label`, added `color-scheme: dark` + `html.gate-lock`/`html.menu-open`, wrapped desktop `:hover` rules inside `@media (hover: hover) and (pointer: fine)`.
- `src/visuals/saintStage.ts` — Changed renderer to `alpha: true` / transparent clear so `.hero-wordmark-layer` shows behind Saint (zero geometry/shader/light reconstruction), cleared fallback 2D canvas transparently, tracked/disposed owned textures, disposed old renderer on `webglcontextlost`, added `webglcontextrestored`, dynamic `prefers-reduced-motion` listener.
- `src/visuals/crossStage.ts` — Disposed `envScene` geometries/materials after `pmrem.fromScene()`, tracked/disposed `metalTex`/`roughTex`/`ringTex`, bound removable `webglcontextlost` & dynamic `prefers-reduced-motion` listeners, removed duplicate `window.resize`.
- `src/visuals/stageFilm.ts` — Tracked/disposed `wallTex`/`saintTex`, bound removable `webglcontextlost` & dynamic `prefers-reduced-motion` listeners, removed duplicate `window.resize`.
- `src/visuals/hallWireframe.ts` — Bound removable `pointerdown`/`pointermove`/`pointerup`/`pointercancel`/`webglcontextlost` & dynamic `prefers-reduced-motion` listeners, removed duplicate `window.resize`, cleared `areaMeshes` on disposal.

## Strictly Out-of-Scope Items Left Untouched
- Main-stage mask pipeline & `stage_face` texture (Phase 3)
- Cinder Hall orthographic projection, window count, courtyard wall, in-canvas labels, `.hm-item.active` hover order, `manualAreaOverride` (Phase 3)
- Gunmetal faceted Cross geometry & `#turn` / `THE MARK` split (Phase 4)
- Winged Saint 3D reconstruction, `"pray louder"` emission, wing bloom, Lineup dissolve (Phase 5)
- Prose Inter font overrides, ticket spray clipping/halftone/timezone, manifest PNGs, automated E2E suite (Phase 6)

## Skills & Agents Transparency
- **Skills read & applied:** `/git-workflow`, `/gravitas`, `/gravitas-security`, `/karpathy-guidelines`, `/gravitas-typescript`, `/review-animations`, `/browser-qa`, `/e2e-testing`.
- **Skill missing on disk:** `/permissioned-github` was not found in `C:\Users\sujal\.gemini\config\skills\`.
- **Agents:** Compact 8-file targeted edits were implemented and verified directly by the primary agent. (`e2e-runner` was excluded from the runtime subagent inventory.)

---

# Phase 2 — Motion, Cursor & Gate Fixes

## 1. Sticky Word-Reveal Engine (`FS-003`) — FIXED
- **Root Cause:** `updateRevealWords()` measured `el.getBoundingClientRect().top`, which remains pinned inside `position: sticky` parents (`#turnCrossText` froze at `12/22` words across 0%–100% of `#turn`).
- **Fix:** Added `STICKY_REVEAL_RANGES` mapping `#creedh` (`creed`, `0.0→0.78`), `#turnCrossText` (`turn`, `0.12→0.88`), and `#stageTitle` (`stage`, `0.0→0.62`) to parent `getSectionProgress()`. Non-sticky reveals retain viewport-relative logic.
- **Playwright Verified Evidence (Forward & Reverse):**
  - `#turnCrossText`: `f=0.25 → 4/22`, `f=0.50 → 11/22`, `f=0.75 → 18/22`, `f=1.00 → 22/22`, reverse `f=0.50 → 11/22`, reverse `f=0.00 → 0/22` (screenshot: `screenshots/p2-06-turn-mid.png`).
  - `#creedh`: `f=0.40 → 18/25`, `f=0.85 → 25/25`, reverse `f=0.00 → 0/25`.
  - `#stageTitle`: `f=0.00 → 0/18`, `f=0.35 → 10/18`, `f=0.75 → 18/18`, reverse `f=0.00 → 0/18`.

## 2. Stuck `"ENTER"` Cursor & GPU Transform Motion (`FS-005`, `FS-014`) — FIXED
- Added `clearCursorState()` invoked on `enterSite()`, `setMenuOpen()`, `mouseleave`, and `window.blur`.
- Migrated `#cur` positioning to `transform: translate3d(...)`, removing `left`/`top`/`width`/`padding` transitions and replacing idle `scale()` keyframes with compositor-only `opacity` pulse.
- Migrated `.mnb-icon b` from `top` to `transform: translateY(±3.5px) rotate(±45deg)`.
- Migrated `.hm-detail` from `max-height` to `display: grid; grid-template-rows: 0fr → 1fr` with inner wrapper div.
- **Verified:** After clicking `#gq` without moving mouse, `curBig === false` and `curText === ""` (`screenshots/p2-02-hero.png`).

## 3. Gate Transition Completion (`FS-018`) — FIXED
- Replaced hardcoded `setTimeout(680)` (which cut the `720ms` door slide `40ms` early) with a filtered `transitionend` listener checking `e.target === gateSound && e.propertyName === 'transform'`, an `820ms` safety fallback, instant close under `prefers-reduced-motion: reduce`, and a `gateFinalized` guard against duplicate calls.
- **Verified:** Gate dismisses cleanly (`gateHidden: true`, `gateDisp: "none"`, `htmlGateLock: false`, `bodyGateLock: false`).

---

# Phase 2 — Audio Engine & DOM Thrash Fixes

## 1. Removed `syntheticBeat` Leak (`FS-010`) — FIXED
- Removed `syntheticBeat` property and impulse injection completely from `FalseSaintAudioEngine`.
- When `!soundEnabled || !ctx || ctx.state !== 'running'`, `getBassLevel()` decays internal `bassEnergy` to `0` and returns `0` — zero artificial beat activity while muted or suspended.
- Removed the unrequested Hero Hold counter button that previously flashed `019` at rest.

## 2. Upgraded Analyser FFT Resolution (`FS-010`) — FIXED
- Increased `analyser.fftSize` from `256` (`187.5 Hz/bin` → `0–1,500 Hz`) to **`2048`** (`23.4375 Hz/bin` at `48 kHz`).
- Dynamically calculates `startBin` and `endBin` from `ctx.sampleRate / analyser.fftSize` to isolate true bass frequencies (`20 Hz – 140 Hz`).

## 3. Web Audio `currentTime` Lookahead Scheduler & Pause/Resume Safety (`FS-011`) — FIXED
- Replaced jittery `window.setTimeout(runStep, stepMs)` with a lookahead scheduler (`LOOKAHEAD_MS = 25`, `SCHEDULE_AHEAD_SEC = 0.12`) anchored to `AudioContext.currentTime`.
- Added `cancelScheduledValues(now)` + `setValueAtTime(currentValue, now)` before every gain ramp including `togglePlayPause()` resume.
- Reset `stepIndex = 0` on 28s loop wrap so audio stays phase-locked to the visual playhead.
- Suspended `AudioContext` `280ms` after mute fade-out (with cancellation guard if unmuted mid-fade) so drone oscillators stop burning CPU silently while muted.
- Added `visibilitychange` handler to re-anchor `nextNoteTime` cleanly when returning from background tabs.

## 4. Eliminated 60Hz `innerHTML` DOM Thrashing (`FS-009`) — FIXED
- Split `FalseSaintAudioEngine` notifications into:
  - `subscribe()` — fires **only** when `artist?.id`, `playing`, or `soundEnabled` changes.
  - `subscribeProgress()` — fires on playback progress ticks to repaint **only** the waveform `<canvas>`.
- Replaced `playLabel.innerHTML = ...` with targeted `textContent` updates on existing `<b>` and `<span>` nodes.
- **Playwright Verified Evidence (650ms active playback, ≈39 animation frames):**
  - `mutationsDuring650msPlayback`: **`0`** (previously ~600 `innerHTML` mutations/sec!)
  - `attrChangesDuring650msPlayback`: **`0`**
  - Transport cycle verified: Start (`Odile Varga`, `112 BPM`) → Pause (`Play`) → Resume (`Pause`) → Switch (`Ilse Brandt`) → Close (`closed: true`).

## Remaining Limitation
- Headless Chromium cannot confirm subjective audible timbre/loudness; manual listening pass is recommended on real speakers/headphones.

---

# Phase 2 — WebGL Lifecycle, Resource Disposal & Off-Screen Culling

## 1. Resource Disposal Corrections (`FS-012`)

| Module | Previously Leaked Resources | Phase 2 Fix |
|---|---|---|
| `src/visuals/saintStage.ts` | `tex`, `bumpTex`, old renderer on context loss, no `webglcontextrestored` | Added `ownedTextures` disposal, clean disposal on `webglcontextlost` before fallback init, added `webglcontextrestored` recovery, cleared refs in `dispose()`, dynamic `prefers-reduced-motion` listener cleanup. |
| `src/visuals/crossStage.ts` | `envScene` geometries/materials, `metalTex`, `roughTex`, `ringTex`, anonymous `webglcontextlost`, duplicate `window.resize` | Disposed `envScene` immediately after `pmrem.fromScene()`, tracked/disposed all 3 textures, bound removable `webglcontextlost` & `reducedMotion` listeners, removed duplicate `window.resize`. |
| `src/visuals/stageFilm.ts` | `wallTex`, `saintTex`, anonymous `webglcontextlost`, duplicate `window.resize` | Tracked/disposed both textures, bound removable `webglcontextlost` & `reducedMotion` listeners, removed duplicate `window.resize`. |
| `src/visuals/hallWireframe.ts` | Anonymous `window.pointermove`, `window.pointerup`, missing `pointercancel`, anonymous `webglcontextlost`, duplicate `window.resize` | Bound removable `pointerdown`/`pointermove`/`pointerup`/`pointercancel`/`webglcontextlost`/`reducedMotion` listeners, cleared `areaMeshes`, removed duplicate `window.resize`. |

## 2. Timer, Listener & Resize Lifecycle (`FS-013`)
- `mountCyclingBadge()` (×2) and `startCountdown()` (×1) now return timer IDs stored in `intervalIds` and cleared via `clearInterval()` on `pagehide`.
- Main `requestAnimationFrame` handle stored in `rafId` and cancelled on `pagehide`.
- `ResizeObserver` now resizes **only** the container it observes (`turn-bg → crossStage`, `stage-stick → stageFilm`, `hall-visual → hallWireframe`), eliminating redundant `saintStage.resize()` calls (Saint owns its own `window.resize`).
- Cursor `pointermove`, `mouseleave`, `blur`, `visibilitychange`, `window.resize` (`paintSprays`), `ResizeObserver`, and `IntersectionObserver` are all cleaned up on `pagehide`.

## 3. Off-Screen Rendering & Tab Visibility Control (`FS-013`)
- Added `IntersectionObserver` (`rootMargin: '200px 0px'`) tracking `#hero`/`#creed`/`#lineup`/`#nights2` (Saint), `#turn` (Cross), `#stage` (StageFilm), and `#hallScroll` (HallWireframe).
- Added `document.visibilitychange` handler halting the main `rAF` loop while the browser tab is hidden and resuming cleanly on return.
- When `#gl` alpha drops to `<= 0.01`, `saintStage.render()` skips drawing meshes and clears cleanly.

## Honesty Note on Memory Leak Verification
- Disposal and listener detachment paths were verified by source inspection, strict TypeScript check, and clean production build. Long-duration heap snapshot delta profiling (repeated mount/unmount cycles across SPA navigation) was **not** executed because this app is a single-page static document without client-side route teardowns.

---

# Phase 2 — Responsive Verification (8-Viewport Matrix)

All 8 required viewports were tested against the freshly rebuilt production bundle (`dist/`) served via `vite preview --port 4173 --strictPort` in Chromium via Playwright MCP.

| Viewport | Class | `scrollW` | Horizontal Overflow | `#gl` Canvas | Hold Button | Wordmark Layering & Collision Check |
|---|---|---|---|---|---|---|
| `1440×900` | Desktop | `1425` | No | `1440×900` | Removed | **PASS** — `"False"` and `"Saint"` cleanly behind `#gl` (`z-index: 0 < 1`); zero stuck cursor (`p2-02-hero.png`). |
| `1280×800` | Desktop | `1265` | No | `1280×800` | Removed | **PASS** — Clean scaling, zero collisions. |
| `1024×768` | Desktop | `1009` | No | `1024×768` | Removed | **PASS** — Clean scaling, zero collisions. |
| `820×1180` | Tablet | `805` | No | `820×1180` | Removed | **PASS** — Zero overflow or hero collisions. |
| `768×1024` | Tablet | `753` | No | `768×1024` | Removed | **PASS** — Previous `Tickets from €48` collision completely eliminated; crisp wordmark behind Saint (`p2-resp-768.png`). |
| `430×932` | Mobile | `415` | No | `430×932` | Removed | **PASS** — Wordmark framed above crown; zero collisions. |
| `390×844` | Mobile | `375` | No | `390×844` | Removed | **PASS** — Wordmark lifted above Saint crown (`top: 11%`); zero face overlap; zero bottom collision (`p2-resp-390-v2.png`). |
| `375×812` | Mobile | `360` | No | `375×812` | Removed | **PASS** — Previous `20px` collision on `20/21 Aug 2027` completely eliminated; wordmark crisp above crown (`p2-resp-375-v2.png`). |

## Observed Mobile Follow-Up (Minor P3, Not Expanded in Phase 2)
- At `375×812` (`p2-resp-375-v2.png`), the header `"Sound off"` text wraps onto two lines (`Sound / off`) — add `white-space: nowrap` in Phase 6 polish.
- Tablet container `max-width: 476px` right-gutter polish (`FS-025`) remains scheduled for Phase 3/6.
- Saint upper wing framing on desktop/mobile (`FS-004`) belongs to Phase 5.

## Screenshots Archived (`docs/phase-2/screenshots/`)
- `p2-01-gate.png` — Entry gate (zero white scrollbar gutter!)
- `p2-02-hero.png` — Desktop `1440×900` hero (zero Hold button, zero stuck `"ENTER"` pill)
- `p2-06-turn-mid.png` — `#turnCrossText` at `50%` (`11/22` lit words)
- `p2-resp-768.png` — Tablet `768×1024` hero (clean, zero collision)
- `p2-resp-390.png` / `p2-resp-390-v2.png` — Mobile before/after crown lift
- `p2-resp-375.png` / `p2-resp-375-v2.png` — Mobile `375×812` before/after crown lift

---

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

---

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

---

# Phase 2 — Final Handover

- **GitHub Repository:** https://github.com/RoxxSujal7/false-saint
- **Active Branch:** `main` (tracking `origin/main`)
- **Author:** `roxxsujal7 <sujalsah9@gmail.com>`
- **Baseline Commits:**
  - `a024fe8cb0122ecaa563ca63db06836d269a67c7` (`chore: add .gitignore and import baseline False Saint project`)
  - `97ca9b77ded9ac517f3fe1878cbd36cd90f6103c` (`docs(phase-1): add forensic audit reports and browser screenshots`)
- **Phase 2 Implementation Commits (all pushed & verified on `origin/main`):**
  - `868daab869e855ebc0e66ea37f33492f81045f1f` — `fix(motion): correct sticky reveal progress, cursor, and gate transition`
  - `f48b06b62963cc524b0b6580fe20034564bc883e` — `fix(responsive): remove unrequested hero control and fix mobile stacking`
  - `d80af5e32938c3fdc052fb65d07731f7cf0e3316` — `fix(audio): correct analyser state, lookahead scheduler, and DOM updates`
  - `83a9796d24aeb6c7b3006b3d4610f804500cfd90` — `fix(webgl): dispose scene resources and pause offscreen rendering`
  - `f8941be75f4b1c630cbf43d242fce693c90f8db1` — `fix(css): gate hover states, clean tokens, and lock gate scrollbar`
  - `4053b0a1eebb8d4a5e4d565b8f67d0621854921f` — `fix(responsive): position mobile hero wordmark above Saint crown`

## Phase 2 Verification Summary
- **TypeScript (`npx tsc --noEmit`):** PASS (0 errors)
- **Production Build (`npm run build`):** PASS (`2.57s`, 0 errors)
- **Browser Console:** `0` errors, `0` warnings
- **Network Requests:** `26/26` returned `200`/`304`, `0` failures
- **Fonts:** `8/8` loaded; relative `../assets/fonts/*.woff2` confirmed in `dist/assets/*.css`
- **8-Viewport Responsive Matrix:** `8/8` zero horizontal overflow, zero Hold button collisions, mobile wordmark legible above crown (`p2-resp-390-v2.png`, `p2-resp-375-v2.png`)
- **Audio & DOM Thrashing:** `0` DOM mutations over `650ms` active playback; `syntheticBeat` leak removed; `fftSize: 2048` (`20–140 Hz`); lookahead `ctx.currentTime` scheduler active
- **WebGL Lifecycle:** Full texture/`envScene`/listener/timer/rAF cleanup + `IntersectionObserver` culling + `visibilitychange` pause implemented
- **Issues Closed:** `14` `FIXED`, `1` `NOT REPRODUCED` (`FS-017`), `1` `PARTIALLY FIXED` (`FS-028`), `0` `BLOCKED`

## Outstanding Limitations & Phase 3 Dependencies
1. **Main-Stage Mask Pipeline (`FS-001` — Phase 3):** `hall_m6`, `hall_bm6`, `hall_fr6`, and `hall_mask` are still unused; clean un-occluded closed-eyes stone face projection needed.
2. **Cinder Hall Architecture (`FS-008`, `FS-025`, `FS-027` — Phase 3):** Switch to `OrthographicCamera`, 5 arched windows, white courtyard wall, rear chimney depth, in-canvas labels, `.hm-item:not(.active):hover` override fix, `manualAreaOverride` recovery.
3. **Gunmetal Cross & `#turn` / `THE MARK` Split (`FS-002`, `FS-019` — Phase 4):** Custom diamond-ridge `BufferGeometry`, `MeshPhysicalMaterial`, move orbiting ring into `THE MARK` card.
4. **Saint 3D Reconstruction (`FS-004` — Phase 5):** True side-profile/back-view geometry or multi-angle solution, `"pray louder"` emissive mask, horizontal wing streak, Lineup scanline dissolve, wing tip framing.
5. **Polish & E2E (`FS-015`, `FS-016`, `FS-022`, `FS-024`, `FS-026`, `FS-028` — Phase 6):** Prose Inter font overrides, unclipped spray ring, halftone visibility, countdown timezone check, missing `site.webmanifest` PNG icons, `375px` `"Sound off"` header `nowrap`, automated Playwright E2E regression suite.
6. **Runtime Unverified:** Audible Web Audio output, real-device mobile touch feel, and SPA heap snapshot delta test.
