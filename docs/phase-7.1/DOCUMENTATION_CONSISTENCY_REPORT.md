# Documentation Consistency Report

Reconciled all discrepancies between the pre-fix forensic documents and the actual verified codebase without rewriting historical records:

1. **`docs/animation-forensics/THREE_WAY_DIFFERENCE_REGISTER.md`:** Preserved all original pre-fix `Open` rows verbatim and appended the authoritative **Phase 7.1 Status Reconciliation Addendum** updating `3W-01..3W-05`, `3W-08`, and `3W-09` to **`Fixed`**, preserving `3W-06` as **`Blocked`**, `3W-07` as **`Deferred`**, and confirming `3W-10..3W-12` **`Fixed` (no regression)**.
2. **Hero timing origin reconciliation:** Earlier prose alternated between `"0.6–4.8s post-gate"` and `"0.55–4.55s"`. Authoritative code value is **`t = 0` = gate click (`enterSite()`) → paint `0.55s → 4.55s` (`4.0s` duration)** (`HERO_REVEAL_TIMING_REPORT.md`).
3. **`#turn` height reconciliation:** Earlier report noted `280vh` vs live `320vh`. Local `#turn` is now **`320vh`** matching live identically at `1916×1046` (`3347.19px`) and `1440×900` (`2880px`).
4. **MP4 browser chrome crop reconciliation:** Prior reports assumed `68px`; pixel proof established Brave toolbar ends at `y = 47`, so normalized comparisons use **`(0, 48, 1916, 1046)`** (`SCREENSHOT_NORMALIZATION_REPORT.md`). Historical metrics remain untouched.
5. **Visual likeness score integrity:** Preserved **`95.02%`** weighted desktop baseline without artificial inflation.
