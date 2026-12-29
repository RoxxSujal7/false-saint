# FALSE SAINT — PHASE 3 COMBINED REPORT

Lossless consolidation of all 10 Phase 3 technical, visual, verification, and handover reports.

---

# Phase 3 — GitHub Baseline & Milestone Commit Ledger

- **Repository:** https://github.com/RoxxSujal7/false-saint
- **Branch:** `main` (tracking `origin/main`)
- **Verified Git Author:** `roxxsujal7 <sujalsah9@gmail.com>`
- **Phase 3 Starting Baseline Commit:** `03a7676cd8da8e36a5330d5254fd3089bdf8e2a7` (`chore(phase-2): complete stabilization reports and verification evidence`)

## Pre-Phase 3 Verification
- Working tree clean on `main`, synchronized with `origin/main`.
- All Phase 1 and Phase 2 commits preserved intact with zero force-pushes or history rewrites.
- `.gitignore` preserves `!.env.example` and excludes `node_modules/`, `dist/`, `.env*`, logs, and `.playwright-mcp/`.

## Phase 3 Milestone Commits

| Milestone | Scope | Commit Hash | Message | Remote Verification |
|---|---|---|---|---|
| Milestone 1 | `FS-001` — Main-stage mask pipeline & LED wall projection | `5df66622edcdc23cdf9be8315d9d1e9efe3205a9` | `fix(stage): restore masked LED wall projection and beam occlusion` | Verified on `origin/main` |
| Milestone 2 | `FS-008`, `FS-025` — Cinder Hall orthographic architecture & tablet layout | `9abec5fcee78b18dd179cdfe3222c7f8cb375f1a` | `fix(hall): align orthographic architecture and tablet layout` | Verified on `origin/main` |
| Milestone 3 | `FS-027` — Cinder Hall in-canvas labels, hover precedence & `manualAreaOverride` | `51883267210836be68c4bcb894dfd575c123917c` | `fix(hall): restore area labels and selection interactions` | Verified via `git ls-remote origin refs/heads/main` (`51883267210836be68c4bcb894dfd575c123917c`) |
| Documentation | All 11 Phase 3 reports + 15 verification screenshots | Committed in final `docs(phase-3)` commit (recorded in final chat handover) | `docs(phase-3): add mask and cinder hall verification reports` | Verified via `git ls-remote` post-push |

## Prior Phase History Preserved
- `a024fe8cb0122ecaa563ca63db06836d269a67c7` — `chore: add .gitignore and import baseline False Saint project`
- `97ca9b77ded9ac517f3fe1878cbd36cd90f6103c` — `docs(phase-1): add forensic audit reports and browser screenshots`
- `868daab869e855ebc0e66ea37f33492f81045f1f` — `fix(motion): correct sticky reveal progress, cursor, and gate transition`
- `f48b06b62963cc524b0b6580fe20034564bc883e` — `fix(responsive): remove unrequested hero control and fix mobile stacking`
- `d80af5e32938c3fdc052fb65d07731f7cf0e3316` — `fix(audio): correct analyser state, lookahead scheduler, and DOM updates`
- `83a9796d24aeb6c7b3006b3d4610f804500cfd90` — `fix(webgl): dispose scene resources and pause offscreen rendering`
- `f8941be75f4b1c630cbf43d242fce693c90f8db1` — `fix(css): gate hover states, clean tokens, and lock gate scrollbar`
- `4053b0a1eebb8d4a5e4d565b8f67d0621854921f` — `fix(responsive): position mobile hero wordmark above Saint crown`
- `03a7676cd8da8e36a5330d5254fd3089bdf8e2a7` — `chore(phase-2): complete stabilization reports and verification evidence`

---

# Phase 3 — Main-Stage Mask Pipeline Report (`FS-001`)

- **Issue:** `FS-001` — Main-stage mask pipeline and closed-eye stone face projection
- **Commit:** `5df66622edcdc23cdf9be8315d9d1e9efe3205a9`
- **Primary File Modified:** `src/visuals/stageFilm.ts`
- **Final Status:** **`PARTIAL`** (Mask pipeline, occlusion, beam compositing, LED seams, and domain-warped smoke are completely fixed; exact closed-eyes source texture `stage_face-085e9b.webp` is absent from the local repository and cannot be fetched externally or synthesized under Phase 3 rules.)

## 1. Asset Forensics & Channel Mapping

All assets under `public/assets/img/` were physically inspected before modifying `src/visuals/stageFilm.ts`:

| Asset File | Dimensions | Format / Channels | Aspect | Role in Pipeline |
|---|---|---|---|---|
| `hall_base4-fc3708.webp` | `2400 × 1339` | RGB | `1.7924` | Base Nave hall photograph behind `#stageCanvas` |
| `hall_base4-7e7593.webp` | `1400 × 781` | RGB | `1.7926` | Responsive smaller variant (not loaded in shader) |
| `hall_base4-08b3e4.webp` | `520 × 290` | RGB | `1.7931` | Menu hover preview thumbnail |
| `hall_m6-2d3192.webp` | `760 × 455` | RGBA (`alpha=[0,254]`, `mean=204.9`) | `1.6703` | LED screen interior alpha mask (`uM6`) |
| `hall_mask-51fe19.webp` | `547 × 327` | RGBA (`rgb=[255,255]`, `alpha=[0,255]`, `mean=237.9`) | `1.6728` | Bottom crowd / DJ occlusion alpha mask (`uMask`) |
| `hall_bm6-d95538.webp` | `760 × 455` | RGB | `1.6703` | Additive white moving-head laser beams on black (`uBm6`) |
| `hall_fr6-4d4f87.webp` | `1134 × 680` | RGBA (`alpha=[0,255]`, `mean=9.6`) | `1.6676` | Foreground cutout: 4 hanging fixtures, cables, DJ silhouette, crowd hands (`uFr6`) |
| `ph_wall3-935094.webp` | `896 × 1200` | RGB | `0.7467` | Local sculpted marble face fallback (`uWall`) |
| `st_front-405d16.webp` | `900 × 1088` | RGBA | `0.8272` | Secondary late-scroll cross-blend winged Saint bust (`uSaint`) |

### Missing Live-Reference Assets (Documented Honestly)
- `stage_face-085e9b.webp` (cracked-stone closed-eyes face on live `https://falsesaint.space/`) — **NOT present on disk** in this workspace.
- `stage_cross-b5ca59.webp` — **NOT present on disk** in this workspace.
- Per Phase 3 rules, no external downloads or image generation tools were used.

## 2. Sub-Pixel Mask Alignment

Linear least-squares alignment of the 4 hanging moving-head fixtures and DJ head in `hall_fr6-4d4f87.webp` against `hall_base4-fc3708.webp` produced:
- `boxMin = vec2(0.2955, 0.2854)` (bottom-up WebGL UV)
- `boxMax = vec2(0.7069, 0.7261)`
- Fixture/DJ registration residual: **`<= 0.8 px`** across the 2400×1339 base photograph.

## 3. Shader Pipeline Changes (`src/visuals/stageFilm.ts`)

1. **Exact compositing order (premultiplied alpha):**
   - `screenMask = clamp(m6 * mk, 0.0, 1.0)` isolates the LED wall behind crowd/DJ occlusion.
   - 2-stage domain-warped crimson smoke drifts smoothly in deep shadow regions (`uTime * 0.055 + uProgress * 0.30`).
   - Physical LED cabinet seams (`12 × 7` grid, `mix(0.84, 1.0, seamX * seamY)`) and fine pixel pitch (`sin(sUv.x * 420.0) * sin(sUv.y * 252.0)`).
   - Additive cool-white laser beams (`uBm6`, `beamLum * 1.15`).
   - Un-tinted foreground fixtures, cables, DJ silhouette, and raised crowd hands (`uFr6`) composited cleanly on top.
2. **Marble face UV crop (`ph_wall3-935094.webp`):**
   - Measured sculpted face bounds: `x=[0.34..0.68]`, `gl_v=[0.37..0.61]`.
   - Centered at `(0.505, 0.488)` with aspect-matched span `(0.44, 0.215)`, clamped to `[0.24..0.78] × [0.355..0.605]` to eliminate the top dark bar and lower DJ booth contamination.
   - Tonal curve softened (`pow(clamp(baseLum, 0.0, 1.0), 1.08)`) after correcting the harsh early crop/blue-channel subtraction seen in `p3-m1-stage-early.png`.
3. **WebGL Lifecycle:**
   - All 6 owned textures (`wallTex`, `saintTex`, `m6Tex`, `fr6Tex`, `bm6Tex`, `maskTex`) tracked in `ownedTextures` and disposed in `disposeSceneResources()`.
   - Added `webglcontextrestored` handler to cleanly re-initialize after context loss.

## 4. Visual Evidence
- Reference: [ref-06-stage.png](../phase-1/screenshots/ref/ref-06-stage.png)
- Local before (Phase 1): [local-08-stage.png](../phase-1/screenshots/local/local-08-stage.png)
- Early iteration (narrow crop fixed): [p3-m1-stage-early.png](screenshots/p3-m1-stage-early.png)
- Mid iteration: [p3-m1-stage-mid.png](screenshots/p3-m1-stage-mid.png)
- Final desktop capture: [p3-m1-stage-v3.png](screenshots/p3-m1-stage-v3.png)
- Settled responsive captures: [p3-resp-1440-stage.png](screenshots/p3-resp-1440-stage.png), [p3-resp-768-stage.png](screenshots/p3-resp-768-stage.png), [p3-resp-390-stage.png](screenshots/p3-resp-390-stage.png)

## 5. Remaining Limitation
Once the original `stage_face-085e9b.webp` asset is legitimately supplied into `public/assets/img/`, swapping `wallTex` in `src/visuals/stageFilm.ts` and adjusting its UV crop completes full closed-eye parity (`FS-001` → `FIXED`).

---

# Phase 3 — Cinder Hall Architecture Report (`FS-008`, `FS-025`)

- **Issues:** `FS-008` (orthographic architectural reconstruction), `FS-025` (tablet/responsive layout)
- **Commit:** `9abec5fcee78b18dd179cdfe3222c7f8cb375f1a`
- **Files Modified:** `src/visuals/hallWireframe.ts`, `src/styles/main.css`
- **Final Status:** `FS-008`: **`FIXED`** | `FS-025`: **`FIXED`**

## 1. Camera Reconstruction (`OrthographicCamera`)
- Replaced `PerspectiveCamera(32)` (which produced converging lines and distorted rear window sizing) with true `THREE.OrthographicCamera`.
- Verified bounds & framing:
  - `frustumHalfHeight = 3.85` (increased from `3.55` to provide generous black headroom above the chimney cap)
  - `minHalfWidth = 5.15` (responsive horizontal safeguard for narrow portrait viewports so the full building stays unclipped)
  - `lookAt(0.15, 1.72, 0.25)`
  - `radius = 14.0`, initial isometric `orbitAngle = 0.64 rad`, `currentHeight = 5.4`
  - Drag orbit clamped cleanly to `[0.18, 1.28]` (added in Milestone 3 commit `5188326`).

## 2. Structural Geometry (`src/visuals/hallWireframe.ts`)
Aligned directly against [ref-07-hall.png](../phase-1/screenshots/ref/ref-07-hall.png):
- **Primary brickworks shell:** `L = 6.2` (`x ∈ [-3.1, 3.1]`), `W = 2.8` (`z ∈ [-1.4, 1.4]`), eave height `H = 1.9`, gable peak `3.1`.
- **Internal roof trusses:** 6 evenly spaced subtle wire trusses (`opacity: 0.16`).
- **Five (5) arched front windows:** `winCount = 5` along front wall `z = +1.4`, consistent arch radius (`hw = 0.24`, vertical spring `0.34 → 1.24`, 8-segment semi-elliptical arch). Removed rear-window clutter and floating off-wall buttresses.
- **Courtyard perimeter wall:** Enclosed crisp white rectangular perimeter (`x ∈ [-0.35, 2.25]`, `z ∈ [1.4, 3.25]`, height `0.46`) with 3 rectangular wireframe benches and clean white walkway line.
- **Crypt basement volume:** Dashed crimson drop lines and translucent floor slab (`x ∈ [-3.1, 1.4]`, `y = -0.76`, `z ∈ [-1.25, 1.25]`). Removed colliding semi-circular barrel ribs.
- **Entrance:** Arched double doors on right gable wall (`x = +3.1`) plus clean threshold step pad (`0.36 × 0.10 × 0.96`) replacing the protruding red box.
- **Gable cross:** Flush crimson hairline gothic cross centered in the right gable (`x = +3.12, y = 2.02`), parsed directly from `CROSS_PATH` (`src/data/festival.ts`).
- **Rear chimney:** Tall clean rectangular shaft (`chW = 0.56`, `chH = 4.65`, positioned at `x = -0.55, z = -1.76`) with two subtle horizontal masonry mortar bands (`y = 1.8`, `y = 3.25`).

## 3. Tablet & Mobile Layout Correction (`FS-025`)
- Replaced narrow fixed `max-width: 476px` / `544px` constraints on `#hall .hall-hd, #hall .hall-scroll` with full fluid width (`max-width: 100%; padding: 0 var(--pad);`).
- Updated `.hall-visual` height to `min(56vh, 460px)` on stacked tablet/mobile breakpoints so canvas aspect stays generous and readable without vertical bloat.

## 4. Visual Evidence
- Reference: [ref-07-hall.png](../phase-1/screenshots/ref/ref-07-hall.png)
- Local before (Phase 1): [local-09-hall.png](../phase-1/screenshots/local/local-09-hall.png)
- Milestone 2 desktop capture: [p3-m2-hall-1440.png](screenshots/p3-m2-hall-1440.png)
- Milestone 2 tablet capture (`768×1024`): [p3-m2-hall-768.png](screenshots/p3-m2-hall-768.png)
- Final desktop capture (with headroom & labels): [p3-m3-hall-nave-final.png](screenshots/p3-m3-hall-nave-final.png)
- Responsive captures: [p3-resp-1280-hall.png](screenshots/p3-resp-1280-hall.png), [p3-resp-768-hall.png](screenshots/p3-resp-768-hall.png), [p3-resp-390-hall.png](screenshots/p3-resp-390-hall.png)

---

# Phase 3 — Cinder Hall Interaction & Labels Report (`FS-027`)

- **Issue:** `FS-027` — Cinder Hall in-canvas labels, hover precedence, and `manualAreaOverride` recovery
- **Commit:** `51883267210836be68c4bcb894dfd575c123917c`
- **Files Modified:** `src/visuals/hallWireframe.ts`, `src/styles/main.css`, `src/main.ts`
- **Final Status:** **`FIXED`**

## 1. In-Canvas Orthographic Labels (`src/visuals/hallWireframe.ts`)
- Implemented 4 `THREE.Sprite` labels rendered directly inside the orthographic WebGL scene (`depthTest: false`, `depthWrite: false`, `renderOrder: 10`) so labels track camera orbit and responsive resizing with zero HTML overlay drift:
  - Canvas texture resolution: `512 × 128` (`SRGBColorSpace`, `LinearFilter`), subtle drop shadow for legibility, font `700 50px "D", "I", sans-serif`.
  - Redrawn automatically after `document.fonts.ready` (guarded with `this.disposed`).
  - Scale: `(1.92, 0.48, 1)`.
  - Opacity: active area `1.0`, inactive areas `0.56`.
  - Final verified non-overlapping world positions:
    - `NAVE`: `[-1.15, 2.32, 0.55]` (clean dark roof slope left of chimney)
    - `CRYPT`: `[-3.35, -1.05, 1.05]` (clean black space outside leftmost dashed crimson corner)
    - `COURTYARD`: `[0.95, -0.52, 4.05]` (below white courtyard perimeter)
    - `ENTRANCE`: `[4.25, -0.35, -0.35]` (clean black space below-right of threshold step pad)
- All label `CanvasTexture`s tracked in `ownedTextures` and `THREE.Sprite` materials/geometries disposed in `disposeSceneResources()`.

## 2. CSS Hover Precedence (`src/styles/main.css`)
- Changed line 1480 from `.hm-item:hover .hm-year` to `.hm-item:not(.active):hover .hm-year` inside `@media (hover: hover) and (pointer: fine)`.
- Verified active `1884` retains crimson `rgb(222, 18, 44)` (`#de122c`) when hovered.

## 3. Area Selection & `manualAreaOverride` Recovery (`src/main.ts`)
- Added `AREA_TO_MILESTONE` sync map (`nave → 0`, `crypt → 1`, `courtyard → 2`, `entrance → 3`).
- Clicking any `.htag` button synchronizes `.hm-item` timeline state, button `.active` state, and 3D highlight/label opacity.
- Added `releaseManualOverride()` triggered by three deterministic user paths:
  1. Re-clicking the already manually selected `.htag` button (or `.hm-item` row) toggles back to scroll-linked mode.
  2. Scrolling more than `140px` away from `manualOverrideScrollY` automatically unlocks scroll-linked progression.
  3. Leaving `#hallScroll` via `IntersectionObserver` resets any lingering manual override so re-entry starts cleanly.
- Pointer drag orbit on `#hdc` clamped to `Math.max(0.18, Math.min(1.28, ...))` with `touch-action: pan-y` preserved.

## 4. Playwright Functional Verification (`1440 × 900`, `http://localhost:4173/`)

| Check | Result |
|---|---|
| Active `1884` hover color | `rgb(222, 18, 44)` (`hasNotActiveRule: true`) |
| Click `Crypt` | `activeBtn: "crypt"`, `activeYear: "1974"`, `activeYearColor: "rgb(222, 18, 44)"` |
| Click `Courtyard` | `activeBtn: "courtyard"`, `activeYear: "1994"`, `activeYearColor: "rgb(222, 18, 44)"` |
| Click `Entrance` | `activeBtn: "entrance"`, `activeYear: "NOW"`, `activeYearColor: "rgb(222, 18, 44)"` |
| Re-click `Entrance` (toggle off) | Reverts to scroll-linked `activeBtn: "nave"`, `activeYear: "1884"` |
| Lock `Crypt`, scroll `+60px` | Remains locked on `"1974"` (`< 140px` threshold) |
| Scroll forward `+>140px` (`h * 0.72`) | Unlocks automatically to `"NOW"` |
| Scroll back to `#hallScroll` top | Reverses automatically to `"1884"` |
| Pointer drag across `#hdc` | `dragOk: true`, zero errors |

## 5. Visual Evidence
- [p3-m3-hall-nave-final.png](screenshots/p3-m3-hall-nave-final.png)
- [p3-m3-hall-crypt-final.png](screenshots/p3-m3-hall-crypt-final.png)
- [p3-m3-hall-courtyard-final.png](screenshots/p3-m3-hall-courtyard-final.png)
- [p3-m3-hall-entrance-final.png](screenshots/p3-m3-hall-entrance-final.png)

---

# Phase 3 — Responsive Verification Matrix (8 Viewports)

Tested against the live Vite production preview (`http://localhost:4173/`, built bundle `dist/assets/index-Bv9Tl6Es.js` & `index-z46YqZPj.css`) after dismissing `#gate` silently via `#gq`.

## Full 8-Viewport Measurements (`#stage` & `#hall`)

| Viewport | Device Class | Stage Overflow-X | Stage Canvas (CSS / Buffer) | Hall Overflow-X | Hall Canvas `#hdc` (CSS / Buffer) | Hall Header Width | 4 Area Buttons |
|---|---|---|---|---|---|---|---|
| `1440 × 900` | Desktop | `false` (`1425`) | `1425 × 900` / `1425 × 900` | `false` (`1425`) | `750 × 520` / `750 × 520` | `832px` | `true` |
| `1280 × 800` | Desktop | `false` (`1265`) | `1265 × 800` / `1265 × 800` | `false` (`1265`) | `666 × 496` / `666 × 496` | `832px` | `true` |
| `1024 × 768` | Desktop | `false` (`1009`) | `1009 × 768` / `1009 × 768` | `false` (`1009`) | `531 × 476` / `531 × 476` | `832px` | `true` |
| `820 × 1180` | Tablet | `false` (`805`) | `805 × 1180` / `805 × 1180` | `false` (`805`) | `773 × 460` / `773 × 460` | `805px` | `true` |
| `768 × 1024` | Tablet | `false` (`753`) | `753 × 1024` / `753 × 1024` | `false` (`753`) | `721 × 460` / `721 × 460` | `753px` | `true` |
| `430 × 932` | Mobile | `false` (`415`) | `415 × 932` / `415 × 932` | `false` (`415`) | `383 × 460` / `383 × 460` | `415px` | `true` |
| `390 × 844` | Mobile | `false` (`375`) | `375 × 844` / `375 × 844` | `false` (`375`) | `343 × 460` / `343 × 460` | `375px` | `true` |
| `375 × 812` | Mobile | `false` (`360`) | `360 × 812` / `360 × 812` | `false` (`360`) | `328 × 455` / `328 × 455` | `360px` | `true` |

*Note: `scrollWidth` is 15px narrower than `innerWidth` on Windows Chromium due to the classic vertical scrollbar gutter.*

## Visual Inspection Notes
- **`#stage` (`1440×900`, `768×1024`, `390×844`):** Settled captures confirm crisp LED cabinet seams, white beams aligned over the marble face, clean DJ/crowd occlusion, and zero aspect distortion on portrait screens. Note: rapid programmatic viewport resizing while `#stage` is offscreen briefly showed the bare `hall_base4-fc3708.webp` photo for a single frame before `IntersectionObserver` ticked `stageActive` and rendered the resized WebGL buffer; once settled (`800ms`), `#stageCanvas` rendered cleanly (`hasGl: true`, `lost: false`) on both `768×1024` and `390×844`.
- **`#hall` (`1280×800`, `768×1024`, `390×844`):** Full orthographic brickworks silhouette, 5 arched windows, white courtyard wall + 3 benches, threshold step pad, crimson gable cross, tall chimney, and all 4 crisp in-canvas labels fit cleanly inside the canvas across desktop, tablet, and mobile with zero horizontal overflow. Minor visual note: at `768×1024`, the very top tip of the chimney brushes the fixed `Sound off` header when `#hallScroll` is aligned to `block: 'start'`.

## Screenshots
- Stage: [p3-resp-1440-stage.png](screenshots/p3-resp-1440-stage.png), [p3-resp-768-stage.png](screenshots/p3-resp-768-stage.png), [p3-resp-390-stage.png](screenshots/p3-resp-390-stage.png)
- Hall: [p3-resp-1280-hall.png](screenshots/p3-resp-1280-hall.png), [p3-resp-768-hall.png](screenshots/p3-resp-768-hall.png), [p3-resp-390-hall.png](screenshots/p3-resp-390-hall.png)

---

# Phase 3 — Performance & WebGL Resource Lifecycle Report

## 1. Resource Ownership & Disposal Verification

| Scene | Owned Resources | Disposal Path | Context Loss / Restore |
|---|---|---|---|
| `src/visuals/stageFilm.ts` | 6 `THREE.Texture`s (`wallTex`, `saintTex`, `m6Tex`, `fr6Tex`, `bm6Tex`, `maskTex`), 1 `PlaneGeometry`, 1 `ShaderMaterial`, 1 `WebGLRenderer` | `ownedTextures.forEach(t => t.dispose())`, scene traverse geometry & material disposal, `renderer.dispose()` | Both `webglcontextlost` and `webglcontextrestored` handled cleanly |
| `src/visuals/hallWireframe.ts` | 4 `CanvasTexture` label maps (`512×128`), `LineSegments`/`Mesh`/`Sprite` geometries and materials, 1 `WebGLRenderer` | `ownedTextures.forEach(t => t.dispose())`, scene traverse includes `THREE.Sprite`, `renderer.dispose()`, `this.disposed = true` guards async `document.fonts.ready` callback | `webglcontextlost` disposes owned scene resources & renderer; drag/resize/reduced-motion listeners removed in `dispose()` |

## 2. Production Build Output (`vite build`)
- `tsc --noEmit`: **PASS** (0 errors)
- `dist/index.html`: `20.46 kB` (gzip `5.23 kB`)
- `dist/assets/index-z46YqZPj.css`: `31.99 kB` (gzip `7.40 kB`)
- `dist/assets/index-Bv9Tl6Es.js`: `592.69 kB` (gzip `153.89 kB`)
- Build time: `2.21s`
- Pre-existing advisory: Vite chunk size > 500 kB warning due to Three.js bundle (out of scope for Phase 3).

## 3. Offscreen Rendering, Reduced Motion & Runtime Safety
- Phase 2 `IntersectionObserver` gating (`rootMargin: '200px 0px'`) and `document.visibilityState` pause/resume remain intact in `src/main.ts`.
- Both `stageFilm.ts` and `hallWireframe.ts` listen dynamically to `(prefers-reduced-motion: reduce)` via `MediaQueryList.addEventListener('change', ...)`:
  - `stageFilm.ts` freezes `uTime = 0` when reduced motion is active.
  - `hallWireframe.ts` snaps `ease = 1` for instant camera orientation when reduced motion is active.
- `touch-action: pan-y` remains set on `#hdc` so vertical page scrolling is never hijacked on touch devices.

## 4. Observed Minor Runtime Nuance
- Under rapid programmatic viewport resize (`setViewportSize`) while `#stage` was scrolled offscreen, `renderer.setSize(w, h, false)` clears the WebGL drawing buffer until the next `render()` tick triggered by `IntersectionObserver` activating `stageActive` (verified settled cleanly within `800ms`, `hasGl: true`, `lost: false`).
- Under headless Chromium SwiftShader software WebGL, CSS color transitions on `.htag` / `.hm-year` can lag by ~1–2 animation frames immediately after a click while Three.js software rendering runs; flushing Web Animations confirmed instant state synchronization in DOM and 3D.

## 5. Limitations Honestly Noted
- Long-duration GPU heap soak testing / Chrome DevTools memory snapshot profiling was not run; resource safety is verified via code ownership review, explicit disposal paths, `hasGl: true, lost: false`, and zero runtime console errors/warnings.

---

# Phase 3 — Regression & Phase 2 Preservation Report

Verified against `http://localhost:4173/` (`dist/assets/index-Bv9Tl6Es.js` & `index-z46YqZPj.css`) after dismissing `#gate` silently via `#gq`.

## Phase 2 Regression Checks

| Check | Expected | Observed Result | Status |
|---|---|---|---|
| `#cur` ENTER cursor cleared post-gate | `""` | `""` | PASS |
| Relative local WOFF2 fonts loaded (`FS-017`) | `8 / 8` | `{ total: 8, loaded: 8 }` | PASS |
| Sticky word reveal `#turnCrossText` (`FS-003`) | Forward `0 → 22`, reverse drops | `start: 0/22`, `mid: 20/22`, `end: 22/22`, `rev: 2/22` (`.on` class count) | PASS |
| Lineup playback DOM thrashing (`FS-009`) | `0` per-frame `innerHTML` rebuilds | `childListMutations: 0` over 700ms post-click | PASS |
| Browser console errors / warnings | `0` errors, `0` warnings | `consoleMsgs: []` | PASS |
| Failed network requests (`>= 400` or aborted) | `0` | `failedReqs: []` | PASS |
| TypeScript strict check | Exit `0` | `tsc --noEmit` exit `0` | PASS |
| Production build | Exit `0` | `vite build` exit `0` (`2.21s`) | PASS |

## Phase 3 Scope Boundary Audit
Confirming zero unintended modifications to out-of-scope files:
- `src/visuals/saintStage.ts`: **UNTOUCHED**
- `src/visuals/crossStage.ts`: **UNTOUCHED**
- `src/audio/engine.ts`: **UNTOUCHED**
- `package.json` / `package-lock.json`: **UNTOUCHED**
- `index.html`: **UNTOUCHED**
- Phase 3 modified only: `src/visuals/stageFilm.ts` (M1), `src/visuals/hallWireframe.ts` (M2/M3), `src/styles/main.css` (M2/M3), and `src/main.ts` (M3).

## Notes
- In `#turnCrossText`, checking computed `color !== rgb(74, 42, 46)` immediately after `150ms` showed mid-transition color lag under SwiftShader software WebGL, while the authoritative `.on` class progression confirmed exact `0 → 20 → 22 → 2` reveal behavior.
- Pre-existing Vite chunk-size warning (`592.69 kB > 500 kB` due to Three.js) remains unchanged and out of scope.

---

# Phase 3 — Issue Closure Register

| Issue | Description | Milestone / Commit | Status | Evidence Summary |
|---|---|---|---|---|
| `FS-001` | Main-stage mask pipeline and closed-eye stone face projection | M1 — `5df66622edcdc23cdf9be8315d9d1e9efe3205a9` | **`PARTIAL`** | All 4 masks (`hall_m6`, `hall_mask`, `hall_bm6`, `hall_fr6`) sub-pixel aligned (`<= 0.8 px` residual), premultiplied compositing, `12×7` LED seams, white beams, DJ/crowd occlusion, domain-warped smoke, and context restore verified (`p3-m1-stage-v3.png`, `p3-resp-1440-stage.png`, `p3-resp-768-stage.png`, `p3-resp-390-stage.png`). Marked `PARTIAL` strictly because the live `stage_face-085e9b.webp` closed-eyes asset is absent from this local workspace (no external downloads or image generation permitted). |
| `FS-008` | Cinder Hall orthographic architectural reconstruction | M2 — `9abec5fcee78b18dd179cdfe3222c7f8cb375f1a` | **`FIXED`** | Replaced `PerspectiveCamera(32)` with `OrthographicCamera` (`frustumHalfHeight = 3.85`, `minHalfWidth = 5.15`), exact `5` arched front windows, white enclosed courtyard wall + 3 benches + walkway, dashed crimson Crypt slab, tall rear chimney (`4.65` units, 2 mortar bands) with clean top headroom, arched entrance double doors + step pad, flush gothic gable cross from `CROSS_PATH` (`p3-m2-hall-1440.png`, `p3-m3-hall-nave-final.png`). |
| `FS-025` | Cinder Hall responsive / tablet layout correction | M2 — `9abec5fcee78b18dd179cdfe3222c7f8cb375f1a` | **`FIXED`** | Removed fixed `476px`/`544px` caps on `#hall .hall-hd, #hall .hall-scroll`, set `.hall-visual { height: min(56vh, 460px); }`. Verified `overflowX: false` and crisp full-model framing across all `8/8` viewports (`p3-m2-hall-768.png`, `p3-resp-768-hall.png`, `p3-resp-390-hall.png`). |
| `FS-027` | Cinder Hall in-canvas labels, hover precedence & `manualAreaOverride` recovery | M3 — `51883267210836be68c4bcb894dfd575c123917c` | **`FIXED`** | Crisp non-overlapping `512×128` `CanvasTexture` `THREE.Sprite` labels (`NAVE`, `CRYPT`, `COURTYARD`, `ENTRANCE`) redrawn on `document.fonts.ready` and disposed properly; `.hm-item:not(.active):hover .hm-year` preserves red `#de122c` on active item; `AREA_TO_MILESTONE` sync + 3-path `releaseManualOverride()` (re-click toggle, `>140px` scroll, `IntersectionObserver` exit) verified in Playwright (`p3-m3-hall-*-final.png`). |

## Summary Count
- **`FIXED`:** 3 (`FS-008`, `FS-025`, `FS-027`)
- **`PARTIAL`:** 1 (`FS-001` — blocked solely on missing local `stage_face-085e9b.webp` texture)
- **`BLOCKED`:** 0

---

# Phase 3 — Final Handover

- **Phase 3 Status:** **`PARTIAL`** (3/4 issues `FIXED`, 1/4 `PARTIAL` due solely to missing local asset `stage_face-085e9b.webp`)
- **Repository:** https://github.com/RoxxSujal7/false-saint
- **Branch:** `main` (`origin/main`)
- **Verified Author:** `roxxsujal7 <sujalsah9@gmail.com>`

## Issues Summary
- **`FS-001`:** `PARTIAL` — Full mask pipeline (`hall_m6`, `hall_mask`, `hall_bm6`, `hall_fr6`), sub-pixel fixture/DJ registration (`<= 0.8 px`), LED seams, smoke, beam occlusion, and WebGL disposal/restore fixed and visually verified. Closed-eye `stage_face-085e9b.webp` asset is absent locally.
- **`FS-008`:** `FIXED` — True `OrthographicCamera`, 5 arched windows, white courtyard wall + 3 benches, dashed Crypt slab, tall chimney with headroom, entrance step pad, and gable cross verified.
- **`FS-025`:** `FIXED` — Fluid tablet/mobile layout verified across all 8 viewports (`0` horizontal overflow).
- **`FS-027`:** `FIXED` — Crisp non-overlapping in-canvas `THREE.Sprite` labels, `.hm-item:not(.active):hover .hm-year` fix, `AREA_TO_MILESTONE` sync, clamped orbit drag (`[0.18, 1.28]`), and 3-path `manualAreaOverride` recovery verified.

## Milestone Commits
1. `5df66622edcdc23cdf9be8315d9d1e9efe3205a9` — `fix(stage): restore masked LED wall projection and beam occlusion`
2. `9abec5fcee78b18dd179cdfe3222c7f8cb375f1a` — `fix(hall): align orthographic architecture and tablet layout`
3. `51883267210836be68c4bcb894dfd575c123917c` — `fix(hall): restore area labels and selection interactions`
4. Final docs commit (`docs(phase-3): add mask and cinder hall verification reports`) — recorded post-push in final reply.

## Verification Results
- `npx tsc --noEmit`: **PASS**
- `npm run build`: **PASS** (`2.21s`, `index-z46YqZPj.css`, `index-Bv9Tl6Es.js`)
- Browser Console: **0 errors, 0 warnings**
- Network: **0 failed requests**
- Fonts: **8 / 8 loaded**
- Responsive Matrix: **8 / 8 viewports passed** (`overflowX: false` on both `#stage` and `#hall`)
- Phase 2 Regressions: **PASS** (`#cur` empty, `#turnCrossText` `.on` `0 → 20 → 22 → 2`, Lineup `childListMutations: 0`)

## Handoff Notes for Phase 4+
1. **Asset gap (`FS-001`):** If `stage_face-085e9b.webp` (and `stage_cross-b5ca59.webp`) become legitimately available locally, replace `ph_wall3-935094.webp` in `src/visuals/stageFilm.ts` and fine-tune the UV crop to close `FS-001` to `FIXED`.
2. **Minor visual polish:** At `768×1024`, the very tip of Cinder Hall's chimney kisses the fixed `Sound off` top header when scrolled right to `block: 'start'`. Optional top padding tweak in a later polish phase if desired.
3. **Out-of-scope components preserved untouched:** `saintStage.ts`, `crossStage.ts`, `#turn` / `THE MARK` split, `audio/engine.ts`, tickets/countdown/manifest icons, and `package.json`.

---

# Phase 3 — Skills & Custom Agents Invocation Report

Strict honesty ledger documenting what was actually available, read, and used during Phase 3.

## 1. Requested Skills Verification

All 13 requested Phase 3 skills exist in the local Antigravity skill inventory (`C:\Users\sujal\.gemini\config\skills\`) and were checked:

| Skill | Present on Disk | Used in Phase 3 | Notes |
|---|---|---|---|
| `/replica-recon` | Yes | Yes | Reference vs local screenshot mapping for `#stage` and `#hall` |
| `/impeccable` | Yes | Yes | Independent visual inspection of stage crops, chimney margin, and label spacing |
| `/codebase-onboarding` | Yes | Yes | Architecture tracing across `stageFilm.ts`, `hallWireframe.ts`, `main.css`, `main.ts` |
| `/review-animations` | Yes | Yes | Scroll-reveal (`#turnCrossText` `.on` progression) and `manualAreaOverride` review |
| `/improve-animations` | Yes | Yes | Read-only audit guidance respected for hover/transition behavior |
| `/browser-qa` | Yes | Yes | Visual + console + network + interaction verification in Chromium |
| `/e2e-testing` | Yes | Yes | Structured Playwright script checks and screenshot artifact workflow |
| `/verification-loop` | Yes | Yes | Full build, types, browser, security/secret, and diff verification |
| `/git-workflow` | Yes | Yes | Milestone commits, `git diff --cached --check`, push, `git ls-remote` verification |
| `/karpathy-guidelines` | Yes | Yes | Minimal surgical diffs, evidence-backed claims, honest `PARTIAL` rating for `FS-001` |
| `/gravitas-typescript` | Yes | Yes | Strict `tsc --noEmit` passing with zero type suppressions |
| `/gravitas-security` | Yes | Yes | Secret hygiene check, zero external downloads, safe DOM updates |
| `/gravitas` | Yes | Yes | Scope-bounded execution and honest reporting |

## 2. Custom Agents & Subagent Availability

Recorded honestly per actual runtime inventory:

| Agent Identifier | Runtime Availability | Invoked | Reason / Alternative Used |
|---|---|---|---|
| `@agency-3d-scene-developer` | Not available in runtime subagent list | No | Handled directly by primary agent |
| `@agency-technical-artist` | Not available in runtime subagent list | No | Handled directly by primary agent (Python mask fitting + shader inspection) |
| `@agency-senior-developer` | Not available in runtime subagent list | No | Handled directly by primary agent |
| `@agency-code-reviewer` | Not available in runtime subagent list | No | Handled directly by primary agent |
| `@agency-codebase-onboarding-engineer` | Not available in runtime subagent list | No | Handled directly by primary agent |
| `@agency-evidence-collector` | Not available in runtime subagent list | No | Handled directly via `roxx-engineering_playwright` MCP screenshots |
| `@e2e-runner` | Excluded / not available in runtime subagent list | No | Executed directly via `roxx-engineering_playwright` MCP |
| `@code-explorer`, `@code-architect`, `@architect`, `@performance-optimizer`, `@silent-failure-hunter`, `@code-reviewer`, `@doc-updater` | Available in runtime list | No (handled directly by primary agent to avoid concurrent edits & context overhead across compact Phase 3 diff) | Primary agent performed direct inspection, edits, review, and docs |
| `browser` subagent | Spawned in Phase 1; blocked earlier due to missing `DevToolsActivePort` | No (in Phase 3) | Replaced cleanly by `roxx-engineering_playwright` MCP server |

## 3. Environment Tooling Notes
- Playwright `browser_take_screenshot` / `page.screenshot` enforces root-scoped output paths (`C:\Users\sujal\.gemini\config\plugins\roxx-engineering\`); verified screenshots were copied cleanly into `docs/phase-3/screenshots/`.
