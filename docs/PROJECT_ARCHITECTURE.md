# PhiBrain — Project Architecture

> PhiBrain Premium Evolution. The original PhiBrain spirit (startup warmth,
> vibrancy, service clarity) preserved — execution elevated to a premium,
> immersive standard.

## Stack

| Concern        | Choice                                  |
| -------------- | --------------------------------------- |
| Framework      | Next.js 15 (App Router)                  |
| Language       | TypeScript (strict)                      |
| Styling        | Tailwind CSS 3.4 + CSS custom properties |
| Motion         | Framer Motion + GSAP / ScrollTrigger     |
| Smooth scroll  | Lenis (synced to GSAP ticker)            |
| 3D             | React Three Fiber + drei + three         |
| Icons          | lucide-react                             |
| UI primitives  | shadcn-style (CVA + tailwind-merge)      |

## Directory layout

```
app/                 App Router entry
  layout.tsx         Fonts, ThemeProvider, SmoothScroll, no-FOUC theme script
  page.tsx           Section composition (server component)
  globals.css        Theme tokens + design-system utilities
components/           Cross-cutting building blocks
  ui/button.tsx      CVA button primitive
  theme-provider.tsx Theme context + persistence + system pref
  smooth-scroll.tsx  Lenis ⇄ GSAP integration
  navbar.tsx footer.tsx theme-toggle.tsx reveal.tsx count-up.tsx scroll-fx.tsx
features/             Self-contained page sections
  hero/              Hero + 3D brain (scene/model/fallback)
  services/ storytelling/ showcase/ security/ cta/
hooks/                useMediaQuery, usePrefersReducedMotion, useScrollReveal
lib/                  utils, content (single source of copy), brain-geometry
public/               Served assets (logo)
assets/               Original brand asset (mandatory source of truth)
docs/                 This documentation set
```

## Architectural principles

1. **Feature isolation** — every section is a folder under `features/`, owning
   its own UI, motion and (where relevant) 3D. Sections are composed, never
   coupled.
2. **Content is data** — all copy lives in `lib/content.ts`. No string is
   hard-coded inside a component. Rewording the site never touches markup.
3. **Server by default, client where needed** — `page.tsx` is a server
   component; only interactive/motion/3D leaves are `"use client"`.
4. **The 3D bundle is opt-in** — `BrainScene` is a `dynamic()` import with
   `ssr:false`, and is never requested on mobile or with reduced motion.
5. **One theme system** — CSS custom properties drive every colour; Tailwind
   tokens (`bg`, `surface`, `ink`…) read those vars so light/dark is free.

## Rendering & data flow

- No backend. Fully static, deployable to any static/edge host.
- Theme is resolved before paint by an inline script (no flash), then hydrated
  by `ThemeProvider` which also follows OS changes until the user opts in.
- Scroll is owned by Lenis and fed into GSAP ScrollTrigger and Framer Motion's
  `useScroll` so every motion system shares one timeline.

## Build & deploy

```bash
npm install
npm run dev       # local
npm run typecheck # tsc --noEmit
npm run build     # production bundle
npm start         # serve build
```

Static output — host on Vercel, Netlify, Cloudflare Pages or any Node host.
