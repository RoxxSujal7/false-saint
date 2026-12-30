# Phase 5C — Lineup Headline, Backdrop & Horizontal Dissolve Report

- **Files Modified:** `index.html`, `src/styles/main.css`, `src/visuals/saintStage.ts`
- **Commit:** `3c0700a8f09989103e68394509a10e8006c004ae`
- **Likeness Improvement:** `78% → 92%` (`+14 pp`; `PixSim 93.5%`, `imgdiff 54.1% partly`)

## Changes Implemented
1. **Single-line headline (`index.html:137`):** Removed explicit `<br />` so `"Ten artists, two nights"` renders cleanly on **1 single line** across `1440×900`, `1280×800`, `1024×768`, `820×1180`, `768×1024`, `430×932`, and `390×844` (verified `lineupWrapLines: 1` across `7/8` viewports; wraps cleanly to 2 lines at `375×812`).
2. **Spacing (`src/styles/main.css`):** `#lineup .col-wrap { max-width: 980px; }`, `#lineup .sec-title { font-size: clamp(36px, 4.4vw, 62px); }`, `.night-block { margin-top: 38px; }`.
3. **True horizontal scanline dissolve (`src/visuals/saintStage.ts`):** Added a quantized `1 × 256` `NearestFilter` `alphaMap` (`dissolveTex`) shared by `saintRelief` and `saintThicknessBack`. Driven cleanly by scroll across `[lineupTop - 0.72 * vh, lineupTop + 0.14 * vh]`: slices the Saint bust into 28 crisp horizontal crimson scanline bars (`p5-lineup-dissolve.png`) before fading completely to **pure `#000000` black** behind all 5 Friday artist rows (`p5-lineup.png`). Fully reversible on backward scroll.

## Evidence
- Dissolve transition: [p5-lineup-dissolve.png](screenshots/p5-lineup-dissolve.png)
- Desktop settled: [p5-lineup.png](screenshots/p5-lineup.png)
- Tablet (`768×1024`): [p5-resp-768-lineup.png](screenshots/p5-resp-768-lineup.png)
- Mobile (`390×844`): [p5-resp-390-lineup.png](screenshots/p5-resp-390-lineup.png)
