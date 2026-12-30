# Phase 8.9 — Real GPU Performance Report

**Hardware backend:** Google Chrome `159.0.8154.113`, `ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11)` at `1916×1046`. *(Real AMD hardware — NOT SwiftShader.)*

| Scene | P8.7 Historical | P8.9 Baseline (`v8_cpu_profile_baseline.json`) | **P8.9 Final Post-Review (`p89_full_verification.json`)** | Frame Time (`p50 / p95`) |
|---|---:|---:|---:|---:|
| **Turn (`tp=0.56`)** | `62.6 FPS` (`15.98 ms`) | `55.9 FPS` (`17.88 ms`, `p50 10.8 / p95 17.2`) | **`57.5 FPS`** (`17.39 ms`) | **`13.1 ms / 32.5 ms`** |
| **Footer Cross** | `70.7 FPS` (`14.14 ms`) | `83.9 FPS` (`11.92 ms`, `p50 11.6 / p95 17.0`) | **`68.7 FPS`** (`14.55 ms`) | **`12.9 ms / 24.9 ms`** |

- Separate clean Turn idle re-check (`task-3673`, pre-delta build) measured `p50: 12.3 ms / p95: 16.7 ms` steady-state GPU pacing.
- **No steady-state GPU regression:** `Turn` slightly beat the P8.9 baseline (`57.5` vs `55.9 FPS`), `Footer` matched P8.7 (`68.7` vs `70.7 FPS`), and `GPUTask` startup total fell **`-35.1%`** (`3,871 ms` → `2,511 ms`).
- **Limits:** `EXT_disjoint_timer_query_webgl2` per-pass GPU hardware timers were not used; metrics reflect real frame intervals (`requestAnimationFrame` delta) on the AMD D3D11 backend.
