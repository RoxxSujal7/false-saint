# Phase 8.10 — Optimization Design

Minimal, zero-visual-change **3-phase single-`rAF` frame architecture** inside the existing shared `loop()` in `src/main.ts`:

1. **Phase 1 — Read Only (Zero DOM/style/class writes):**
   - `saintStage.refreshLayoutMetrics()` (cache hit on steady-state frames)
   - `sectionProgress()` reads (`turnSec`, `stageSec`, `creedEl`, `hallScroll`)
   - `nights2Sec.getBoundingClientRect()` (only when `visibleSaintSections.has(nights2Sec)`)
   - `spreadParallaxImgs` rect batch (only when `markActive && !reduced`)
   - `hallTimelineEl` active-item `offsetTop`/`offsetHeight` (`hallRailRead`, only when `hallRailNeedsSync || !hallRailInitialized || now <= hallRailSyncUntil`)
   - `tixSpray.getBoundingClientRect().top` & `faqSecEl.getBoundingClientRect().top` → fresh `showFoot`
   - `measureRevealWordCounts(wordGroups)`
2. **Phase 2 — Write Only (Deduplicated):**
   - `--turn-seam*`, `--stage-dk`/`--stage-py`, `#creedp.on`, `--tpy`/`--tt-op`, `--pp`, `setMilestone`, `--ry`/`--rh`, `#foot.vis`, `applyRevealWordCounts(wordGroups, wordCounts)`
3. **Phase 3 — WebGL & 2D Canvas Renders:**
   - `saintStage.render()` / `renderFooterCross(tSec, bass, showFoot)`
   - `crossStage.render()`, `markStage.render()`, `stageFilm.render()`, `hallWireframe.setPulse()`
   - `tixArc.render(arcP)` (only when `Math.abs(arcP - lastTixArcP) > 0.001`)

**Why chosen over alternatives:** Zero new schedulers, zero Workers, zero `will-change` bloat, zero CSS containment risks, zero visual/timing changes.
