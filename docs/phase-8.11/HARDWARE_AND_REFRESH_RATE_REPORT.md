# Phase 8.11 — Hardware & Display Refresh-Rate Report

| Property | Measured Value | Source |
|---|---|---|
| CPU | AMD Ryzen 7 4800H (8 cores / 16 threads, `2901 MHz`, idle `LoadPercentage: 7%`) | WMI / OS preflight |
| Total System RAM | `7.42 GB` | OS preflight |
| Free RAM (Preflight) | `0.81 GB` (tight memory pressure) | OS preflight |
| Free RAM (Paired `n=6` runs) | `1,128.0–1,776.3 MB` pre / `532.3–1,083.3 MB` post | `paired_benchmark_p811.json` |
| Active Display Mode | `1920 × 1080 @ 144 Hz` (`6.9444 ms` v-sync period) | `Win32_VideoController CurrentRefreshRate = 144` |
| Active WebGL2 Adapter | `ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11)` | Live browser `WEBGL_debug_renderer_info` |
| Secondary dGPU | NVIDIA GeForce RTX 3050 — idle (`P8`, `63.47 °C`, `6%` util, `210 MHz`, `7.01 W`) | Preflight telemetry |
| Power State | AC plugged in (`99%`), Windows Power Scheme **`Silent`** (`64a64f24-65b9-4b56-befd-5ec1eaced9b3`) | `powercfg` |
| OS | `Windows NT 10.0.26300.0` | OS preflight |
| Primary Browser | System Chrome `159.0.8154.113` (`C:\Program Files\Google\Chrome\Application\chrome.exe`) | Playwright/CDP |
| Supplemental Browser | Chrome for Testing `159.0.8154.112` via `agent-browser 0.45.1` (`doctor: 9 pass, 0 warn, 0 fail`) | Isolated policy lane |

## Implications for Frame-Pacing Analysis
- **144 Hz cadence quantization (`6.9444 ms`)** explains why frame-time medians snap sharply to integer multiples: `1× = 6.94 ms` (`p50 = 7.0 ms`), `2× = 13.89 ms` (`p95 = 13.9 ms`), `3× = 20.83 ms`.
- **Single-channel / low free RAM (`0.53–1.78 GB` free) + `Silent` power profile** on an integrated AMD Radeon GPU creates substantial run-to-run frame-count variance (`+30.3%` in `A-vs-A` sham testing), making unpaired before/after sessions scientifically invalid.
- Because the two browsers (`159.0.8154.113` vs `159.0.8154.112`) differ in binary build and automation stack, their outputs are kept strictly separated in their own reports.
