# Phase 7.2 — Main Stage LED Film Report (`P72-06`)

- **Source inspected:** `src/visuals/stageFilm.ts`
- **Sequence verified:** `14.0s` continuous cycle (`fract(uTime / 14.0 + uProgress * 0.18)`):
  - `~58%` (`~8.1s`) original closed-eyes cracked-stone `stage_face-085e9b.webp` with gentle breathing drift.
  - `~28%` (`~3.9s`) 16-frame `8×2` `stage_cross-b5ca59.webp` spritesheet (`mod(uTime * 2.2 + uProgress * 12.0, 16.0)` → `~7.3s` per full spin).
  - Crisp horizontal block-glitch bridges between segments; `12×7` LED cabinet seams preserved; zero strobing.
- **Matches reference timing:** `22_stage_face_open_60s` → `24_stage_cross_mid_65s` → `26_stage_face_return_67s`.
- **Regression capture:** `screenshots/local-after/p72-stage.png`. **Preserved untouched.**
