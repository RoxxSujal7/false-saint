# Phase 5 — Reference & Asset Forensics Report

## 1. Live Asset Probes (`https://falsesaint.space/assets/img/`)

| Asset | HTTP Status | Format / Dimensions | Size | Status |
|---|---:|---|---:|---|
| `stage_face-085e9b.webp` | **`200 OK`** | `image/webp`, `1584 × 672`, RGB | `118,204` bytes | **RECOVERED** — saved to `public/assets/img/stage_face-085e9b.webp` (zero runtime hotlinks) |
| `st_front-405d16.webp` | `200 OK` | `image/webp`, `900 × 1088`, RGBA | `86,308` bytes | Confirmed identical to local copy; contains exact white painted `"pray louder"` chest graffiti |
| `st_side-1.webp` | `404 Not Found` | — | — | Confirmed non-existent on live server |
| `st_back.webp` | `404 Not Found` | — | — | Confirmed non-existent on live server |

## 2. Live HTML Asset Audit
Parsed live `https://falsesaint.space/` HTML confirmed the exact 14 base image assets (`fs_hands2c-7dc9d8.webp`, `hall_base4-*`, `hall_bm6`, `hall_fr6`, `hall_m6`, `hall_mask`, `mc-e5e40a.webp`, `ph_booth2`, `ph_crowd2`, `ph_wall3`, `phone3`, `st_front-405d16.webp`, `tag-600cac.webp`) — all 14 are now stored locally!

## 3. Root-Cause Findings
1. **Hero dull red `"pray louder"`:** `st_front-405d16.webp` holds crisp white graffiti pixels, but `SaintStage` illuminated it solely with pure red lights (`0xff2c48` / `0x160205`), crushing `(1,1,1)` white into dull red.
2. **Hero wordmark dimming:** Adding a background gradient onto `#hero` (inside `<main>` `z-index: 2`) placed a semi-opaque burgundy veil *over* `.hero-wordmark-layer` and `#gl`! Moving the radial gradient onto `.hero-wordmark-layer` (`z-index: 0`, behind wordmark and `#gl`) and removing `grainPlane`'s dark vignette restored blazing `#ffffff` `"False Saint"` and crisp `"pray louder"`.
3. **Lineup 2-line wrap:** `index.html:137` contained an explicit `<br />` inside `Ten artists,<br />two nights`.
4. **Lineup Saint overlap:** `saintStage.ts` waited until `nights2Top` to fade out, leaving the bright frontal bust directly behind all 5 Friday artist rows.
5. **Menu overlay bug (discovered, logged for Phase 6):** Clicking `#mnb` sets `#menu.className = "open"`, while CSS keeps `opacity: 0; visibility: hidden;` (`aria-hidden="false"`). Left untouched per Phase 5 scope boundary.
