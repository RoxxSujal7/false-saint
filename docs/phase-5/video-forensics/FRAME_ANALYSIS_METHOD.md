# Frame Analysis Method

## Honesty Statement

Not all `2,740` frames were individually viewed by eye. The analysis combined **100% exhaustive automated decoding** with **structured visual sampling and native-resolution keyframe inspection**.

## Exact Coverage Breakdown

| Tier | Scope | Count | Method |
|---|---|---:|---|
| 1. Full automated decode & telemetry | Entire video (`f0000–f2739`) | **`2,740 / 2,740` (100%)** | OpenCV `4.14.0` decoded every frame at `1916×1046`; computed `mean_lum`, `mean_r/g/b`, `red_dominance`, downscaled (`192×105`) frame-to-frame RGB MAE, and 2D HSV histogram correlation diff (`24×16`). Output: `FRAME_MANIFEST.csv`. |
| 2. Automated scene-change detection | Entire video | `97` flagged frames → **`28` distinct events** | Threshold: `mae_diff >= 8.00` (96th percentile) OR `hist_diff >= 0.32`; nearby spikes within `0.45s` grouped into discrete events. |
| 3. Contact-sheet visual review | All 9 segments (`A`–`I`) | **2 overview sheets** (`1 fps`, 92 frames) + **4 dense segment sheets** (`E`, `F`, `G`, `I`) + **4 dense sheets** (`B`, `C`, `D`, `H`) | Rendered with frame index, timestamp, and `d=MAE` overlay; visually inspected at `high` resolution in `read_file`. |
| 4. Native-resolution (`1916×1046`) keyframe inspection | All 9 sequences & major transitions | **`40` extracted**, **`17` manually inspected at native `1916×1046`** | `01_gate`, `04_hero_settled`, `08_creed_full`, `11_lineup_hover_okonek`, `14_timetable_spray`, `16_turn_morph_slice`, `18_turn_cross_sharp`, `20_spread_mark`, `23_stage_face_lit`, `24_stage_cross_mid`, `27_hall_1884`, `29_hall_1974_crypt`, `31_hall_now_front`, `33_tickets_mid`, `34_tickets_spray`, `36_footer`, `38_menu_timetable`. |

## Automated Diff Statistics (`FRAME_MANIFEST.csv`)

- Median frame-to-frame MAE: `0.12`
- 95th percentile MAE: `5.43`
- 99th percentile MAE: `19.70`
- Max MAE: `57.92` (`f0130–f0139`, Gate exit wipe)
- Event detection threshold: `8.00`

## Reproducibility

The extraction and analysis scripts live in conversation scratch storage (`analyze_video.py`, `extract_keyframes.py`) and read directly from the user's recording path using `cv2 4.14.0`, `PIL 13.0.0`, and `numpy 2.4.1`.
