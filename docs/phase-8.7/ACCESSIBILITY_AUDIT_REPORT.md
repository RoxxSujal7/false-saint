# Phase 8.7F — Accessibility Audit Report

Verified via Playwright DOM/ARIA/keyboard/reduced-motion suite (`p87_verify_report.json`); zero new npm dependencies added (`axe-core` and `lighthouse` confirmed **not installed** globally or locally).

| Check | Result | Evidence |
|---|---|---|
| Skip link (`.skip-link`) | **PASS** | Present |
| `<html lang="en">` | **PASS** | `"en"` |
| Single `<h1>` & heading count | **PASS** | `h1s: 1`, `headingCount: 16` |
| Semantic landmarks (`header/main/footer/nav`) | **PASS** | All `true` |
| Images missing `alt` | **PASS** | `0` |
| Unnamed buttons | **PASS** | `0` |
| Unlabeled form inputs | **PASS** | `0` |
| Touch-target check (`>= 36px` height) | **PASS** | `smallTouchCount: 0` |
| Menu open ARIA & `Escape` focus return | **PASS** | `expanded: true/hidden: false` → `Escape` → `expanded: false`, focus returned to **`#mnb`** |
| `.smk` keyboard `Enter` flip | **PASS** | `aria-pressed="true"`, `"NO PHONES / CINDER HALL / 20/21 AUG"` |
| `prefers-reduced-motion: reduce` | **PASS** | `matches: true`, `scrollBehavior: "auto"`, `#foot position: "relative"` |
| Mobile reading order / overlap (`360/390/430`) | **PASS** | Turn caption & Footer `GO TO` overlaps **resolved** |

**Not run / honest limitations:** Automated `axe-core` sweep, Lighthouse CLI, screen-reader testing (NVDA/VoiceOver), and physical mobile device testing were not performed.
