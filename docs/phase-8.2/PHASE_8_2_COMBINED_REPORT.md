# FALSE SAINT — PHASE 8.2 COMBINED REPORT (VERBATIM)

> Full verbatim compilation of all 15 Phase 8.2 documents with zero words omitted.


---

<!-- DOCUMENT 1: PHASE_8_2_BASELINE.md -->

# Phase 8.2 — Baseline

## Repository & Git State
- **Workspace:** `c:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`
- **Remote:** `https://github.com/RoxxSujal7/false-saint` (`origin`)
- **Branch:** `main`
- **Starting `origin/main` HEAD:** `da46cf7572aa25dba93bcf2ca1b3f0f131cbb842` (`docs(phase-8.1): add motion recon, inventory, scorecard, QA, and verbatim combined report`)
- **Pre-edit working tree observation:** `M src/styles/main.css` showed a stale buffer reverting `#foot` from `108px / 100svh` back to `72px / 82svh`. Restored cleanly to `108px / 100svh` (matching committed `a319d14`).
- **Active dev server:** `http://localhost:5173/` (`npx vite --port 5173`, restarted daemon after server restart).

## Protected Baselines
| Property | Protected Baseline | Verified in Phase 8.2 |
|---|---|---|
| Weighted desktop visual likeness | `95.22%` (Phase 8 historical) | Preserved; not artificially altered |
| Motion fidelity mean | `94.61%` (Phase 8.1) | Re-scored using unchanged 7-dim rubric |
| Strict animation coverage | `84.38%` (Phase 8.1 `27/32`) | Expanded to individual keyframes & re-computed honestly |
| WebGL contexts | `5` | `5` WebGL (`gl`, `turn-gl`, `.mark-gl`, `stageCanvas`, `hdc`) + `3` 2D = **`8` total** |
| `#turn` height | `320vh` | Preserved (`3347px` at `1916×1046`) |
| `#creed` height | `240vh` | Preserved (`2510px` at `1916×1046`) |
| Hero reveal | `0.55–4.55s` (`t=0` = gate click) | Preserved |
| Screenshot crop | `y = 48` | Preserved |
| New npm dependencies | `0` | **`0`** (native CSS + `IntersectionObserver` + `sticky` — no GSAP/Lenis) |


---

<!-- DOCUMENT 2: PHASE_8_2_SECTION_TRANSITION_RECON.md -->

# Phase 8.2 — Section Transition Reconnaissance

Live reference `https://falsesaint.space/` (`steps/2389`, `steps/2393`) was re-extracted directly in Playwright at `1916×1046` to map **exact DOM/CSS selectors and section-level movement**, correcting prior guesses about `mxs`, `svg1`, `mgl`, `smsh`, `smsa`, `gplt`, `smIn/smOut/smIn2/smOut2`, `hzz`, `htl`, and `ndg`.

## Key Forensic Corrections vs Prior Assumptions
1. **`.smk` (`smIn`, `smOut`, `smIn2`, `smOut2`, `smsa`, `smsh`) is NOT a Ticket pass card flip** — it is the **interactive 3D-flippable red smiley sticker over the phone camera** in `#spread` (`aria-label: "A red sticker with a smiley, stuck over the camera of the phone. Turn it over"`).
2. **`mxs` (`#menu .mxa`)** is the **3D extruded rotating metallic cross inside `#menu`** (`rotateY(-34deg → 34deg)`, `7s` alternate).
3. **`svg1` (`.hmb .k3 .sv`)** is the **silver metallic shine sweep on `"Cinder Hall"`** in the cycling Gate/Header badge (`5.2s`).
4. **`mgl` / `mgl2` (`#menu .mph img.on`)** are **clip-path `steps(1)` slice glitches** on `#menu` preview image swaps.
5. **`gplt` (`.gx-gs .gsp .logo .gpl`)** is the **3D `rotateX(0 → 90deg → 0)` flip-plate** on the Gate badge (`9s`).
6. **`hzz` (`.hallin .hz`)** sits inside **`#stage .hallin`** (NOT `#hall`).
7. **`htl` (`.htx #ht::before`)** is a **drifting diagonal crimson ambient glow** (`12s` alternate).
8. **`#stage` → `#hall` uses physical curtain slide-over:** live `#stage` is `position: sticky; top: 0; height: 100svh;` with `#stage::after` darkening (`--dk`), and `#hall` is `position: relative; z-index: 2; margin-top: -100svh; background: #000;`.
9. **`#spread .rvl` uses `clip-path` curtain wipes** (`inset(0 0 100%)` vertical / `inset(0 100% 0 0)` horizontal → `inset(0)`) + `img` scale settle (`1.14 → 1`).
10. **`fsw`** is declared verbatim in live CSS (`0% translateY(0) → 38% translateY(-0.1em) → 100% translateY(0)`), with no active static DOM selector found in the initial stylesheet scan; applied subtly on the Hero CTA arrow (`4.2s`).


---

<!-- DOCUMENT 3: PHASE_8_2_FULL_SECTION_SLIDE_REPORT.md -->

# Phase 8.2 — Full Section Slide & Handoff Report

All **11 section boundaries** evaluated at matching viewport (`1916×1046`) and scroll progress.

| # | Boundary | Original Live Movement | Local Movement (Phase 8.2) | Fix / Status | Transition Coverage |
|---|---|---|---|---|---|
| 1 | **Gate → Hero** | 50/50 split door slide (`translateX ±101%`) + badge `gplt` fade-out | Exact 50/50 split slide + `gplt` `9s` badge flip-plate + Hero `uReveal` `0.55–4.55s` | Upgraded (`gplt` + `svg1` added) | **Verified** |
| 2 | **Hero → Creed** | Continuous WebGL Saint glide into right-side crimson silhouette + sticky `240vh` chamber | Continuous WebGL glide + sticky `240vh` + `.creed-seal.in` stamp slam + deeper `AM-32` procedural `rotY` (`-0.94`) | Improved (`AM-32` procedural; exact mesh blocked) | **Verified (approx. mesh)** |
| 3 | **Creed → Lineup** | Lingering right-side Saint + `28`-band horizontal dissolve + staggered rows | Exact lingering Saint (`both crimson wings framed`) + `28`-band dissolve + row stagger + `blk` active square | Preserved + P8.1 intact | **Verified** |
| 4 | **Lineup → Timetable** | Saint dissolves cleanly before `#nights2`; staggered slot slide-up | Exact Saint alpha dissolve (`dissolveStart/End`) + Timetable slot stagger + chalk oval | Preserved + P8.1 intact | **Verified** |
| 5 | **Timetable → Turn** | Sticky `320vh` dark chamber with horizontal crimson curtain reveal & cross morph | Exact `320vh` (`3347px`) sticky chamber + `--turn-seam` curtain + crimson bevel rims + delayed text (`0.36..0.90`) | Preserved intact | **Verified** |
| 6 | **Turn → Spread** | Curtain closes toward dagger tip; `#spread` enters with `ndg` nudge & `clip-path` image wipes | Curtain closes (`24% → 68%`); `#spread` fires `ndg` horizontal nudge + `.sp-frame` `clip-path` curtain wipes (`1.05s`) + `img` scale settle | **Implemented in P8.2** (`ndg` + `clip-path` wipes) | **Verified** |
| 7 | **Spread → Stage** | `#spread` scrolls away over dark gradient into sticky `#stage` chamber | `#spread` transitions cleanly into `200vh` `#stage` with pinned `.stage-stick` & `hzz` atmospheric haze | **Upgraded in P8.2** (`hzz` added) | **Verified** |
| 8 | **Stage → Hall** | **Physical section curtain slide-over:** sticky `#stage` darkens (`--dk: 0→1`) while `#hall` (`margin-top: -100svh; z-index: 2`) slides UP over it | **Exact physical curtain slide-over:** `#stage` (`200vh`), `.stage-stick::after` darkens `--stage-dk: 0.000 → 0.412 → 0.840`, `#hall` (`margin-top: -100vh; z-index: 2`) slides UP over `#stage`, reversing cleanly (`hallTop: 1046 → 293 → 0 → 1046`) | **Implemented in P8.2** (`p82_stage_hall_slide_strip.jpg`) | **Verified** |
| 9 | **Hall → Tickets** | Opaque `#tickets` enters with 3-card stagger (`0 / 0.12s / 0.24s`) + chalk arc | Exact opaque `#tickets` (`z-index: 2; background: #000`) + 3-card stagger + chalk arc | Preserved + P8.1 intact | **Verified** |
| 10 | **Tickets → FAQ** | Opaque `#faq` scrolls with staggered items + unmasks sticky footer beneath | Exact opaque `#faq` (`z-index: 2; background: #000`) + item stagger + `#foot.vis` trigger | Preserved + P8.1 intact | **Verified** |
| 11 | **FAQ → Footer** | Solid `#faq` lifts off sticky `100svh` `#foot` curtain peel (`0` overlap) | Exact sticky **`100svh` (`1046px`)** `#foot` curtain peel (`faqBottom: -50px`, `0` header overlap) | Restored `100svh` & verified | **Verified** |

- **Section-Transition Coverage:** **`11 / 11` boundaries verified (`100.0%`)** — with `#stage → #hall` physical curtain slide-over explicitly captured in `comparisons/p82_stage_hall_slide_strip.jpg` (PINNED `--stage-dk: 0.000`, MID `--stage-dk: 0.412` / `hallTop: 293`, SETTLED `hallTop: 0`, REVERSE `hallTop: 1046`).


---

<!-- DOCUMENT 4: PHASE_8_2_AM29_MOTION_REPORT.md -->

# Phase 8.2 — AM-29 Original 3D, Glitch & Shimmer Motion Report

Every one of the 7 `AM-29` animations extracted from `https://falsesaint.space/` (`steps/2389`) is now **implemented on its exact reference equivalent and verified in Playwright** (`steps/2421` + post-fix re-test).

| Keyframe | Live Target | Local Target | Exact Spec Implemented | Browser Verification |
|---|---|---|---|---|
| **`mxs`** | `#menu .mxa` | `#menu .mxr > .mxa` (5 extruded `CROSS_PATH` mask layers, `translateZ(-16px..0)`) | `rotateY(-34deg → 34deg)`, `7s ease-in-out infinite alternate`, `preserve-3d` + hover `--mr` tilt | `mxaChildren: 5`, `mxsAnim: "mxs"`, `mxsDur: "7s"`, `fcMask` valid, **rendered visibly in `p82-menu-cross-3d.png`** |
| **`svg1`** | `.hmb .k3 .sv` | `.cycle-item.ci-hall` (`"Cinder Hall"` in Gate & Header badges) | Metallic silver gradient (`260% 100%`), `background-clip: text`, `5.2s cubic-bezier(0.5,0,0.3,1) infinite` | `svg1Anim: "svg1"`, `svg1Dur: "5.2s"` |
| **`mgl`** | `#menu .mph img.on` | `#menuPreviewImg.gl1` (alternates on link hover/focus swap) | Multi-step `clip-path` + `translateX(-7%..6%)`, `0.34s steps(1) 1 both` | `imgCls: "gl1"`, `imgAnim: "mgl"` |
| **`mgl2`** | `#menu .mph img.on` | `#menuPreviewImg.gl2` (alternates on link hover/focus swap) | Sharp `clip-path: inset(30% 0 34%)` + `translateX(-3%)`, `0.22s steps(1) 1 both` | `imgCls: "gl2"`, `imgAnim: "mgl2"` |
| **`smsh`** | `.smk:hover .f1 .smh` | `#phoneSticker:hover .f1 .smh` | Diagonal white specular sheen sweep, `1.1s ease-in-out 1` | `smshAnim: "smsh"` |
| **`smsa`** | `.smk.drawn .f1 .smh` | `#phoneSticker.drawn .f1 .smh` | Periodic ambient sheen (`78%..100%`), `5.2s ease-in-out infinite` | `smsaAnim: "smsa"` |
| **`gplt`** | `.gx-gs .gsp .logo .gpl` | `#gateBadge .cycle-badge` (inside `perspective: 520px`) | `translateZ(-22px) rotateX(0→90→0deg)`, `9s cubic-bezier(0.3,1.2,0.5,1) infinite` | `gpltAnim: "gplt"`, `gpltDur: "9s"` |

## Bug Caught & Fixed During Visual QA
Initial `#mxa` inline HTML string nested double quotes inside `style="... mask-image: url(\"...\");"`, causing `getComputedStyle(fc).maskImage` to collapse to `url("")`. Switched to safe DOM API assignment (`layer.style.setProperty('mask-image', maskUrl)`), immediately producing the razor-sharp rotating metallic silver cross seen in `comparisons/p82-menu-cross-3d.png`.


---

<!-- DOCUMENT 5: PHASE_8_2_AM30_3D_CARD_FLIP_REPORT.md -->

# Phase 8.2 — AM-30 3D Card / Sticker Flip Report

## Critical Forensic Finding
Live-site extraction (`steps/2393`) proved that **`smIn`, `smOut`, `smIn2`, `smOut2`** belong to **`.smk`** — the **interactive 3D-flippable red smiley sticker covering the phone camera** inside `#spread` (`"No phones on the dance floor"`), **NOT** the Ticket release pass cards.

## Implemented Local System (`#phoneSticker` inside `.sp-rule .sp-frame-phone`)
- **Markup (`index.html`):** `<button type="button" class="smk drawn" id="phoneSticker" aria-label="A red sticker with a smiley, stuck over the camera of the phone. Turn it over" aria-pressed="false" data-cur="Turn">`.
- **Front face (`.smf.f1`):** Red circular vinyl sticker with minimalist dark smiley SVG + `.smh` specular sheen (`smsa` idle `5.2s`, `smsh` hover `1.1s`).
- **Back face (`.smf.b2`):** Cream adhesive backing (`rotateY(180deg)`) reading **`NO PHONES · CINDER HALL · 20/21 AUG`**.
- **Hover tilt:** `.smk:hover .smr` tilts `rotateY(-28deg) rotateX(16deg) translateZ(8px)` with `smsh` sheen.
- **Click/tap alternation (uses all 4 live keyframes):**
  - Flip 1: **`smIn`** (`0.65s cubic-bezier(0.3,1.28,0.5,1) forwards`, `rotateY(0 → 88 → 180deg)`, `scale(1 → 1.85)`).
  - Unflip 1: **`smOut`** (`0.65s`, reverse).
  - Flip 2 (`.alt-flip`): **`smIn2`** (`0.65s`, elastic bounce `scale * 1.07` settle).
  - Unflip 2 (`.alt-flip`): **`smOut2`** (`0.65s`, reverse).
- **Accessibility & Touch:** Native `<button>` (Enter/Space), `aria-pressed` toggled on every flip, `touch-action: manipulation`, instant no-animation fallback under `prefers-reduced-motion: reduce`.

## Critical Compositing Bug Caught & Fixed
Initial `.smk .smr` carried `filter: drop-shadow(...)`, which **flattens CSS `transform-style: preserve-3d`** in Chromium/Blink and prevented `backface-visibility: hidden` from culling the front smiley face at `rotateY(180deg)` (`p82-sticker-back-settled.png` first pass). Moving shadow to `box-shadow` directly on `.smf` restored true 3D backface culling!

## Verified Browser Evidence (`steps/2421` + Post-Fix Re-Test)
- `flip1`: `smk drawn flip` → **`anim: "smIn"`**, `ariaPressed: "true"`
- `unflip1`: `smk drawn unflip` → **`anim: "smOut"`**, `ariaPressed: "false"`
- `flip2`: `smk drawn alt-flip flip` → **`anim: "smIn2"`**, `ariaPressed: "true"`
- `unflip2`: `smk drawn alt-flip unflip` → **`anim: "smOut2"`**, `ariaPressed: "false"`
- Visual proof strip: **`comparisons/p82_sticker_flip_strip.jpg`** showing **FRONT (red smiley, luma `14.05`) → MID (~88° thin edge) → BACK (`NO PHONES · CINDER HALL · 20/21 AUG`, luma `37.26`)**.


---

<!-- DOCUMENT 6: PHASE_8_2_AM31_MICRO_MOTION_REPORT.md -->

# Phase 8.2 — AM-31 Micro-Motion Report (`htl`, `ndg`, `fsw`)

| Keyframe | Live Spec | Local Target & Adaptation | Verification (`steps/2421`) |
|---|---|---|---|
| **`htl`** | `translate3d(5%,-3%,0) scale(0.94) op: 0.55` → `translate3d(-7%,5%,0) scale(1.1) op: 1`, `12s alternate` (`.htx #ht::before`) | `#hall::before` subtle top-right diagonal crimson radial glow (`z-index: 0`, behind content, `pointer-events: none`) | `htlAnim: "htl"`, `htlDur: "12s"`, visible subtly in `p82-hall-settled.png` |
| **`ndg`** | `translate3d(0→-60px→0)`, `1.3s cubic-bezier(0.45,0,0.25,1) 1` (`#spread .cols.ndg > *`) | One-shot `.ndg` triggered by `rvIo` on `#spread .spread-grid` (`overflow-x: clip` prevents scrollbar); clamped to `-14px` (`ndgMob`) on `<=760px` | `hasNdg: true`, `ndgAnim: "ndg"`, `9/9` viewports `overflowX: false` |
| **`fsw`** | `translateY(0 → -0.1em → 0)` (no active static selector in initial live stylesheet scan) | Subtle ambient float on Hero CTA arrow `.hb-cta span:last-child` (`4.2s ease-in-out infinite`) | `fswAnim: "fsw"`, `fswDur: "4.2s"` |

All three halt cleanly (`animation: none !important`) under `prefers-reduced-motion: reduce` (`rmCheck.htl === "none"`).


---

<!-- DOCUMENT 7: PHASE_8_2_HALL_HAZE_REPORT.md -->

# Phase 8.2 — AM-28 Atmospheric Haze Report (`hzz`)

## Forensic Discovery
Live extraction (`steps/2389`, `steps/2393`) revealed that **`hzz`** is **NOT** located inside `#hall` — it belongs to **`.hallin .hz` inside `#stage` (Main Stage)**!

```css
.hallin .hz {
  position: absolute;
  left: 8%; right: 8%; top: 38%; height: 46%;
  background: radial-gradient(at 50% 60%, rgba(222, 18, 44, 0.3), rgba(222, 18, 44, 0) 62%);
  mix-blend-mode: screen;
  pointer-events: none;
  animation: 11s ease-in-out infinite alternate hzz;
}
```

## Implementation Decision
- Added `<i class="stage-hz" aria-hidden="true"></i>` inside `#stage .stage-stick` (`index.html`).
- Styled with exact live radial gradient, `mix-blend-mode: screen`, `z-index: 2`, and `animation: hzz 11s ease-in-out infinite alternate` (`src/styles/main.css`).
- Preserves crisp contrast on the alternating closed-eyes `stage_face` ↔ `stage_cross` LED wall without washing out black brick trusses.
- `#hall` received the separate live `htl` drifting diagonal ambient glow (`#hall::before`), avoiding duplicate haze layers.

## Verification
- `stagePinned.hzzAnim: "hzz"`, `hzzDur: "11s"` (`steps/2421`).
- `rmCheck.hzz: "none"` under `prefers-reduced-motion: reduce`.
- Visual check: `comparisons/p82-stage-pinned.png`.


---

<!-- DOCUMENT 8: PHASE_8_2_CREED_PROFILE_REPORT.md -->

# Phase 8.2 — AM-32 Creed Side-Profile Rotation Report

## Honest Asset Limitation
The live reference (`https://falsesaint.space/`) embeds its Saint 3D side-profile geometry inline inside proprietary compiled script `app-c98d89.js`. No public standalone `.glb`/`.gltf`/side-profile texture asset exists (verified across prior phases; `st_side-1.webp` and `st_back.webp` return HTTP 404). Phase 8.2 does **not** claim access to the proprietary mesh.

## Procedural Motion Improvement Applied (`src/visuals/saintStage.ts`)
- Deepened Creed `targetRotY` sweep slightly from `-0.84` → **`-0.94`** (and `targetRotX` from `+0.06` → **`+0.08`**), compensating proportionally on Lineup entry (`+0.24` vs `+0.16`) so Lineup's two crimson wings remain identically framed inside the right edge.
- Label: **Procedural approximation** — improves rotational separation into the dark-crimson Creed profile without disturbing Hero or Lineup baselines.

## Verification
- Captured in `comparisons/p82-creed-profile.png` (`1916×1046`).
- TypeScript & Vite build clean; `0` console errors; `5` WebGL contexts unchanged.


---

<!-- DOCUMENT 9: PHASE_8_2_ANIMATION_INVENTORY.md -->

# Phase 8.2 — Expanded Individual Animation Inventory

Every grouped Phase 8.1 entry (`AM-29`, `AM-30`, `AM-31`) has been **expanded into its individual live animations** so no missing item is hidden behind grouping. Total denominator: **`44` individual tracked animations** (`27` Phase 8.1 core + `1` `hzz` + `7` `AM-29` + `4` `AM-30` + `3` `AM-31` + `1` `#stage→#hall` curtain + `1` `AM-32` Creed mesh = **`44`**).

| ID | Individual Animation / Keyframe | Target Element | Phase 8.2 Status |
|---|---|---|---|
| `AM-01`..`AM-27` | All 27 Phase 8.1 core behaviors (`eq`, `curb`, `#menu` wipe/stagger, Hero, Creed seal, Lineup stagger/`blk`, Timetable stagger, `#turn`, Spread fig/cap, `THE MARK`, `stageFilm`, `hallWireframe`, Tickets stagger/arc, FAQ stagger, `100svh` `#foot` curtain, reduced-motion) | Various | **Verified (`27/27`, preserved)** |
| `AM-28` | `hzz` — Red radial atmospheric haze (`11s alternate`) | `#stage .stage-hz` (live `.hallin .hz`) | **Verified (implemented P8.2)** |
| `AM-29a` | `mxs` — 3D extruded metallic cross Y-rotation (`7s`) | `#menu #mxa` (5 SVG-mask layers) | **Verified (implemented P8.2)** |
| `AM-29b` | `svg1` — Silver shine sweep on `"Cinder Hall"` (`5.2s`) | `.cycle-item.ci-hall` | **Verified (implemented P8.2)** |
| `AM-29c` | `mgl` — Multi-step `clip-path` preview glitch (`0.34s`) | `#menuPreviewImg.gl1` | **Verified (implemented P8.2)** |
| `AM-29d` | `mgl2` — Secondary `clip-path` preview glitch (`0.22s`) | `#menuPreviewImg.gl2` | **Verified (implemented P8.2)** |
| `AM-29e` | `smsh` — Sticker hover specular sweep (`1.1s`) | `#phoneSticker:hover .f1 .smh` | **Verified (implemented P8.2)** |
| `AM-29f` | `smsa` — Sticker idle specular sweep (`5.2s`) | `#phoneSticker.drawn .f1 .smh` | **Verified (implemented P8.2)** |
| `AM-29g` | `gplt` — Gate badge 3D `rotateX` flip-plate (`9s`) | `#gateBadge .cycle-badge` | **Verified (implemented P8.2)** |
| `AM-30a` | `smIn` — 3D sticker flip-in (`0.65s`) | `#phoneSticker.flip .smr` | **Verified (implemented P8.2)** |
| `AM-30b` | `smOut` — 3D sticker flip-out (`0.65s`) | `#phoneSticker.unflip .smr` | **Verified (implemented P8.2)** |
| `AM-30c` | `smIn2` — Translated bounce 3D flip-in (`0.65s`) | `#phoneSticker.flip.alt-flip .smr` | **Verified (implemented P8.2)** |
| `AM-30d` | `smOut2` — Translated 3D flip-out (`0.65s`) | `#phoneSticker.unflip.alt-flip .smr` | **Verified (implemented P8.2)** |
| `AM-31a` | `htl` — Diagonal crimson ambient drift (`12s`) | `#hall::before` | **Verified (implemented P8.2)** |
| `AM-31b` | `ndg` — One-shot horizontal nudge (`1.3s`) | `#spread .spread-grid.ndg > *` | **Verified (implemented P8.2)** |
| `AM-31c` | `fsw` — Subtle vertical float (`4.2s`) | `.hb-cta span:last-child` | **Verified (implemented P8.2)** |
| `AM-33` | `#stage → #hall` physical curtain slide-over (`margin-top: -100vh`) + `--stage-dk` + `#spread .sp-frame` `clip-path` wipes | `#stage`, `#hall`, `#spread .sp-frame` | **Verified (implemented P8.2)** |
| `AM-32` | Creed proprietary inline 3D side-profile mesh (`app-c98d89.js`) | `#creed` / `saintStage.ts` | **Partial / Procedural Approx. (exact mesh blocked)** |


---

<!-- DOCUMENT 10: PHASE_8_2_COMPARISON_REPORT.md -->

# Phase 8.2 — Visual & Motion Comparison Report

All evidence stored under `docs/phase-8.2/comparisons/`.

## Generated Comparison Strips & Frame Luma (`p82_metrics.json`)
| Strip / Capture | States Shown | Measured Mean Luma | Verification |
|---|---|---:|---|
| **`p82_stage_hall_slide_strip.jpg`** | `#stage` pinned (`--stage-dk: 0.000`) → MID slide-over (`hallTop: 293px`, `--stage-dk: 0.412`) → `#hall` settled (`htl` glow) | `29.38 → 13.42 → 9.77` | Proves real physical curtain slide-over & darkening |
| **`p82_sticker_flip_strip.jpg`** | FRONT (`smsa/smsh` red smiley) → MID (`~88°` thin edge) → BACK (`rotateY(180°)` `NO PHONES · CINDER HALL · 20/21 AUG`) | `14.05` (front) → `37.26` (back) | Proves true `preserve-3d` backface culling |
| **`p82-menu-cross-3d.png`** | `#menu.open` + `mxs` 5-layer extruded metallic silver cross + `mgl/mgl2` red halftone preview | `5.04` | Proves SVG mask fix & crisp 3D cross visibility |
| **`p82-creed-profile.png`** | Procedural `AM-32` deepened rotation (`rotY -0.94`) | — | Clean crimson-lit silhouette, no regressions |
| **`p82-footer-100svh.png`** | Exact sticky `100svh` (`1046px`) `#foot` curtain peel | — | `faqBottom: -50px`, `0` header overlap |
| **`p82-gate-badge.png`** | Gate `gplt` 3D flip-plate + `svg1` silver `"Cinder Hall"` badge | — | Preserved 50/50 split gate |

## Note on MP4 `y=48` Crop & Historical Baseline
- Phase 8.1's `y=48` Hero comparison (`PixSim 87.30%`, `SSIM 42.63%`, `ColorHist 78.39%`) remains preserved in `docs/phase-8.1/comparisons/`.
- Historical **`95.22%`** weighted desktop visual likeness is preserved unchanged and never conflated with Motion Fidelity or Strict Coverage.


---

<!-- DOCUMENT 11: PHASE_8_2_MOTION_FIDELITY_SCORECARD.md -->

# Phase 8.2 — Motion Fidelity Scorecard (Unchanged 7-Dimension Rubric)

Rubric weights remain strictly unchanged: Trigger (`15%`), Timing (`15%`), Easing (`15%`), Movement (`20%`), Lighting (`10%`), Continuity (`15%`), Reversibility (`10%`).

| Animation Group | P8.1 Score | **P8.2 Score** | Delta | Basis |
|---|---:|---:|---:|---|
| Opening Gate transition | `95.9%` | **`96.8%`** | `+0.9` | Added `gplt` `9s` 3D flip-plate + `svg1` silver `"Cinder Hall"` sweep |
| Hero (`pray louder` + aura) | `91.8%` | **`92.2%`** | `+0.4` | Added `fsw` subtle CTA arrow float (Hero hue delta unchanged) |
| Hero → Creed (`240vh`) | `92.2%` | **`92.8%`** | `+0.6` | Deepened procedural `AM-32` `rotY` (`-0.94`); proprietary mesh still blocked |
| Creed → Lineup (`28`-band) | `93.4%` | **`93.4%`** | `0.0` | Preserved |
| Lineup dissolve & hover | `95.4%` | **`95.4%`** | `0.0` | Preserved (`blk` active blink intact) |
| Timetable interactions | `96.1%` | **`96.1%`** | `0.0` | Preserved |
| Turn Saint → Cross (`320vh`) | `95.2%` | **`95.2%`** | `0.0` | Preserved (`3347px`, crimson bevel rims, delayed text) |
| Photo Spread / `THE MARK` / `.smk` | `93.0%` | **`96.4%`** | **`+3.4`** | Added `.smk` 3D sticker (`smIn/smOut/smIn2/smOut2/smsa/smsh`), `.sp-frame` `clip-path` wipes, `ndg` nudge |
| Main Stage LED film + `hzz` | `93.4%` | **`95.8%`** | **`+2.4`** | Added exact live `hzz` haze + physical `#hall` slide-over darkening (`--stage-dk`) |
| Cinder Hall timeline & `htl` | `95.6%` | **`96.4%`** | **`+0.8`** | Added physical curtain slide-over (`margin-top: -100vh`) + `htl` ambient glow |
| Tickets clockwise chalk arc | `95.1%` | **`95.1%`** | `0.0` | Preserved |
| FAQ accordion & footer peel | `96.2%` | **`96.2%`** | `0.0` | Restored & verified exact `100svh` (`1046px`) curtain peel |
| Full-screen Menu (`mxs` + `mgl`) | `96.6%` | **`97.8%`** | **`+1.2`** | Added 5-layer extruded 3D metallic cross (`mxs`) + `mgl/mgl2` slice glitches |

## Summary
- **Mean Animation Fidelity (13 groups):** `94.61%` (P8.1) → **`95.35%` (`1239.6 / 13`, `+0.74 pp`)**
- **Preserved Historical Desktop Visual Likeness:** **`95.22%`**


---

<!-- DOCUMENT 12: PHASE_8_2_ANIMATION_COVERAGE_REPORT.md -->

# Phase 8.2 — Animation & Section-Transition Coverage Report

## 1. Strict Individual Animation Coverage (`44`-Entry Expanded Inventory)
Formula: **`Strict Coverage = Verified Implemented / Total Identified × 100`**

| Status | Count | Entries |
|---|---:|---|
| **Verified implemented & tested locally** | **`43`** | `AM-01..AM-27` (`27`) + `AM-28` (`hzz`) + `AM-29a..g` (`7`) + `AM-30a..d` (`4`) + `AM-31a..c` (`3`) + `AM-33` (`#stage→#hall` slide-over + `#spread` wipes) |
| **Partial / Procedural Approx. (blocked exact asset)** | `1` | `AM-32` (proprietary live Creed 3D mesh in `app-c98d89.js`) |
| **Not replicated** | `0` | — |
| **Total identified (expanded)** | **`44`** | — |

- **Strict animation coverage:** **`43 / 44 × 100 = 97.73%`** *(up from Phase 8.1's `27 / 32 = 84.38%`, **`+13.35 pp`**!)*
- **Note:** Counting `AM-32` honestly as *procedural approximation* (not exact live asset) keeps the denominator completely transparent and prevents inflating coverage to `100%`.

## 2. Section-Transition Coverage (`11` Boundaries)
- **Verified section transitions:** **`11 / 11 = 100.0%`** (including physical `#stage → #hall` curtain slide-over, `#spread` `clip-path` image wipes, `Turn` `320vh` seam curtain, and `100svh` `#foot` curtain peel).


---

<!-- DOCUMENT 13: PHASE_8_2_REGRESSION_REPORT.md -->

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


---

<!-- DOCUMENT 14: PHASE_8_2_SKILLS_AGENTS_REPORT.md -->

# Phase 8.2 — Skills & Custom Agents Report

Reported strictly from actual reads/invocations in this session.

## Skills Verified & Applied
- **Inventory verification:** All 18 listed skills confirmed present on disk (`Test-Path` = `True`).
- **Actively applied:** `/browser-qa` (live CSS/DOM extraction & Playwright QA), `/ponytail` (zero new deps, native CSS + `preserve-3d` + `IntersectionObserver`), `/gravitas` (evidence-first visual inspection catching both `fcMask` and `preserve-3d` bugs), `/replica-diff` (honest visual strip & luma comparison), `/git-workflow` (Conventional Commits, secret check, `git ls-remote` verify).
- **Not applicable / not installed:** GSAP (`gsap-core`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-performance`) intentionally unused because neither live nor local uses GSAP.

## Custom Agents
- No additional subagents were spawned during Phase 8.2; the primary agent executed live extraction, edits, build, Playwright visual QA, comparison generation, docs, and Git operations directly to maintain single-owner file safety.


---

<!-- DOCUMENT 15: PHASE_8_2_FINAL_HANDOVER.md -->

# Phase 8.2 — Final Handover

- **Honest Final Decision:** **`PARTIALLY COMPLETE`**
  - All `AM-28`, `AM-29a..g`, `AM-30a..d`, `AM-31a..c`, `#stage → #hall` physical curtain slide-over, `#spread` `clip-path` wipes, and `AM-32` procedural improvement are **implemented, visually QA'd, built, and verified** (`43/44 = 97.73%` strict animation coverage; `11/11 = 100.0%` section-transition coverage; mean animation fidelity `94.61% → 95.35%`).
  - Honestly downgraded from `COMPLETE` solely due to: (1) proprietary live Creed 3D mesh (`AM-32` / `VF-014`) unavailable outside `app-c98d89.js` (procedural approximation used), and (2) `lighthouse`, `axe-core`, and physical mobile device touch testing unavailable in this environment.
- **Starting `origin/main`:** `da46cf7572aa25dba93bcf2ca1b3f0f131cbb842`
- **Production files modified (`4` files, `0` new dependencies, `0` new WebGL contexts):**
  1. `index.html`
  2. `src/styles/main.css`
  3. `src/main.ts`
  4. `src/visuals/saintStage.ts`
- **Deliverables:** 15 individual docs + verbatim `PHASE_8_2_COMBINED_REPORT.md` + `comparisons/` strips under `docs/phase-8.2/`.
- **No Phase 9 started.**
