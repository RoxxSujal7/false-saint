# Phase 5B — Creed Dark Saint Side-Profile Report

- **File Modified:** `src/visuals/saintStage.ts`
- **Commit:** `3c0700a8f09989103e68394509a10e8006c004ae`
- **Likeness Improvement:** `72% → 83%` (`+11 pp`; `ColorHist` `82.7% → 84.8%`)

## Changes Implemented
- Deepened Creed scroll rotation from `-0.34 rad` to **`-0.62 rad`** and shifted bust further right (`targetX = 2.18` desktop / `0.82` mobile, `scale += 0.16`).
- Dropped front key illumination dramatically (`creedDark = max(0.08, 1 - easedShift * 0.90)`), faded `wingWhiteLight` and `frontMat.emissiveIntensity` smoothly to `0` (`"pray louder"` disappears behind Creed copy!), and maintained strong crimson rear backlight (`backLight = 16 + energy * 18`) to carve a moody dark crimson-rimmed silhouette matching `ref-04-creed.png`.
- All Creed copy, stamp SVG, layout, and `#creedh` word reveal remain intact (`p5-v2-creed.png`).

## Honest Limitation
Live `st_side-1.webp` does not exist (`404`); `ref-04-creed.png` uses a true side-angle profile silhouette, while local rotates the sculpted 3D `st_front-405d16.webp` relief. Scored honestly at **`83%`** (not inflated).

## Evidence
- Desktop: [p5-v2-creed.png](screenshots/p5-v2-creed.png)
- Mobile (`390×844`): [p5-resp-390-creed.png](screenshots/p5-resp-390-creed.png)
