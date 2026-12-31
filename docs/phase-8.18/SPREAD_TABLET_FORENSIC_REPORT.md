# Phase 8.18 — Spread / `THE MARK` Tablet Forensic Report (`761–1023px`)

## Exact Live Tablet Rules Extracted from `https://falsesaint.space/`
Both Live and Local transition from horizontal strip (`<= 760px`) to 12-column CSS Grid (`>= 761px`) at the exact same `760/761px` boundary.
On `761–1023px`, Live switches to a **bold 2-column layout** (verified directly in Live CSS via `live_768_css.json`):
- `.spread-grid`: `grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 56px clamp(10px, 1.4vw, 22px);`
- `.sp-wall`: `1 / 7` row 1, `aspect-ratio: 1 / 1`
- `.sp-mark`: `7 / 13` row 1 (`aspect-ratio: 4 / 5`)
- `.sp-booth`: `1 / 7` row 2, `aspect-ratio: 4 / 5`
- `.sp-floor`: `7 / 13` row 2, `margin: 31.25% 0 0`, `aspect-ratio: 4 / 5`
- `.sp-hands`: `1 / 13` row 3, `aspect-ratio: 16 / 9`
- `.sp-rule`: `1 / 13` row 4, 2-col inline (`calc(25% - 0.75 * clamp(10px, 1.4vw, 22px)) minmax(0, 1fr)`), phone frame left + caption/copy right.
- `.spread-strip` remains **`display: contents;`** on `>= 761px` — zero DOM edits, zero desktop/mobile impact.

## `.smk` 3D Sticker Tablet Re-Centering (Code Review Fix)
- Narrowing `.sp-frame-phone` to `174px–237px` forced `.smk`'s `clamp(64px, 22%, 96px)` onto its `64px` floor, drifting `+7.4%` right/down.
- Tablet-only fix: `#spread .sp-rule .smk { top: 35.5%; margin-left: 0; transform: translate(-50%, -50%) rotate(-9deg); --fs: 1.55; }`.
- Verified center **`(rx: 0.48, ry: 0.355)`** across ALL 12 widths, `smkPressed="true"`, `smkFlipped=true`, visually confirmed in `after_local_768_07_spread_rule_idle.png` & `after_local_768_07_spread_rule_flip.png`.

## Height & Parity Summary
- `spGH` @ `768×1024`: Pre `1202.9px` → Final **`1951.2px`** (Live `1894.3px`).
- Desktop (`1916×1046`) protected invariants: `sp-wall=1.52`, `sp-floor mt=278.594px` (`62.5%`), `sp-hands crop=50% 60%`.
- Mobile (`390×844`) protected invariants: `strip=flex`, `sw=1523`, `spreadH=1283.9px`, `hands crop=50% 42%`.
- Score: **`83.60% → 96.50%` (`+12.90 pp`)**.
