# Phase 8.18 — Tablet Interaction & Accessibility Report (`768×1024@1x`)

| Check | Result | Evidence |
|---|---|---|
| Gate tap | PASS | Dismissed cleanly, unlocked scroll, revealed Hero |
| Sound toggle (`#snd`) | PASS | `aria-pressed="true"` |
| Menu open / Escape close | PASS | `open=True`, `closed=True`, focus restored to **`#mnb`** |
| Lineup active preview (`II Pause`) | PASS | `text="II PAUSE"`, `w=74.44px`, `track=80px`, `fits=True` |
| Timetable day tab | PASS | `aria-selected="true"` |
| FAQ accordion | PASS | `aria-expanded="true"`, button height `52px` (exceeds WCAG 2.5.8 `44px`) |
| `.smk` 3D sticker flip | PASS | `aria-pressed="true"`, `flip=True`, centered `(0.48, 0.355)` |
| `prefers-reduced-motion` | PASS | `spOp=1`, `luOp=1`, `footPos=relative`, `footVis=visible` |
| DOM / keyboard order | PASS | Unchanged; zero offscreen traps; vertical scroll natural |
