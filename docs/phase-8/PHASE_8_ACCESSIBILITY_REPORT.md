# Phase 8 — Accessibility Audit (Gate B)

## Automated DOM Audit Results (`http://localhost:5173/`, `1916×1046`)

| Check | Result | Status |
|---|---|---|
| `<html lang="en">` | `"en"` | **PASS** |
| Viewport meta | `"width=device-width, initial-scale=1"` | **PASS** |
| Landmarks (`header`, `main`, `footer`) | All `true` | **PASS** |
| Skip link (`.skip-link`) | `true` | **PASS** |
| Single `<h1>` & logical heading order | `h1Count: 1` (`H1 → H2 → H3`, zero skipped levels) | **PASS** |
| Images missing `alt` | `[]` (`0`) | **PASS** |
| Buttons without accessible name | `0` | **PASS** |
| Links without accessible name | `0` | **PASS** |
| Form inputs without label / `aria-label` | `0` | **PASS** |
| Positive `tabindex` anti-pattern | `0` | **PASS** |
| Menu keyboard focus entry & `Escape` return | `menuFocusIn: true`, `menuFocusReturn: true` | **PASS** |
| FAQ accordion `aria-expanded` toggle | `"true"` on click | **PASS** |
| Timetable day tab `aria-selected` | `"true"` on Saturday | **PASS** |
| Form validation error message | `"Enter a valid email address."` | **PASS** |
| `prefers-reduced-motion` | Honored across Hero, Turn, Mark, Stage, Hall, Tickets | **PASS** |

- **Honest note:** `axe-core` CLI and manual screen-reader sessions (NVDA/VoiceOver) were **not installed/executed** in this environment; all DOM semantics, ARIA states, and keyboard checks above ran live via Playwright.
