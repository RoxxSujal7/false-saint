# Hero Parity Implementation (H1–H5)

Files modified: `src/visuals/saintStage.ts`, `src/styles/main.css`. Zero new dependencies, zero new WebGL contexts.

- **H1 — Ruby-Magenta Chiaroscuro Lighting (`src/visuals/saintStage.ts`, `src/styles/main.css`):**
  - Lowered `toneMappingExposure` `1.12 → 1.02`; deepened fog `0x060003`.
  - Dropped `ambient` `0x140104 (0.45)` → `0x090004 (0.14)` and `coolFill` `0x28060b (0.65)` → `0x120007 (0.16)` for velvety near-black shadows.
  - Moved `keyLight` farther right & behind (`4.6, 2.0, 3.1` → `6.2, 1.5, 1.1`), shifted color cooler **`0xe8003f`**, reduced Hero intensity `2.15 → 1.55`.
  - Shifted `wingWhiteLight` → **`0xff5c90 (0.62)`**, `rimLight` → **`0xf2084d (16+)`**, `backLight` → **`0xff0d4e (26+)`**, `frontMat.color` → **`0xb896a2`**, `emissive` → **`0xd4003a`** at **`0.24`** intensity (down from `0.95`).
  - Shifted `streakMat` flare & halftone glow to cool ruby-magenta (`vec3(0.92, 0.02, 0.26) → vec3(1.0, 0.34, 0.62)`).
  - Updated `#hero` backdrop gradient to `#4a0624 → #16010a → #000`.
- **H2 — Subtle Procedural Pose Refinement (`src/visuals/saintStage.ts`):**
  - Hero rest tilt shifted gently (`rotY: -0.05`, `rotX: +0.045`), keeping Lineup & Creed target continuity (`-0.05 - easedShift * 0.89 + lineupEnter * 0.24`). **Honest limit:** procedural 2.5D relief remains an approximation of the proprietary `app-c98d89.js` mesh.
- **H3 — Wordmark Framing (`src/styles/main.css`):**
  - Tightened `.hero-wordmark` from `left/right: 1.5vw; translateY(-54%)` → **`left/right: 2.2vw; translateY(-58%)`**, shrinking center gap **`649px → 622px`** (`-27px`) and lifting `y` from `366px → 354px`.
- **H4 — Halftone Patch (Verified Right-Side):**
  - Kept behind `"Saint"` on the right as proven by fresh live `p83-live-hero-settled.png`, upgrading hue and falloff intensity (`outer 0.48 + core 0.56`).
- **H5 — `pray louder` Soft Pink-White Glow (`src/visuals/saintStage.ts`):**
  - Cooled `grafMat` tint to `vec3(0.94,0.86,0.90) → vec3(1.0,0.92,0.96)` at `0.90` alpha; shifted `glowMat` neon bleed to `vec3(1.0,0.14,0.44) → vec3(1.0,0.88,0.94)`. Preserved canonical `0.55–4.55s` reveal timing.
