# Phase 8.19 — Cross-Browser Interaction Compatibility Report

| Interaction | Chrome `159` | Firefox `155` |
|---|---|---|
| Gate click/silence | PASS | PASS |
| Sound toggle (`aria-pressed`) | PASS (`"true"`) | PASS (`"true"`) |
| Menu open / Escape → `#mnb` | PASS | PASS |
| Lineup preview / `II PAUSE` | PASS (`active=True`) | PASS (`btnActive=True`, `rowOn=True`, `plrHidden="false"` on settled recheck) |
| Timetable day tab (`aria-selected`) | PASS (`"true"`) | PASS (`"true"`) |
| Spread mobile strip scroll | PASS (`0 → 301`) | PASS (`0 → 300.6`) |
| `.smk` 3D flip (`aria-pressed`) | PASS (`flip=True`) | PASS (`flip=True`) |
| FAQ accordion (`aria-expanded`) | PASS (`"true"`) | PASS (`"true"`) |
| Reverse scroll to Hero | PASS (`0`) | PASS (`0` on instant scroll; `147` mid-smooth-scroll) |
| Reduced motion | PASS | PASS |
