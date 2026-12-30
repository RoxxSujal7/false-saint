# Phase 7 — Issue Closure Register

| Issue ID | Priority | Scope | Phase 7 Status | Notes / Evidence |
|---|---|---|---|---|
| `VF-014` | P0 | Creed side-profile Saint | **MITIGATED (Procedural Reconstruction)** | Confirmed `st_side-1.webp` & `st_back.webp` never existed as external assets (`app-c98d89.js` embeds proprietary 3D inline). Reconstructed deeper, darker crimson-rimmed rotated pose from `st_front-405d16.webp`. Honest cap applied. |
| `VF-016` | P1 | Hero wordmark micro-glitch | **DEFERRED (Evidence-Based)** | Observed in only two ambient keyframes (`f0300`, `f0450`) and absent in `f0180`; sporadic ambient effect deferred to protect readability and avoid gratuitous flicker/overhead. |
| `FS-008 / Hall NOW` | P0 | Cinder Hall `NOW` solid front gable | **FIXED** | Added `nowHiddenGroup`, `nowOcclusionGroup`, filled crimson cross, zoomed camera, black doors w/ crimson arched transom (`p7-ok-1440-hall-now.png`). |
| `P7-Lineup` | P1 | Lineup lingering Saint & hover parity | **FIXED** | Lingering crimson Saint behind Friday/Saturday rows; hover turns full row `#fff` + `translateX(8px)` (`p7-ok-1440-lineup-hover.png`). |
| `P7-Timetable` | P1 | Timetable `NAVE` guest hover | **FIXED** | Pure `#fff` time/name + right-aligned `▶` (`p7-ok-1440-timetable-hover.png`). |
| `P7-Hero-Resp` | P1 | Tablet/Mobile Hero vertical wordmark split | **FIXED** | `<= 820px` & `<= 760px` vertical `False`/`Saint` split, compact single-row mobile footer, zero collisions (`p7-ok-768-hero.png`, `p7-ok-390-hero.png`). |
| `P7-Cursor-Scroll` | P3 | Custom `PLAY` cursor pill persists on programmatic jump | **OPEN (Minor UX)** | Only triggers on scripted `scrollTo` without mouse move; clears immediately on next `pointermove`. |
| `P7-768-Tickets` | P3 | Single-column `.passes` left-aligned at `768×1024` | **OPEN (Minor Layout)** | `p7-ok-768-tickets.png` leaves right margin; `overflowX: false`. |
| `VF-015` | P0 | Continuous Saint→Cross handoff | **VERIFIED PRESERVED** | Fixed in Phase 6 (`46f0f7b`), regression-checked (`p7-ok-1440-turn.png`). |
| `FS-001` | P0 | Main Stage closed-eyes 4-mask pipeline | **VERIFIED PRESERVED** | Fixed in Phase 5, regression-checked (`p7-ok-1440-stage-cross.png`). |
| `FS-002 / FS-019` | P0 | Gunmetal Cross & `THE MARK` ring | **VERIFIED PRESERVED** | Fixed in Phase 4, regression-checked (`p7-ok-1440-turn.png`). |
