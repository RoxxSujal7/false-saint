# Phase 8.20 — Unified Three-Engine Compatibility Summary

*(Combines verified Phase 8.19 Chrome & Firefox results — NOT re-run — with brand-new Phase 8.20 WebKit `26.6` results.)*

| Dimension | System Chrome `159` (P8.19) | Firefox `155` (P8.19) | WebKit `26.6` (P8.20) |
|---|---|---|---|
| **Status** | **`TESTED`** | **`TESTED`** | **`TESTED`** |
| **Desktop / Tablet / Mobile** | PASS / PASS / PASS | PASS / PASS / PASS | PASS / PASS / PASS |
| **Live vs Local same-engine** | PASS | PASS | PASS |
| **Fonts (`8/8`)** | PASS | PASS | PASS |
| **Images (`13/13`)** | PASS | PASS | PASS |
| **`CSS.supports()`** | `17/17` | `17/17` | `16/17` (`overscroll-behavior-x: false`, graceful) |
| **WebGL2** | `True` (`AMD Radeon`) | `True` (`AMD Radeon`) | `True` (`Apple GPU` masked) |
| **Lazy Canvases** | `6 → 8` | `6 → 8` | `6 → 8` |
| **Errors / PageErr / NetErr** | `0 / 0 / 0` | `0 / 0 / 0` | `0 / 0 / 0` |
| **Warnings** | `0` | `2` (non-defect) | `15` (preload-timing only) |
| **Interactions** | PASS (`10/10`) | PASS (`10/10` w/ recheck) | PASS (`10/10`) |
| **Reduced Motion** | PASS | PASS | PASS |
| **Boundaries (`760/761`, `820/821`, `1023/1024`)** | PASS | Historical P8.19 | PASS |
| **Short-height (`761×620`, `1024×600`)** | PASS | Historical P8.19 | PASS |
