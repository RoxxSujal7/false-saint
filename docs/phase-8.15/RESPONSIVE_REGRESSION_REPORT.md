# Phase 8.15 — Nine-Viewport Responsive Regression Report

Source: [p815_after_verification.json](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/p815_after_verification.json).

| Viewport | DPR | Horiz Overflow | `docSH` | `bodyRectH` | `docSH - bodyRectH` | `ftopTopVP` | Hidden Behind `#faq` | `.end` Clipped | `ttGridH` | `spreadGridW` |
|---|---:|:---:|---:|---:|---:|---:|:---:|:---:|---:|---:|
| `1920 × 1080` | `1` | `False` | `21,548` | `21,548.23` | `-0.23` | `119.00` | `False` | `False` | `635` | `1,868` |
| `1916 × 1046` | `1` | `False` | `21,103` | `21,102.63` | `+0.38` | `118.63` | `False` | `False` | `635` | `1,864` |
| `1440 × 900` | `1` | `False` | `18,780` | `18,779.84` | `+0.16` | `118.84` | `False` | `False` | `635` | `1,388` |
| `1280 × 720` | `1` | `False` | `16,244` | `16,243.75` | `+0.25` | `118.75` | `False` | `False` | `635` | `1,228` |
| `1024 × 768` | `1` | `False` | `16,583` | `16,583.08` | `-0.08` | `119.00` | `False` | `False` | `635` | `972` |
| `768 × 1024` | `1` | `False` | `18,704` | `18,704.41` | `-0.41` | `119.00` | `False` | `False` | `635` | `736` |
| `430 × 932` | `2` | `False` | `18,250` | `18,250.05` | `-0.05` | `85.00` | `False` | `False` | `895` | `398` |
| `390 × 844` | `2` | `False` | `17,240` | `17,240.19` | `-0.19` | `85.00` | `False` | `False` | `881` | `358` |
| `360 × 800` | `2` | `False` | `16,788` | `16,787.56` | `+0.44` | `84.56` | `False` | `False` | `894` | `328` |

## Result: **9 / 9 PASS**
- Zero horizontal overflow across every viewport.
- Zero phantom `#foot` descender overflow across **every single viewport** (`|docSH - bodyRectH| <= 0.44 px` everywhere!).
- Zero clipping of `WHERE / WHEN / HOUSE RULES / GO TO` (`hidden = False`) or bottom credit (`endClipped = False`) on any viewport.
- Mobile Timetable stacks cleanly (`881–895 px`, `min-height: 0` intact); desktop/tablet maintain exact `635 px`.
- Visual spot checks confirmed on [after_local_footer_tablet_768.png](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/after_local_footer_tablet_768.png), [after_local_footer_mobile_390.png](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/after_local_footer_mobile_390.png), and [after_local_footer_mobile_360.png](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/after_local_footer_mobile_360.png).
- Note: Desktop mean visual likeness is **NOT** claimed as mobile likeness; responsive captures were visually verified independently.
