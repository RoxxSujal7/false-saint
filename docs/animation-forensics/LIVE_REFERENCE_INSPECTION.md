# Live Reference Inspection (`https://falsesaint.space/`)

- **Viewport:** `1916 × 1046` (exact match to recording resolution) + `1440 × 900` benchmark.
- **Console errors / warnings:** `0` / `0`.
- **Measured live section geometry (`1916 × 1046`):**
  - `heroH`: `1046px` (`100vh`)
  - `creedTop`: `1046px`, **`creedH`: `2510px` (`240vh`)**
  - `lineupTop`: `3556px`, `nights2Top`: `5171px`
  - `turnTop`: `6263px`, **`turnH`: `3347px` (`320vh`)**
  - `spreadTop`: `9611px`, `hallTop`: `15101px`, `ticketsTop`: `18496px`, **`scrollH`: `21061px`**
- **Key live animation observations (`live-reference/af-live-*.png`):**
  1. **Hero `pray louder` writing sequence:** `af-live-03` (`1.2s`) barely shows `"l"`, `af-live-04` (`2.7s`) shows `"pr"`, `af-live-05` (`4.7s`) shows `"pro"`, `af-live-11` shows `"pray loud"` → `"pray louder"` — **true left-to-right paint-stroke reveal** on a bare crimson plaster chest!
  2. **Hero bottom bar fade-in:** Hidden at `t=1.2s` (`af-live-03`), visible at `t=2.7s` (`af-live-04`).
  3. **Hero framing & crimson saturation:** Saint bust is significantly larger (left wingtip touches `y=0`), `"False"`/`"Saint"` hug the shoulders at `~320–355px`, right wing blooms with soft crimson **halftone dot aura**, dark left wing shows horizontal **scanline wind-shear streaks**, and tiny crimson pixel-block dashes drift nearby.
  4. **Lineup lingering Saint:** `af-live-09` shows a clean horizontal lower dissolve/clip behind `OKONEK`.
  5. **Reverse scroll back to Hero:** `af-live-11` confirmed seamless full restoration of Hero framing and lighting.
  6. **Difference vs historical MP4:** Historical MP4 showed a brief pure-black dip at `f0585–f0630` and slightly faster `pray louder` progression (`~2.5s` faster on hardware GPU vs headless SwiftShader).
