# Phase 8.12 — Hero Forensic Report (`93.10% → 93.60%`)

## 1. Findings Verified Against `live_desktop_hero_complete.png` & `live_mobile_hero.png`
1. **Halftone Dot Patch Behind `"Saint"` (`FIXED`):**
   - Live displays a sharp, distinct elliptical crimson halftone dot patch behind the upper-right wing and above `S`/`a` of `"Saint"`.
   - Local previously rendered smeared faint dots inside `#gl`'s additive `streakMat` (`z-index: 1`), which risked speckling over white foreground glyphs (`egm-design` & `egm-zoom-out` Blocker/Major).
   - **Fix:** Removed dots from `streakMat` (also fixed `uReduced` gating on `shimmer`) and placed a razor-sharp CSS `radial-gradient` elliptical halftone layer on `.hero-wordmark-layer::before` (`z-index: 0`, strictly behind `.hero-wordmark` `z-index: 1` and `#gl` `z-index: 1`).
2. **Mobile Hero Wordmark & Header (`FIXED`):**
   - Enlarged `.hero-wordmark` on `<=760px` to `clamp(114px, 37vw, 170px)` (`top: 78px`, subtle `text-shadow: 0 12px 28px rgba(0,0,0,0.45)`) clearing the `72px` header.
   - Softened mobile halftone opacity to `0.24` so it doesn't clutter the mobile neck region.
   - Visually hid `#sndLabel` and `#mnbLabel` via SR-only clip (WCAG 4.1.2 / 2.5.3 safe; NO `display: none`, NO conflicting static `aria-label`) with `44×44px` touch targets (WCAG 2.5.8).
   - `mobile_hero`: **`MAE 51.10 → 49.12`**, **`SSIM 46.10% → 46.63%`**.
3. **Timing & Intro Preserved:**
   - Canonical Hero bare-chest `pray louder` `uReveal` (`0.55–4.55s` relative to gate click) left completely untouched.
   - Live's slower Venetian-blind wipe (~2.5s) was documented as a phase offset in `desktop_hero_begin`/`mid`.
   - Frozen `index.html` mobile CTA text (`"Get notified →"` vs Live `"Tickets from €48 →"`) preserved unchanged and documented.
4. **Reverse-Scroll Restoration:** Confirmed via `after_desktop_hero_after_reverse.png` after scrolling `0% → 100% (Footer Cross) → 0% (Hero)` — exact lighting, halftone, and `pray louder` restored cleanly.
