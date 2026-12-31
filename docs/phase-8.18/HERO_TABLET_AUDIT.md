# Phase 8.18 — Hero Tablet Audit (`768×1024@1x`)

- Pre-fix `before_local_768_02_hero.png`: `False` wordmark at `top: 7%` sat slightly behind `#bar` (`CINDER HALL`).
- Fix (`@media (min-width: 761px) and (max-width: 820px)`): `top: max(9.5%, 76px); bottom: max(10%, 92px); font-size: clamp(112px, 22vw, 184px);`.
- Short-height checks (`761×620`, `820×620`): `hwmTop=76px > barBot=72px`, `hwmBot=528px < hbTop=546.8px`.
- Matches `saintStage.ts:875,942` (`w <= 820`) breakpoint exactly.
- `pray louder` stroke reveal (`0.55–4.55s`) verified fully settled in `after_local_768_02_hero.png`.
- Remaining gap: proprietary Live Saint bust mesh (asset-limited).
- Score: **`92.40% → 92.85%` (`+0.45 pp`)**.
