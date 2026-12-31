# Phase 8.17 — Mobile Visual Difference Register

| ID | Section | Priority | Finding | Phase 8.17 Status |
|---|---|---|---|---|
| `P817-01` | Spread | **P0** | Local mobile used 1-col vertical stack (`2,954 px`) instead of Live's `DIV.cols` horizontal swipe strip (`74vw`, `1/1.3`, `gap: 12px`, `scroll-snap-type: x proximity`, `THE MARK` full-width above strip) | **FIXED (`spreadH 2,954 → 1,284 px == Live 1,321 px`, swipe `0 → 301 → 1,133`, `+10.00 pp`!)** |
| `P817-02` | Lineup | **P1** | Local mobile put `22:00` beside artist name (hiding room/BPM) causing `VOSS B2B / SENN` and `KESSLER / DRAY` to wrap to 2 lines vs Live's `time room bpm` meta row above single-line names | **FIXED (`10/10` artists single-line at `390px` & `360px`, zero overflow, `+3.50 pp`!)** |
| `P817-03` | Spread (a11y) | P1 | DOM order had `sp-rule` before `sp-hands` (mismatching visual order on mobile) | **FIXED (reordered in `index.html`, removed `order: 5`)** |
| `P817-04` | Spread (a11y) | P1 | Stale `>` child combinator in `@media (prefers-reduced-motion: reduce)` missed `.sp-wall` | **FIXED (descendant selector)** |
| `P817-05` | Spread (Flex) | P1 | `.spread-strip` expanded to `1,523px` inside flex-col; `.spread-grid` inherited `align-items: start` capping `.sp-mark` at `600px` on `633–760px` | **FIXED (`width: calc(100%+32px); min-width: 0; align-items: stretch;`)** |
| `P817-06` | Spread (Reveal) | P2 | `phone3-313b81.webp` (`overflow: visible`) temporarily scaled `1.16` before `.in` | **FIXED (`:not(.sp-frame-phone)` + `transform: none`)** |
| `P817-07` | Hero | Info | Live displays mobile header `Tickets` button; Local hides `.bar-tix` (frozen copy/CTA rule) | **DOCUMENTED** |
| `P817-08` | Hero / Creed | Info | Proprietary 3D winged Saint bust mesh unavailable | **OPEN (By Policy)** |
| `P817-09` | Footer | Info | Live Footer Cross absent in headless/headed Chrome | **QUARANTINED (Retained)** |
| `P817-10` | Spread (`ndgMob`) | Low | `ndgMob` shifts `.sp-mark` above strip and `.sp-wall` independently of `.sp-booth` | **LOW (Non-blocking)** |
