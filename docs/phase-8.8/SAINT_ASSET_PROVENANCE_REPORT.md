# Phase 8.8 — Saint Asset Provenance Report

**Mode:** Strictly read-only inspection of local `public/` files and intentionally exposed public network requests made by `https://falsesaint.space/` during normal page load. Zero authentication bypass, zero source extraction, zero substitute models downloaded.

## 1. Local Asset Inventory (`local_asset_inventory.{json,csv}`)
- **Total files under `public/`:** **`33`** files, **`1,445,729` bytes (`1.45 MB`)**
- Breakdown:
  - `1` SVG favicon (`favicon.svg`, `9,045 B`)
  - `1` Web manifest (`site.webmanifest`, `622 B`)
  - `8` WOFF2 fonts (`AzeretMono`, `FS-A`, `Inter-Medium`, `Inter-Regular`, `InterDisplay-Bold`, `InterDisplay-Medium`, `InterDisplay-SemiBold`, `PirataOne`)
  - `23` raster images (`21` WebP + `2` JPG)

### Key Saint & Stage Assets Locally Present
| Path | Dimensions | Mode | Bytes |
|---|---|---|---:|
| `public/assets/img/st_front-405d16.webp` | `900×1088` | `RGBA` | `86,308` |
| `public/assets/img/st_front-7fa3ad.webp` | `240×290` | `RGBA` | `18,854` |
| `public/assets/img/stage_face-085e9b.webp` | `1584×672` | `RGB` | `118,204` |
| `public/assets/img/stage_cross-b5ca59.webp` | `2560×896` | `RGB` | `83,308` |
| `public/assets/img/mc-e5e40a.webp` | `600×768` | `RGB` | `21,884` |
| `public/assets/img/fs_hands2c-7dc9d8.webp` | `928×1152` | `RGB` | `43,866` |

## 2. Live Public Requests (`live_public_requests.json`)
- **Total public requests captured on initial load:** **`21`** (`1` HTML document, `8` WOFF2 fonts, `7` WebP images, `4` JS scripts, `1` SVG favicon)
- **Standalone 3D model files exposed (`.glb`, `.gltf`, `.obj`, `.fbx`, `.usdz`):** **`0`**
- **Exposed scripts:** `three.min.js`, `app-c98d89.js`, `extras-32c743.js`, `spray-bfb6d8.js`.
- **Finding:** No standalone 3D bust mesh URL is publicly served by `falsesaint.space`. Any proprietary Hero/Creed Saint geometry lives inline/procedurally inside `app-c98d89.js` rather than as an external downloadable asset. Per policy, no deobfuscation or extraction of proprietary geometry from `app-c98d89.js` was performed.
