# Phase 8.10 — Hot-Path Source Audit

| Site (Baseline) | Issue Found | Action Taken |
|---|---|---|
| `src/main.ts` `loop()` (`--stage-dk`/`--stage-py`) | `querySelector('.stage-stick')` every frame; unconditional CSS writes | **FIXED** — cached `stageStickEl` + `lastStageDk`/`lastStagePy` |
| `src/main.ts` `loop()` (`#creedp`) | `getElementById('creed')` every frame | **FIXED** — cached `creedEl`, gated read on `saintActive` |
| `src/main.ts` `loop()` (`ttPanelEl`) | Unconditional `--tpy`/`--tt-op` writes even off-screen | **FIXED** — gated read on `visibleSaintSections.has(nights2Sec)` + value dedup |
| `src/main.ts` `loop()` (`spreadParallaxImgs`) | Interleaved per-image rect read → `--pp` write unconditionally | **FIXED** — batched reads in Phase 1, deduped writes via `spreadParallaxCache` |
| `src/main.ts` `syncHallRail()` | Read `activeItem.offsetTop`/`offsetHeight` and wrote `--ry`/`--rh` every single frame | **FIXED** — sticky `hallRailNeedsSync` + `450 ms` transition tracking window (matching `.hm-detail` `0.35s`) in Phase 1/2 |
| `src/main.ts` `updateRevealWords()` | Interleaved read/write across all `.reveal-words` groups at end of Phase 2 | **FIXED** — split into `measureRevealWordCounts` (Phase 1) & `applyRevealWordCounts` (Phase 2) + `lastLitCount` dedup; removed unused `getSectionProgress` |
| `src/main.ts` `tixArc` | Re-rendered 2D canvas even when `arcP` unchanged, inside Phase 2 | **FIXED** — moved to Phase 3 + `Math.abs(arcP - lastTixArcP) > 0.001` guard |
| `src/visuals/saintStage.ts` `render()` | Called `getElementById` 4×/frame + read `offsetHeight`/`offsetTop` every frame | **FIXED** — cached refs & metrics via `refreshLayoutMetrics()` (called in Phase 1), invalidated on `resize()`, `ResizeObserver`, `fonts.ready`, `selectDay()` |
| `src/main.ts` `onCursorScroll` | Calls `document.elementFromPoint(curX, curY)` when pointer moved | **LEFT UNCHANGED** — no-op when cursor idle (`curX < 0`); avoids speculative extra scheduler |
| `src/styles/main.css` | `.hm-detail` `grid-template-rows: 0fr → 1fr` | **LEFT UNCHANGED** — visual transition parity protected |
