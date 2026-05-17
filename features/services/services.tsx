"use client";

import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/reveal";
import { services } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Services() {
  return (
    <section
      id="services"
      className="relative scroll-mt-24 py-24 sm:py-32"
      data-reveal-root
    >
      <div className="container-pro">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Seven ways we turn{" "}
              <span className="text-gradient">ideas into product</span>
            </>
          }
          intro="The original PhiBrain promise — quality websites and apps that give small teams big visibility — grown into a full studio offering."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            const featured = i === 0;
            return (
              <Reveal
                key={s.title}
                delay={(i % 3) * 90}
                className={cn(featured && "lg:col-span-1 sm:col-span-2")}
              >
                <article
                  className={cn(
                    "card-pro group h-full p-6 hover:-translate-y-1 hover:border-cyan/50 hover:shadow-glow sm:p-7",
                  )}
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-gradient text-white shadow-[0_8px_24px_-8px_rgba(34,211,238,0.6)]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan" />
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold tracking-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {s.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.points.map((p) => (
                      <li
                        key={p}
                        className="rounded-full border border-line bg-elevated/60 px-3 py-1 text-xs text-muted"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}

          <Reveal delay={90}>
            <a
              href="#contact"
              className="card-pro group flex h-full flex-col justify-between bg-brand-gradient p-7 text-white"
            >
              <p className="font-display text-xl font-bold leading-snug">
                Not sure which one you need?
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                Let&apos;s figure it out together
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
