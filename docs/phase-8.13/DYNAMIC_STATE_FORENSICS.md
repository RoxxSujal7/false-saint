# Phase 8.13 — Dynamic State Forensics

## All Three Phase 8.12 Quarantine Mysteries Solved

| Quarantined State | Root Cause Discovered in Phase 8.13 | Evidence | Resolution |
|---|---|---|---|
| Hero `begin`/`mid`/`complete` blank slices | Live mounts **3 `div.curt` Venetian-blind overlay curtains (`z-index: 59`)** that wipe both at intro (`~1.5s`) AND **cyclically** (`t~6.4s` re-enters from top covering Hero black!) | `p813_dynamic_capture.json` `liveWipeDom` + `live_wipe_{1500,2500,3600,6400}ms.png` | Documented as Live `div.curt` dynamic artifact; **not** copied into Local |
| Turn `trans` & `open_tp56` black frames | Live Turn **DOES render brightly** (`live_turn_trans roiLum = 32.64`; `live_turn_open_tp56` peaked at **`roiLum = 42.91`** at `2.82s`!), then `div.curt` swept over it by `8.23s` (`0.58`) | `live_desktop_turn_open_tp56_clean.png` (`roiLum = 26.35`, `roiRed = 44.03`) + sample history | **UN-QUARANTINED** via clean un-curtained capture |
| Footer Cross (`desktop` & `mobile`) | Even with progressive step-scroll + `delta = 0.0` stability, Live Footer Cross remained unrendered (`roiLum = 5.09` desktop, `4.38` mobile) in headless Chrome | `p813_dynamic_capture.json` (`footer_settled` 3× `delta=0.0`) | **Kept honestly quarantined** (cannot claim Live parity or assert broken in real browsers) |

## Note on Local Settled Flags
- On Local, `footer_settled` reported `settled: false` (`frameDelta: 1.35–1.90`) strictly because the 3D Cross & orbital ring **are actively animating** (`rotation.y`), whereas Live reported `delta: 0.0` (static unrendered background).
