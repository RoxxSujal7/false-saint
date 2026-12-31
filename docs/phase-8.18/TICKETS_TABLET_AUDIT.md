# Phase 8.18 — Tickets Tablet Audit (`768×1024@1x`)

- Pre-fix: `.passes` collapsed to `1fr; max-width: 560px` (`tixH=1722.9px`).
- Live (`live_768_css.json`): `repeat(2, minmax(0, 1fr))` with `.p3 { grid-column: 1 / -1; }` (`tixH=1330.0px`).
- Tablet-only fix (`761–1023px`): full-width `#tickets .tix-hd, #tickets .passes`, `grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px;`, `.pass { min-height: 560px; }`, `.pass-future { grid-column: 1 / -1; min-height: 400px; }`.
- Verified: `tixH = 1135.3px@768` → `1170.9px@1023`, perforations/barcodes/spray ring aligned cleanly, `#tickets` `padding: 0` retained (pre-existing).
- Score: **`88.85% → 95.90%` (`+7.05 pp`)**.
