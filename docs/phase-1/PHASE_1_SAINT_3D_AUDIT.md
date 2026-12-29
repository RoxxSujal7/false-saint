# Phase 1 — Priority One: Winged Saint 3D Forensic Audit

**Source File:** `src/visuals/saintStage.ts` (475 lines)  
**Canvas:** `<canvas id="gl">` (fixed full-viewport, `z-index: 0`)  
**Source Texture:** `public/assets/img/st_front-405d16.webp` (86,308 B; `960×1200` fallback `img` in `index.html:99`)  
**Reference Captures:** `docs/phase-1/screenshots/ref/ref-02-hero.png`, `ref-04-creed.png`, `ref-09-lineup.png`, `ref-10-timetable.png`  
**Local Captures:** `docs/phase-1/screenshots/local/local-02-hero.png`, `local-03-creed.png`, `local-04-lineup.png`, `local-05-timetable.png`, `local-resp-768-hero.png`, `local-resp-390-hero.png`, `local-resp-375-hero.png`

---

## 1. Geometry & Topology Audit (`saintStage.ts:216–329`)

| Property | Measured / Source Value | Verification |
|---|---|---|
| Construction method | Single displaced `THREE.PlaneGeometry(4.55 * aspect, 4.55, 112, 136)` + cloned flat-offset backing plane (`z = -0.14`) | VERIFIED (`saintStage.ts:221, 241, 314`) |
| Grid resolution | `113 × 137 = 15,481` vertices per shell (`30,962` total) | VERIFIED |
| Triangle count | `112 × 136 × 2 = 30,464` tris front + `30,464` tris back = **`60,928` triangles** | VERIFIED |
| Side / edge stitching | **NONE** — open gap between `saintRelief` and `saintThicknessBack` at oblique angles | VERIFIED (`saintStage.ts:313–326`) |
| Heightfield source | 2D canvas `ctx.filter = 'blur(5px)'` draw of `st_front-405d16.webp`, plus analytical Gaussian `cranium + torso + wingSweep` | VERIFIED (`saintStage.ts:235, 260–266`) |
| Surface normals | Recomputed via `geo.computeVertexNormals()` after Z displacement | VERIFIED (`saintStage.ts:270`) |
| Wing & feather geometry | **No discrete wing or feather meshes.** Flat silhouette cutout with alpha-tested edges (`alphaTest: 0.08` front, `0.14` back) | VERIFIED (`saintStage.ts:300, 320`) |
| Back & side profile geometry | **Completely absent.** No ear, profile jaw, skull back, or swept rear wing volume exists in the mesh. | VERIFIED (`local-03-creed.png` vs `ref-04-creed.png`) |

### Critical Geometry Comparison vs. Live Reference
- **Live `ref-04-creed.png`:** Rotating into Creed turns the Saint into a **true 90° side profile facing right** — sculpted ear, chin, nose bridge, lips, rounded shoulder, and swept back wing silhouette.
- **Live `ref-10-timetable.png`:** Further down in Timetable, the Saint turns further to show the **rear/top of its wings and skull**.
- **Local `local-03-creed.png`:** Because the geometry is a front-facing 2D photo plane, rotation is artificially capped at `-easedShift * 0.34` rad (`≈ -19.5°`). Even at max scroll it remains a front-facing bust staring directly through the Creed headline!
- **Note on baked image artifacts:** `st_front-405d16.webp` itself exhibits a sharp center scalp seam and faceted polygons on the inner wing ridges, which are carried straight into the mesh texture.

---

## 2. Materials & Texture Audit (`saintStage.ts:272–326`)

| Property | Value | Defect / Impact |
|---|---|---|
| Base material | `MeshStandardMaterial` (`roughness: 0.64`, `metalness: 0.08`) | Accepts dynamic lights *on top of* an image (`st_front-405d16.webp`) that **already has baked red key light and pitch-black left shadow**. Double-lighting crushes the shadow wing and muddies the midtones. |
| `"pray louder"` chest paint | Same `map` texture, **no emissive mask** | **VERIFIED (`local-02-hero.png` vs `ref-02-hero.png`):** On the live hero, `"pray louder"` glows hot white/pink with horizontal bloom streak. Locally, directional red lighting + `emissive: 0x3a020a` crushes the white spray paint into dim murky crimson! |
| `bumpMap` | `256×256` random uniform noise (`112 + Math.floor(Math.random() * 32)`) repeated `4×5` | **Not a plaster bump/normal map.** Generates uniform pixel grit rather than sculpted plaster crevices/pores. |
| `alphaTest` + `transparent` | `alphaTest: 0.08` (front), `0.14` (back) + `opacity = alpha` | During fadeout, hard alpha-cutoff silhouettes stay visible while opacity drops; backing shell uses `DoubleSide` with a different `alphaTest`, producing fringe mismatch. |
| `emissiveMap` | Full `tex` tinted `0x3a020a` (`emissiveIntensity: 0.22–0.84`) | Makes unlit shadow cavities glow uniformly red instead of holding true chiaroscuro blacks. |

---

## 3. Lighting, Post-Processing & Atmospheric Effects (`saintStage.ts:64–191`)

| Element | Implementation | Defect vs. Live Reference |
|---|---|---|
| Ambient light | `AmbientLight(0x160205, 0.78)` | Mild dark red fill. |
| Key / Rim / Back lights | `DirectionalLight(0xff2c48, 3.0)`, `PointLight(0xde122c, 15)`, `PointLight(0xff1434, 14)`, cool fill `DirectionalLight(0x28060b, 0.9)` | **No white specular highlight peak.** Live `ref-02-hero.png` blows the right wing edge to bright hot pink-white. Local right wing stays flat saturated brick red. |
| Shadow mapping | **Disabled** (`renderer.shadowMap.enabled` never set) | Zero self-shadowing across nose/brow/wings. |
| Volumetric wing bloom (`streakMesh`) | Flat `PlaneGeometry(8.2, 4.8)` at `(1.75, 0.68, -1.35)` with vertical `sin`/`cos` alpha gradient | **Visibly missing / ineffective** in `local-02-hero.png`. Live `ref-02-hero.png` shows strong **horizontal motion-streak bloom** radiating off BOTH the right wing AND `"pray louder"`, over a rich deep burgundy-black background haze. |
| Embers (`THREE.Points`) | `80` square points (`AdditiveBlending`, `opacity: 0.38`) | Opacity never multiplies by `alpha` during fadeout — snaps off abruptly when `alpha <= 0.01` (`saintStage.ts:392`). |
| Film grain / vignette (`grainPlane`) | World-space `PlaneGeometry(20, 13)` at `z = 2.1`, `renderOrder = 10`, `hash(vUv * 680.0 + fract(uTime * 11.0))` | World-space quad rather than screen-space post-pass; on narrow/tall mobile ratios or during camera changes, world plane covers inconsistently; black `NormalBlending` vignette dims the Saint rather than lifting subtle burgundy film grain haze. |
| Lineup dissolve | Simple global opacity fade starting at `nights2Top - h * 0.45` | **VERIFIED (`local-04-lineup.png` vs `ref-09-lineup.png`):** Live site slices the Saint into horizontal red scanline strips behind the Lineup header so artist rows sit on crisp `#000`. Local keeps the full bright red Saint face behind `CRYPT`/`NAVE`/`BPM`/`▶ PLAY`. |

---

## 4. Camera, Framing & Stacking Defects

- **Camera:** `PerspectiveCamera(32, aspect, 0.1, 60)` at `(0, 0.18, 7.5)` desktop / `z = 9.2` mobile (`<= 760px`).
- **VERIFIED Framing Defect (Desktop `1440×900`, `local-02-hero.png`):** Left wing tip is **clipped off the top viewport edge** (`saintGroup.position.y = 0.28`, `scale = 0.92`, `planeH = 4.55`). In `ref-02-hero.png`, the entire left wing sits cleanly inside the header clearance.
- **VERIFIED Framing Defect (Mobile `390×844` / `375×812`):** Both upper wing tips clip off left/right edges at `z = 9.2`.
- **VERIFIED Stacking Context Bug (All Viewports, worst on Mobile `local-resp-390-hero.png`):** `.hero-wordmark` has `z-index: -2` inside `<section id="hero">` inside `<main>` (`z-index: 2`), while `#gl` sits at `z-index: 0` outside `<main>`. CSS traps `.hero-wordmark` **ABOVE** `#gl`. On desktop this is masked slightly by spacing (though `"False Saint"` still sits wide apart instead of tucking behind the wings like `ref-02-hero.png`). On mobile it renders giant white `"False / Saint"` **straight across the Saint's eyes and nose**.
- **VERIFIED Unmatched Control:** `index.html:102–107` adds `"000 Hold to raise the light"` directly over the hero bottom center. The live site (`ref-02-hero.png`) has **no such button**, and at `768×1024` and `375×812` this button **directly collides with hero metadata**.

---

## 5. Summary Assessment

**Needs Architectural Reconstruction (not mere tuning):** A displaced 2D front photo plane (`st_front-405d16.webp`) physically cannot produce the live site's true side profile (`ref-04-creed.png`) or back-wing rotation (`ref-10-timetable.png`). Phase 2 must either: (a) source/create a true sculpted 3D winged bust (`.glb`/`.gltf`) with clean albedo separated from baked directional lighting, or (b) honestly document a multi-angle / procedural silhouette-and-profile reconstruction strategy that eliminates the baked-red double-lighting and restores clean hero framing, hot-white `"pray louder"` emission, horizontal wing streaks, lineup scanline dissolve, and wordmark layering.
