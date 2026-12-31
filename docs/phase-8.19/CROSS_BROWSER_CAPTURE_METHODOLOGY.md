# Phase 8.19 — Cross-Browser Capture Methodology

- **Rule:** Same-engine comparisons only — Chrome Live vs Chrome Local, Firefox Live vs Firefox Local. Never compare Chrome pixels directly against Firefox pixels as a bug.
- **Canonical Viewports:** Desktop `1916×1046@1x`, Tablet `768×1024@1x`, Mobile `390×844@2x`.
- **Clean Isolated Contexts:** Every origin/viewport used a fresh `browser.new_context(...)`; orientation/boundary/short-height tests explicitly reset `window.scrollTo(0, 0)` and saved `scrollY: 0` in `p819_resilience.json` (fixing the Phase 8.18 warm-context scroll leak disclosure).
- **Safe WebGL Diagnostic:** Queried renderer/limits on a fresh throwaway `16×16` `<canvas>` — NEVER mutated or probed uninitialized app canvases.
- **Known Capture Artifact (Disclosed Honestly):** In headed System Chrome `159` at `1916×1046`, `chrome_local_desk_08_stage.png` returned a transient compositor black frame twice (while Firefox `155.0` captured a crisp `2.74 MB` frame cleanly, and Chrome reported `ERR=0`, `pageErr=0`, `8/8` canvases active). Initial `chrome_local_desk_03_creed.png` and `chrome_local_mob_04_lineup.png` were recaptured cleanly on retry.
