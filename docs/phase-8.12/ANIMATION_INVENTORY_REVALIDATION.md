# Phase 8.12 — Animation Inventory Revalidation

All `48` inventoried animation behaviors (`SC-01..SC-48`) remain intact with zero regressions:
- **Hero `pray louder` reveal:** Canonical `0.55–4.55s` relative to gate click preserved unchanged.
- **`streakMat` reduced-motion fix:** Both `scan` and `shimmer` now respect `uReduced > 0.5`.
- **Reverse-scroll return (`0% → 100% → 0%`):** Confirmed visually in `after_desktop_hero_after_reverse.png` and `after_desktop_footer.png`.
- **Lineup dissolve (`alphaMap: dissolveTex`):** Preserved intact on `frontMat` (`after_desktop_lineup_full.png` improved `SSIM 76.39% → 83.44%`).
- **`.smk` 3D flip & backface protection:** `#phoneSticker` `aria-pressed="true"`, `.smk .smr` computed `filter: "none"`.
- **Menu Escape focus:** Returns cleanly to `#mnb`.
- **Reduced motion:** `matches: true`, `scrollBehavior: "auto"`, `#foot` `position: "relative"`.
- **Sticky heights:** `#creed = 240vh`, `#turn = 320vh`, `#stage = 350vh` (`stageDwell = 2615 px`), `#foot = 100svh`.
- **Hall rail visibility recovery (Phase 8.11):** Untouched (`src/main.ts` not modified).
