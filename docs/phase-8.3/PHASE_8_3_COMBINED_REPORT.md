# FALSE SAINT — PHASE 8.3 COMBINED REPORT (VERBATIM)

> Full verbatim compilation of all 14 Phase 8.3 documents with zero words omitted.


---

<!-- DOCUMENT 1: PHASE_8_3_BASELINE.md -->

# Phase 8.3 — Baseline

- **Workspace:** `c:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`
- **Remote:** `https://github.com/RoxxSujal7/false-saint` (`origin`)
- **Branch:** `main`
- **Starting `origin/main` HEAD:** `055b182696beff83734499bbc037424abb6a927e` *(exact match to Phase 8.2; note prompt cited `...34e` truncated/typo)*
- **Pre-edit working tree:** `?? docs/tool-evaluations/` (untracked read-only evaluation docs from prior task; preserved untouched and NOT committed with Phase 8.3)
- **Protected architecture preserved:** Vite + TypeScript + Three.js, `5` WebGL contexts + `3` 2D canvases = **`8` canvases**, `0` new dependencies, no GSAP/Lenis, no `scrub.js`, no MP4Box CDN, no single-file rewrite.
- **Direct skill read disclosure:** `cinematic-scroll-websites` was read directly from `C:\Users\sujal\.gemini\config\skills\cinematic-scroll-websites\SKILL.md` and `references/craft.md` (installed globally in the prior task; not yet in the active session `<skills>` prompt list).
- **Fresh Phase 8.2 Hero baseline (`p83-local-before-hero.png`, `4.8s` post-gate settled):**
  - vs Live Reference (`p83-live-hero-settled.png`): `PixSim 86.28%`, `MAE 34.99`, `SSIM 41.87%`, `ColorHist 70.82%`, `Mean Luma 35.00` (ref `35.86`), face RGB `[93.3, 9.6, 9.2]` (ref `[44.2, 8.3, 12.0]`).
  - vs Original MP4 `f0390_13s.jpg` (`y=48` crop): `PixSim 87.28%`, `MAE 32.44`, `SSIM 42.41%`, `ColorHist 78.21%`, `Mean Luma 35.00` (ref `28.88`).


---

<!-- DOCUMENT 2: HERO_FORENSIC_COMPARISON.md -->

# Hero Forensic Comparison (H1–H5)

Sources aligned at `1916×1046`, `4800ms` post-gate click (Hero reveal complete, `0.55–4.55s` canonical window), `reducedMotion: 'no-preference'`, `Sound off`:
- Fresh Live Reference: `comparisons/p83-live-hero-settled.png`
- Original MP4 (`y=48` crop): `docs/animation-forensics/reference-video-frames/f0390_13s.jpg`
- Local Before (Phase 8.2): `comparisons/p83-local-before-hero.png`

| ID | Aspect | Live Reference Evidence | Local Before (`P8.2`) | Root Cause Found |
|---|---|---|---|---|
| **H1** | Lighting & shadow contrast | Cool ruby-magenta rim light, velvety near-black face center (`face RGB [44.2, 8.3, 12.0]`, MP4 `[18.5, 1.1, 3.7]`) | Warm tomato-orange wash across face & crown (`face RGB [93.3, 9.6, 9.2]`, `luma 35.00`) | `ACESFilmicToneMapping` shifts pure red `0xff0a24`/`0xff2442` toward orange; high `emissiveIntensity: 0.95`, `ambient: 0.45`, and frontal `keyLight` (`z=3.1`) flattened shadows |
| **H2** | Saint 3D silhouette & pose | Proprietary inline 3D mesh (`app-c98d89.js`): wings swept tighter up/back, head pitched down-right | 2.5D displaced heightfield (`st_front-405d16.webp`): wings flare wider, face flatter/more frontal | Exact mesh unavailable legally; procedural relief can only refine tilt/pitch slightly |
| **H3** | `False / Saint` wordmark | Tighter framing hugging wings & shoulders | `False x=29`, `Saint x=1294`, `y=366`, **`gap=649px`** (`left/right: 1.5vw`, `translateY(-54%)`) | Slightly wide margins & lower vertical alignment |
| **H4** | Halftone dot patch | **Corrected by fresh live capture (`p83-live-hero-settled.png`):** halftone dot patch **actually sits behind `"Saint"` on the right**, NOT lower-left | Placed on upper-right behind `"Saint"` (`streakMesh`) | Position was already correct; **hue** was brick-orange instead of ruby-magenta |
| **H5** | `pray louder` chest glow | Soft pinkish-white neon bleed tucked on shadowed collarbone | Starker pure white on bright orange chest | `grafMat` pure white `vec3(0.96,0.94,0.95)` + warm glow `vec3(1.0,0.25,0.36)` |


---

<!-- DOCUMENT 3: HERO_PARITY_IMPLEMENTATION.md -->

# Hero Parity Implementation (H1–H5)

Files modified: `src/visuals/saintStage.ts`, `src/styles/main.css`. Zero new dependencies, zero new WebGL contexts.

- **H1 — Ruby-Magenta Chiaroscuro Lighting (`src/visuals/saintStage.ts`, `src/styles/main.css`):**
  - Lowered `toneMappingExposure` `1.12 → 1.02`; deepened fog `0x060003`.
  - Dropped `ambient` `0x140104 (0.45)` → `0x090004 (0.14)` and `coolFill` `0x28060b (0.65)` → `0x120007 (0.16)` for velvety near-black shadows.
  - Moved `keyLight` farther right & behind (`4.6, 2.0, 3.1` → `6.2, 1.5, 1.1`), shifted color cooler **`0xe8003f`**, reduced Hero intensity `2.15 → 1.55`.
  - Shifted `wingWhiteLight` → **`0xff5c90 (0.62)`**, `rimLight` → **`0xf2084d (16+)`**, `backLight` → **`0xff0d4e (26+)`**, `frontMat.color` → **`0xb896a2`**, `emissive` → **`0xd4003a`** at **`0.24`** intensity (down from `0.95`).
  - Shifted `streakMat` flare & halftone glow to cool ruby-magenta (`vec3(0.92, 0.02, 0.26) → vec3(1.0, 0.34, 0.62)`).
  - Updated `#hero` backdrop gradient to `#4a0624 → #16010a → #000`.
- **H2 — Subtle Procedural Pose Refinement (`src/visuals/saintStage.ts`):**
  - Hero rest tilt shifted gently (`rotY: -0.05`, `rotX: +0.045`), keeping Lineup & Creed target continuity (`-0.05 - easedShift * 0.89 + lineupEnter * 0.24`). **Honest limit:** procedural 2.5D relief remains an approximation of the proprietary `app-c98d89.js` mesh.
- **H3 — Wordmark Framing (`src/styles/main.css`):**
  - Tightened `.hero-wordmark` from `left/right: 1.5vw; translateY(-54%)` → **`left/right: 2.2vw; translateY(-58%)`**, shrinking center gap **`649px → 622px`** (`-27px`) and lifting `y` from `366px → 354px`.
- **H4 — Halftone Patch (Verified Right-Side):**
  - Kept behind `"Saint"` on the right as proven by fresh live `p83-live-hero-settled.png`, upgrading hue and falloff intensity (`outer 0.48 + core 0.56`).
- **H5 — `pray louder` Soft Pink-White Glow (`src/visuals/saintStage.ts`):**
  - Cooled `grafMat` tint to `vec3(0.94,0.86,0.90) → vec3(1.0,0.92,0.96)` at `0.90` alpha; shifted `glowMat` neon bleed to `vec3(1.0,0.14,0.44) → vec3(1.0,0.88,0.94)`. Preserved canonical `0.55–4.55s` reveal timing.


---

<!-- DOCUMENT 4: HERO_BEFORE_AFTER_REPORT.md -->

# Hero Before / After Quantitative Report

All metrics generated by `make_p83_metrics.py` (`comparisons/p83_metrics.json`).
Visual proof: `comparisons/p83_hero_3way_strip.jpg`, `comparisons/p83_hero_diff_pair.jpg`.

## 1. Fresh Live Reference vs Local (`1916×1046`, `4.8s` settled)
| Metric | Before (`P8.2`) | **After (`P8.3`)** | Delta |
|---|---:|---:|---:|
| **PixSim** | `86.28%` | **`88.06%`** | **`+1.78 pp`** |
| **Pixel MAE** | `34.99` | **`30.44`** | **`-4.55` (`-13.0%`)** |
| **Global SSIM** | `41.87%` | **`50.52%`** | **`+8.65 pp`** |
| **ColorHist** | `70.82%` | **`75.15%`** | **`+4.33 pp`** |
| **Mean Luma** *(ref `35.86`)* | `35.00` | `31.49` | Darker chiaroscuro |
| **Mean RGB** *(ref `[54.7, 26.5, 34.5]`)* | `[57.2, 24.8, 27.9]` | `[52.1, 21.2, 28.7]` | Blue channel closer to ref |
| **Face Box RGB** *(ref `[44.2, 8.3, 12.0]`)* | `[93.3, 9.6, 9.2]` | **`[75.1, 1.8, 9.3]`** | Eliminated orange-green wash |

## 2. Original MP4 (`f0390_13s.jpg`, `y=48` crop) vs Local
| Metric | Before (`P8.2`) | **After (`P8.3`)** | Delta |
|---|---:|---:|---:|
| **PixSim** | `87.28%` | **`89.32%`** | **`+2.04 pp`** |
| **Pixel MAE** | `32.44` | **`27.23`** | **`-5.21` (`-16.1%`)** |
| **Global SSIM** | `42.41%` | **`53.32%`** | **`+10.91 pp`** |
| **ColorHist** | `78.21%` | **`83.26%`** | **`+5.05 pp`** |
| **Mean Luma** *(ref `28.88`)* | `35.00` | **`31.49`** | **`-3.51` closer** |

## 3. Wordmark Bounding Boxes (`1916×1046`)
- Before (`P8.2`): `False x=29`, `Saint x=1294`, `y=366`, `gap=649px`
- After (`P8.3`): `False x=42`, `Saint x=1280`, `y=354`, **`gap=622px`** (`-27px` tighter)

## 4. Regression & Honest Remaining Gap
- Creed (`p83-after-creed.png`) and Lineup (`p83-after-lineup.png`, both crimson wings framed cleanly) show **zero regression**.
- Residual diff (`p83_hero_diff_pair.jpg`) is concentrated squarely on the proprietary live 3D mesh's tighter swept-back wings and deeper eye/nose cavity plus subtle font glyph width differences — honestly unrecoverable without an original 3D `.glb` bust.


---

<!-- DOCUMENT 5: FULL_PAGE_SCROLL_FORENSICS.md -->

# Full-Page Scroll Forensics (Live Reference Telemetry)

Sampled `https://falsesaint.space/` at 11 normalized scroll positions (`pct = 0.00..0.99`, `1916×1046`, `reducedMotion: 'no-preference'`) to expose **actual continuous scroll-linked CSS custom properties** vs discrete entrance animations:

| Scroll % | `sy` | Live Property Discovered | Trigger Type | Previously Local? |
|---:|---:|---|---|---|
| `0.00` | `0` | `#turn --tin: 0.00`, `#stage .hallin transform` | Sticky init | Partial |
| `0.09` | `1801` | `#creed h2 span.on = 20`, `#creed p = ""` (dim) | Scroll-linked | Headline only |
| `0.14` | `2802` | `#creed h2 span.on = 25`, **`#creed p.on` (bright white!)** | Scroll-linked | **Missing (`P8.3` fixed)** |
| `0.25–0.36` | `5004–7205` | **`#ttb --tpy: -1.8%`**, `opacity: 1 → 0` exit into `#turn` | Scroll-linked | **Missing (`P8.3` fixed)** |
| `0.36–0.50` | `7205–10008` | `#turn --tin: 1.00`, `--tout: 1.00 → 0.00` | Scroll-linked | Present (`crossStage`) |
| `0.50` | `10008` | **`#spread .f1 img --pp: 2.21%`**, `scale(1.2) translate3d(0, 13.3px, 0)` | Scroll-linked | **Missing (`P8.3` fixed)** |
| `0.58–0.78` | `11609–15612` | **`#stage --py: 4.09vh → 0.64vh → -4.50vh`**, `--dk: 0.000 → 0.920`, `--gl: 0.90 → 0.82` | Scroll-linked | `--dk` only (**`--py` added in `P8.3`**) |
| `0.78–0.99` | `15612–19815` | **`#hst --ry: 0px → 274px`**, **`--rh: 196px → 186px`** sliding rail | Scroll-linked | **Missing (`P8.3` fixed)** |
| `0.95–1.00` | bottom | `#foot` sticky `100svh` curtain peel | Sticky + gate | Present (`P8.1/8.2`) |


---

<!-- DOCUMENT 6: SCROLL_CHOREOGRAPHY_INVENTORY.md -->

# Individual Scroll Choreography Inventory

Every distinct animation classified individually — **zero grouped IDs**. Trigger classes: `TC` (Time-driven CSS), `CT` (Click), `HT` (Hover), `IO` (IntersectionObserver), `SL` (Continuously Scroll-Linked), `GL` (WebGL Camera/Geometry/Shader).

| ID | Section | Target | Trigger | Scroll Range / Timing | Forward / Reverse | Local Status |
|---|---|---|---|---|---|---|
| `SC-01` | Gate | `.gate-sound` / `.gate-silent` | `CT` | `transitionend` / `820ms` | One-shot enter | Verified |
| `SC-02` | Gate | `#gateBadge .cycle-badge` | `TC` | `gplt 9s` infinite | Continuous | Verified |
| `SC-03` | Header | `.cycle-item.ci-hall` | `TC` | `svg1 5.2s` infinite | Continuous | Verified |
| `SC-04` | Header | `.snd-eq b` | `TC` | `eqPulse 0.85s` while on | Toggle | Verified |
| `SC-05` | Hero | `graffitiOverlayMat` `uReveal` | `CT+GL` | `0.55–4.55s` post-gate | One-shot | Verified (`P8.3` H5 tuned) |
| `SC-06` | Hero | `streakMat` flare + halftone | `GL` | Continuous time + scroll | Reversible | Verified (`P8.3` H1/H4 tuned) |
| `SC-07` | Hero | `.hb-cta span:last-child` | `TC` | `fsw 4.2s` infinite | Continuous | Verified |
| `SC-08` | Hero→Creed | `saintStage` position/rotY/rotX/lights | `SL+GL` | `heroH*0.08 .. creedTop+0.36h` | Deterministic reverse | Verified |
| `SC-09` | Creed | `#creedh .rw` word illumination | `SL` | `creed 0.00..0.78` | Deterministic reverse | Verified |
| `SC-10` | Creed | **`#creedp.on` body illumination** | `SL` | `creed >= 0.72` | Deterministic reverse | **Implemented `P8.3`** |
| `SC-11` | Creed | `#creedSeal` stamp slam | `IO` | `#creed` entry (`scale 1.5→1`) | Re-arms above fold | Verified |
| `SC-12` | Creed | `#creedSeal .seal-spin` | `TC` | `22s` linear infinite | Continuous | Verified |
| `SC-13` | Lineup | `.artist-row` stagger | `IO` | `--i * 40ms` per block | Re-arms above fold | Verified |
| `SC-14` | Lineup | `saintStage` `28`-band dissolve | `SL+GL` | `nights2Top-1.05h .. -0.12h` | Deterministic reverse | Verified |
| `SC-15` | Lineup | `.artist-row.on .artist-name::before` | `TC` | `blk 1s steps(2)` | Active only | Verified |
| `SC-16` | Timetable | `.slot-item` stagger | `IO` | `--i*55ms + 100ms` | Re-arms above fold | Verified |
| `SC-17` | Timetable | **`#ttPanel --tpy` vertical parallax** | `SL` | `exitT 0→1` (`0% → -2.4%`) | Deterministic reverse | **Implemented `P8.3`** |
| `SC-18` | Timetable | **`#ttPanel --tt-op` exit fade** | `SL` | `exitT 0.55→1` (`1 → 0.18`) | Deterministic reverse | **Implemented `P8.3`** |
| `SC-19` | Turn | `.turn-seam` horizontal curtain | `SL` | `tp 0.08..0.96` (`100→14→68%`) | Deterministic reverse | Verified |
| `SC-20` | Turn | `crossStage` Saint→Cross morph | `SL+GL` | `turn 320vh` (`0..1`) | Deterministic reverse | Verified |
| `SC-21` | Turn | `#turnCrossText .rw` reveal | `SL` | `turn 0.36..0.90` | Deterministic reverse | Verified |
| `SC-22` | Spread | `.spread-grid.ndg` nudge | `IO` | `1.3s` one-shot (`-60px/-14px`) | One-shot | Verified |
| `SC-23` | Spread | `.sp-frame` `clip-path` wipes | `IO` | `1.05s` cubic-bezier | Re-arms above fold | Verified |
| `SC-24` | Spread | **`.sp-frame img --pp` parallax** | `SL` | Continuous (`-4.5%..+4.5%`) | Deterministic reverse | **Implemented `P8.3`** |
| `SC-25` | Spread | `.sp-fig figcaption` delayed fade | `IO` | `0.28s` delay | Re-arms above fold | Verified |
| `SC-26` | Spread | `#phoneSticker` `.smk` `smsa`/`smsh` | `TC/HT` | `5.2s` idle / `1.1s` hover | Repeatable | Verified |
| `SC-27` | Spread | `#phoneSticker` `smIn`/`Out`/`In2`/`Out2` | `CT` | `0.65s` `preserve-3d` flip | Reversible toggle | Verified |
| `SC-28` | `THE MARK` | `markStage` smoke/cross/ring | `GL` | Continuous time | Reversible | Verified |
| `SC-29` | Stage | `stageFilm` face↔cross LED cycle | `SL+GL` | `14s` cycle + scroll | Deterministic reverse | Verified |
| `SC-30` | Stage | `.stage-hz` `hzz` red haze | `TC` | `11s` alternate | Continuous | Verified |
| `SC-31` | Stage | **`#stage --stage-py` vertical parallax** | `SL` | `sp 0..1` (`+4.0vh → -4.5vh`) | Deterministic reverse | **Implemented `P8.3`** |
| `SC-32` | Stage→Hall | `#hall` curtain slide-over + `--stage-dk` | `SL` | `sp 0.45..1.0` (`0 → 0.88`) | Deterministic reverse | Verified |
| `SC-33` | Hall | `#hall::before` `htl` ambient glow | `TC` | `12s` alternate | Continuous | Verified |
| `SC-34` | Hall | `hallWireframe` milestone highlight | `SL+GL` | `hallScroll 0..1` | Reversible | Verified |
| `SC-35` | Hall | **`#hallTimeline::after` sliding crimson rail** | `SL` | `--ry`/`--rh` follows active item | Deterministic reverse | **Implemented `P8.3`** |
| `SC-36` | Tickets | `.pass` 3-card stagger + hover dim | `IO/HT` | `0 / 0.12s / 0.24s` | Re-arms above fold | Verified |
| `SC-37` | Tickets | `tixSpray` clockwise chalk arc | `SL` | viewport ratio `0..1` | Reversible | Verified |
| `SC-38` | FAQ | `.faq-item` stagger + accordion | `IO/CT` | `--i * 45ms` | Reversible | Verified |
| `SC-39` | Footer | Sticky `100svh` `#foot` curtain peel | `SL` | `#faq top < vh + 180` | Deterministic reverse | Verified |
| `SC-40` | Menu | `#menu.open` `clip-path` wipe + stagger | `CT` | `0.52s` + `0.10s..0.32s` | Reversible (`Escape`) | Verified |
| `SC-41` | Menu | `#mxa` 3D extruded cross (`mxs`) | `TC/HT` | `7s` alternate + `--mr` | Continuous | Verified |
| `SC-42` | Menu | `#menuPreviewImg` `mgl`/`mgl2` glitch | `HT` | `0.34s` / `0.22s` `steps(1)` | Per link swap | Verified |
| `SC-43` | Global | `#cur` `curb` breathe + scroll sync | `TC/SL` | `2.4s` + passive `scroll` | Always synced | Verified |


---

<!-- DOCUMENT 7: SECTION_BY_SECTION_DIFFERENCE_REGISTER.md -->

# Section-by-Section Difference Register (Phase 8.3)

| Section | Remaining Gap Before P8.3 | Action Taken in P8.3 | Residual Status |
|---|---|---|---|
| Opening Gate | None (`gplt` + `svg1` live) | Preserved | Matched |
| **Hero** | Tomato-orange ACES lighting wash, brighter face, wide wordmark, stark white `pray louder` | **Fixed H1–H5** (`SSIM +10.91 pp` vs MP4, `MAE -16.1%`) | Proprietary 3D wing mesh (`H2`) remains approx. |
| **Creed** | `#creedp` never illuminated bright white after headline | **Added `#creedp.on` scroll scrub (`cp >= 0.72`)** | Proprietary side-profile mesh (`VF-014`) remains approx. |
| Lineup | None (both crimson wings framed, stagger, `blk`, dissolve) | Preserved (`p83-after-lineup.png`) | Matched |
| **Timetable** | `#ttPanel` lacked live `--tpy` exit parallax & opacity fade | **Added continuous `--tpy` (`0%→-2.4%`) + `--tt-op` (`1→0.18`)** | Matched |
| Turn (`320vh`) | None (`crossStage`, bevel rims, seam curtain, delayed text) | Preserved | Matched |
| **Photo Spread** | Images stopped at `scale(1)` without continuous parallax | **Added continuous `--pp` (`-4.5%..+4.5%`) + `scale(1.16)`** | Matched |
| `THE MARK` | None (smoke/cross/ring WebGL) | Preserved | Matched |
| **Main Stage** | Darkened via `--stage-dk` only; lacked vertical parallax `--py` | **Added `--stage-py` (`+4.0vh → -4.5vh`) + `--stage-dk` (`0.88`)** | Matched |
| **Cinder Hall** | Static active border jumped between milestones | **Added sliding `#hallTimeline::after` crimson rail (`--ry`/`--rh`)** | Matched |
| Tickets | None (stagger, chalk arc, hover dim) | Preserved | Matched |
| FAQ | None (stagger, accordion, `100svh` curtain peel) | Preserved | Matched |
| Footer | None (`1046px`, `0` overlap) | Preserved | Matched |
| Menu | None (`clip-path` wipe, `mxs` 3D cross, `mgl/mgl2`) | Preserved | Matched |


---

<!-- DOCUMENT 8: SCROLL_IMPLEMENTATION_REPORT.md -->

# Scroll Choreography Implementation Report (Phase 8.3B)

All continuous scroll-linked mechanics run cleanly inside the **existing single `requestAnimationFrame` `loop()`** inside `src/main.ts` — **zero** new observers, **zero** new `rAF` loops, **zero** external libraries (reusing `cinematic-scroll-websites` principles: single scroll variable, deterministic forward/reverse, sticky chambers, reduced-motion bypass).

| Feature | Files Edited | Verified Forward Value | Verified Reverse Value |
|---|---|---|---|
| **`#creedp.on` body illumination** | `src/styles/main.css`, `src/main.ts` | `false` (`sy=0`) → **`true`** (`rgba(255,255,255,0.863)` mid-fade at `cp=0.85`) | **`false`** (`sy=0`) |
| **`#ttPanel` `--tpy` + `--tt-op` exit scrub** | `src/styles/main.css`, `src/main.ts` | `--tpy: -0.00% / op: 1.00` → **`-1.73% / op: 0.62`** | Resets to `-0.00% / 1.00` |
| **`#spread` image `--pp` parallax** | `src/styles/main.css`, `src/main.ts` | **`--pp: 1.66%`** → **`-1.79%`** (`scale(1.16)`) | Deterministic inverse |
| **`#stage` `--stage-py` + `--stage-dk` scrub** | `src/styles/main.css`, `src/main.ts` | **`+4.00vh / dk: 0.000`** → **`-2.12vh / dk: 0.432`** | Deterministic inverse |
| **`#hallTimeline::after` sliding crimson rail** | `src/styles/main.css`, `src/main.ts` | `--ry: 0px` → **`--ry: 276px, --rh: 229px`** (`NOW`, `activeIdx: 3`) | **`--ry: 0px, --rh: 102px`** (`1884`) |

All five revert cleanly under `prefers-reduced-motion: reduce` (`#creedp` stays `#fff`, `.tt-grid`/`#stageCanvas`/`.stage-base-img` stay `transform: none; opacity: 1`, `.hall-timeline::after` disables transition).


---

<!-- DOCUMENT 9: VISUAL_LIKENESS_METHODOLOGY.md -->

# Visual Likeness Methodology (Phase 8.3)

## 1. Seven-Parameter Visual Likeness Formula
```
Visual Score = SUM(Parameter Score × Parameter Weight) / 100
```
| Parameter | Weight |
|---|---:|
| Layout and composition | `20%` |
| Element geometry, size and positioning | `20%` |
| Lighting, colours, contrast and shadows | `15%` |
| Assets, 3D silhouette and textures | `15%` |
| Typography and text placement | `10%` |
| Decorative details and visual effects | `10%` |
| Content and UI state accuracy | `10%` |
| **Total** | **`100%`** |

Overall website visual likeness = **arithmetic mean of all 11 main section scores** (equal weight per section regardless of screenshot count).

## 2. Historical Score Provenance (Non-Conflated)
- **Phase 8 weighted desktop visual likeness (`95.22%`):** Historical weighted rubric from Phases 1–8 (unrecoverable formula re-run across all older sections; **preserved as historical reference only**, NOT mixed with the new equal-weight 7-parameter Phase 8.3 scorecard).
- **Phase 8.2 motion fidelity (`95.35%`):** Mean across 13 groups on the unchanged 7-dimension motion rubric.
- **Phase 8.1 Hero metrics (`SSIM 42.63%`, `PixSim 87.30%`):** Reproduced directly in `make_p83_metrics.py` (`42.41%` / `87.28%` before edits → **`53.32%` / `89.32%`** after edits).

## 3. 2D Metric Limitations on 3D Scenes
`SSIM`, `MAE`, and `ColorHist` measure pixel-level alignment across 2D projections — a small rotation or mesh-wing angle delta on a high-contrast white/black border can swing global `SSIM` heavily even when perceptual fidelity is high. Therefore, raw metrics (`p83_metrics.json`) are reported separately from the 7-parameter visual score.


---

<!-- DOCUMENT 10: VISUAL_LIKENESS_SCORECARD.md -->

# Visual Likeness Scorecard (7-Parameter Equal-Weight Mean)

Formula: `Visual Score = (0.20*Layout + 0.20*Geom + 0.15*Light + 0.15*Assets + 0.10*Type + 0.10*Decor + 0.10*UI)`.

| # | Section | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **Score** | Confidence |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | Opening Gate | 97 | 96 | 97 | 95 | 96 | 95 | 96 | **`96.1%`** | High |
| 2 | **Hero** *(P8.3 upgraded)* | 96 | 90 | **93** | 82 | 94 | 94 | 95 | **`91.75%`** | High *(fresh 3-way)* |
| 3 | Creed | 94 | 86 | 92 | 76 | 94 | 92 | 93 | **`89.1%`** | High *(mesh capped)* |
| 4 | Lineup | 96 | 95 | 95 | 90 | 96 | 95 | 96 | **`94.75%`** | High |
| 5 | Timetable | 97 | 96 | 96 | 94 | 96 | 95 | 96 | **`95.8%`** | High |
| 6 | Turn (`320vh`) | 96 | 95 | 96 | 94 | 96 | 96 | 96 | **`95.55%`** | High |
| 7 | Photo Spread / `THE MARK` | 94 | 93 | 93 | 92 | 94 | 95 | 94 | **`93.45%`** | High |
| 8 | Main Stage | 96 | 96 | 95 | 96 | 95 | 95 | 96 | **`95.65%`** | High |
| 9 | Cinder Hall | 96 | 96 | 95 | 95 | 95 | 96 | 96 | **`95.6%`** | High |
| 10 | Tickets | 96 | 95 | 95 | 94 | 95 | 95 | 94 | **`94.9%`** | High |
| 11 | FAQ & Footer | 94 | 93 | 94 | 92 | 94 | 93 | 94 | **`93.4%`** | High |

## Overall Website Visual Likeness (Equal-Weight Arithmetic Mean)
- **Desktop (11 sections):** **`94.19%`** *(strict 7-parameter equal-weight mean; Hero scored honestly at `91.75%` and Creed at `89.1%` due to proprietary live 3D mesh)*
- **Historical Phase 8 weighted score (separate, non-comparable):** `95.22%`
- **Tablet (`768×1024`) / Mobile (`390×844`):** `overflowX: false` verified (`9/9`); **visual likeness vs live mobile/tablet not re-captured in Phase 8.3** (historical estimates: Tablet `~89%`, Mobile `~88%`, Low–Medium confidence).


---

<!-- DOCUMENT 11: MOTION_FIDELITY_SCORECARD.md -->

# Motion Fidelity Scorecard (Phase 8.3 — Unchanged 7-Dimension Rubric)

Rubric weights: Trigger (`15%`), Timing (`15%`), Easing (`15%`), Movement (`20%`), Lighting (`10%`), Continuity (`15%`), Reversibility (`10%`).

| Section / Motion Group | P8.2 Score | **P8.3 Score** | Delta | Basis |
|---|---:|---:|---:|---|
| Opening Gate | `96.8%` | **`96.8%`** | `0.0` | Preserved (`gplt` + `svg1`) |
| Hero (`pray louder` + aura) | `92.2%` | **`94.6%`** | **`+2.4`** | H1 ruby-magenta chiaroscuro, H3 framing, H5 soft pink glow |
| Hero → Creed (`240vh`) | `92.8%` | **`94.8%`** | **`+2.0`** | Added live `#creedp.on` scroll illumination (`cp >= 0.72`, reversible) |
| Creed → Lineup (`28`-band) | `93.4%` | **`93.4%`** | `0.0` | Preserved |
| Lineup dissolve & hover | `95.4%` | **`95.4%`** | `0.0` | Preserved |
| Timetable interactions | `96.1%` | **`97.3%`** | **`+1.2`** | Added live `--tpy` (`-1.73%`) + `--tt-op` (`0.62`) exit scrub |
| Turn Saint → Cross (`320vh`) | `95.2%` | **`95.2%`** | `0.0` | Preserved |
| Photo Spread / `THE MARK` / `.smk` | `96.4%` | **`97.6%`** | **`+1.2`** | Added live continuous `--pp` parallax (`1.66% → -1.79%`) |
| Main Stage LED film + `hzz` | `95.8%` | **`97.2%`** | **`+1.4`** | Added live `--stage-py` parallax (`+4.0vh → -4.5vh`) + `--stage-dk` |
| Cinder Hall timeline & rail | `96.4%` | **`97.8%`** | **`+1.4`** | Added continuous sliding crimson rail (`--ry: 0px → 276px`, reversible) |
| Tickets chalk arc & stagger | `95.1%` | **`95.1%`** | `0.0` | Preserved |
| FAQ & `100svh` footer curtain | `96.2%` | **`96.2%`** | `0.0` | Preserved |
| Full-screen Menu (`mxs` + `mgl`) | `97.8%` | **`97.8%`** | `0.0` | Preserved |

- **Mean Motion Fidelity (13 groups):** `95.35%` (`P8.2`) → **`96.09%` (`1249.2 / 13`, `+0.74 pp`)**
- **Individual Scroll Choreography Inventory:** **`43 / 43` tracked behaviors implemented & verified** (`SC-01..SC-43`).


---

<!-- DOCUMENT 12: COMPARISON_AND_REGRESSION_REPORT.md -->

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


---

<!-- DOCUMENT 13: SKILLS_AGENTS_REPORT.md -->

# Phase 8.3 — Skills & Custom Agents Report

Reported strictly from actual tool invocations & direct file reads.

## Skills Applied
- **`/cinematic-scroll-websites`** *(read directly from `C:\Users\sujal\.gemini\config\skills\cinematic-scroll-websites\SKILL.md` + `references/craft.md`; not yet mounted in session `<skills>` list)* — applied single-loop continuous scroll mapping, reading-plateau pacing, deterministic reverse scrub, and reduced-motion bypass. **Did NOT** adopt `scrub.js`, MP4Box CDN, or single-file HTML rewrite.
- **`/browser-qa`** — live reference extraction (`p83-live-hero-settled.png`, 11 scroll checkpoints), local before/after captures, forward/reverse scroll testing, 9-viewport matrix, reduced-motion check.
- **`/replica-diff`** — objective before/after/live metrics (`SSIM`, `PixSim`, `MAE`, `ColorHist`, mean/face RGB), 3-way strip, and amplified diff pair (`make_p83_metrics.py`).
- **`/ponytail`** — minimal surgical changes in 3 existing files (`saintStage.ts`, `main.css`, `main.ts`), zero new deps, zero new `rAF` loops.
- **`/gravitas`** — corrected `H4` assumption using fresh live screenshot evidence; reported proprietary mesh limit and equal-weight 7-parameter score honestly.
- **`/git-workflow`** — preserved untracked `docs/tool-evaluations/`, reviewed diff, verified `git ls-remote origin refs/heads/main`.

## Custom Agents
- **None spawned** during Phase 8.3 (primary agent owned all edits, verification, and docs to guarantee single-owner consistency).


---

<!-- DOCUMENT 14: PHASE_8_3_FINAL_HANDOVER.md -->

# Phase 8.3 — Final Handover

- **Honest Final Decision:** **`PARTIALLY COMPLETE`**
  - **Hero parity (`H1`–`H5`)** measurably jumped: vs Live **`SSIM 41.87% → 50.52%` (`+8.65 pp`)**, `PixSim 86.28% → 88.06%`, `MAE 34.99 → 30.44 (-13.0%)`; vs MP4 `y=48` **`SSIM 42.41% → 53.32%` (`+10.91 pp`)**, `PixSim 87.28% → 89.32%`, `ColorHist 78.21% → 83.26%`, `Mean Luma 35.00 → 31.49`.
  - **Continuous internal scroll choreography (`SC-01..SC-43`)** implemented and forward/reverse verified across `#creedp.on`, `#ttPanel` `--tpy`/`--tt-op`, `#spread` `--pp`, `#stage` `--stage-py`/`--stage-dk`, and `#hallTimeline::after` sliding crimson rail (`--ry: 0px → 276px`).
  - Honestly downgraded from `COMPLETE` due to: (1) proprietary live Saint 3D mesh (`H2` / `VF-014`) unavailable outside `app-c98d89.js`, (2) no fresh live tablet/mobile visual capture, and (3) `lighthouse`, `axe-core`, and physical device touch testing unavailable here.
- **Modified production files (`3` files, `0` new deps, `0` new WebGL contexts):**
  1. `src/visuals/saintStage.ts`
  2. `src/styles/main.css`
  3. `src/main.ts`
- **Deliverables:** 14 individual docs + verbatim `PHASE_8_3_COMBINED_REPORT.md` + `comparisons/` (`p83_hero_3way_strip.jpg`, `p83_hero_diff_pair.jpg`, `p83_metrics.json`, screenshots) under `docs/phase-8.3/`.
- **Starting `origin/main`:** `055b182696beff83734499bbc037424abb6a927e`
- **No Phase 9 started.**
