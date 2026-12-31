# Phase 8.17 — Mobile Interaction & Accessibility Report

All tests executed on `390 × 844`, DPR `2`, `is_mobile=True`, `has_touch=True` (`p817_after_verification.json`):

| Interaction | Result | Evidence |
|---|---|---|
| Gate tap dismissal (`#gq`) | **PASS** | Dismissed smoothly to Hero |
| Sound toggle (`#snd`, `44×44`) | **PASS** | `aria-pressed: false → true` |
| Menu open / Escape close (`#mnb`, `44×44`) | **PASS** | `[True, True]` |
| Timetable day tab (`Saturday`) | **PASS** | `aria-selected: "true"` |
| Spread horizontal swipe (`360 / 390 / 430`) | **PASS** | `0→278→1052`, `0→301→1133`, `0→330→1241` |
| Vertical scroll starting over strip | **PASS** | `scrollY 8411 → 8711` (`True`) |
| `.smk` 3D sticker flip inside strip | **PASS** | `aria-pressed: false → true → false` (`after_local_390_07_rule_flipped.png`) |
| FAQ expand/collapse | **PASS** | `aria-expanded: false → true` |
| `prefers-reduced-motion: reduce` | **PASS** | `footPos: relative, footOv: hidden, stripOvX: auto, docSW: 390` + stale `>` fixed! |
| DOM / visual / SR order (`#spread`) | **PASS** | `WALL → BOOTH → FLOOR → FRONT ROWS → RULE` aligned in DOM (`order: 5` removed!) |

Note: Physical iOS/Android hardware was **NOT** tested; all mobile checks are browser-emulated System Chrome `159`.
