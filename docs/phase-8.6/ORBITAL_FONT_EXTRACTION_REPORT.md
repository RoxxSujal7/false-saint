# Phase 8.6 — Local Font Contour Extraction Report (`ORBITAL_GLYPHS`)

- **Source Font:** Locally owned `public/assets/fonts/InterDisplay-Bold-t.woff2` (CSS font-family `'D'`, weight `700`) — **zero external downloads, zero generic Three.js fonts, zero npm font loaders**.
- **Environment Probe:** `fontTools: False`, `brotli: False`. Rather than installing unrequested packages or falling back to generic fonts, each glyph was rasterized at `512×512` via Playwright Chromium using the live loaded `'D':700` webfont, then vectorized via installed OpenCV (`cv2.findContours(..., RETR_CCOMP, CHAIN_APPROX_NONE)` + `cv2.approxPolyDP`).
- **Unified Cap Height:** `290.00px` (`top=109.0`, `bot=399.0`, normalized to `capH = 1.0`, Y-up, horizontally centered).
- **Winding:** Outer contours enforced CCW; inner holes enforced CW for exact `THREE.Shape` triangulation.
- **Extracted Glyph Table (`src/visuals/orbitalGlyphData.ts`, `6,865 bytes`):**

| Glyph | Norm. Width | Outer Contours (pts) | Holes (pts) |
|---|---:|---|---|
| `F` | `0.693` | `1` (`13`) | `0` |
| `A` | `0.966` | `1` (`65`) | `1` (`33` triangular counter) |
| `L` | `0.659` | `1` (`7`) | `0` |
| `S` | `0.800` | `1` (`121`, smooth curve) | `0` |
| `E` | `0.714` | `1` (`16`) | `0` |
| `I` | `0.203` | `1` (`4`) | `0` |
| `N` | `0.845` | `1` (`44`) | `0` |
| `T` | `0.810` | `1` (`10`) | `0` |

- **Spacer Glyph:** Hand-authored concave 4-point quadratic Bezier cross-star `✦` (`THREE.Shape`).
- **Visual Debug Proof:** Verified clean outlines and `A` hole cutout in `glyph_contours_preview.png`.
