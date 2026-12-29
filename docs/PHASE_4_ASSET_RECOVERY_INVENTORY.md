# Phase 4 — Asset Recovery Inventory

All 11 image URLs listed in `capture/capture.json` (the 8 cited plus the 3 remaining: `hall_base4-fc3708.webp`, `hall_bm6-d95538.webp`, `hall_fr6-4d4f87.webp`) and 10 additional live-site image assets from `capture/page.html` / `original.har` are downloaded locally under `app/public/assets/img/` and copied into `app/dist/assets/img/`. Zero external hotlinks or placeholder URLs exist in `app/src/`.

| Asset | Original URL | Downloaded | Local Path | Dimensions / Size | Verified |
|---|---|---|---|---|---|
| `tag-600cac.webp` | `https://falsesaint.space/assets/img/tag-600cac.webp` | Yes | `app/public/assets/img/tag-600cac.webp` | 420×179 (33,380 B) | Yes — header/gate cycling badge |
| `g_room_nave-863da0.jpg` | `https://falsesaint.space/assets/img/g_room_nave-863da0.jpg` | Yes | `app/public/assets/img/g_room_nave-863da0.jpg` | 520×348 (32,636 B) | Yes — timetable Nave card |
| `g_room_crypt-62eb12.jpg` | `https://falsesaint.space/assets/img/g_room_crypt-62eb12.jpg` | Yes | `app/public/assets/img/g_room_crypt-62eb12.jpg` | 520×348 (28,274 B) | Yes — timetable Crypt card |
| `ph_wall3-935094.webp` | `https://falsesaint.space/assets/img/ph_wall3-935094.webp` | Yes | `app/public/assets/img/ph_wall3-935094.webp` | 896×1200 (48,170 B) | Yes — Inside spread & stage film |
| `ph_crowd2-580203.webp` | `https://falsesaint.space/assets/img/ph_crowd2-580203.webp` | Yes | `app/public/assets/img/ph_crowd2-580203.webp` | 896×1200 (70,476 B) | Yes — Inside spread |
| `fs_hands2c-7dc9d8.webp` | `https://falsesaint.space/assets/img/fs_hands2c-7dc9d8.webp` | Yes | `app/public/assets/img/fs_hands2c-7dc9d8.webp` | 928×1152 (43,866 B) | Yes — Inside spread |
| `phone3-313b81.webp` | `https://falsesaint.space/assets/img/phone3-313b81.webp` | Yes | `app/public/assets/img/phone3-313b81.webp` | 680×680 (31,946 B) | Yes — Inside spread |
| `ph_booth2-7e37dc.webp` | `https://falsesaint.space/assets/img/ph_booth2-7e37dc.webp` | Yes | `app/public/assets/img/ph_booth2-7e37dc.webp` | 896×1200 (92,778 B) | Yes — Inside spread |
| `hall_base4-fc3708.webp` | `https://falsesaint.space/assets/img/hall_base4-fc3708.webp` | Yes | `app/public/assets/img/hall_base4-fc3708.webp` | 2400×1339 (353,574 B) | Yes — Main Stage base |
| `hall_bm6-d95538.webp` | `https://falsesaint.space/assets/img/hall_bm6-d95538.webp` | Yes | `app/public/assets/img/hall_bm6-d95538.webp` | 760×455 (9,216 B) | Stored locally (not composited separately to avoid double-beam misalignment with `hall_base4`) |
| `hall_fr6-4d4f87.webp` | `https://falsesaint.space/assets/img/hall_fr6-4d4f87.webp` | Yes | `app/public/assets/img/hall_fr6-4d4f87.webp` | 1134×680 (34,798 B) | Stored locally (not composited separately to avoid double DJ silhouette) |
| `st_front-405d16.webp` | `https://falsesaint.space/assets/img/st_front-405d16.webp` | Yes | `app/public/assets/img/st_front-405d16.webp` | (86,308 B) | Yes — 3D Saint relief texture & fallback |
| `mc-e5e40a.webp` | `https://falsesaint.space/assets/img/mc-e5e40a.webp` | Yes | `app/public/assets/img/mc-e5e40a.webp` | 600×768 (21,884 B) | Yes — The Mark spread & Cross WebGL fallback |
| Menu halftone thumbs (`*-f8581a`, `*-08b3e4`, `*-46e7a9`, `*-c27bfd`, `*-7fa3ad`) | `https://falsesaint.space/assets/img/...` | Yes | `app/public/assets/img/` | Verified local | Yes — full-screen menu previews |
| All 8 original `.woff2` fonts (`AzeretMono`, `FS-A`, `Inter`, `InterDisplay`, `PirataOne`) | `https://falsesaint.space/assets/fonts/...` | Yes | `app/public/assets/fonts/` | Verified loaded | Yes — all 8 loaded in Chromium |

## Note on `<EMPTY>` slots in `capture/capture.json`
The 3 `<EMPTY>` entries in `capture/capture.json` represent lazy `data-src` placeholders before entry (`st_front-405d16.webp` and `mc-e5e40a.webp` ×2). All three are locally present and rendered directly in our recreation.
