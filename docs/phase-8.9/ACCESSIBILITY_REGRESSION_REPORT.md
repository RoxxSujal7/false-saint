# Phase 8.9 — Accessibility Regression Report

Verified post-review with `axe-core@4.10.3` (`wcag2a/aa/21a/21aa/22aa/best-practice`) and Lighthouse `12.6.1`:

| Check | Phase 8.8 Result | Phase 8.9 Post-Review Result | Status |
|---|---|---|---|
| Lighthouse Accessibility (all 3 local configs) | `97` | **`97`** | **PRESERVED** |
| `axe-core` non-`color-contrast` violations | `0` | **`0` (`[]`)** | **PRESERVED** |
| `#snd` accessible name & state | `Sound on`, `ariaLabel: null`, `ariaPressed: "true"` | `Sound on`, `ariaLabel: null`, `ariaPressed: "true"` | **PRESERVED** |
| `.artist-btn` accessible name (sample) | `22:00 ODILE VARGA CRYPT 112 BPM ▶ PLAY`, `ariaLabel: null` | `22:00 ODILE VARGA CRYPT 112 BPM ▶ PLAY`, `ariaLabel: null` | **PRESERVED** |
| `.brand-mark` bounding rect | `132×36 px` | **`132×36 px`** | **PRESERVED** |
| `.fc-links a` heights (`1916×1046` & `390×844`) | `[24, 24, 24, 24, 24]` | **`[24, 24, 24, 24, 24]`** | **PRESERVED** |
| Menu `Escape` focus return | `mnb` | **`mnb`** | **PRESERVED** |
| FAQ toggle `aria-expanded` | `"true"` | **`"true"`** | **PRESERVED** |
| Sticker `.smk` flip `aria-pressed` | `"true"` | **`"true"`** | **PRESERVED** |
| Reduced motion | PASS | **PASS** (`scrollBehavior: "auto"`, `#foot: relative`) | **PRESERVED** |

Brand `#de122c` colors and pre-reveal `.rw` `#3d3d3d` tokens were not altered.
