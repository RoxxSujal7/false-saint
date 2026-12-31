# Phase 8.16 — Image Decode Methodology

- **Browser:** Genuine headed System Chrome `159.0.8154.113` (`C:\Program Files\Google\Chrome\Application\chrome.exe`, `headless=False`, default ordinary rendering flags — zero synthetic headers, zero hidden asset requests, zero bundle extraction).
- **Independent Sessions:**
  1. `live_desktop_headed1` (`1916 × 1046`, DPR `1`, screenshots enabled)
  2. `live_mobile_headed1` (`390 × 844`, DPR `2`, screenshots enabled)
  3. `live_desktop_headed2` (`1916 × 1046`, DPR `1`, independent cross-check session)
  4. `local_desktop` (`1916 × 1046`, DPR `1`, headless Chromium D3D11)
  5. `local_mobile` (`390 × 844`, DPR `2`, headless Chromium D3D11)
- **Traversal & Lifecycle:** Loaded page (`wait_until="load"`), waited for `document.fonts.ready`, dismissed gate (`#gq`), scrolled progressively in `0.45 × innerHeight` increments (`220 ms` pauses), centered each `<figure>` (`350 ms` pause), awaited `load`/`error` when `!img.complete`, then called standard `await img.decode()` and verified nonzero `naturalWidth` & `naturalHeight` plus actual rendered screenshot pixels.
- **Note on Headed Scrollbar:** Windows headed Chrome displays a `15 px` classic vertical scrollbar inside `1916 px` (`grid = 1,849 px`), whereas headless uses overlay scrollbars (`grid = 1,864 px`). All relative ratios and percentages match identically across both.
