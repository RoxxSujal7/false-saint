# Phase 8.13 — Hero Wipe Forensic Report

Dense `11`-sample series (`0.3s → 6.4s` post-gate click, `p813_dynamic_capture.json`):

| Target `t` | Live Lum / Red (actual ms) | Local Lum / Red (actual ms) | Observation |
|---:|---:|---:|---|
| `0.3s` | `45.3 / 110.8` (`1168ms`) | `39.0 / 95.6` (`1411ms`) | Gate closing |
| `0.7s` | `45.2 / 109.0` (`1525ms`) | `35.1 / 62.2` (`3234ms`) | Local open; Live starting curtain |
| `1.5s` | `28.7 / 43.0` (`3802ms`) | `36.0 / 62.3` (`7061ms`) | Live horizontal black Venetian-blind wipe (`live_wipe_1500ms.png`) |
| `2.5s` | `35.0 / 54.7` (`7633ms`) | `36.6 / 63.1` (`10964ms`) | Live clear (`pray loud` mid-reveal) |
| `3.6s` | `33.5 / 51.2` (`11515ms`) | `35.9 / 62.2` (`14646ms`) | Live clear (`pray louder` complete) |
| `6.4s` | **`27.1 / 38.4`** (`16645ms`) | `36.5 / 63.1` (`20269ms`) | **Live `div.curt` re-enters cyclically from top covering Hero black!** |

## Technical Root Cause
- Live mounts **3 `div.curt` elements (`z-index: 59`)** that create periodic horizontal glitch-curtain sweeps across the viewport (visible in `live_wipe_1500ms.png`, `live_wipe_6400ms.png`, and `live_desktop_turn_trans.png`).
- **Decision:** Preserved Local's clean `0.72s` split gate and canonical `0.55–4.55s` bare-chest `pray louder` reveal. Did **not** inject periodic screen-blanking `div.curt` wipes.
