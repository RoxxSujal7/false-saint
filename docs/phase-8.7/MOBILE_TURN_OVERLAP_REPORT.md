# Phase 8.7B — Mobile Turn Caption Overlap Report

- **Root Cause:** Under `@media (max-width: 760px)`, `.turn-content` used `grid-template-columns: 1fr` (two equal rows) and `.turn-left` kept `justify-content: space-between`, pushing `.turn-cap` vertically into the center of the viewport (`390×844`: `y = 379..424px`) directly across the 3D Cross and orbital ring.
- **Minimal Fix:**
  - `src/styles/main.css` (strictly inside `@media (max-width: 760px)` — zero desktop leakage, duplicates removed): `.turn-content` switched to `flex; flex-direction: column; justify-content: space-between; gap: 16px; padding: 80px var(--pad) 26px;`; `.turn-left` set to `justify-content: flex-start; gap: 8px;`; `.turn-head: 26px`; `.turn-cap: 13px / 1.32`; `.turn-cross: clamp(24px, 6.2vw, 32px)`.
  - `src/visuals/crossStage.ts`: Cached `isMobTurn = w < 560` inside `resize()` (avoiding forced layout read in `rAF` flagged by `code-reviewer`), aligned `w <= 760` breakpoint with CSS/`SaintStage`, set `<560px` camera to **`z = 16.2`**, `group.position.y` offset **`-0.02`** (final post-review polish clears even `360×800`).
- **Measured Before/After Bounding Boxes (`p87_verify_report.json`):**

| Viewport | `.turn-head` | `.turn-cap` (Before → **After**) | `.turn-cross` | Result |
|---|---|---|---|---|
| `430×932` | `80..131` | `409..454` → **`139..173`** | `795..906` | **`622px` clear center stage** |
| `390×844` | `80..131` | `379..424` → **`139..173`** | `717..818` | **`544px` clear center stage** |
| `360×800` | `80..156` | `357..402` → **`164..199`** | `649..774` | **`450px` clear center stage** *(post-review `z=16.2` verified!)* |

Evidence: `p87_mobile_turn_before_after.jpg`, `after/local_turn_390x844_post_review.png`, `after/local_turn_360x800_post_review.png`, `after/local_turn_430x932.png`.
