# Local Implementation Audit (`http://localhost:5173/`)

- **Baseline commit:** `f921c31764b5081889c336db66502c60faead06e` (`main == origin/main`)
- **Measured local section geometry (`1916 × 1046`):**
  - `heroH`: `1046px` (`100vh`)
  - `creedTop`: `1046px`, **`creedH`: `2092px` (`200vh`, `-418px` shorter than live)**
  - `lineupTop`: `3138px`, `nights2Top`: `4418px`
  - `turnTop`: `5485px`, **`turnH`: `2301px` (`220vh`, `-1046px` shorter than live)**
  - `spreadTop`: `7786px`, `stageTop`: `10944px`, `hallTop`: `12880px`, `ticketsTop`: `15247px`, **`scrollH`: `17556px` (`-3505px` shorter than live)**
- **Animation drivers mapped (`src/`):**
  - **Saint Hero/Creed/Lineup (`src/visuals/saintStage.ts`):** Single WebGL renderer (`#gl`), `MeshStandardMaterial` over `112×136` sculpted plane displaced from `st_front-405d16.webp`. **Critical bug found:** `pray louder` white paint is baked statically in both `map` and `emissiveMap`; `glowMat` only sweeps an additive blur blob over already-visible graffiti! Also `wingWhiteLight` (`0xffdce6`, `1.05`) shifts crimson plaster toward salmon-peach.
  - **Wordmark & Hero bottom (`src/styles/main.css`):** `.hero-wordmark` capped at `270px` (too small on `1916×1046`); `.hero-bottom` has no post-gate fade-in.
  - **Turn Cross (`src/visuals/crossStage.ts`):** Scroll-driven `VF-015` Saint→Cross clip morph + gunmetal cross + orbital ring (`220vh` chamber feels slightly rushed vs live `320vh`).
  - **The Mark (`src/visuals/markStage.ts`):** Domain-warped crimson smoke shader + faceted cross + ring.
  - **Main Stage (`src/visuals/stageFilm.ts`):** 4-mask closed-eyes `stage_face` + alternating `stage_cross` spritesheet.
  - **Cinder Hall (`src/visuals/hallWireframe.ts`):** Orthographic CAD wireframe + Phase 7 `NOW` solid black gable occlusion + crimson transom doorway.
  - **Sprays (`src/visuals/sprayMarks.ts`):** Deterministic clockwise scroll-driven chalk arc on Tickets + static oval on Timetable.
  - **Cursor (`src/main.ts`):** Composited `translate3d`, cleared on `mouseleave`/`blur`/`pointermove`, **not** cleared on `scroll`.
