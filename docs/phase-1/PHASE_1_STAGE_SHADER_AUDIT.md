# Phase 1 — Priority Three: Main-Stage Film & GLSL Shader Audit

**Source File:** `src/visuals/stageFilm.ts` (196 lines)  
**Canvas:** `<canvas id="stageCanvas">` overlaying `<img class="stage-base-img" src="./assets/img/hall_base4-fc3708.webp">`  
**Reference Capture:** `docs/phase-1/screenshots/ref/ref-06-stage.png`  
**Local Capture:** `docs/phase-1/screenshots/local/local-08-stage.png`

---

## 1. Original Footage vs. Procedural Reconstruction

**Verified via live public DOM & network inspection (`https://falsesaint.space/`):**
- Live site `<video>` element count: **`0`**.
- Live site uses **two stacked canvases** (`#wallc` and `#wallc2`, both `744×446` CSS) plus the real compositing layers below.
- **No external `.mp4` / `.webm` video footage exists.** Both the live site and local recreation use procedural canvas/WebGL rendering over static photography.

---

## 2. Critical Asset & Compositing Failure (ROOT CAUSE)

The local repository **already contains** the exact four original masking/compositing assets from `https://falsesaint.space/`, yet `src/visuals/stageFilm.ts` **ignores all four of them**:

| Asset File | Size | Purpose Verified Visually | Used Locally? |
|---|---|---|---|
| `hall_base4-fc3708.webp` | 353,574 B | Base Nave photograph (brick walls, truss, crowd, empty red LED screen) | Yes (`index.html:238`) |
| `hall_m6-2d3192.webp` | 35,588 B | Exact LED screen mask **excluding** the 4 hanging lights, cables, truss corners, DJ silhouette, and raised hands | **NO (UNUSED)** |
| `hall_fr6-4d4f87.webp` | 34,798 B | Exact foreground alpha cutout of hanging moving-head lights, cables, DJ booth, and raised hands | **NO (UNUSED)** |
| `hall_bm6-d95538.webp` | 9,216 B | Exact additive white moving-head light beams rising from behind the DJ | **NO (UNUSED)** |
| `hall_mask-51fe19.webp` | 7,992 B | Bottom horizon occlusion mask of crowd hands and DJ booth silhouette | **NO (UNUSED)** |

### Missing Live Source Texture (Verified from Live Network Requests)
- **`stage_face-085e9b.webp`** — Present on live `https://falsesaint.space/` (HTTP 200), **missing from local `public/assets/img/`**. This is the hyper-detailed **cracked-stone closed-eyes Saint face** shown on the massive LED wall in `ref-06-stage.png`.
- **`stage_cross-b5ca59.webp`** — Present on live `https://falsesaint.space/` (HTTP 200), **missing from local `public/assets/img/`**.

---

## 3. GLSL Shader Inspection (`src/visuals/stageFilm.ts:47–150`)

| Uniform / Stage | Current Code | Defect |
|---|---|---|
| Hardcoded screen rectangle | `boxMin = vec2(0.258, 0.232); boxMax = vec2(0.742, 0.736);` | Naive rectangular overlay with `smoothstep` feather (`0.02`). **Paints translucent red film straight across the hanging moving-head fixtures, cables, truss shadow, DJ silhouette, and both white beams** (`local-08-stage.png`). |
| Top scrim outside mask | `if (mask <= 0.002) { float topScrim = smoothstep(0.55, 1.0, vUv.y) * 0.7; gl_FragColor = vec4(0.0,0.0,0.0,topScrim); return; }` | Darkens upper brick truss ceiling unnaturally in black instead of letting the real photo show through. |
| Source image inputs | `uWall` (`ph_wall3-935094.webp` — marble face photo that **already includes black truss bars, DJ booth, and beams**) + `uSaint` (`st_front-405d16.webp`) | **WRONG INPUTS.** `ph_wall3` contains a baked dark bar right above the marble forehead. When `zoom`/`pan` shifts `wUv`, `clamp(wUv, 0.04, 0.96)` drags that dark horizontal bar across the face — directly visible as the **sharp horizontal forehead cutoff line in `local-08-stage.png`!** |
| Blending & contrast | `mix(wallCol, saintCol * vec3(1.15, 0.28, 0.36), blend * 0.68)` + `alpha` capped at `0.50–0.84` | Semi-transparent muddy red wash (`local-08-stage.png`) versus punchy deep-black-to-electric-crimson cracked-stone contrast (`ref-06-stage.png`). |
| Smoke (`fbm`) | 4-octave value noise `fbm(sUv * vec2(2.8, 2.0) + vec2(t * 0.55, -t * 0.32))` added linearly to `lum` | Linearly washes out shadows instead of creating deep black negative space around eyelids/brows; **not true domain warping** (never feeds `fbm()` output back into coordinates of a second `fbm()`!). |
| Chromatic dispersion | `shift = 0.002 + uBass * 0.009` horizontal R/B offset | Artificial RGB split on bass; absent in live calm cinema projection. |
| LED pitch grid | `0.92 + 0.08 * sin(sUv.x * 260.0) * sin(sUv.y * 150.0)` | Weak sinusoidal moiré ripple instead of crisp square **physical LED module seams & dark vertical/horizontal cabinet bezels** clearly visible across the face in `ref-06-stage.png`. |
| Speed / Time progression | `t = uTime * 0.09 + uProgress * 0.45` | Also note `#stage` height is `185vh` (`1,665px`) locally vs. **`100vh` (`900px`)** on the live site! |
| Aspect ratio / scaling | `coverUv(vUv, uAspect, 2400.0 / 1339.0)` | Correctly matches `.stage-base-img` `object-fit: cover` math at desktop `1425×900`, **but** can drift slightly on ultra-narrow mobile viewports when `stageCanvas` and `stage-base-img` round subpixel bounds differently. |
| Fallback & WebGL context loss | `webglcontextlost` sets `this.renderer = null`, no visual fallback, listener not removed | Leaves empty base photo with red blank screen on context loss; `wallTex` and `saintTex` leak in `dispose()`. |

---

## 4. Visual Comparison Summary (`ref-06-stage.png` vs `local-08-stage.png`)

| Criterion | Live Reference (`ref-06-stage.png`) | Local Recreation (`local-08-stage.png`) |
|---|---|---|
| Projected subject | Hyper-detailed cracked-stone closed-eyes Saint face (`stage_face`) | Blurry marble face (`ph_wall3`) blended with winged bust (`st_front`) |
| Forehead artifact | None — clean full-screen framing | **Hard horizontal band/cutoff above eyes** |
| Occlusion behind DJ & lights | **Perfect** — fixtures, cables, DJ, hands, beams all sit cleanly *in front* | **Broken** — red film washes over lights, DJ, cables, and beams |
| Contrast & blacks | Pitch-black eye sockets, deep crimson stone cracks | Low-contrast milky pink-red overlay |
| LED panel seams | Distinct physical cabinet grid lines | Faint sinusoidal moiré shimmer |
| Section height | `900px` (`100vh`) | `1,665px` (`185vh`) |

---

## 5. Summary Assessment

**Needs Pipeline Reconstruction (straightforward & high-impact):** The hardest masking work (`hall_m6`, `hall_fr6`, `hall_bm6`, `hall_mask`) is **already sitting in `public/assets/img/`**. Replacing the naive rectangle overlay with a proper multi-layer shader pass using the existing masks + obtaining/authoring clean un-occluded projection textures (without baked DJ/bars) + crisp cabinet-seam LED grid + true domain-warped smoke will dramatically close the visual gap.
