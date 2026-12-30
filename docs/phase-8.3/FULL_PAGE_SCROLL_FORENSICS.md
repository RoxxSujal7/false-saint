# Full-Page Scroll Forensics (Live Reference Telemetry)

Sampled `https://falsesaint.space/` at 11 normalized scroll positions (`pct = 0.00..0.99`, `1916×1046`, `reducedMotion: 'no-preference'`) to expose **actual continuous scroll-linked CSS custom properties** vs discrete entrance animations:

| Scroll % | `sy` | Live Property Discovered | Trigger Type | Previously Local? |
|---:|---:|---|---|---|
| `0.00` | `0` | `#turn --tin: 0.00`, `#stage .hallin transform` | Sticky init | Partial |
| `0.09` | `1801` | `#creed h2 span.on = 20`, `#creed p = ""` (dim) | Scroll-linked | Headline only |
| `0.14` | `2802` | `#creed h2 span.on = 25`, **`#creed p.on` (bright white!)** | Scroll-linked | **Missing (`P8.3` fixed)** |
| `0.25–0.36` | `5004–7205` | **`#ttb --tpy: -1.8%`**, `opacity: 1 → 0` exit into `#turn` | Scroll-linked | **Missing (`P8.3` fixed)** |
| `0.36–0.50` | `7205–10008` | `#turn --tin: 1.00`, `--tout: 1.00 → 0.00` | Scroll-linked | Present (`crossStage`) |
| `0.50` | `10008` | **`#spread .f1 img --pp: 2.21%`**, `scale(1.2) translate3d(0, 13.3px, 0)` | Scroll-linked | **Missing (`P8.3` fixed)** |
| `0.58–0.78` | `11609–15612` | **`#stage --py: 4.09vh → 0.64vh → -4.50vh`**, `--dk: 0.000 → 0.920`, `--gl: 0.90 → 0.82` | Scroll-linked | `--dk` only (**`--py` added in `P8.3`**) |
| `0.78–0.99` | `15612–19815` | **`#hst --ry: 0px → 274px`**, **`--rh: 196px → 186px`** sliding rail | Scroll-linked | **Missing (`P8.3` fixed)** |
| `0.95–1.00` | bottom | `#foot` sticky `100svh` curtain peel | Sticky + gate | Present (`P8.1/8.2`) |
