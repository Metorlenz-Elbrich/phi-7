"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "@/components/reveal";
import { workflow } from "@/lib/content";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export function Storytelling() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !root.current) return;
    const ctx = gsap.context(() => {
      const steps = gsap.utils.toArray<HTMLElement>(".story-step");
      const line = root.current!.querySelector(".story-line-fill");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=" + steps.length * 420,
          scrub: 0.6,
          pin: ".story-pin",
          anticipatePin: 1,
        },
      });

      if (line) {
        tl.fromTo(
          line,
          { scaleX: 0 },
          { scaleX: 1, ease: "none" },
          0,
        );
      }

      steps.forEach((step, i) => {
        const at = i / steps.length;
        tl.fromTo(
          step,
          { opacity: 0.25, y: 30, filter: "blur(3px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.4 },
          at,
        );
        if (i < steps.length - 1) {
          tl.to(
            step,
            { opacity: 0.25, y: -24, filter: "blur(2px)", duration: 0.3 },
            at + 0.7 / steps.length,
          );
        }
      });
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="process"
      ref={root}
      className="relative scroll-mt-24 py-24 sm:py-28"
      data-reveal-root
    >
      <div className="story-pin">
        <div className="container-pro">
          <SectionHeading
            eyebrow={workflow.eyebrow}
            title={workflow.title}
            align="center"
          />

          <div className="relative mx-auto mt-16 max-w-5xl">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-line md:block">
              <div className="story-line-fill h-full origin-left bg-brand-gradient" />
            </div>

            <div className="grid gap-8 md:grid-cols-4 md:gap-6">
              {workflow.steps.map((s) => (
                <div key={s.n} className="story-step text-center md:text-left">
                  <span className="relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-line bg-surface font-display text-lg font-bold text-cyan md:mx-0">
                    {s.n}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {s.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
