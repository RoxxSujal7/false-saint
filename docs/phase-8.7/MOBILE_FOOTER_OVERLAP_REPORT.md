# Phase 8.7C — Mobile Footer `GO TO` Overlap Report

- **Root Cause:** On `390×844` baseline (`local_footer_390x844.png`), `.ftop` ended at `391px` while the Footer Cross (`scale: 0.56, y: -0.08`) extended up to `~286px`, shooting `105px` behind `GO TO` links (`Lineup`, `Timetable`, `The hall`, `Tickets`, `Questions`).
- **Minimal Fix (strictly mobile — zero desktop regressions):**
  - `src/styles/main.css` (`@media (max-width: 760px)`): `#foot { padding: 84px var(--pad) 22px; }`, `.ftop { gap: 14px 20px; }`, `.fc h3 { margin: 0 0 6px; }`, `.fc p, .fc a { font-size: 13px; line-height: 1.34; }`, `.fbot { margin-top: 24px; }` (duplicate `.ftop` removed).
  - `src/visuals/saintStage.ts`: Mobile Footer Cross set to **`scale: 0.44, y: -0.44`** (desktop untouched at `scale: 0.80, y: -0.04`).
- **Measured Gap Check (`p87_verify_report.json`):**
  - `430×932`: `ftopBot = 295px`, `fbotTop = 757px` (`462px` clear black stage for Cross!)
  - `390×844`: `ftopBot = 295px`, `fbotTop = 655px` (`360px` clear black stage; Cross sits cleanly between `GO TO` and `20/21 Aug 2027` with zero text overlap!)
  - `360×800`: `ftopBot = 295px`, `fbotTop = 616px` (`321px` clear black stage; zero overlap!)
  - Desktop `1916×1046` & Tablet `768×1024`: **completely preserved (`ftopBot = 194 / 271px`, `fmTop = 600 / 837px`).**
- Evidence: `p87_mobile_footer_before_after.jpg`, `after/local_footer_390x844.png`, `after/local_footer_360x800.png`, `after/local_footer_430x932.png`, `after/local_footer_768x1024.png`.
