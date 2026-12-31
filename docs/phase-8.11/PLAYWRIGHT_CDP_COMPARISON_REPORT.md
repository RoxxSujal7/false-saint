# Phase 8.11 — Playwright/CDP vs Agent Browser Lane Comparison

| Dimension | Primary Lane — Playwright + CDP | Supplemental Lane — `agent-browser 0.45.1` |
|---|---|---|
| Browser Build | System Chrome `159.0.8154.113` | Chrome for Testing `159.0.8154.112` |
| GPU Launch Flags | `--use-gl=angle --use-angle=d3d11 --ignore-gpu-blocklist` | Default managed CfT launch |
| Arbitrary JS Eval | Enabled (required for `rAF`/CDP trace harnesses) | **Denied by policy** (`Action 'evaluate' denied by policy`) |
| Primary Purpose | Paired `ABBA` timing, CDP tracing, stack attribution, Hall rail repro, 9-viewport regression | Independent vitals, runtime errors, `axe-core 4.12.1` gate check, security-policy verification |
| Timing Comparability | Self-consistent (`A` & `B` share exact binary & flags) | **Not mixed** with primary lane timing data |
| Runtime Errors | `0` console / `0` page / `0` net | `0` errors (`errors: []`) |
| `axe-core` Coverage | `axe-core` temp module absent in post-fix script (`ran: false`) | **`axe-core 4.12.1` executed** (`44` passes, `0` non-contrast violations) |

Both lanes agree on zero runtime errors and clean WCAG structure; keeping them separated avoids cross-binary measurement bias.
