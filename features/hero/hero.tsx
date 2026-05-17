"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/count-up";
import { BrainFallback } from "./brain-fallback";
import { hero } from "@/lib/content";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

// Heavy 3D bundle is client-only and never shipped to mobile users.
const BrainScene = dynamic(() => import("./brain-scene"), {
  ssr: false,
  loading: () => null,
});

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const isMobile = useIsMobile();
  const reduced = usePrefersReducedMotion();
  const use3D = !isMobile && !reduced;

  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden"
      data-reveal-root
    >
      <div className="pointer-events-none absolute inset-0 aurora" />
      <div className="pointer-events-none absolute inset-0 bg-grid" />

      <div className="container-pro relative grid min-h-[100svh] items-center gap-10 pb-20 pt-32 lg:grid-cols-2 lg:pt-28">
        {/* Copy */}
        <div className="relative z-10 max-w-xl">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan" />
            {hero.eyebrow}
          </motion.span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            {hero.title.map((line, i) => (
              <motion.span
                key={line}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease }}
                className="block"
              >
                {i === 1 ? (
                  <span className="text-gradient">{line}</span>
                ) : (
                  line
                )}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36, ease }}
            className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.48, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a href={hero.primaryCta.href}>
              <Button size="lg">
                {hero.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </a>
            <a href={hero.secondaryCta.href}>
              <Button size="lg" variant="ghost">
                {hero.secondaryCta.label}
              </Button>
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-12 grid max-w-md grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4"
          >
            {hero.stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-2xl font-bold text-ink sm:text-3xl">
                  <CountUp to={s.value} suffix={s.suffix} />
                </dt>
                <dd className="mt-1 text-xs leading-snug text-muted">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Centerpiece */}
        <div className="relative h-[42vh] min-h-[320px] w-full lg:h-[78vh]">
          {use3D ? <BrainScene /> : <BrainFallback />}
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute inset-x-0 bottom-6 mx-auto hidden w-fit flex-col items-center gap-2 text-xs text-muted lg:flex"
      >
        <span>Scroll to explore</span>
        <span className="h-9 w-5 rounded-full border border-line p-1">
          <motion.span
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="block h-1.5 w-full rounded-full bg-cyan"
          />
        </span>
      </motion.div>
    </section>
  );
}
