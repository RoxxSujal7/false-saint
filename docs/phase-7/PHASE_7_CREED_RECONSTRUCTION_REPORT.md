# Phase 7 — Creed Side-Profile Reconstruction Report (`VF-014`)

- **Section:** `#creed` (`6%` desktop section weight)
- **Phase 6 Baseline:** `83%` (`4.98` weighted pts)
- **Issue ID:** `VF-014` (P0)
- **Asset Provenance:** Procedural pose, lighting, and framing reconstruction from the existing local sculpted relief `public/assets/img/st_front-405d16.webp`. **Not** an original recovered side-profile asset.

## 1. Exhaustive Upstream Asset Investigation

Inspected the public live website (`https://falsesaint.space/`) HTML and JavaScript bundles (`app-c98d89.js`, `1,119,143` B; `extras-32c743.js`, `10,610` B):

- **External `assets/img/` list:**
  - `g_room_crypt-62eb12.jpg`
  - `g_room_nave-863da0.jpg`
  - `hall_base4-08b3e4.webp`
  - `ph_booth2-46e7a9.webp`
  - `ph_crowd2-c27bfd.webp`
  - `ph_wall3-f8581a.webp`
  - `st_front-7fa3ad.webp`
  - `stage_cross-b5ca59.webp`
  - `stage_face-085e9b.webp`
- **External 3D model files (`.glb` / `.gltf` / `.obj` / `.bin`):** `[]` (none).
- **`st_side` / `st_back` references:** None (`st_side-1.webp` and `st_back.webp` return HTTP `404` and were never external image files on the live site).
- **Conclusion:** The live site embeds proprietary 3D mesh/data inline inside `app-c98d89.js`. Following project ethics and engineering discipline, we did **not** copy, extract, or redistribute proprietary bundled 3D data.

## 2. Reconstructed Changes (`src/visuals/saintStage.ts`)

Compared `docs/phase-5/video-forensics/keyframes/08_creed_full_28s_f0840.jpg` and fresh live capture `docs/phase-7/screenshots/reference/p7-ref-1440-creed.png` against Phase 6 local capture:

- Tucked the Saint bust deeper into the lower-right (`targetX = easedShift * (isMobile ? 0.55 : 2.75)`, `targetY = 0.22 - easedShift * 0.78`, `rotation.y = -easedShift * 0.84`, scale `+0.28`).
- Darkened frontal `keyLight` (`creedDark = Math.max(0.03, 1 - easedShift * 0.96)`) so the cheek no longer washes out behind the Creed copy.
- Boosted deep crimson rim `backLight` (`+10`) to echo the dramatic dark-crimson rear edge lighting in the live reference.
- Kept the full editorial Creed headline, body copy, spinning circular seal, and word-by-word scroll illumination intact.

## 3. Honest Assessment & Remaining Limitation

- **Before (`P6`):** Brighter frontal bust overlapping closer to the center behind the copy (`83%`).
- **After (`P7`):** Darker, crimson-rimmed, deeper lower-right rotated relief leaving the copy cleanly readable and establishing strong tonal continuity with the live reference (`p7-ok-1440-creed.png`).
- **Remaining gap:** Because `st_front-405d16.webp` is a frontal sculpted relief rather than a full 360° 3D mesh, the exact nose/ear/wing side-profile silhouette visible in `p7-ref-1440-creed.png` cannot be duplicated without either a genuine external side-profile asset or sculpting a new custom 3D statue mesh from scratch.
- **Evidence files:** `docs/phase-7/screenshots/reference/p7-ref-1440-creed.png`, `docs/phase-7/screenshots/local/p7-ok-1440-creed.png`, `docs/phase-7/comparisons/cmp_creed_1440.jpg`, `docs/phase-7/comparisons/cmp_creed_live_1440.jpg`.
- **Status:** **`MITIGATED` / Procedurally Reconstructed (honestly capped below 100%).**
