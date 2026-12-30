# Phase 7 — Hero Wordmark Micro-Glitch Report (`VF-016`)

- **Section:** `#hero` (`12%` desktop section weight)
- **Issue ID:** `VF-016` (P1 — evidence-dependent)
- **Decision:** **DEFERRED (Evidence-Based)**

## 1. Keyframe Evidence Review

Inspected native-resolution Phase 5 video keyframes:

| Keyframe | Timestamp | Wordmark Observation |
|---|---:|---|
| `03_hero_reveal_06s_f0180.jpg` | `~6s` | Clean white `"False"` and `"Saint"` — **zero** slice glitch present |
| `04_hero_settled_10s_f0300.jpg` | `~10s` | Momentary crimson halftone + thin slice displacement on `"a"`/`"l"` of `"False"` + tiny floating red square |
| `05_hero_pray_louder_15s_f0450.jpg` | `~15s` | Momentary crimson halftone + thin slice displacement on `"n"` of `"Saint"` + tiny floating red/white square |

## 2. Classification

- The wordmark micro-glitch is a **sporadic ambient shader/overlay pulse**, not a deterministic scroll-driven state or continuous visual landmark.
- Adding a continuous ambient text-slice loop solely to match two transient frames risks:
  1. Degrading wordmark legibility on static captures and user reading.
  2. Introducing unnecessary per-frame DOM/CSS mutation overhead on top of the active WebGL Hero scene.
  3. Triggering discomfort for users sensitive to flicker (even if gated by `prefers-reduced-motion`).

## 3. Hero Improvements Actually Implemented in Phase 7

While keeping `VF-016` deferred, Phase 7 **did** improve Hero fidelity across tablet and mobile (`src/styles/main.css` + `src/visuals/saintStage.ts`):

- Matched the live tablet/mobile vertical wordmark split (`False` above the winged head, `Saint` below the chest) at `<= 820px` (`top: 7%; bottom: 8%`) and `<= 760px` (`top: 7%; bottom: 16%`).
- Adjusted Hero camera pullback (`z = 11.4` mobile `<= 760px`, `10.6` tablet `<= 820px`, `8.1` desktop) and raised the mobile Saint framing (`targetY = 0.42`, scale `0.86`).
- Compacted mobile `.hero-bottom` to a single overlap-free row hiding `.hb-price` on `<= 760px`.
- Preserved the desktop white `False Saint` wordmark, radial crimson halo, Gaussian wing flare, and white `pray louder` emission (`p7-ok-1440-hero.png`).
