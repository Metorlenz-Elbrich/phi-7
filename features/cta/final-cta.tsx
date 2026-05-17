"use client";

import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { finalCta, brand } from "@/lib/content";

export function FinalCTA() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 py-24 sm:py-32"
      data-reveal-root
    >
      <div className="container-pro">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line p-10 text-center sm:p-16">
            <div className="pointer-events-none absolute inset-0 bg-brand-gradient opacity-[0.12]" />
            <div className="pointer-events-none absolute -inset-x-10 -bottom-24 h-48 bg-cyan/20 blur-[100px]" />

            <div className="relative">
              <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl">
                {finalCta.title}
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {finalCta.copy}
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <a href={finalCta.cta.href}>
                  <Button size="lg">
                    {finalCta.cta.label}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </a>
                <a href={`tel:${brand.phones[0].replace(/\s/g, "")}`}>
                  <Button size="lg" variant="ghost">
                    {brand.phones[0]}
                  </Button>
                </a>
              </div>

              <p className="mt-6 text-sm text-muted">
                or email us at{" "}
                <a
                  href={`mailto:${brand.email}`}
                  className="font-medium text-cyan hover:underline"
                >
                  {brand.email}
                </a>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
