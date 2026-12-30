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
