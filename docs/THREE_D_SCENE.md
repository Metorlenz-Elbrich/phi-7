# PhiBrain — 3D Scene

The hero centerpiece is a **premium 3D interpretation of the actual PhiBrain
logo brain** — not an abstract sculpture. Recognisably the brand mark.

## Concept ↔ logo mapping

The logo is a brain split down a central fissure:

| Logo side          | 3D interpretation                                   |
| ------------------ | --------------------------------------------------- |
| Left = circuitry   | Engineered hemisphere: metallic instanced "chips" + structured short circuit traces |
| Right = nodes      | Organic hemisphere: glowing instanced nodes + looser connective web |
| Central seam       | A thin emissive cyan capsule = the longitudinal fissure |
| Whole silhouette   | Two deformed lobes that read unmistakably as a brain |

## Geometry generation — `lib/brain-geometry.ts`

- Seeded RNG (`mulberry32`) → deterministic shape.
- `lobePoint()` samples a sphere, then deforms into brain bulk:
  brain proportions (wide, medium-tall), flattened underside, gyri/sulci
  ripples (layered sines), split into two hemispheres with a fissure gap.
- Edges via k-nearest-neighbour:
  - Left: `k=3`, short max distance → tight, structured circuit.
  - Right: `k=2`, longer reach → organic web.
- Returns flat `Float32Array`s for positions and `LineSegments` pairs.

## Render — `features/hero/brain-model.tsx`

- Left chips: `InstancedMesh` of boxes, metallic standard material, faint cyan
  emissive. Right nodes: `InstancedMesh` of icosahedrons, strong cyan emissive,
  `toneMapped={false}` for glow without post-processing.
- Connections: `lineSegments`; right side uses `AdditiveBlending` for a soft
  network glow.
- Instances placed once on first frame (guarded by a ref), not per-frame.

### Interaction (in `useFrame`)

- **Pointer parallax** — group eases toward `state.pointer` (the brain looks
  at the cursor) + slow idle yaw.
- **Float** — drei `<Float>` adds organic bob/rotation.
- **Scroll response** — reads `window.scrollY`; the brain sinks and scales
  down slightly as the hero scrolls away.
- All easing is frame-rate independent (`Math.min(1, delta * k)`).

## Lighting

No HDR/Environment fetch (offline-safe). Ambient + directional key +
two coloured point lights (cyan, indigo) give premium rim/glow cheaply.

## Quality tiers & fallback — `brain-scene.tsx` / `brain-fallback.tsx`

| Device         | Output                                             |
| -------------- | -------------------------------------------------- |
| Desktop        | `high` — ~270 nodes/side, dpr ≤ 1.9, subdivided    |
| Tablet         | `medium` — ~150 nodes/side, dpr ≤ 1.4              |
| Mobile / RM    | **No canvas.** `BrainFallback`: real logo image + cyan aurora + pulse rings (zero GPU) |

`BrainScene` is `dynamic(ssr:false)` so the three.js bundle is never sent to
fallback users.

## Tuning

- Density: `count` in `BrainModel` (`high`/`medium`).
- Glow: `emissiveIntensity` (theme-aware `glow`).
- Parallax depth: pointer multipliers in `useFrame`.
- Shape: ripple coefficients & proportions in `lobePoint`.
