# PhiBrain — Performance Report

Goal: a premium, immersive feel **without** a slow flashy experience.

## Budget strategy

| Risk                | Mitigation                                          |
| ------------------- | --------------------------------------------------- |
| Heavy 3D bundle     | `dynamic(ssr:false)`; **never loaded** on mobile / reduced-motion |
| Per-element motion  | Reveals via one shared `IntersectionObserver`, not N motion nodes |
| Competing rAF loops | Single Lenis loop drives GSAP + Framer `useScroll`  |
| Layout thrash       | Animate only `transform` / `opacity` / `filter`     |
| Font flash          | `next/font` self-hosted, `display:swap`             |
| Theme flash         | Inline pre-paint script sets the class before render|
| Icon bloat          | `optimizePackageImports` for `lucide-react`, `framer-motion` |

## 3D cost control

- Instanced meshes (1 draw call per hemisphere) instead of N meshes.
- Instance matrices written **once** on first frame, not per-frame.
- No post-processing/EffectComposer; glow via emissive + `toneMapped:false`.
- No HDR/Environment network fetch.
- DPR clamped: ≤1.9 desktop, ≤1.4 tablet. Node counts tiered (270 / 150).
- Mobile path renders a static logo image — **0 WebGL, 0 three.js bytes**.

## Loading

- Server components by default; only interactive leaves are client.
- 3D chunk is a separate lazy bundle behind a device/motion check.
- `next/image` for the logo (AVIF/WebP, sized, `priority` only where ATF).
- Static output — fast TTFB on any CDN/edge host.

## Runtime

- IntersectionObservers `unobserve`/`disconnect` after firing.
- GSAP timelines `gsap.context()`-scoped and reverted on unmount.
- Lenis destroyed on unmount; `will-change` only while a reveal is pending.
- Frame-rate-independent easing in `useFrame` (no fixed-step assumptions).

## Accessibility = performance

`prefers-reduced-motion` disables Lenis, the pinned timeline and the 3D scene
entirely — the lightest possible path is also the most accessible one.

## Expected Lighthouse profile

- Performance: high (static, lazy 3D, lean main thread).
- Accessibility: high (semantic, labelled, RM-safe, AA contrast).
- Best practices / SEO: high (metadata, OG, single render path).

## How to verify

```bash
npm run build      # inspect route + first-load JS sizes
npx serve@latest   # or `npm start`, then run Lighthouse
```

Watch the 3D chunk stays a **separate** lazy chunk and is absent from the
mobile/reduced-motion network waterfall.
