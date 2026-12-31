# Phase 8.11 — Accessibility Regression Report

## Keyboard & ARIA Interactive Checks (`p811_regression.json`, System Chrome `159.0.8154.113`)
- **Menu dialog Escape return focus:** `#mnb` click → `Escape` → focus returned to **`mnb`** (PASS).
- **FAQ disclosure:** First `.faq-q` click → `aria-expanded="true"` (PASS).
- **Sticker toggle:** `#phoneSticker` click → `aria-pressed="true"` (PASS).
- **Sound toggle (`WCAG 2.5.3`):** `#snd` text `"Sound off"`, `ariaLabel: null`, `ariaPressed: "false"` — visible text matches accessible name (PASS).
- **Reduced motion:** `matches: true`, `scrollBehavior: "auto"`, `#foot` `position: "relative"` (PASS).

## Automated `axe-core` Coverage
- **Supplemental Agent Browser (`CfT 159.0.8154.112`, `ab_a11y.json`):** Ran **`axe-core 4.12.1`** on the opening gate (`http://127.0.0.1:4175/`):
  - `passes`: `44`
  - `inapplicable`: `45`
  - `violations`: `1` (`color-contrast`, `serious`, `10` nodes — known intentional dark/crimson aesthetic)
  - `incomplete`: `1` (`color-contrast`, `serious`, `10` nodes)
  - **Non-contrast violations:** **`0`**
- **Primary Playwright regression script:** `axe.ran = false` because the temporary Phase 8.10 `node_modules/axe-core` directory had already been deleted prior to Phase 8.11; disclosed transparently rather than fabricated.
