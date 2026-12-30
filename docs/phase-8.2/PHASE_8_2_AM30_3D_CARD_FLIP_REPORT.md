# Phase 8.2 — AM-30 3D Card / Sticker Flip Report

## Critical Forensic Finding
Live-site extraction (`steps/2393`) proved that **`smIn`, `smOut`, `smIn2`, `smOut2`** belong to **`.smk`** — the **interactive 3D-flippable red smiley sticker covering the phone camera** inside `#spread` (`"No phones on the dance floor"`), **NOT** the Ticket release pass cards.

## Implemented Local System (`#phoneSticker` inside `.sp-rule .sp-frame-phone`)
- **Markup (`index.html`):** `<button type="button" class="smk drawn" id="phoneSticker" aria-label="A red sticker with a smiley, stuck over the camera of the phone. Turn it over" aria-pressed="false" data-cur="Turn">`.
- **Front face (`.smf.f1`):** Red circular vinyl sticker with minimalist dark smiley SVG + `.smh` specular sheen (`smsa` idle `5.2s`, `smsh` hover `1.1s`).
- **Back face (`.smf.b2`):** Cream adhesive backing (`rotateY(180deg)`) reading **`NO PHONES · CINDER HALL · 20/21 AUG`**.
- **Hover tilt:** `.smk:hover .smr` tilts `rotateY(-28deg) rotateX(16deg) translateZ(8px)` with `smsh` sheen.
- **Click/tap alternation (uses all 4 live keyframes):**
  - Flip 1: **`smIn`** (`0.65s cubic-bezier(0.3,1.28,0.5,1) forwards`, `rotateY(0 → 88 → 180deg)`, `scale(1 → 1.85)`).
  - Unflip 1: **`smOut`** (`0.65s`, reverse).
  - Flip 2 (`.alt-flip`): **`smIn2`** (`0.65s`, elastic bounce `scale * 1.07` settle).
  - Unflip 2 (`.alt-flip`): **`smOut2`** (`0.65s`, reverse).
- **Accessibility & Touch:** Native `<button>` (Enter/Space), `aria-pressed` toggled on every flip, `touch-action: manipulation`, instant no-animation fallback under `prefers-reduced-motion: reduce`.

## Critical Compositing Bug Caught & Fixed
Initial `.smk .smr` carried `filter: drop-shadow(...)`, which **flattens CSS `transform-style: preserve-3d`** in Chromium/Blink and prevented `backface-visibility: hidden` from culling the front smiley face at `rotateY(180deg)` (`p82-sticker-back-settled.png` first pass). Moving shadow to `box-shadow` directly on `.smf` restored true 3D backface culling!

## Verified Browser Evidence (`steps/2421` + Post-Fix Re-Test)
- `flip1`: `smk drawn flip` → **`anim: "smIn"`**, `ariaPressed: "true"`
- `unflip1`: `smk drawn unflip` → **`anim: "smOut"`**, `ariaPressed: "false"`
- `flip2`: `smk drawn alt-flip flip` → **`anim: "smIn2"`**, `ariaPressed: "true"`
- `unflip2`: `smk drawn alt-flip unflip` → **`anim: "smOut2"`**, `ariaPressed: "false"`
- Visual proof strip: **`comparisons/p82_sticker_flip_strip.jpg`** showing **FRONT (red smiley, luma `14.05`) → MID (~88° thin edge) → BACK (`NO PHONES · CINDER HALL · 20/21 AUG`, luma `37.26`)**.
