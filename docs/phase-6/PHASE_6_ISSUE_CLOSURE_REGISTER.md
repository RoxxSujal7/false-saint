# Phase 6 — Issue Closure Register

| Issue ID | Workstream | Priority | Root Cause | Files Modified | Commit | Verification | Final Status |
|---|---|---|---|---|---|---|---|
| **VF-015** | A (`#turn` handoff) | P0 | Saint bust dissolved out during Lineup; `#turn` lacked Saint aperture & morph cut | `src/visuals/crossStage.ts` | `46f0f7b` | `p6-turn-02..06` (`0.22→0.34→0.43→0.58→0.34` reverse) | **FIXED** |
| **P6-TIX-ARC** | B (Tickets chalk arc) | P0 | Static full oval; offscreen buffer `getBoundingClientRect()` bug (`320×120` fallback) fixed via `explicitSize` | `src/visuals/sprayMarks.ts`, `src/main.ts` | `adb8952` | `p6-tix-fixed-01..03` (`0.42→1.06→0.42` reverse), `SSIM 55.7%` | **FIXED** |
| **P6-HERO-SHADE** | C (Hero nose bridge) | P1 | `wingWhiteLight` (`2.35`) cast salmon/peach ridge down center nose bridge | `src/visuals/saintStage.ts` | Phase 6 M3/M4 | `p6-hero-after.png` (`SSIM 60.8%`, `ColorHist 95.9%`) | **FIXED** |
| **VF-016** | C (Hero wordmark glitch) | P1 | Sporadic horizontal slices in video | — | — | Intentionally deferred to preserve readability & zero flicker | **DEFERRED (Optional)** |
| **VF-014** | D (Creed side profile) | P1 | Upstream `st_side-1.webp` & `st_back.webp` return HTTP `404` (re-verified) | — | — | HTTP HEAD check confirmed `404` | **BLOCKED (Upstream 404)** |
| **P6-MARK-SHEEN** | E (`THE MARK` metal) | P2 | Steel face slightly dark vs `19_spread_wall_52s_f1560.jpg` | `src/visuals/markStage.ts` | Phase 6 M3/M4 | `p6-spread-mark-after.png` (`PixSim 94.4%`, `ColorHist 99.8%`) | **FIXED** |
| **P6-MENU-A11Y** | G (Menu focus & sync) | P1 | Focus did not enter `#menu` or restore to `#mnb`; transition lagged visual open | `src/main.ts`, `src/styles/main.css` | Phase 6 M5 | Focus `"Lineup"` → Escape `"mnb"`, `aria-hidden` synced | **FIXED** |
| **P6-IMGDIFF** | Pipeline | P2 | `--json` is boolean stdout flag, not filename arg | `compare_phase6.py` (scratch) | Docs commit | `14/14` real `imgdiff` layout scores & PNGs generated | **FIXED** |
