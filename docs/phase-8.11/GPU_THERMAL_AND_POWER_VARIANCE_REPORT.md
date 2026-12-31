# Phase 8.11 — GPU, Thermal, RAM & Power Variance Report

## Controlled Power & Memory Envelope
- **Power Plan:** Windows **`Silent`** (`64a64f24-65b9-4b56-befd-5ec1eaced9b3`) on AC (`99%`). `Silent` caps sustained package power and aggressively downclocks the APU/iGPU under back-to-back Chromium workloads.
- **Active Adapter:** `ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11)` — integrated Radeon graphics sharing system RAM.
- **Idle dGPU:** NVIDIA GeForce RTX 3050 remained in `P8` (`63.47 °C`, `6%` util, `210 MHz`, `7.01 W`); it did **not** drive Chrome's WebGL2 context.
- **System RAM Pressure:** Only `7.42 GB` total RAM. Free memory fell as low as **`736.4 MB` pre / `575.8 MB` post** (`SHAM_A1`) and ranged **`1,128.0–1,776.3 MB` pre / `532.3–1,083.3 MB` post** during the 12 paired trials.

## Observed Within-Variant Drift
- **`SHAM_A1`→`SHAM_A4` (identical `01b6039` binary):**
  - `B_slow_deliberate` frames rose monotonically from `368` (`SHAM_A2`) to `484` (`SHAM_A4`) (**`+31.5%`**), and `p95Ms` shifted from `20.8 ms` (`3×`) to `13.9 ms` (`2×`).
  - `D_reverse` `p95Ms` improved from `20.6 ms` (`SHAM_A1`) to `13.9 ms` (`SHAM_A4`).
- **Paired `T01`→`T12` (`B_slow_deliberate` `frames`):**
  - Variant `A` spanned `427–495` (`+15.9%`).
  - Variant `B` spanned `422–492` (`+16.6%`).
- **Post-fix regression idle GPU check (`p811_regression.json`):**
  - `turn`: `80.3 fps` (`avg=12.45 ms`, `p50=13.8 ms`, `p95=20.9 ms`, `121` frames in `1.5s`).
  - `footer`: `77.3 fps` (`avg=12.93 ms`, `p50=13.8 ms`, `p95=21.0 ms`, `116` frames in `1.5s`).

## Engineering Conclusion
- On an `8 GB`-class laptop in `Silent` mode driving an integrated Radeon GPU across `5` WebGL2 contexts at `1916×1046`, **run-to-run thermal/RAM jitter (`16–31%`) dwarfs the CPU savings of JS style-write batching (`~0.03 ms/frame`)**. Any future frame-pacing experiment on this machine must use paired counterbalanced blocks (`n≥6`), never sequential single-session runs.
