# PhiBrain — Setup

## Requirements

- Node.js ≥ 18.18 (developed on Node 24)
- npm ≥ 9

## Install & run

```bash
npm install
npm run dev          # http://localhost:3000
```

## Scripts

| Script              | Does                          |
| ------------------- | ----------------------------- |
| `npm run dev`       | Dev server (HMR)              |
| `npm run build`     | Production build              |
| `npm start`         | Serve the production build    |
| `npm run typecheck` | `tsc --noEmit`                |
| `npm run lint`      | ESLint (next/core-web-vitals) |

## Brand asset

The official logo is the single source of truth at `assets/phibrain-logo.png`
and is mirrored to `public/phibrain-logo.png` for serving. To update the brand,
replace both. Do **not** redesign the mark.

## Project structure

See `docs/PROJECT_ARCHITECTURE.md`.

## Common tasks

| Want to…                  | Edit                                        |
| ------------------------- | ------------------------------------------- |
| Change any text           | `lib/content.ts`                            |
| Add/remove a service      | `services` array in `lib/content.ts`        |
| Add a project             | `projects` array in `lib/content.ts`        |
| Tune the 3D brain         | `features/hero/brain-model.tsx` + `lib/brain-geometry.ts` |
| Adjust colours / themes   | CSS vars in `app/globals.css`               |
| Change motion feel        | easing constants per section; `smooth-scroll.tsx` |

## Deploy

Static-friendly Next.js app. Vercel: import the repo, defaults work.
Other hosts: `npm run build` then `npm start` (Node) or deploy `.next` output.
No environment variables required.

## Troubleshooting

- **3D not visible** — expected on mobile / reduced-motion (fallback shows).
  On desktop, confirm WebGL is enabled.
- **Flash of wrong theme** — ensure the inline `themeScript` in `layout.tsx`
  `<head>` is present (it runs before paint).
- **Scroll feels native** — reduced-motion is on; Lenis is intentionally off.
