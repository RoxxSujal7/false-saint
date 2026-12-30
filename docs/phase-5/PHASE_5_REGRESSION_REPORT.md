# Phase 5 — Build, Regression & Boundary Report

| Check | Result | Evidence |
|---|---|---|
| `npx tsc --noEmit` | **PASS** | Exit `0`, zero errors |
| `npm run build` | **PASS** | `2.72s`, `dist/assets/index-CQbLf-Y1.css`, `dist/assets/index-BgqBvg4z.js` (`585.91 kB`) |
| Browser console | **PASS** | `consoleMsgs: []` (`0` errors, `0` warnings) |
| Failed network requests | **PASS** | `failedReqs: []` (`0` failed or `>= 400`) |
| Local WOFF2 fonts | **PASS** | `8 / 8` loaded |
| `#cur` post-gate cursor | **PASS** | `""` |
| All 5 WebGL stages present | **PASS** | `hasGl`, `hasTurnGl`, `hasMarkGl`, `hasStageCanvas`, `hasHallCanvas` all `true` |
| 8-viewport responsive matrix | **PASS** | `overflowX: false` across all `8/8` viewports |
| Zero runtime hotlinks | **PASS** | Recovered `stage_face-085e9b.webp` stored locally in `public/assets/img/` |

## Protected Phase 1–4 Files Untouched
- `src/visuals/crossGeometry.ts`: **UNTOUCHED**
- `src/visuals/crossStage.ts`: **UNTOUCHED**
- `src/visuals/markStage.ts`: **UNTOUCHED**
- `src/visuals/hallWireframe.ts`: **UNTOUCHED**
- `src/audio/engine.ts`: **UNTOUCHED**
- `package.json` / `package-lock.json`: **UNTOUCHED**

## Bug Discovered Out of Scope (Logged for Phase 6)
- Clicking `#mnb` toggles `#menu.className = "open"` and `aria-hidden="false"`, **but CSS leaves `opacity: 0; visibility: hidden;`** (so the menu overlay stays invisible). Logged for Phase 6 fix without violating Phase 5 boundaries.
