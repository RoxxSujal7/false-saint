# Phase 6 — Baseline Verification Snapshot

- **Date:** 2026-12-30
- **Repository:** `https://github.com/RoxxSujal7/false-saint`
- **Branch:** `main` (tracking `origin/main`)
- **Starting `HEAD` / Remote `HEAD`:** `cd605f00fa25ec30bc0bf115d88b173f77887b2e` (clean working tree)
- **Previous Code Commit:** `d728929` (`fix(parity): implement video-led fixes across stage, turn, hero, hall, menu, tickets, and faq`)
- **Previous Docs Commit:** `cd605f0` (`docs(phase-5): add video-led forensic audit, 2740-frame manifest, and comparison evidence`)

## Dependencies (`package.json`)
- `three: ^0.172.0`
- `@types/three: ^0.172.0`
- `typescript: ^5.7.3`
- `vite: ^6.1.0`
- **No GSAP, no Lenis, no extra test runner installed.**

## Baseline Build & Visual Likeness (Carried from Phase 5)
- Weighted desktop likeness (11 sections): **`92.22%`** (`92.2%`)
- Unweighted desktop mean: **`91.9%`**
- Tablet (6 local captures, no live tablet video): **`86.8%`**
- Mobile (7 local captures, no live mobile video): **`84.3%`**
- Provisional composite (`0.80×D + 0.20×M`): **`90.6%`**
- `npx tsc --noEmit`: PASS (`0` errors) · `npm run build`: PASS · Console: `0` errors / `0` warnings

## Upstream Asset Recheck (Creed `VF-014`)
- `https://falsesaint.space/assets/img/st_side-1.webp` → **HTTP `404`**
- `https://falsesaint.space/assets/img/st_back.webp` → **HTTP `404`**
- Local Saint assets verified: `st_front-405d16.webp` (`86,308` B), `st_front-7fa3ad.webp` (`18,854` B)

## `imgdiff.py` Pipeline Fix Found
- Previous batch passed `--json <filename>`; `imgdiff.py` defines `--json` as a **boolean flag** that prints JSON to stdout. Redirecting stdout captures genuine layout-only difference scores cleanly!

## Scoped Phase 6 Workstreams
1. **Workstream A (`VF-015` — P0):** Continuous, deterministic, scroll-driven Saint → horizontal slice-glitch → Cross + orbital ring handoff inside `#turn` (`crossStage.ts`).
2. **Workstream B (Tickets — P0):** Deterministic scroll-driven clockwise brushed chalk-arc draw animation (`sprayMarks.ts` + `main.ts`).
3. **Workstream C (`VF-016` — P1):** Hero nose-bridge shading soften (`saintStage.ts`) + restrained evidence-backed wordmark micro-glitch (only where supported by video).
4. **Workstream D (`VF-014` — P1):** Creed dark side-profile refinement from existing local relief + honest documentation of upstream `404`.
5. **Workstream E (`THE MARK` — P2):** Brighter crisp steel-edge sheen inside `markStage.ts` matching `19_spread_wall_52s_f1560.jpg`.
6. **Workstream F (Precision Audit — P2):** Verify Timetable, Main Stage (no strobes), and Cinder Hall (keeping accessible `.htag`).
7. **Workstream G (Interaction & Accessibility — P1):** Full keyboard, focus restoration, ARIA, escape, form validation, FAQ accordion, and `prefers-reduced-motion` verification.
