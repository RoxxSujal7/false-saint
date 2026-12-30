# Animation Component Inventory

| Component | Source File | Trigger Type | Mechanism | WebGL Context |
|---|---|---|---|---|
| Gate doors & EQ | `src/styles/main.css`, `src/main.ts` | Click + `transitionend` | CSS `transform` (`720ms`) | None |
| Hero Saint bust | `src/visuals/saintStage.ts` | Time + Pointer + Scroll | `MeshStandardMaterial` sculpted plane + shaders | `#gl` |
| Hero `pray louder` | `src/visuals/saintStage.ts` | Time post-gate | **Defect:** baked RGB + additive blur; **Target:** true bare-chest + stroke-mask reveal | `#gl` |
| Hero wordmark & bottom | `src/styles/main.css` | CSS + post-gate | Fixed overlay behind `#gl` Saint | None |
| Creed reveal & seal | `src/main.ts`, `src/styles/main.css` | Scroll + Time | `sectionProgress` word illumination + CSS `sealSpin` | `#gl` |
| Lineup dissolve & hover | `src/visuals/saintStage.ts`, `src/styles/main.css` | Scroll + Hover | 28-band `alphaMap` + CSS `opacity`/`transform` | `#gl` |
| Timetable hover & spray | `src/styles/main.css`, `src/visuals/sprayMarks.ts` | Hover + Static 2D | CSS `:has()` arrow + `drawSprayOval` | None |
| Turn Saint→Cross | `src/visuals/crossStage.ts` | Scroll + Drag + Time | Clip plane morph + slice shader + physical cross | `#turn-gl` |
| The Mark card | `src/visuals/markStage.ts` | Time + Bass | Domain-warped smoke shader + cross | `#mark-gl` |
| Main Stage LED wall | `src/visuals/stageFilm.ts` | Scroll + Time + Bass | 4-mask shader alternating `stage_face`/`stage_cross` | `#stageCanvas` |
| Cinder Hall wireframe | `src/visuals/hallWireframe.ts` | Scroll + Click + Drag | Orthographic CAD lines + `NOW` occlusion group | `#hdc` |
| Tickets chalk arc | `src/visuals/sprayMarks.ts`, `src/main.ts` | Scroll | Deterministic clockwise `Canvas2D` arc | None |
| Custom cursor | `src/main.ts`, `src/styles/main.css` | Pointer | Composited `translate3d` pill | None |
| Audio analyser | `src/audio/engine.ts` | User interaction | Native Web Audio API (`getBassLevel()`) | None |
