# Phase 4 — Material, Reflection & Lighting Report (`FS-002`)

## 1. Material Reconstruction (`createGunmetalCrossMaterial`)
Replaced Phase 1's red-painted `MeshStandardMaterial` (`color: 0xc41129`, red diagonal canvas gradient) with a true **dark brushed gunmetal `MeshPhysicalMaterial`**:
- **Albedo (`512 × 512`, clamped, deterministic seed `1337`):** Deep charcoal steel base `#25272d` with subtle tonal cloud variation, `950` directional vertical brushed grain lines, and `110` fine random macro micro-scratches matching `mc-e5e40a.webp`. **Zero red paint in albedo.**
- **Roughness map (`512 × 512`):** Satin brushed range (`52..108 / 255`), multiplied by scalar `roughness: 0.92` (`~0.19–0.39` effective roughness).
- **Bump map (`512 × 512`):** `bumpScale: 0.012` matching scratch positions.
- **Physical params:** `metalness: 0.96`, `anisotropy: 0.65`, `clearcoat: 0.34`, `clearcoatRoughness: 0.22`, `envMapIntensity: 2.15`.

## 2. Studio PMREM Environment (`createCrossEnvironment`)
- Background: deep charcoal-burgundy `0x050204`.
- **Cool silver-white key strips:** Left-front & upper bevel angles (`0xffffff`, `0xe8edf5`, `0xd8dee8`) + dark steel wrap (`0x3b404c`).
- **Crimson rim strips:** Strictly positioned at rear-left, rear-right, and bottom angles (`0xff1e38`, `0xde122c`, `0xa80a20`, `0x6e0614`) so only chamfered side bevels ignite crimson while flat diamond faces remain dark gunmetal.
- **Cleanup:** All temporary `envScene` geometries, materials, and the `PMREMGenerator` are explicitly disposed immediately after `pmrem.fromScene(envScene, 0.025)`.

## 3. Scene Lighting
- **`#turn` (`CrossStage`):** `ACESFilmicToneMapping` (`exposure: 1.18`), ambient `0x14080c (0.45)`, directional cool key `0xf4f7fc (3.6)`, scroll-sweeping spotlight `0xffffff (22)` traversing `x ∈ [-3.8, +3.8]`, crimson bevel point rims (`0xde122c` right `26`, `0xff1c36` left `22`, `0x9e0a1e` under `14`).
- **`THE MARK` (`MarkStage`):** `ACESFilmicToneMapping` (`exposure: 1.15`), directional cool key `0xf2f4f8 (2.8)`, left/right crimson bevel rims (`22` / `26`).
