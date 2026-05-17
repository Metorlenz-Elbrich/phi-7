# PhiBrain — Animation Architecture

Motion should feel *alive, smooth, premium* — never gimmicky. Three systems,
one shared scroll timeline.

## The three layers

| Layer            | Tool            | Responsibility                          |
| ---------------- | --------------- | --------------------------------------- |
| Smooth scroll    | Lenis           | Owns the scroll position                |
| Scroll narrative | GSAP ScrollTrigger | Pinned storytelling, scrubbed timelines |
| Micro / entrance | Framer Motion + IO | Mount transitions, reveals, UI states   |

### Single source of scroll

`components/smooth-scroll.tsx` creates one Lenis instance and drives it from
`gsap.ticker`. It calls `ScrollTrigger.update` on every Lenis scroll, so GSAP
and Framer Motion's `useScroll` read the **same** position. No competing
rAF loops, no jank.

Anchor links are intercepted and routed through `lenis.scrollTo` with an
offset for the fixed navbar.

## Entrance reveals

Cheap by design: a single `IntersectionObserver` (`hooks/useScrollReveal.ts`)
adds `.is-in` to every `.reveal` element inside a `[data-reveal-root]` section.
The `<Reveal>` component is just a styled wrapper + optional `data-delay`.
No per-element React motion runtime → hundreds of reveals stay free.

## Scroll storytelling (`features/storytelling`)

A pinned GSAP timeline:

- Pins `.story-pin` for `steps × 420px` of scroll.
- `scrub: 0.6` ties progress to scroll velocity (premium, not snappy).
- A gradient progress line scales `0→1`; each step fades/blurs in then out.
- Wrapped in `gsap.context()` and reverted on unmount (no leaks).

## 3D motion

See THREE_D_SCENE.md. Summary: float + pointer parallax + scroll-driven
recede, all inside `useFrame` with frame-rate-independent lerping.

## Reduced motion (first-class)

`usePrefersReducedMotion()` gates the experience:

- `SmoothScroll` — Lenis not initialised (native scroll).
- `Storytelling` — pinned timeline skipped; steps render statically.
- `Hero` — 3D replaced by the static fallback.
- `CountUp` — jumps straight to final value.
- CSS — global `@media (prefers-reduced-motion)` zeroes animations and forces
  `.reveal` visible.

Nothing essential is ever conveyed by motion alone.

## Performance rules

- Animate only `transform` / `opacity` / `filter`.
- `will-change` on reveal elements only while pending.
- IntersectionObservers `unobserve` after firing.
- GSAP timelines scoped + reverted; Lenis destroyed on unmount.
