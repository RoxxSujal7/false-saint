# Phase 1 — Priority Two: Turn & Mark Metallic Cross 3D Forensic Audit

**Source Files:** `src/visuals/crossStage.ts` (302 lines), `src/styles/main.css:1224–1310`, `src/main.ts:69–91, 502–504`, `src/data/festival.ts:46–47`  
**Reference Captures:** `docs/phase-1/screenshots/ref/ref-05-turn.png`, `ref-08-turn-full.png`, `ref-11-turn-early.png`, `ref-12-spread.png`  
**Local Captures:** `docs/phase-1/screenshots/local/local-06-turn.png`, `local-07-spread.png`

---

## 1. Critical Architectural Misplacement Discovery

Comparison against `https://falsesaint.space/` exposes a **major structural mix-up**:

| Section | Live Reference (`https://falsesaint.space/`) | Local CraftAnything Recreation |
|---|---|---|
| **`#turn` (`320vh`, 2,880px live)** | Fixed `#gl` transitions/glitches the Saint bust horizontally into a **razor-sharp dark gunmetal/chrome beveled cross** with crisp white left-edge highlights and crimson base bounce (`ref-05-turn.png`, `ref-08-turn-full.png`). **NO orbiting text ring here.** | Separate `.turn-gl` canvas inside `.turn-bg { inset: 0 0 32% 0; }` with a flat-faced red plastic extrusion and an orbiting `"FALSE SAINT ·"` cylinder ring. Hard horizontal cutoff leaves bottom 32% pure `#000`. |
| **`THE MARK` card inside `#spread`** | Dedicated **`400×500` WebGL canvas** rendering the dark brushed steel cross with red edge rim light, red wispy smoke swirls, and the **orbiting transparent metallic `"FALSE SAINT"` 3D text ring** (`ref-12-spread.png`). | **Static flat image** (`<img src="./assets/img/mc-e5e40a.webp">`). Zero 3D motion, zero smoke, zero orbiting ring! |

---

## 2. Geometry & Bevel Math Audit (`crossStage.ts:127–150`)

- **Coarse 16-point polygon:** `crossStage.ts:130–136` approximates the cross with 16 straight-line segments. By contrast, `CROSS_PATH` in `src/data/festival.ts:46–47` defines **~110 curved contour points** with subtle concave gothic waist arcs!
- **Missing diamond center ridge:** Real reference `mc-e5e40a.webp` (and `ref-12-spread.png`) has a **4-way faceted pyramid/diamond center ridge** running down each arm spine to crisp knife-edges. `ExtrudeGeometry` creates a **completely flat front & back slab**, destroying specular light play!
- **PROVEN Self-Intersecting Bevel Defect (`crossStage.ts:143–149`):**
  - Shape scale `s = 0.036`.
  - Inner waist vertex X-coordinate: `1.6 * 0.036 = 0.0576` units from center axis.
  - Configured `bevelSize = 0.095` units (`65%` **LARGER** than the half-waist `0.0576`!).
  - Result: Bevels mathematically cross over each other across the narrow waist and blade tips, producing bloated/pinched inner corners.

---

## 3. Material, UV & Environment Audit (`crossStage.ts:42–125, 152–162`)

| Property | Implementation | Verified Defect |
|---|---|---|
| Base color / Albedo | `color: 0xc41129` + crimson-to-black diagonal gradient canvas (`metalTex`) | **WRONG MATERIAL.** Live reference (`mc-e5e40a.webp`, `ref-05-turn.png`, `ref-12-spread.png`) is **dark brushed gunmetal/chrome steel** with crimson *reflection only on side bevels*. Local renders **bright red lacquered plastic**. |
| **UV Tiling Checkerboard Seam** | `ExtrudeGeometry` outputs raw world-unit UVs; `metalTex` uses non-seamless `createLinearGradient(0,0,512,512)` with `RepeatWrapping` | **VERIFIED (`local-06-turn.png`):** Visible **red-to-black rectangular checkerboard seams** cut straight down the middle of the front cross face! |
| Roughness / Anisotropy | `MeshStandardMaterial`, `roughness: 0.28` × `roughnessMap` (`42..110 / 255 = 0.16..0.43`) | Effective roughness drops to **`0.046–0.12`** (mirror-glossy), not brushed satin steel. `MeshStandardMaterial` does **not** support true anisotropic highlights (requires `MeshPhysicalMaterial` with `anisotropy`). |
| PMREM Environment | 4 flat `MeshBasicMaterial` strip planes baked via `pmrem.fromScene(envScene, 0.035)` | Environment never rotates smoothly relative to scroll/pointer; **`envScene` geometries and materials are never disposed** after `fromScene()` (minor GPU leak). |
| Orbiting text ring | `CylinderGeometry(1.78, 1.78, 0.44, 72, 1, true)` using `rctx.font = '700 138px "D", "I", sans-serif'` | (1) Drawn **immediately at construction** before confirming `document.fonts.ready` — risks baking fallback sans-serif permanently. (2) Solid bright red/white opaque letters cutting flatly across the cross, unlike the delicate translucent etched metallic ring in `ref-12-spread.png`. (3) Placed in the **wrong section** (`#turn` instead of `THE MARK`). |
| Interaction mismatch | `index.html:165` sets `data-cur="Turn"` on `#turnStage` | Custom cursor advertises **"TURN"**, yet `crossStage.ts` registers **zero pointer/drag handlers**. |

---

## 4. `#4a2a2e` Heading Word-Reveal Synchronization Defect

**Verified Runtime Proof (`#turnCrossText`):**

`main.css:937–942` correctly matches the unlit crimson-grey hex **`#4a2a2e`** and lit **`#fff`**. **However**, `updateRevealWords()` (`src/main.ts:69–91`) computes progress purely from `el.getBoundingClientRect().top` relative to `vh * 1.0 → vh * 0.42`. Because `.turn-stick` is `position: sticky; top: 0;` inside a `1,980px` (`220vh`) container, `#turnCrossText` remains pinned at `rTop = 620px` across the **entire sticky scroll distance**:

| `#turn` Scroll Fraction | `scrollY` | `#turnCrossText` `rTop` | Lit Words / Total |
|---|---|---|---|
| `0.00` | `5115px` | `620px` | **`12 / 22` (frozen)** |
| `0.25` | `5385px` | `620px` | **`12 / 22` (frozen)** |
| `0.50` | `5655px` | `620px` | **`12 / 22` (frozen)** |
| `0.75` | `5925px` | `620px` | **`12 / 22` (frozen)** |
| `1.00` | `6195px` | `620px` | **`12 / 22` (frozen)** |

**Compare with live reference:**
- `ref-11-turn-early.png` (`6100px`): `0` words lit (all `#4a2a2e`).
- `ref-05-turn.png` (`6800px`): `3` words lit (`The cross hangs`), remaining `#4a2a2e`.
- `ref-08-turn-full.png` (`7600px`): `22 / 22` words lit `#fff`.

### Additional `#turn` Typography Discrepancies
- `.turn-cap` uses monospace `M` locally (`local-06-turn.png`) instead of clean Inter `I` sans-serif (`ref-05-turn.png`).
- `.turn-bg { inset: 0 0 32% 0; }` clips the cross backdrop abruptly at 68% viewport height with zero animated wipe/glitch transition.
- `#turn` height is `220vh` (`1,980px`) locally vs. `320vh` (`2,880px`) live.

---

## 5. Summary Assessment

**Needs Targeted Reconstruction:**
1. Move the orbiting `"FALSE SAINT"` metallic cross ring into a dedicated `400×500` WebGL canvas inside `THE MARK` card (`#spread`) with wispy red smoke swirls and gunmetal/chrome shading.
2. Replace `ExtrudeGeometry` flat slab with a **custom faceted diamond-ridge buffer geometry** following the full ~110-point curved `CROSS_PATH` contour, fixing self-intersecting bevels and eliminating the diagonal gradient UV checkerboard seam.
3. Switch material to dark gunmetal/chrome `MeshPhysicalMaterial` (`metalness: 1.0`, `roughness: 0.22–0.32`, `anisotropy: 0.6`, brushed micro-scratch roughness/normal maps) with subtle crimson side-bevel rim bounce.
4. Synchronize `#turnCrossText` word illumination to `sectionProgress(turnSec)` (not sticky `r.top`).
5. Implement actual drag-to-turn interaction or remove the misleading `data-cur="Turn"` label.
