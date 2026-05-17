"use client";

import { ShieldCheck, Lock, Activity } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/reveal";
import { security } from "@/lib/content";

const icons = [ShieldCheck, Lock, Activity];

export function Security() {
  return (
    <section
      id="security"
      className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32"
      data-reveal-root
    >
      <div className="pointer-events-none absolute inset-0 aurora opacity-70" />

      <div className="container-pro relative">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow={security.eyebrow}
              title={security.title}
              intro={security.copy}
            />
          </div>

          <div className="grid gap-4">
            {security.pillars.map((p, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={p.title} delay={i * 90}>
                  <div className="card-pro flex items-start gap-4 p-6 hover:border-cyan/50">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-cyan/30 bg-cyan/10 text-cyan">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold">
                        {p.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {p.copy}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
