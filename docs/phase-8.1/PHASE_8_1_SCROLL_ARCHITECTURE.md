# Phase 8.1 — Scroll Architecture

## Strategy: Zero External Scroll Libraries
No GSAP, ScrollTrigger, or Lenis was installed. Both the live reference (`https://falsesaint.space/`) and local implementation use the native browser scroll engine paired with:

1. **Sticky Scroll Chambers (`position: sticky`):**
   - `#creed` (`240vh` / `2510px`): sticky inner viewport driving word illumination (`0.00..0.78`) and Saint camera/pose sweep.
   - `#turn` (`320vh` / `3347px`): sticky inner chamber driving Saint→Cross morph, crimson horizontal curtain (`--turn-seam`), and delayed `turnCrossText` (`0.36..0.90`).
   - `#stage` (`1935px` local): sticky LED film chamber driving `stageFilm.render(progress)`.
   - `#hall` (`2368px` local): sticky orthographic wireframe timeline chamber.
   - `#foot` (`100svh` / `1046px`, `position: sticky; bottom: 0; z-index: 0;`): sits beneath opaque `#tickets` and `#faq` (`z-index: 2; background: #000;`). Hidden via `visibility: hidden; pointer-events: none` until `faqSecEl.getBoundingClientRect().top < vh + 180` inside `loop()`, eliminating transparent-section bleed behind `#lineup`.

2. **Progressive-Enhancement `IntersectionObserver` (`rvIo`):**
   - Enabled **only** when `!reducedMotionQuery.matches && typeof IntersectionObserver !== 'undefined'`.
   - Adds `html.rv` class; without JS or under `prefers-reduced-motion: reduce`, every section renders immediately at `opacity: 1; transform: none;`.
   - Observes `#creed` (drives `#creedSeal.in` so the sticky seal reliably triggers), `#lineup`, `#nights2`, `#spread .sp-fig`, `#tickets .passes`, `#faq`.
   - Threshold: `0.05`, `rootMargin: '0px 0px -20px 0px'`.
   - **Deterministic Reverse Re-Arming:** When an element exits downward below the viewport (`entry.boundingClientRect.top > window.innerHeight * 0.92`), `.in` is removed so scrolling forward again replays the entrance cleanly. Scrolling above an element keeps it visible.

3. **Off-Screen WebGL Culling (`io`) & Tab Pause:**
   - Existing `io` observer (`rootMargin: '200px 0px'`) remains untouched, culling off-screen `saintStage`, `crossStage`, `markStage`, `stageFilm`, `hallWireframe`, and `tixArc` rendering when not near the viewport.
   - `visibilitychange` pauses `requestAnimationFrame` when the tab is hidden.
   - `rvIo?.disconnect()` runs on `pagehide` (non-persisted) alongside existing cleanup.

4. **Passive Scroll Cursor Sync:**
   - `window.addEventListener('scroll', onCursorScroll, { passive: true })` (from Phase 7.1) remains intact, preventing stale `PLAY` / `ENTER` pills after scrolling.

## Caveat Observed on Software Rendering (SwiftShader ~1 FPS)
Programmatic `scrollIntoView({ behavior: 'instant' })` followed by `<200ms` waits under SwiftShader can capture frames before the browser paints the next `rAF` / `IntersectionObserver` delivery (affecting initial `ttMid`, `spreadMid`, `ticketsMid`, and `#foot.vis` checks). Waiting for `rAF` chains / `waitForFunction` confirmed all observers fire deterministically and settle to `opacity: 1`.
