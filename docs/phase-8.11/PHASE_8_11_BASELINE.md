# Phase 8.11 — Baseline & Repository State

- **Project:** False Saint — Underground Techno Festival
- **Workspace:** `c:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`
- **Live Reference:** `https://falsesaint.space/`
- **GitHub Remote:** `https://github.com/RoxxSujal7/false-saint` (`origin`, branch `main`)
- **Author Identity:** `roxxsujal7 <sujalsah9@gmail.com>`
- **Starting `HEAD` == `origin/main`:** `28533843ae6f1ac68cd3214928b4502b83de669c`
- **Prior Phase 8.10 Production Commit:** `0df164fd59d39c08403dc19dd96162a588b97d7c` (`perf(phase-8.10): batch 3-phase rAF loop, dedup style writes & cache Saint layout`)
- **Prior Phase 8.9 Baseline Commit:** `01b6039ee0c2220432498f47c95b1373418603e0` (code: `c490a74`)
- **Engine / Dependencies:** `three: ^0.172.0` (unchanged); zero new npm dependencies added.
- **Architectural Invariants Preserved:** `5` WebGL2 contexts + `3` 2D canvases = `8` total after full scroll; lazy dynamic-import stages (`6 → 8`); Phase 8.8 WCAG fixes; Phase 8.9 sticky `#foot` & SaintStage ROI; Phase 8.10 3-phase Read→Write→Render `loop()`.

## Pre-Existing Untracked Artifacts Preserved Untouched
- `docs/tool-evaluations/`
- `docs/phase-8.4/comparisons/dense/`
- `docs/phase-8.4/comparisons/responsive/`
- `docs/phase-8.4/comparisons/video_live/`
- `docs/phase-8.4/comparisons/video_local/`
- `docs/phase-8.4/comparisons/p84-smk-*.png` (9 PNGs)

## Worktree Isolation Verification
- `package.json`, `package-lock.json`, and `vite.config.ts` were verified byte-identical between `01b6039` and `HEAD` (`2853384`).
- Variant `A` (`01b6039`) was built from a temporary detached worktree to `C:\Users\sujal\AppData\Local\Temp\fs-p811-dist-a` (`2.12s`, `index-CGaBJjFd.js`), then the junction was unlinked and the worktree cleanly removed.
- Post-benchmark temporary directories (`fs-p811-dist-a`, `fs-p811-out`) were removed and confirmed absent (`dist-a=False`, `out=False`).

## Phase 8.11 Production Diff Scope
- **Only `1` tracked source file modified:** `src/main.ts` (`+6/-2` lines in `onVisibilityChange`: adding `markHallRailDirty();` when `!pageHidden`).
- **Post-fix build:** `npx tsc --noEmit` exit `0`, `vite build` `3.46s`, serving `dist/assets/index-U554Rbtx.js` (`597,776` bytes; gzip `155.74 kB`) and `dist/assets/index-Dw55UmH7.css` (`48,047` bytes).
