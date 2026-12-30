# Hero Forensic Comparison (H1–H5)

Sources aligned at `1916×1046`, `4800ms` post-gate click (Hero reveal complete, `0.55–4.55s` canonical window), `reducedMotion: 'no-preference'`, `Sound off`:
- Fresh Live Reference: `comparisons/p83-live-hero-settled.png`
- Original MP4 (`y=48` crop): `docs/animation-forensics/reference-video-frames/f0390_13s.jpg`
- Local Before (Phase 8.2): `comparisons/p83-local-before-hero.png`

| ID | Aspect | Live Reference Evidence | Local Before (`P8.2`) | Root Cause Found |
|---|---|---|---|---|
| **H1** | Lighting & shadow contrast | Cool ruby-magenta rim light, velvety near-black face center (`face RGB [44.2, 8.3, 12.0]`, MP4 `[18.5, 1.1, 3.7]`) | Warm tomato-orange wash across face & crown (`face RGB [93.3, 9.6, 9.2]`, `luma 35.00`) | `ACESFilmicToneMapping` shifts pure red `0xff0a24`/`0xff2442` toward orange; high `emissiveIntensity: 0.95`, `ambient: 0.45`, and frontal `keyLight` (`z=3.1`) flattened shadows |
| **H2** | Saint 3D silhouette & pose | Proprietary inline 3D mesh (`app-c98d89.js`): wings swept tighter up/back, head pitched down-right | 2.5D displaced heightfield (`st_front-405d16.webp`): wings flare wider, face flatter/more frontal | Exact mesh unavailable legally; procedural relief can only refine tilt/pitch slightly |
| **H3** | `False / Saint` wordmark | Tighter framing hugging wings & shoulders | `False x=29`, `Saint x=1294`, `y=366`, **`gap=649px`** (`left/right: 1.5vw`, `translateY(-54%)`) | Slightly wide margins & lower vertical alignment |
| **H4** | Halftone dot patch | **Corrected by fresh live capture (`p83-live-hero-settled.png`):** halftone dot patch **actually sits behind `"Saint"` on the right**, NOT lower-left | Placed on upper-right behind `"Saint"` (`streakMesh`) | Position was already correct; **hue** was brick-orange instead of ruby-magenta |
| **H5** | `pray louder` chest glow | Soft pinkish-white neon bleed tucked on shadowed collarbone | Starker pure white on bright orange chest | `grafMat` pure white `vec3(0.96,0.94,0.95)` + warm glow `vec3(1.0,0.25,0.36)` |
