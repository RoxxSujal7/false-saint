# Phase 8.14 — Real-Browser Footer Cross Forensic Report

Tested `https://falsesaint.space/` in **3 genuine headed (`headless=False`) System Chrome `159.0.8154.113` contexts** using natural progressive top-to-bottom scrolling (`step = 520 / 460 px`, `pause = 95 ms`), polling `8` frames over `~3.2s` at Footer (`docs/phase-8.14/comparisons/p814_footer_real_browser.json`):

| Context | Launch Flags | Viewport | `hidden / visState` | `#gl` Lost? | GPU Adapter | Errors | Best `roiLum` |
|---|---|---|---|---|---|---|---:|
| `live_headed_d3d11_desktop_footer` | `--use-gl=angle --use-angle=d3d11 --ignore-gpu-blocklist` | `1916×1046@1x` | `false / visible` | `false` | `AMD Radeon(TM) Graphics (0x00001636) D3D11` | `1` probe-side* | **`5.22`** (`8/8`) |
| `live_headed_default_desktop_footer` | Default Chrome flags (`[]`) | `1916×1046@1x` | `false / visible` | `false` | `AMD Radeon(TM) Graphics (0x00001636) D3D11` | **`[]` (0!)** | **`5.22`** (`8/8`) |
| `live_headed_d3d11_mobile_footer` | `--use-gl=angle --use-angle=d3d11 --ignore-gpu-blocklist` | `390×844@2x` | `false / visible` | `false` | `AMD Radeon(TM) Graphics (0x00001636) D3D11` | `1` probe-side* | **`4.38`** (`8/8`) |

*\*Probe-side note: Calling `c.getContext('webgl2')` on Live's `.spr.spr-ring` canvas prior to Live's 2D context init triggered `"Cannot read properties of null (reading 'setTransform')"` in the D3D11 probe contexts. The default-flag context had **zero** console/page/network errors (`[]`) and produced the exact same `roiLum = 5.22`.*

## Key Visual Finding
- Inspecting `live_headed_default_desktop_footer.png` directly reveals **tiny crimson glitch dots rendered on `#gl` right above `S` in `SAINT`**, proving Live's WebGL2 canvas **IS active and visible** in headed Chrome — NOT crashed or context-lost!
- The Live Footer Cross itself remained absent/unrendered in all 3 headed contexts (`footPos: "sticky"`, `footBg: "rgba(0,0,0,0)"`, `footZ: "0"`, `scrollY: 20015 / 21061`).
- **Decision:** Do **NOT** delete or alter Local's Footer Cross (which faithfully matches the original recorded reference video `p85-live-footer-settled.png`). Keep Live-vs-Local Footer WebGL parity **honestly quarantined**.
