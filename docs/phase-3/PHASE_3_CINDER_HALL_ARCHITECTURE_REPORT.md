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
