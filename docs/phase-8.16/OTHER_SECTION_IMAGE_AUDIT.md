# Phase 8.16 — Other Section Image Audit

All 15 `<img>` elements on Live (`live_desktop_headed1`) and all 13 `<img>` elements on Local (`local_desktop`) audited post-progressive scroll (`p816_live_image_decode.json`):

| Section | Live Image (`natW×natH`) | Local Image (`natW×natH`) | Status / Notes |
|---|---|---|---|
| **Gate / Header** | `tag-600cac.webp` (`420 × 179`) | `tag-600cac.webp` (`420 × 179`) | Exact asset match, loaded & decoded |
| **Hero** | WebGL / procedural Saint | `st_front-405d16.webp` (`900 × 1088`) + WebGL | Proprietary 3D bust cap unchanged (no new asset) |
| **Creed** | WebGL side-profile Saint | WebGL | Proprietary 3D bust cap unchanged |
| **Menu** | *(dynamic preview)* | `hall_base4-08b3e4.webp` (`520 × 290`) | Loaded cleanly |
| **Timetable** | `g_room_nave-863da0.jpg` & `g_room_crypt-62eb12.jpg` (`520 × 348` each) | Exact same files (`520 × 348` each) | Both `cover`, `50% 50%`, loaded & decoded |
| **Main Stage** | `hall_base4-fc3708.webp` (`2400 × 1339`), `hall_bm6-d95538.webp` (`760 × 455`), `hall_fr6-4d4f87.webp` (`1134 × 680`) | `hall_base4-fc3708.webp` (`2400 × 1339`) + WebGL `stageFilm.ts` layers | All loaded; Stage `3,661 px == Live` |
| **Tickets / Hall / Footer** | Zero `<img>` tags | Zero `<img>` tags | Footer Cross remains quarantined on Live (not re-probed) |
