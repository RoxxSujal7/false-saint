# Phase 7.1 — Baseline Verification

- **Date:** 2026-12-30
- **Repository:** `https://github.com/RoxxSujal7/false-saint`
- **Branch:** `main` (tracking `origin/main`)
- **Starting `HEAD` / Remote `HEAD`:** `9da1145dcab62a7975461640472fc2baf1ca69b3` *(includes `9450bcc` + verbatim combined report `9da1145`; preserved cleanly)*
- **Working tree at start:** clean (`0` uncommitted files)
- **Dev server:** `http://localhost:5173/` (`VITE v6.4.6`)
- **Reported visual likeness baseline (preserved, not inflated):** **`95.02%`** weighted desktop (`94.45%` unweighted Phase 7 mean, `93.5%` animation fidelity mean)

## Open Inconsistencies Addressed in Phase 7.1
1. `#turn` height mismatch (`280vh` local vs `320vh` live).
2. Hero `pray louder` & `.hero-bottom` timing/trigger documentation & initial `gate-lock` paint flash (`opacity: 0.163`).
3. MP4 Brave browser chrome crop (`68px` assumed vs actual `48px` verified pixel boundary!).
4. Stale `PLAY` cursor pill on wheel/programmatic scroll (`3W-08`).
5. Stale `Open` statuses in `docs/animation-forensics/THREE_WAY_DIFFERENCE_REGISTER.md`.
