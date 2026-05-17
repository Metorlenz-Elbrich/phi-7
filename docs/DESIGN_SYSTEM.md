# PhiBrain — Design System

The brief: *richer and more expressive than austere monochrome premium.*
PhiBrain warmth + Framer polish + Apple smoothness — never Vercel-cold.

## Colour

Brand colours are fixed; surface/ink colours are **theme tokens** exposed as
CSS custom properties in `app/globals.css` and surfaced to Tailwind in
`tailwind.config.ts`.

### Brand (constant in both themes)

| Token        | Hex       | Use                              |
| ------------ | --------- | -------------------------------- |
| `cyan`       | `#22D3EE` | Primary accent (from the logo)   |
| `cyan.soft`  | `#67E8F9` | Glow / highlights                |
| `cyan.deep`  | `#06B6D4` | Pressed / dense states           |
| `indigo`     | `#6366F1` | Secondary gradient stop          |
| `warm`       | `#FB7185` | Warmth spark (sparingly)         |

Gradients: `bg-brand-gradient` (cyan→indigo→violet) and `bg-warm-gradient`.

### Theme tokens (CSS vars, `rgb` triplets)

| Token      | Light     | Dark      | Meaning              |
| ---------- | --------- | --------- | -------------------- |
| `--bg`     | `#F8FAFC` | `#070B16` | Page background      |
| `--surface`| `#FFFFFF` | `#0D1221` | Cards / nav          |
| `--elevated`|`#F1F5F9` | `#131A2D` | Chips / insets       |
| `--line`   | `#E2E8F0` | `#1E2940` | Borders / dividers   |
| `--ink`    | `#0F172A` | `#E2E8F0` | Primary text         |
| `--muted`  | `#475569` | `#94A3B8` | Secondary text       |

Light and dark are **designed palettes**, not inversions: light is a premium
off-white with soft slate; dark is premium navy/charcoal with cyan glow.

## Typography

- **Display** — `Sora` (`--font-display`), weights 500–800. Headlines, numbers.
- **Body** — `Inter` (`--font-sans`). Copy, UI.
- Tight tracking on display; relaxed leading on body. Loaded via `next/font`
  (self-hosted, `display: swap`).

## Spacing, radius, elevation

- Container: `max-w-7xl`, responsive gutters (`container-pro`).
- Radius scale tops out large (`rounded-3xl`) for the soft premium feel.
- Elevation = soft long shadows + 1px line, never harsh boxes
  (`shadow-soft`, `shadow-glow`).

## Component utilities (`globals.css`)

`eyebrow`, `glass`, `text-gradient`, `btn` / `btn-primary` / `btn-ghost`,
`card-pro`, plus utilities `bg-grid`, `aurora`, `reveal`.

## Motion tokens

- Signature easing: `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out).
- Reveal distance 24–28px, duration 0.7–0.8s, stagger 80–90ms.
- Theme transition: 0.5s, applied via a transient `.theme-transition` class.

## Accessibility

- AA contrast in both themes for text on `--bg`/`--surface`.
- Visible focus rings (`ring-cyan` + offset).
- Full `prefers-reduced-motion` path (see ANIMATION_ARCHITECTURE.md).
- All interactive elements are real `<button>` / `<a>` with labels.
