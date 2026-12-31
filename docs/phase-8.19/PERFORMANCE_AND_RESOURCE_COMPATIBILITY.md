# Phase 8.19 — Performance & Resource Compatibility

- **Chrome `159`:** `ERR=0`, `WARN=0`, `PAGEERR=0`, `NETERR=0`, `8/8` fonts, `13/13` images, `6→8` canvases, 3-cycle heap `[16.17, 15.5, 15.86]` MB (flat).
- **Firefox `155`:** `ERR=0`, `WARN=2` (non-defect APZ info + probe deprecation), `PAGEERR=0`, `NETERR=0`, `8/8` fonts, `13/13` images, `6→8` canvases (`performance.memory` not exposed in Gecko).
- **Rendering Loop:** One shared rAF loop; zero duplicated loops or leaked state across orientation resizes.
- **Dependencies:** `0` added; `three: ^0.172.0` unchanged.
