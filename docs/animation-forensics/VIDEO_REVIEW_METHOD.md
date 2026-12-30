# Video Review Method — Full Recording Forensics

- **Source File (not committed to Git):** `C:\Users\sujal\Videos\Screen Recordings\Screen Recording 2026-12-30 103811.mp4` (`98,348,124` B)
- **Measured Properties (`cv2 4.14.0`):** `1916 × 1046`, `30.0 FPS`, **`2,740` decoded frames**, **`91.333s`** duration.
- **Exact Coverage Breakdown:**
  - **Automatically decoded & analyzed (`2,740 / 2,740` frames):** Full-frame mean absolute luminance delta (`240×122` cropped below `68px` browser chrome), 1-second motion bins, and `70` scene-change triggers (`diff > 12.0`). Stored in `animation-progress/video_motion_summary.json`.
  - **Hero ROI temporal tracking (`f0115–f0690`, `576` consecutive frames):** Separate motion deltas for Left Wordmark, Right Wordmark, Center Saint, and Chest `pray louder` region (`animation-progress/hero_roi_motion.json`). Detected **`35` wordmark spikes (`> 3.5`)**.
  - **Temporal contact sheet:** `reference-video-frames/hero_temporal_4x4.jpg` (16 tiles `f0120 → f0630`).
  - **Curated native-resolution frames saved:** `15` additional Hero/Turn frames (`reference-video-frames/f*.jpg`) supplementing existing Phase 5 archive (`docs/phase-5/video-forensics/keyframes/`).
  - **Manually inspected frames:** `hero_temporal_4x4.jpg` (all 16 tiles), Phase 5 keyframes `03–08`, `11`, `14`, `31`, plus live comparisons. *(We explicitly do **not** claim manual eye-inspection of all 2,740 individual frames.)*
