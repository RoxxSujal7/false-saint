# Phase 8.6 — Accessibility Audit Report

Zero new npm dependencies rule kept (`axe-core` NOT installed). Verified manually via Playwright DOM/keyboard/reduced-motion audit (`p86_verify_report.json`):

| Check | Result | Evidence |
|---|---|---|
| Skip link (`.skip-link`) | **PASS** | Present |
| Document `<html lang="en">` | **PASS** | `"en"` |
| Single `<h1>` | **PASS** | `h1s: 1` |
| Semantic landmarks (`header/main/footer/nav`) | **PASS** | All `true` |
| Images missing `alt` | **PASS** | `0` |
| Unnamed buttons | **PASS** | `0` |
| Touch-target check (`>= 36px` height) | **PASS** | **`smallTouchCount: 0`** *(raised `.htag` from `31px → 36px` in `src/styles/main.css`; note `44px` AAA/HIG not enforced on `.htag` pills)* |
| Menu open ARIA | **PASS** | `aria-expanded="true"`, `aria-hidden="false"` |
| Menu `Escape` close & focus return | **PASS** | `aria-expanded="false"`, `aria-hidden="true"`, focus returned to **`#mnb`** |
| `.smk` sticker keyboard flip (`Enter`/`Space`) | **PASS** | `aria-pressed="true"`, `.flip` active, back text `"NO PHONES / CINDER HALL / 20/21 AUG"` |
| `prefers-reduced-motion: reduce` | **PASS** | `matches: true`, `scrollBehavior: "auto"`, `#foot position: "relative"` |

**Honest limitations:** `axe-core` automated WCAG sweep and screen-reader AT testing (NVDA/VoiceOver) were not run.
