# Phase 8.2 — Section Transition Reconnaissance

Live reference `https://falsesaint.space/` (`steps/2389`, `steps/2393`) was re-extracted directly in Playwright at `1916×1046` to map **exact DOM/CSS selectors and section-level movement**, correcting prior guesses about `mxs`, `svg1`, `mgl`, `smsh`, `smsa`, `gplt`, `smIn/smOut/smIn2/smOut2`, `hzz`, `htl`, and `ndg`.

## Key Forensic Corrections vs Prior Assumptions
1. **`.smk` (`smIn`, `smOut`, `smIn2`, `smOut2`, `smsa`, `smsh`) is NOT a Ticket pass card flip** — it is the **interactive 3D-flippable red smiley sticker over the phone camera** in `#spread` (`aria-label: "A red sticker with a smiley, stuck over the camera of the phone. Turn it over"`).
2. **`mxs` (`#menu .mxa`)** is the **3D extruded rotating metallic cross inside `#menu`** (`rotateY(-34deg → 34deg)`, `7s` alternate).
3. **`svg1` (`.hmb .k3 .sv`)** is the **silver metallic shine sweep on `"Cinder Hall"`** in the cycling Gate/Header badge (`5.2s`).
4. **`mgl` / `mgl2` (`#menu .mph img.on`)** are **clip-path `steps(1)` slice glitches** on `#menu` preview image swaps.
5. **`gplt` (`.gx-gs .gsp .logo .gpl`)** is the **3D `rotateX(0 → 90deg → 0)` flip-plate** on the Gate badge (`9s`).
6. **`hzz` (`.hallin .hz`)** sits inside **`#stage .hallin`** (NOT `#hall`).
7. **`htl` (`.htx #ht::before`)** is a **drifting diagonal crimson ambient glow** (`12s` alternate).
8. **`#stage` → `#hall` uses physical curtain slide-over:** live `#stage` is `position: sticky; top: 0; height: 100svh;` with `#stage::after` darkening (`--dk`), and `#hall` is `position: relative; z-index: 2; margin-top: -100svh; background: #000;`.
9. **`#spread .rvl` uses `clip-path` curtain wipes** (`inset(0 0 100%)` vertical / `inset(0 100% 0 0)` horizontal → `inset(0)`) + `img` scale settle (`1.14 → 1`).
10. **`fsw`** is declared verbatim in live CSS (`0% translateY(0) → 38% translateY(-0.1em) → 100% translateY(0)`), with no active static DOM selector found in the initial stylesheet scan; applied subtly on the Hero CTA arrow (`4.2s`).
