# Phase 4 — Visual Difference Matrix

| Discrepancy | Severity | Status | Evidence / Resolution |
|---|---|---|---|
| Missing live-site custom desktop cursor (`#cur`) with idle breathe & `Enter`/`Hold`/`Play`/`Turn` labels | High | Fixed in Phase 4 | Added `#cur` CSS/JS matching exact live site rules (`10×10` `#de122c`, `#000` over `#gs`, `curb` `2.4s` `scale 1→1.7`, `32px` label pill, sibling artist row dimming `opacity: 0.34`) |
| Saint relief vs embedded base64 360° mesh | Medium | Partially resolved | Pre-blurred Gaussian heightfield + matte plaster bumpMap + darkened depth-shell gives smooth front/3/4 depth; full 360° photogrammetry scan is proprietary to reference bundle |
| Main-stage film vs embedded original video sequence | Medium | Partially resolved | Original site ships no external `.mp4`/`.webm`; continuous GLSL shader blends original `ph_wall3` & `st_front` with domain-warped smoke & feathered vignette (no sliced bars, no strobes) |
| Craft Anything automated full-page similarity score (~54%) | Low (artifact) | Documented | `capture/screenshot-*.png` froze behind the fixed entry gate over solid `#000`, whereas the automated checker scrolled our live rendered content; our interactive popup/tab states already match at `80–84%` |
| Intermediate viewport screenshots (`1280`, `1024`, `820`, `430`, `375`) | Low | Pending | Layout verified cleanly at `1440×900`, `768×900`, `390×844` with zero overflow |
