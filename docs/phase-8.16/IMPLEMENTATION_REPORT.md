# Phase 8.16 — Implementation Report

## Minimal Surgical Production Change (`1` file, `+17 / -5` lines)
- **File:** `src/styles/main.css`
- **Hunks Applied:**
  1. `.sp-wall .sp-frame`: `aspect-ratio: 1.44 / 1;` → **`1.52 / 1;`** (Live decoded `913.50 × 601.66 = 1.5183:1`).
  2. `.sp-booth .sp-frame`: `aspect-ratio: 0.76 / 1;` → **`4 / 5;`** (exact Live CSS).
  3. `.sp-floor`: `margin-top: 220px;` → **`margin-top: 62.5%;`** (exact Live `278.594 / 445.75 = 0.62500` stagger = 50% of frame height).
  4. `.sp-floor .sp-frame`: `aspect-ratio: 0.76 / 1;` → **`4 / 5;`** + `.sp-floor .sp-frame img { object-position: 50% 30%; }` (exact Live crop, desktop & mobile).
  5. `.sp-frame-wide` (verified single consumer `index.html:245`, `.sp-hands`): `aspect-ratio: 1.7 / 1;` → **`16 / 9;`** + `.sp-hands .sp-frame img { object-position: 50% 60%; }` desktop and **`50% 42%;`** inside `@media (max-width: 760px)`.

## Protected Corrections Preserved Untouched
- `#spread` horizontal padding (`26 px`), `.spread-grid` width (`1,864 px`) and gap (`96px 22px`), `THE MARK` card, `.smk` / `THE RULE`, `#foot { overflow: hidden; }`, Timetable (`gap: 4px`, `635 px`), Turn obsidian-gloss, Hero/Creed P8.12, Three.js `0.172.0`, `6 → 8` canvases, `SC-01..SC-48`.
- Build: `npx tsc --noEmit` exit `0`; `npx vite build --emptyOutDir false` `3.03s` (`index-Cqv3RqUL.js` `599.50 kB`, `index-Bd6toCDN.css` `49.67 kB`); `git diff --check` exit `0`.
