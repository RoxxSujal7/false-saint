# Phase 4 — Build, Regression & Safety Report

| Check | Result | Evidence |
|---|---|---|
| `npx tsc --noEmit` | **PASS** | Exit code `0`, zero errors |
| `npm run build` | **PASS** | Exit code `0` (`3.02s`, `dist/assets/index-B9JD2Xv7.css`, `dist/assets/index-Bkx_51LI.js` `580.30 kB`) |
| Browser console | **PASS** | `consoleMsgs: []` (`0` errors, `0` warnings) |
| Network requests | **PASS** | `failedReqs: []` (`0` failed or `>= 400`) |
| Local WOFF2 fonts | **PASS** | `8 / 8` loaded |
| `#cur` post-gate cursor | **PASS** | `curText: ""` |
| Active WebGL stages | **PASS** | `hasStageCanvas: true`, `hasHallCanvas: true`, `hasTurnGl: true`, `hasMarkGl: true` |
| Drag-to-turn `#turnStage` | **PASS** | Visually confirmed rotation change in `p4-turn-dragged.png` |
| `#turnCrossText` reveal | **PASS (visual)** | Visually verified `0 → ~11 → 22/22` in `p4-v2-turn-early/mid/late.png` and `p4-resp-768-turn-settled.png` |
| Resource lifecycle | **PASS (code review)** | All geometries, materials, textures, PMREM `envScene`/`envRT`, `pmrem`, and pointer/context/reduced-motion listeners disposed on teardown |
| Context loss / restore | **PASS (wired)** | Both `CrossStage` and `MarkStage` implement `webglcontextlost` + `webglcontextrestored` with `mc-e5e40a.webp` fallback |

## Out-of-Scope Files Preserved Untouched
- `src/visuals/saintStage.ts`: **UNTOUCHED**
- `src/visuals/stageFilm.ts`: **UNTOUCHED**
- `src/visuals/hallWireframe.ts`: **UNTOUCHED**
- `src/audio/engine.ts`: **UNTOUCHED**
- `package.json` / `package-lock.json`: **UNTOUCHED**

## Flagged Observation (Out of Phase 4 Scope)
- Clicking `Menu` updates header text to `Close`, though the full-screen menu overlay did not visually appear in `p4-menu-overlay.png` after `500ms`. Logged for Phase 6 triage.
- Pre-existing Vite chunk-size warning (`580.30 kB > 500 kB`, down from `592.69 kB` due to removing `ExtrudeGeometry`) remains unchanged.
