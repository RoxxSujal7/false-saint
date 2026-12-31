# Phase 8.10 — Animation Inventory Revalidation

- **All `48` inventoried animation behaviours (`SC-01..SC-48`):** **PRESERVED** — zero keyframes, shaders, geometry, timing curves, or section heights were altered.
- **Canonical Hero reveal (`0.55–4.55 s` from Gate click):** Verified mid-sweep (`p810_after_hero.png`) and completed after full reverse scroll (`p810_after_hero_after_reverse.png`).
- **Protected section heights (`1916×1046`):** `#creed: 2,510 px (240vh)`, `#turn: 3,347 px (320vh)`, `#stage: 3,661 px (350vh)`, `#foot: 1,046 px (100svh)`, Main Stage sticky dwell **`2,615 px`**.
- **Interactive & motion checks:**
  - Turn `tp=0.56` open plateau + extruded crimson orbital glyphs (`p810_after_turn_tp56.png`)
  - Stage `sp=0.35` closed-eyes LED wall + foreground occlusion (`p810_after_stage_sp35.png`)
  - Hall wireframe + sliding crimson rail (`ry: "0px"`, `rh: "228px"`, `p810_after_hall.png`)
  - `.smk` 3D flip (`aria-pressed="true"`, `smrFilter: "none"`)
  - Menu `Escape` focus return (`mnb`) & FAQ disclosure (`aria-expanded="true"`)
  - `prefers-reduced-motion: reduce` PASS (`matches: true`, `scrollBehavior: "auto"`, `#foot: relative`).
