# Phase 7.2 — Tickets Chalk Arc Report (`P72-07`)

- **Source inspected:** `src/visuals/sprayMarks.ts`
- **Verified properties:** Offscreen buffer rebuilt once per resize (`explicitSize` fix preserved), `200`-step progress quantization preventing redundant draws, clockwise sweep starting at `~9:45 o'clock` (`Math.PI * 1.06`), deterministic forward/reverse scroll, reduced-motion instant completion.
- **Regression capture:** `screenshots/local-after/p72-tickets.png`. **Preserved untouched.**
