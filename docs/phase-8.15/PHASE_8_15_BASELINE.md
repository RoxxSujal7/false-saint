# Phase 8.15 — Baseline & Preflight Verification

## Repository & Git Baseline
- **Workspace:** `C:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`
- **Live Reference:** `https://falsesaint.space/`
- **GitHub Repository:** `https://github.com/RoxxSujal7/false-saint`
- **Branch:** `main`
- **Verified Starting `HEAD` == `origin/main`:** `49e270c3387c696837128ff71db80103a8d510b0` (exact match to expected Phase 8.14 baseline)
- **Previous Recent Commits:**
  - `49e270c` `docs(phase-8.14): add residual fidelity forensics and acceptance`
  - `b70f11e` `fix(phase-8.14): close verified residual visual fidelity gaps`
  - `be76343` `docs(phase-8.13): add capture integrity forensics, EGM reviews & scorecard`
  - `39bbd7c` `fix(phase-8.13): match lead-copy, lineup/turn/faq type & slot-spray width`
  - `ef165fa` `docs(phase-8.12): add live-vs-local forensics, EGM reviews & scorecard`
- **Tracked Working Tree at Start:** Clean (zero uncommitted tracked changes).
- **Pre-existing Untracked Paths Preserved Untouched:**
  - `docs/tool-evaluations/`
  - `docs/phase-8.4/comparisons/dense/`
  - `docs/phase-8.4/comparisons/responsive/`
  - `docs/phase-8.4/comparisons/video_live/`
  - `docs/phase-8.4/comparisons/video_local/`
  - `docs/phase-8.4/comparisons/p84-smk-dirty-*.png`
  - `docs/phase-8.4/comparisons/p84-smk-fixed-*.png`

## Preview Server & Build Identity at Start
- **Local Preview:** `http://localhost:4173/` (existing daemon `task-4448`, `npx vite preview --port 4173 --strictPort`; not duplicated or terminated).
- **Starting Served Bundle:** `index-cvC96A1m.js`, `index-DcNiRPh1.css` (from Phase 8.14 commit `b70f11e`).
- **Post-Fix Served Bundle:** `index-CfYyaElf.js` (`599.50 kB` / `156.27 kB` gzip), `index-XIhV6lhd.css` (`49.54 kB` / `11.31 kB` gzip), zero TypeScript/JS/GLSL source edits.

## Starting Visual & Motion Baseline (Phase 8.14 Exact Formula)
- **Overall Desktop Visual Likeness:** **`95.41%`** (`1049.50 / 11 = 95.40909...%`).
- **Motion Fidelity:** **`97.85%`** (`SC-01..SC-48` intact).
- **Three.js Version:** `0.172.0` (strictly preserved).
- **Canvas Topology:** `5` WebGL2 + `3` 2D = `8` canvases (`6 → 8` lazy init).

## Scope Boundaries Honored
- No Phase 9 started; no Hallmark redesign; no `reverse-api-engineer`; no new npm dependencies; no new WebGL contexts, rAF loops, or timers; no changes to frozen HTML copy or proprietary asset boundaries; Phase 8.14 Timetable, Spread, and Turn corrections preserved intact.
