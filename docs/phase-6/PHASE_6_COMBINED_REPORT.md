# False Saint — Phase 6 Combined Report

- **Repository:** https://github.com/RoxxSujal7/false-saint (`main`)
- **Weighted Desktop Likeness:** **`93.46%` (`93.5%`)** *(up `+1.24 pp` from Phase 5 `92.22%`, **`+21.66 pp` from Phase 1 `71.8%`**)*
- **Unweighted Desktop Mean:** **`93.1%`** · **Menu (excl.):** **`~95%`** · **Tablet (carried, Low–Med):** **`86.8%`** · **Mobile (carried, Low):** **`84.3%`** · **Composite:** **`91.6%`**
- **Build & QA:** `tsc --noEmit` PASS (`0` errors) · `npm run build` PASS (`2.56s`) · Console `0` errors / `0` warnings · `8/8` viewports `overflowX: false` · `0` broken images · `8/8` fonts loaded · `5` WebGL contexts (zero added)

## What Was Closed in Phase 6
1. **`VF-015` Continuous `#turn` Saint→Cross Handoff (`46f0f7b`):** Local horizontal `THREE.Plane` clipping + scroll-driven `st_front-405d16.webp` crimson shader plane + seam-synced horizontal slice-glitch wave (`0.22 → 0.34 → 0.43 → 0.58`, pixel-identical reversal `0.58 → 0.34`).
2. **Tickets Clockwise Scroll-Driven Chalk Arc (`adb8952`):** Pre-rendered offscreen chalk buffer (`explicitSize` fixed offscreen `0×0` bug!), mapped cleanly to `tixSpray.getBoundingClientRect().top`, quantized caching, `0.42 → 1.06 → 0.42` reversible sweep, static `1.0` under `prefers-reduced-motion` (`SSIM 55.7%`, `PixSim 91.2%`, `Layout 50.2%`).
3. **Hero Facial Shading (`saintStage.ts`):** Softened `wingWhiteLight` (`2.35 → 1.05`) & deepened crimson `keyLight` (`SSIM 60.8%`, `ColorHist 95.9%`, `Layout 51.4%`).
4. **`THE MARK` Steel Sheen (`markStage.ts`):** Brighter cool silver-gunmetal sheen matching `19_spread_wall_52s_f1560.jpg` (`PixSim 94.4%`, `SSIM 42.3%`, `ColorHist 99.8%`).
5. **Menu A11y & Interaction Closure (`main.ts`, `main.css`):** Focus entry to `"Lineup"`, Escape focus restoration to `"mnb"`, instant `visibility` & crisp `0.08s` open fade, synced `aria-hidden` / `inert` / `aria-expanded`.
6. **Fixed `imgdiff.py` Reporting Pipeline:** Corrected boolean `--json` stdout parsing — real `layout` scores + `diff_*.png` overlays generated for all `14` pairs.

## Complete Phase 6 Documentation Index
- [PHASE_6_BASELINE.md](PHASE_6_BASELINE.md)
- [PHASE_6_TURN_TRANSITION_REPORT.md](PHASE_6_TURN_TRANSITION_REPORT.md)
- [PHASE_6_TICKETS_ANIMATION_REPORT.md](PHASE_6_TICKETS_ANIMATION_REPORT.md)
- [PHASE_6_HERO_CREED_REPORT.md](PHASE_6_HERO_CREED_REPORT.md)
- [PHASE_6_PHOTO_SPREAD_REPORT.md](PHASE_6_PHOTO_SPREAD_REPORT.md)
- [PHASE_6_INTERACTION_ACCESSIBILITY_REPORT.md](PHASE_6_INTERACTION_ACCESSIBILITY_REPORT.md)
- [PHASE_6_ANIMATION_PERFORMANCE_REPORT.md](PHASE_6_ANIMATION_PERFORMANCE_REPORT.md)
- [PHASE_6_RESPONSIVE_VERIFICATION.md](PHASE_6_RESPONSIVE_VERIFICATION.md)
- [PHASE_6_REGRESSION_REPORT.md](PHASE_6_REGRESSION_REPORT.md)
- [PHASE_6_VISUAL_LIKENESS_REPORT.md](PHASE_6_VISUAL_LIKENESS_REPORT.md)
- [PHASE_6_ISSUE_CLOSURE_REGISTER.md](PHASE_6_ISSUE_CLOSURE_REGISTER.md)
- [PHASE_6_SKILLS_AGENTS_INVOCATION_REPORT.md](PHASE_6_SKILLS_AGENTS_INVOCATION_REPORT.md)
- [PHASE_6_FINAL_HANDOVER.md](PHASE_6_FINAL_HANDOVER.md)
- Evidence: `screenshots/` (`11` PNGs), `comparisons/` (`14` `cmp_*.jpg` + `14` `diff_*.png` + `metrics.json`).

## Honest Open / Blocked Items
- `VF-014`: Upstream `st_side-1.webp` & `st_back.webp` confirmed HTTP `404`.
- `VF-016`: Hero wordmark micro-glitch slices intentionally deferred for readability.
- Remaining **`1.54 pp`** gap to `95%` desktop is honestly reported rather than inflated.
- Live tablet/mobile recordings not yet provided.
- Phase 7 was **not** started automatically.
