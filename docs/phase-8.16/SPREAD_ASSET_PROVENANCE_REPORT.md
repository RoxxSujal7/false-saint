# Phase 8.16 — Spread Asset Provenance Report

Every single decoded Live Spread photograph matches an existing local file in `public/assets/img/` **1-to-1 by exact filename, exact natural dimensions, exact format, and exact subject orientation** (no new assets downloaded, generated, or extracted):

| Frame | Live File | Local Candidate | Format | Natural Dims (Live == Local) | Natural AR | Visual Subject Match | Confidence |
|---|---|---|---|---:|---:|---|---|
| `sp-wall` | `ph_wall3-935094.webp` | `public/assets/img/ph_wall3-935094.webp` | WEBP | **`896 × 1200`** | `0.7467` | Exact marble face wall + DJ + two beams | **High (100% match)** |
| `sp-booth` | `ph_booth2-7e37dc.webp` | `public/assets/img/ph_booth2-7e37dc.webp` | WEBP | **`896 × 1200`** | `0.7467` | Exact hands on decks + red cross screen | **High (100% match)** |
| `sp-floor` | `ph_crowd2-580203.webp` | `public/assets/img/ph_crowd2-580203.webp` | WEBP | **`896 × 1200`** | `0.7467` | Exact 4 dancers + raised cross wristband | **High (100% match)** |
| `sp-hands` | `fs_hands2c-7dc9d8.webp` | `public/assets/img/fs_hands2c-7dc9d8.webp` | WEBP | **`928 × 1152`** | `0.8056` | Exact raised hands + red laser beams | **High (100% match)** |
| `sp-rule` | `phone3-313b81.webp` | `public/assets/img/phone3-313b81.webp` | WEBP | **`680 × 680`** | `1.0000` | Exact hand holding phone (Local keeps `.smk` 3D smiley sticker) | **High (100% match)** |
| `sp-mark` | *(WebGL)* | `public/assets/img/mc-e5e40a.webp` (fallback) + `markStage.ts` | WEBP/GL | `600 × 768` | `0.7813` | Local renders live 3D gunmetal Cross + crimson ring | **Preserved** |
