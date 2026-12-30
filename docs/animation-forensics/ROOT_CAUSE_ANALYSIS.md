# Root-Cause Analysis (Animation & Visual Discrepancies)

## 1. Asset / Texture Layer (`3W-01`, `3W-06`)
- **`3W-01` (P0 — `pray louder` paint reveal):** `st_front-405d16.webp` already contains the fully painted white `"pray louder"` letters baked onto the chest. Passing it directly as `frontMat.map` + `frontMat.emissiveMap` guarantees the text is visible on frame `0` regardless of any overlay sweep shader. The true fix requires cleanly separating the **bare crimson chest base texture** (local canvas inpainting over the chest graffiti box matched to surrounding skin/plaster tone) from an **extracted alpha-masked `pray louder` graffiti overlay mesh/shader** controlled by `uReveal` (`0 → 1` left-to-right from `t = 0.6s → 4.8s` post-gate!).
- **`3W-06` (Blocked — Creed side profile):** `st_side-1.webp` and `st_back.webp` never existed as external image files; the live site embeds proprietary 3D mesh data inline in `app-c98d89.js`.

## 2. Lighting / Tone Mapping Layer (`3W-05`)
- `wingWhiteLight` (`0xffdce6`, intensity `1.05`) combined with `ACESFilmicToneMapping` (`exposure = 1.18`) desaturates high-intensity red plaster highlights into orange-peach/salmon. Replacing with saturated crimson-rose rim (`0xff3858`, `0.48`), pure deep crimson key (`0xff0a24`, `3.2`), and `exposure = 1.12` recovers the unmistakable blood-crimson chiaroscuro of both the MP4 and live site.

## 3. Shader / Atmospheric Layer (`3W-03`)
- `streakMat` currently renders only a smooth elliptical blur behind the right wing. The original's living digital-ritual tension comes from three ultra-subtle GPU cues:
  1. Soft **crimson halftone dot grid** modulating the right-wing bloom aura behind `"Saint"`.
  2. Faint **horizontal wind-shear scanline ripples** drifting across the upper crown/wing glow.
  3. Subtle **tiny crimson pixel-block dash accents** pulsing softly near the wings (strictly off when `prefers-reduced-motion: reduce`).

## 4. Layout / Pacing Layer (`3W-02`, `3W-04`, `3W-08`)
- `.hero-wordmark` max `270px` was tuned for `1440px`, leaving large black gaps on `1916×1046`. Raising to `clamp(92px, 19.5vw, 355px)` and Saint desktop scale `0.89 → 1.05` brings both `1440×900` and `1916×1046` into tight alignment with the original.
- Local `#creed` (`200vh` vs live `240vh`) and `#turn` (`220vh` vs live `320vh`) compressed scroll-driven transitions by `3,505px` total. Extending `#creed` to `240vh` and `#turn` to `280vh` restores calm, cinematic scroll pacing.
- Missing passive `scroll` listener left the custom red `PLAY` cursor pill visible after programmatic jumps away from hovered elements.
