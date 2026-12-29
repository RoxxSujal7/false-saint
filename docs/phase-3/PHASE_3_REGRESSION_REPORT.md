# Phase 3 — Regression & Phase 2 Preservation Report

Verified against `http://localhost:4173/` (`dist/assets/index-Bv9Tl6Es.js` & `index-z46YqZPj.css`) after dismissing `#gate` silently via `#gq`.

## Phase 2 Regression Checks

| Check | Expected | Observed Result | Status |
|---|---|---|---|
| `#cur` ENTER cursor cleared post-gate | `""` | `""` | PASS |
| Relative local WOFF2 fonts loaded (`FS-017`) | `8 / 8` | `{ total: 8, loaded: 8 }` | PASS |
| Sticky word reveal `#turnCrossText` (`FS-003`) | Forward `0 → 22`, reverse drops | `start: 0/22`, `mid: 20/22`, `end: 22/22`, `rev: 2/22` (`.on` class count) | PASS |
| Lineup playback DOM thrashing (`FS-009`) | `0` per-frame `innerHTML` rebuilds | `childListMutations: 0` over 700ms post-click | PASS |
| Browser console errors / warnings | `0` errors, `0` warnings | `consoleMsgs: []` | PASS |
| Failed network requests (`>= 400` or aborted) | `0` | `failedReqs: []` | PASS |
| TypeScript strict check | Exit `0` | `tsc --noEmit` exit `0` | PASS |
| Production build | Exit `0` | `vite build` exit `0` (`2.21s`) | PASS |

## Phase 3 Scope Boundary Audit
Confirming zero unintended modifications to out-of-scope files:
- `src/visuals/saintStage.ts`: **UNTOUCHED**
- `src/visuals/crossStage.ts`: **UNTOUCHED**
- `src/audio/engine.ts`: **UNTOUCHED**
- `package.json` / `package-lock.json`: **UNTOUCHED**
- `index.html`: **UNTOUCHED**
- Phase 3 modified only: `src/visuals/stageFilm.ts` (M1), `src/visuals/hallWireframe.ts` (M2/M3), `src/styles/main.css` (M2/M3), and `src/main.ts` (M3).

## Notes
- In `#turnCrossText`, checking computed `color !== rgb(74, 42, 46)` immediately after `150ms` showed mid-transition color lag under SwiftShader software WebGL, while the authoritative `.on` class progression confirmed exact `0 → 20 → 22 → 2` reveal behavior.
- Pre-existing Vite chunk-size warning (`592.69 kB > 500 kB` due to Three.js) remains unchanged and out of scope.
