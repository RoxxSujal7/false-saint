# Phase 8 — Regression & Functional Report

| Check | Result | Notes |
|---|---|---|
| `npx tsc --noEmit` | **PASS** | Zero errors |
| `npm run build` (`vite v6.4.6`) | **PASS** | `5.55s`, `34.80 kB` CSS, `636.60 kB` JS (`165.34 kB` gzip) |
| App console errors / failed requests | **PASS** | `0` errors, `0` failed requests *(1 warning came from Playwright probe reading deprecated LCP entry API)* |
| Fonts loaded | **PASS** | `8 / 8` |
| Canvases | **PASS** | `5` WebGL + `3` 2D (zero added) |
| Timetable Saturday tab (`aria-selected`) | **PASS** | `"true"` |
| FAQ accordion (`aria-expanded`) | **PASS** | `"true"` on click |
| Notify form invalid email validation | **PASS** | `"Enter a valid email address."` |
| Full-screen Menu focus entry / `Escape` return | **PASS** | `true` / `true` |
| Turn forward / reverse determinism | **PASS** | `p8-turn-36-emerge.png` ≡ `p8-turn-36-rev.png` |
| Cursor scroll check *(note)* | **PARTIAL (synthetic)** | In the scripted sequence jumping straight from `#menu` close → `#lineup` hover → `#spread+100`, `curEmpty` read `"Play"` because pointer hit `#spread` interactive element or fired before paint; empty-area clearing was verified cleanly in Phase 7.1 (`a9983b4`). |
| Automated unit tests / Lighthouse / axe-core / real device | **NOT RUN** | No unit test suite or CLI scanners installed in environment. |
