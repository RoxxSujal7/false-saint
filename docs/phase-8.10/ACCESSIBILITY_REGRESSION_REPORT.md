# Phase 8.10 — Accessibility Regression Report

Verified post-review with isolated `axe-core@4.10.3` (`wcag2a/aa/21a/21aa/22aa/best-practice`):
- **Non-`color-contrast` violations:** **`[]` (`0`)**
- **`#snd` button:** `text: "Sound on"`, `ariaLabel: null`, `ariaPressed: "true"`
- **`.brand-mark` rect:** `132×36 px`
- **`.fc-links a` heights (`1916×1046` & `390×844`):** `[24, 24, 24, 24, 24]`
- **Menu `Escape` focus return:** `mnb`
- **FAQ disclosure `aria-expanded`:** `"true"`
- **Sticker `.smk` keyboard flip `aria-pressed`:** `"true"`
- **`prefers-reduced-motion: reduce`:** PASS (`scrollBehavior: "auto"`, `#foot: relative`)

Brand `#de122c` colors and pre-reveal `.rw` `#3d3d3d` tokens were untouched.
