# Phase 8.9 — Animation Inventory Revalidation

- **All `48` inventoried animation behaviours (`SC-01..SC-48`):** **PRESERVED** — zero keyframes, shader uniforms, timing curves, or section heights were altered.
- **Canonical Hero reveal (`0.55–4.55 s` relative to Gate click):** Preserved (`p89_after_hero.png` mid-sweep at `1.6 s`, `p89_after_hero_after_reverse.png` complete).
- **Decoupled DOM choreography (code-review hardening):** `--turn-seam*`, `--stage-dk`/`--stage-py`, and `#hallScroll` `setMilestone`/`syncHallRail` continue scrubbing seamlessly even before lazy WebGL modules finish loading.
- **Section dimensions (`1916×1046`):** `#creed: 2,510 px (240vh)`, `#turn: 3,347 px (320vh)`, `#stage: 3,661 px (350vh)`, `#foot: 1,046 px (100svh)`, Main Stage effective sticky dwell: **`2,615 px`**.
- **Interactive states verified:** Menu `Escape` returns focus to `#mnb`, FAQ disclosure `aria-expanded="true"`, `.smk` smiley sticker flip `aria-pressed="true"`, reverse scroll restores Hero identically.
- **`prefers-reduced-motion: reduce`:** PASS (`matches: true`, `scrollBehavior: "auto"`, `#foot position: "relative"`).
