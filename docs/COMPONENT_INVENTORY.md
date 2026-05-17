# PhiBrain — Component Inventory

## App

| File             | Type   | Responsibility                               |
| ---------------- | ------ | -------------------------------------------- |
| `app/layout.tsx` | server | Fonts, metadata, no-FOUC theme script, providers |
| `app/page.tsx`   | server | Section composition                          |
| `app/globals.css`| css    | Theme tokens + design-system utilities       |

## Components (cross-cutting)

| Component           | Client | Notes                                          |
| ------------------- | :----: | ---------------------------------------------- |
| `theme-provider`    |   ✓    | Theme context, persistence, system pref, `themeScript` |
| `smooth-scroll`     |   ✓    | Lenis ⇄ GSAP ticker, anchor routing            |
| `navbar`            |   ✓    | Sticky glass nav, mobile sheet, CTA            |
| `footer`            |   ✓    | Brand, link columns, contact line              |
| `theme-toggle`      |   ✓    | Animated sun/moon, hydration-safe              |
| `reveal`            |   ✓    | `<Reveal>` + `<SectionHeading>`                |
| `count-up`          |   ✓    | IO-triggered easing counter, RM-aware          |
| `scroll-fx`         |   ✓    | Progress bar, back-to-top, reveal observer     |
| `ui/button`         |   ✓    | CVA primitive — primary / ghost / link, 3 sizes|

## Features (sections)

| Feature                         | Client | Highlights                              |
| ------------------------------- | :----: | --------------------------------------- |
| `hero/hero`                     |   ✓    | Headline, stats, 3D-or-fallback switch  |
| `hero/brain-scene`              |   ✓    | R3F `<Canvas>`, lights, quality tier    |
| `hero/brain-model`              |   ✓    | Instanced brain, parallax/scroll motion |
| `hero/brain-fallback`           |   ✓    | Logo + aurora, mobile/RM                 |
| `services/services`             |   ✓    | 7-service grid + "not sure?" CTA card   |
| `storytelling/storytelling`     |   ✓    | Pinned GSAP scroll narrative            |
| `showcase/showcase`             |   ✓    | Filterable project grid (layout anim)   |
| `security/security`             |   ✓    | Warm trust pillars                      |
| `cta/final-cta`                 |   ✓    | Memorable closing CTA                   |

## Hooks

| Hook                      | Returns                                  |
| ------------------------- | ---------------------------------------- |
| `useMediaQuery(q)`        | boolean; `useIsMobile`, `useIsTablet`    |
| `usePrefersReducedMotion` | boolean                                  |
| `useScrollReveal`         | wires the `.reveal` IntersectionObserver |

## Lib

| Module           | Purpose                                       |
| ---------------- | --------------------------------------------- |
| `utils`          | `cn`, `clamp`, `lerp`                          |
| `content`        | All copy, nav, services, projects, brand data |
| `brain-geometry` | Procedural brain point/edge generation        |

## Reuse map

`Reveal`/`SectionHeading` → every section. `Button` → nav, hero, services,
CTA. `content.ts` → every section + layout metadata. Theme tokens → all UI.
