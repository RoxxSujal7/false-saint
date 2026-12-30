# Phase 7 — Baseline Verification Snapshot

- **Date:** 2026-12-30
- **Repository:** `https://github.com/RoxxSujal7/false-saint`
- **Branch:** `main` (tracking `origin/main`)
- **Starting `HEAD` / Remote `HEAD`:** `43bab324c82a0d1bbb7ea5787a06f9c2cf355291` (clean working tree)
- **Dev server:** `http://localhost:5173/` → HTTP `200`

## Live Asset Investigation Breakthrough (`VF-014`)
- Inspected public `https://falsesaint.space/` HTML & `assets/js/app-c98d89.js` (`1,119,143` B) + `extras-32c743.js` (`10,610` B):
  - `assets/img/` references in JS: `g_room_crypt-62eb12.jpg`, `g_room_nave-863da0.jpg`, `hall_base4-08b3e4.webp`, `ph_booth2-46e7a9.webp`, `ph_crowd2-c27bfd.webp`, `ph_wall3-f8581a.webp`, `st_front-7fa3ad.webp`, `stage_cross-b5ca59.webp`, `stage_face-085e9b.webp`.
  - `3d:` external model references (`.glb`/`.gltf`/`.obj`/`.bin`): **`[]` (none)**.
  - `st_side` / `st_back` references: **`none`** — confirms `st_side-1.webp` and `st_back.webp` were never external asset files on the live site (the live site embeds procedural/inline 3D data inside `app-c98d89.js`, which we do **not** copy).
- Captured live reference screenshots (`p7-ref-1440-creed.png`, `p7-ref-768-hero.png`, `p7-ref-390-hero.png`, `p7-ref-390-lineup.png`).

## Phase 6 Baseline Scores
- Weighted desktop (11 sections): **`93.46%`** (gap to `95.00%`: **`1.54 pp`**)
- Unweighted desktop mean: **`93.1%`**
- Full-screen Menu (excl.): **`~95%`**
- Tablet (carried): **`86.8%`** · Mobile (carried): **`84.3%`** · Composite: **`91.6%`**
