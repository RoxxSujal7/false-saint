# Phase 8.9 — Initialization Dependency Graph

## Baseline (Before Phase 8.9 — Eager Single-Chunk Chain)
```text
index.html
 └─ src/main.ts (boot() — synchronous)
     ├─ src/data/festival.ts
     ├─ src/audio/engine.ts
     ├─ src/visuals/sprayMarks.ts
     ├─ src/visuals/saintStage.ts   [EAGER]
     │   ├─ #gl WebGL2 renderer + Saint bust + img.onload CPU loops
     │   └─ src/visuals/crossGeometry.ts + orbitalGlyphData.ts [EAGER for Footer!]
     │       └─ PMREM #1 + 3×512² textures + Cross Geo + 24 extruded glyphs
     ├─ src/visuals/crossStage.ts   [EAGER] -> PMREM #2 + 3×512² + 24 glyphs
     ├─ src/visuals/markStage.ts    [EAGER] -> PMREM #3 + 3×512² + 24 glyphs
     ├─ src/visuals/stageFilm.ts    [EAGER] -> 6 WebP textures + 4-mask shader
     └─ src/visuals/hallWireframe.ts [EAGER] -> isometric brickworks + sprites
```
*Result:* All **5** WebGL2 contexts, **3×** `PMREMGenerator.fromScene()`, **9×** `512×512` procedural textures, and **72×** beveled `ExtrudeGeometry` glyph extrusions ran synchronously inside `boot()`.

## Final (Phase 8.9 — Intelligent Lazy Initialization)
```text
index.html
 └─ src/main.ts (index-CGaBJjFd.js — ONLY script loaded on boot!)
     ├─ src/data/festival.ts, audio/engine.ts, sprayMarks.ts
     ├─ src/visuals/saintStage.ts   [EAGER — Hero/Gate/Creed ready frame 1]
     │   └─ ensureFooterCross()     [LAZY via #faq preloadIo (1200px) / [data-go]]
     │       └─ dynamic import('./crossGeometry') -> PMREM + 24 glyphs (shared chunk)
     ├─ dynamic import('./visuals/crossStage')    [LAZY via #turn preloadIo (1200px) / [data-go]]
     ├─ dynamic import('./visuals/markStage')     [LAZY via #spread preloadIo (1200px) / [data-go]]
     ├─ dynamic import('./visuals/stageFilm')     [LAZY via #stage preloadIo (1200px) / [data-go]]
     └─ dynamic import('./visuals/hallWireframe') [LAZY via #hallScroll preloadIo (1200px) / [data-go]]
```
**Key design win:** `main.ts` uses `import type` for the 4 deferred stage classes, and `saintStage.ts` removed its top-level static `crossGeometry` import — cleanly splitting all 5 deferred modules out of the initial Vite entry chunk with zero circular dependencies and zero new renderers.
