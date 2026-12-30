# Phase 7.2 — Photo Spread / `THE MARK` Report (`P72-05`)

- **Source inspected:** `src/visuals/markStage.ts`
- **Drivers verified:** Time-driven 2-stage domain-warped crimson smoke shader (`uTime * 0.14`, audio bass boost `uBass * 0.16`), gentle cross sway (`sin(t * 0.36) * 0.28 - 0.24`), and continuous hollow ring orbit (`-t * 0.32`).
- **Reduced motion:** Freezes smoke time (`t = 0`), locks cross & ring angles statically.
- **Regression capture:** `screenshots/local-after/p72-spread.png` — clean, zero artifacts. **Preserved untouched.**
