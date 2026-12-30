# Hero `pray louder` Timing & Trigger Report

## 1. Authoritative Single Time Origin (`t = 0`)

- **Canonical trigger (`t = 0`):** **Gate choice click event** inside `enterSite()` (`src/main.ts` line ~457), triggered by `#gs` (`Enter with sound`) or `#gq` (`Enter in silence`).
- **One-shot guard added (`src/visuals/saintStage.ts`):** `if (this.heroIntroStart !== null) return;` ensures repeated/duplicate events can never restart the Hero intro.

## 2. Canonical Timeline (All Relative to Gate Click `t = 0`)

| State | Live Evidence (`1916×1046` / MP4) | Local Driver (`saintStage.ts` / `main.css`) | `uReveal` | Result |
|---|---|---|---:|---|
| Gate locked (`t < 0`) | Gate opaque; bottom metadata hidden | `body.gate-lock .hero-bottom { opacity: 0; transition: none; }` *(verified `hbOpLocked: "0"`, `hbTransLocked: "none"` — fixed initial paint flash of `0.163`!)* | `0.00` | **Fixed** |
| Gate opening (`0.00–0.72s`) | Split doors slide apart (`720ms`) | CSS `transform 0.72s cubic-bezier(0.76,0,0.24,1)` + `transitionend` | `0.00` | Match |
| Bare chest entry (`0.00–0.55s`) | Bare crimson chest (`f0165`) | Clean inpainted base texture; graffiti overlay masked | `0.00` | Match |
| Paint start (`+0.55s`) | First stroke (`af-live-03` ~`1.2s` `"l"`) | `Math.min(1, Math.max(0, (introElapsed - 0.55) / 4.0))` | `0.00+` | Match |
| `.hero-bottom` fade (`+0.55s → +1.40s`) | Hidden `1.2s` (`af-live-03`), visible `2.7s` (`af-live-04`) | CSS `transition: opacity 0.85s ease 0.55s` upon removing `gate-lock` | — | Aligned |
| Mid-write (`~2.5s`) | Partial `"pr"`/`"pro"` (`af-live-04`/`05`) | Left-to-right brush mask + bright tip (`af-after-02-hero-t12.png`) | `~0.49` | Match |
| Complete (`+4.55s`) | `"pray louder"` settled (`f0300`) | Completed white letters + restrained glow | `1.00` | Match |
| Reduced motion | — | `reducedMotion ? 1 : ...` + instant `.hero-bottom` opacity | `1.00` | Verified |

## 3. Honest Capture-Latency Note

Under headless SwiftShader WebGL, software rendering runs at `~1 FPS`, causing `page.screenshot()` and `requestAnimationFrame` loops to advance slower than hardware GPUs (`~2.6s` per screenshot). Progress calculations strictly use wall-clock `performance.now() / 1000` (`introElapsed`), never frame counts, so real user GPUs animate smoothly at exact `0.55s → 4.55s` speed regardless of refresh rate.

Reconciles earlier doc discrepancy (`0.6–4.8s` prose vs actual **`0.55–4.55s`** code).
