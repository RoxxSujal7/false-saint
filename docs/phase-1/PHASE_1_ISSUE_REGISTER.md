# Phase 1 — Prioritized Issue Register (P0–P3)

Every finding follows the 11-field forensic contract and strict evidence tags: `VERIFIED`, `OBSERVED`, `INFERRED`, `UNVERIFIED`, `BLOCKED`.

---

## P0 — Critical Project / Rendering Failures

### FS-001 — Main-Stage Film Ignores All 4 Real Masks & Missing `stage_face` Texture (`VERIFIED`)
1. **Issue ID:** FS-001
2. **Component:** Main Stage (`StageFilm`)
3. **Source:** `src/visuals/stageFilm.ts:34–140`
4. **Repro:** Scroll to `#stage` (`~9800px` locally, `10758px` live).
5. **Expected:** Cracked-stone closed-eyes Saint (`stage_face`) projected cleanly **behind** hanging moving-head lights, cables, DJ silhouette, raised hands, and crisp white laser beams, with dark LED cabinet seams (`ref-06-stage.png`).
6. **Actual:** Semi-transparent red shader rectangle painted directly **on top of** lights, cables, DJ, and white beams, with a sharp horizontal cutoff artifact across the marble forehead (`local-08-stage.png`).
7. **Root Cause:** `hall_m6-2d3192.webp`, `hall_bm6-d95538.webp`, `hall_fr6-4d4f87.webp`, and `hall_mask-51fe19.webp` exist locally but are **unused**; shader instead draws a hardcoded `boxMin/boxMax` rectangle using `ph_wall3` (which contains a baked black top bar dragged down by UV zoom/clamp) and misses live texture `stage_face-085e9b.webp`.
8. **Severity:** **P0**
9. **Evidence:** `local-08-stage.png` vs `ref-06-stage.png`; live HTTP request list (`stage_face-085e9b.webp`, `stage_cross-b5ca59.webp`, `hall_m6`, `hall_bm6`, `hall_fr6`); asset audit showing 4 unused mask files.
10. **Proposed Direction:** Composite behind `hall_m6` / `hall_fr6` with `hall_bm6` additive beam pass, author/obtain clean un-occluded projection media, add crisp physical LED cabinet grid seams, and match live `#stage` `100vh` geometry.
11. **Verification:** Hanging lights, cables, DJ silhouette, raised hands, and white beams show 100% un-tinted clarity above the animated red film with zero horizontal forehead seam.

### FS-002 — Wrong 3D Cross in Wrong Section + Checkerboard UV Seam + Self-Intersecting Bevels (`VERIFIED`)
1. **Issue ID:** FS-002
2. **Component:** Turn Cross & The Mark Cross (`CrossStage`)
3. **Source:** `src/visuals/crossStage.ts:90–196`, `index.html:165, 198`, `src/styles/main.css:1234–1240`
4. **Repro:** Scroll to `#turn` (`5600px`) and `#spread` (`7300px`).
5. **Expected:** `#turn` renders a horizontal Saint→Cross glitch morph of dark gunmetal/chrome steel (no orbiting ring); `THE MARK` card in `#spread` renders a `400×500` animated 3D gunmetal cross with wispy red smoke and orbiting translucent `"FALSE SAINT"` ring (`ref-05-turn.png`, `ref-12-spread.png`).
6. **Actual:** `#turn` renders a bright red plastic-looking 16-point straight-line extrusion with visible **red-to-black checkerboard seams** across the front face, an abrupt 68% bottom black cutoff, and an opaque red cylinder text ring. `THE MARK` card is a static `<img>` (`local-06-turn.png`, `local-07-spread.png`).
7. **Root Cause:** (a) Non-seamless diagonal gradient `metalTex` with `RepeatWrapping` mapped onto world-unit `ExtrudeGeometry` UVs; (b) `bevelSize` (`0.095`) exceeds half-waist width (`1.6 * 0.036 = 0.0576`), self-intersecting; (c) flat slab lacks faceted diamond center ridge; (d) cross ring misplaced from `#spread` into `#turn`.
8. **Severity:** **P0**
9. **Evidence:** `local-06-turn.png`, `local-07-spread.png` vs `ref-05-turn.png`, `ref-08-turn-full.png`, `ref-12-spread.png`; `crossStage.ts:98–149`.
10. **Proposed Direction:** Build custom faceted diamond-ridge `BufferGeometry` from the ~110-point `CROSS_PATH`, apply brushed gunmetal `MeshPhysicalMaterial` (`anisotropy`, clean UVs, zero checkerboard), restore orbiting translucent ring inside a dedicated `THE MARK` canvas, and rebuild `#turn` Saint→Cross transition.
11. **Verification:** Zero UV seams; true silver/gunmetal specular ridge with crimson side bounce; animated `THE MARK` canvas with orbiting ring and smoke; clean `#turn` transition.

### FS-003 — `#turnCrossText` Word Reveal Frozen at `12/22` Across Entire `#turn` Scroll (`VERIFIED`)
1. **Issue ID:** FS-003
2. **Component:** Typography Reveal (`updateRevealWords`)
3. **Source:** `src/main.ts:69–91`
4. **Repro:** Scroll from `y=5115` (`0%`) to `y=6195` (`100%`) of `#turn`.
5. **Expected:** Words illuminate smoothly from `0/22` (`#4a2a2e`) to `22/22` (`#fff`) synced to `#turn` scroll (`ref-11-turn-early.png` → `ref-05-turn.png` → `ref-08-turn-full.png`).
6. **Actual:** Frozen at **`12/22`** lit words at fractions `0, 0.25, 0.5, 0.75, 1.0`.
7. **Root Cause:** `updateRevealWords()` reads `el.getBoundingClientRect().top` which stays pinned at `620px` inside `position: sticky` `.turn-stick`. Same architectural flaw affects sticky `#creedh` / `#stageTitle`.
8. **Severity:** **P0**
9. **Evidence:** Automated Playwright evaluation across all 5 scroll fractions (`rTop: 620, lit: 12, total: 22` every step).
10. **Proposed Direction:** Drive sticky-container word reveals from parent wrapper `sectionProgress(wrapperEl)` instead of child `getBoundingClientRect().top`.
11. **Verification:** `lit` progresses monotonically `0 → ~5 → ~11 → ~17 → 22` across `frac 0.0 → 1.0` of `#turn`.

### FS-004 — Winged Saint 2D Relief Cannot Reproduce Side Profile, Back View, or Hero Bloom (`VERIFIED`)
1. **Issue ID:** FS-004
2. **Component:** Winged Saint (`SaintStage`)
3. **Source:** `src/visuals/saintStage.ts:216–329, 357–436`
4. **Repro:** Compare Hero (`y=0`), Creed (`y=1700`), Lineup (`y=2750`), Timetable (`y=4080`).
5. **Expected:** True 90° side profile in Creed (`ref-04-creed.png`), rear/top wings in Timetable (`ref-10-timetable.png`), horizontal scanline dissolve in Lineup (`ref-09-lineup.png`), hot-white glowing `"pray louder"`, horizontal wing bloom streak, full unclipped left wing (`ref-02-hero.png`).
6. **Actual:** Front-only displaced plane capped at `-19.5°`, un-stitched flat back plane (`z = -0.14`), double-lit red-crushed `"pray louder"`, clipped left wing tip, bright face bleeding behind Lineup rows.
7. **Root Cause:** Single raster photo (`st_front-405d16.webp`) containing baked directional lighting & pitch-black shadow projected onto `PlaneGeometry(112, 136)`.
8. **Severity:** **P0**
9. **Evidence:** `local-02-hero.png`, `local-03-creed.png`, `local-04-lineup.png` vs `ref-02-hero.png`, `ref-04-creed.png`, `ref-09-lineup.png`, `ref-10-timetable.png`.
10. **Proposed Direction:** True sculpted 3D bust geometry (or multi-angle turntable) with separated clean albedo + emissive `"pray louder"` mask + horizontal streak shader + camera pullback + Lineup horizontal scanline dissolve.
11. **Verification:** Unclipped wings at `1440×900`, hot-white `"pray louder"`, horizontal bloom streak, genuine profile rotation in Creed, clean `#000` behind Lineup text.

---

## P1 — Major Visual / Functional Failures

### FS-005 — Stuck `"ENTER"` Custom Cursor Pill Across Entire Page (`VERIFIED`)
1. **Issue ID:** FS-005 | **Component:** Custom Cursor (`#cur`) | **Source:** `src/main.ts:524–557`
2. **Repro:** Click `#gq` ("Enter in silence") without moving mouse afterward; scroll through page.
3. **Expected:** Cursor resets immediately to `10×10px` square on gate dismissal.
4. **Actual:** Red `"ENTER"` pill stays frozen across every section (`local-02`–`local-11`).
5. **Root Cause:** `#cur` only clears `.big`/`textContent` inside `pointermove`; dismissing `#gate` sets `display: none` under pointer with zero reset hook.
6. **Severity:** **P1** | **Evidence:** Visible in `local-02-hero.png` through `local-11-faq-foot.png`.
7. **Direction:** Clear `.big` / `textContent` and `dataset.gh` on `enterSite()` / `menu` toggle / `blur`; animate via `transform: translate3d()`.
8. **Verification:** Clicking `#gq` resets cursor to `10×10px` square immediately.

### FS-006 — Hero Text Collisions at `768×1024` & `375×812` + Unrequested Hold Button (`VERIFIED`)
1. **Issue ID:** FS-006 | **Component:** Hero Layout | **Source:** `index.html:102–107`, `src/styles/main.css:747–778, 2059–2061, 2240–2248`
2. **Repro:** Open local app at `768×1024` and `375×812`.
3. **Expected:** Zero overlapping controls; live hero has no `"Hold to raise the light"` button (`ref-02-hero.png`).
4. **Actual:** At `768×1024`, `"019 Hold to raise the light"` directly overlaps `"Tickets from €48"`. At `375×812`, `holdRect.bottom (656)` overlaps `.hero-bottom.top (636)` by `20px`.
5. **Root Cause:** Fixed `bottom: 26px` / `bottom: 156px` positioning ignores `.hero-bottom` wrapping height at `768px` and `<= 380px`.
6. **Severity:** **P1** | **Evidence:** `local-resp-768-hero.png`, `local-resp-375-hero.png`, Playwright bounding-rect logs.
7. **Direction:** Remove unrequested Hold button to match live reference, or place it in normal flex flow above `.hero-bottom` with guaranteed vertical gap.
8. **Verification:** Zero bounding-box overlap across all 8 viewports (`1440×900` → `375×812`).

### FS-007 — Mobile Hero Wordmark Traps Above Saint's Face (`VERIFIED`)
1. **Issue ID:** FS-007 | **Component:** Hero Stacking Context | **Source:** `src/styles/main.css:300–316, 727–745, 2049–2058`
2. **Repro:** Load hero at `390×844` or `375×812`.
3. **Expected:** `"False Saint"` wordmark sits **behind** the Saint's wings (`ref-02-hero.png`).
4. **Actual:** Giant white stacked `"False / Saint"` renders directly **over** the Saint's eyes and nose.
5. **Root Cause:** `<main>` has `z-index: 2`, creating a stacking context above `#gl` (`z-index: 0`). Child `.hero-wordmark { z-index: -2 }` cannot paint behind `#gl`.
6. **Severity:** **P1** | **Evidence:** `local-resp-390-hero.png`, `local-resp-375-hero.png`.
7. **Direction:** Move `.hero-wordmark` outside `<main>` (behind `#gl` at `z-index: -1`) or remove `z-index` from `<main>` and assign stacking on individual sections.
8. **Verification:** Saint wings and head visually occlude the wordmark at desktop, tablet, and mobile.

### FS-008 — Cinder Hall Projection, Geometry, Labels, Hover Override & Scroll Kill (`VERIFIED`)
1. **Issue ID:** FS-008 | **Component:** Cinder Hall (`HallWireframe`) | **Source:** `src/visuals/hallWireframe.ts`, `src/main.ts:436–472, 510`, `src/styles/main.css:1511–1516, 1951–1963`
2. **Repro:** Scroll to `#hall`, hover `1884`, click any area button then keep scrolling.
3. **Expected:** True orthographic isometric wireframe, 5 windows, white courtyard wall, clean rear chimney, in-canvas `NAVE`/`CRYPT`/`COURTYARD` labels, `1884` stays red `#de122c`, scroll keeps advancing milestones (`ref-07-hall.png`).
4. **Actual:** Perspective camera distortion, 6 windows, missing courtyard wall, transparent chimney overlapping ridge, detached pill buttons, hovering active `1884` turns it white (`:hover` overrides `.active`), clicking once sets `manualAreaOverride = true` permanently killing scroll sync, tablet collapses sticky layout (`min-height: 0px`).
5. **Severity:** **P1** | **Evidence:** `local-09-hall.png` vs `ref-07-hall.png`; `hallWireframe.ts:62, 169`; `main.ts:458, 466, 510`; `main.css:1511–1516`.
6. **Direction:** Switch to `OrthographicCamera`, refine architectural CAD geometry (5 arches, courtyard wall, threshold step, gable cross, rear chimney), move labels into canvas projection, scope `:not(.active):hover`, allow scroll to resume on section re-entry/threshold, handle `pointercancel`.
7. **Verification:** Parallel isometric lines match `ref-07-hall.png`; `1884` stays `#de122c` on hover; scroll sync recovers cleanly.

### FS-009 — ~60Hz `innerHTML` DOM Thrashing During Audio Playback (`VERIFIED`)
1. **Issue ID:** FS-009 | **Component:** Lineup / Audio Sync | **Source:** `src/main.ts:408–418`, `src/audio/engine.ts:280–289`
2. **Repro:** Click any artist row to start preview playback.
3. **Expected:** Only update button DOM when `artistId` or `playing` toggles; only redraw waveform progress bar per frame.
4. **Actual:** `audio.subscribe()` fires every `rAF`, rewriting `playLabel.innerHTML` for all 10 artist buttons (~600 DOM mutations/sec).
5. **Severity:** **P1** | **Evidence:** Direct code inspection (`main.ts:396–434`, `engine.ts:286`).
6. **Direction:** Split state subscription (`onTrackChange`) from lightweight progress tick (`onProgress`).
7. **Verification:** Zero `innerHTML` writes per frame during continuous playback in DevTools Performance panel.

---

## P2 — Significant Fidelity, Performance & Lifecycle Issues

| ID | Tag | Component & Location | Issue Summary | Direction |
|---|---|---|---|---|
| **FS-010** | `VERIFIED` | `audio/engine.ts:255–263, 297` | `getBassLevel()` mixes fake `syntheticBeat` impulse even when sound is off/suspended (`019` counter leak); `fftSize: 256` sums `0–1500Hz` as "bass". | Remove `syntheticBeat` leak; increase `fftSize` to `1024/2048` and isolate `< 140Hz`. |
| **FS-011** | `VERIFIED` | `audio/engine.ts:187–189, 276, 283–285` | `setTimeout` step clock jitters; `togglePlayPause()` omits `cancelScheduledValues()`; 28s wrap doesn't reset `stepIndex`; drone oscillators run silently when muted. | Use `ctx.currentTime` lookahead scheduler; cancel scheduled values; suspend context when muted. |
| **FS-012** | `VERIFIED` | `saintStage.ts`, `crossStage.ts`, `stageFilm.ts`, `hallWireframe.ts` | GPU texture leaks on `dispose()` (`tex`, `bumpTex`, `metalTex`, `roughTex`, `ringTex`, `wallTex`, `saintTex`, `envScene`), anonymous listener leaks (`pointermove`, `pointerup`, `webglcontextlost`). | Track and dispose every texture/envScene mesh and bind removable listener references. |
| **FS-013** | `VERIFIED` | `main.ts:33, 277, 319–335, 498–522` | Uncleaned `setInterval` timers (3), uncancelled main `rAF` ID, duplicate `ResizeObserver` + `window.resize`, all 4 WebGL scenes render every frame even when off-screen. | Clear timers/rAF on `pagehide`; unify resizing; gate off-screen renders with `IntersectionObserver`. |
| **FS-014** | `VERIFIED` | `main.css:248–260, 565–572, 1517–1525` | Off-GPU animations: `#cur` animates `width/height/padding/left/top`; `.mnb-icon b` animates `top`; `.hm-detail` animates `max-height`. | Migrate to `transform` / `grid-template-rows: 0fr→1fr`. |
| **FS-015** | `VERIFIED` | `main.css` (global) | Monospace font `'M'` bleeds into prose body copy (`.turn-cap`, `.hm-detail p`, `.pass-desc`, `.faq-a p`, `.fc p`) instead of Inter `'I'` (`ref-05`, `ref-07`, `ref-13`). | Set `font-family: 'I', sans-serif` explicitly on prose blocks. |
| **FS-016** | `VERIFIED` | `main.css:1546, 1581–1588`, `main.ts:267` | `.pass { overflow: hidden }` clips spray ring; `.halftone-num` faint (`opacity: 0.14`); countdown ~5h28m off from live timezone; `site.webmanifest` references 3 missing PNG icons. | Allow spray overflow, boost halftone contrast, confirm target timezone (`UTC` vs `CET`), generate/remove missing manifest PNGs. |
| **FS-017** | `VERIFIED` | `main.css:9–51` | `@font-face` uses absolute `/assets/fonts/...` conflicting with Vite `base: './'`. | Use relative `url('/assets/fonts/...')` → `url('./assets/fonts/...')` or import from `src/assets`. |
| **FS-018** | `VERIFIED` | `main.css:407`, `main.ts:346–350` | Gate `setTimeout(680ms)` hides `#gate` 40ms before `.gate-half` `720ms` transform completes. | Use `transitionend` with `760ms` safety fallback. |
| **FS-019** | `VERIFIED` | `crossStage.ts:171`, `index.html:165` | `ringTex` drawn before `document.fonts.ready`; `data-cur="Turn"` promises drag interaction that doesn't exist. | Await `document.fonts.ready` before baking canvas text; implement drag-to-turn or remove label. |
| **FS-020** | `VERIFIED` | `main.ts:292`, `main.css` | `scrollIntoView({ behavior: 'smooth' })` ignores `prefers-reduced-motion`; most `:hover` rules ungated for touch; cached `reducedMotion` ignores live OS changes. | Respect reduced-motion media query dynamically; wrap `:hover` rules in `@media (hover: hover) and (pointer: fine)`. |

---

## P3 — Minor Refinements

| ID | Tag | Component & Location | Issue Summary | Direction |
|---|---|---|---|---|
| **FS-021** | `VERIFIED` | `main.css:70–73, 182–207, 890–899` | Dead tokens `--d1`/`--d2`/`--d3`; duplicate `.sec-label` definition. | Clean dead tokens and deduplicate `.sec-label`. |
| **FS-022** | `OBSERVED` | `index.html:139, 344–395` | `"Ten artists, two nights"` wraps onto 2 lines; FAQ `+` icon on right w/ dividers (live: left, borderless); Footer credit/copy differences & normal flow vs. fixed curtain. | Align copy/layout details to live reference (`ref-09`, `ref-14`, `ref-15`). |
| **FS-023** | `VERIFIED` | `main.css:93–103` | White vertical scrollbar gutter visible during `body.gate-lock` (`local-01-gate.png`). | Lock `html` overflow when `gate-lock` is active (or use dark `scrollbar-color`). |
| **FS-024** | `VERIFIED` | `main.ts:138–186, 384–391` | Timetable tab swap and menu preview image `src` swap pop abruptly without crossfade. | Add brief `160ms` opacity fade / double-buffered preview `<img>`. |
| **FS-025** | `VERIFIED` | `main.css:1951–1963` | Tablet `768–820px` containers capped at `476px` left-aligned, leaving ~300px empty right gutter. | Expand container max-width responsively on tablet breakpoints. |
| **FS-026** | `VERIFIED` | `main.ts:182` | Friday/Saturday spray oval wraps `LIVE` label inside the oval and clips `04:00` edge slightly. | Position `.slot-spray` around time + artist name only, leaving `LIVE` outside (`ref-10-timetable.png`). |
| **FS-027** | `VERIFIED` | `hallWireframe.ts:44–53` | Missing `pointercancel` listener and orbit angle clamping. | Add `pointercancel` handler + soft pitch/yaw bounds. |
| **FS-028** | `UNVERIFIED` | Repo root | No Git repository initialized; no test runner / linter / CI configured. | Initialize Git baseline & add Playwright visual regression smoke suite in Phase 2+. |
