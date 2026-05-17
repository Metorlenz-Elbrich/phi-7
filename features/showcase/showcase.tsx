"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/reveal";
import { projects, type Project } from "@/lib/content";
import { cn } from "@/lib/utils";

const filters = ["All", "App", "Web", "Design"] as const;
type Filter = (typeof filters)[number];

export function Showcase() {
  const [active, setActive] = useState<Filter>("All");

  const list = useMemo<Project[]>(
    () =>
      active === "All"
        ? projects
        : projects.filter((p) => p.category === active),
    [active],
  );

  return (
    <section
      id="work"
      className="relative scroll-mt-24 py-24 sm:py-32"
      data-reveal-root
    >
      <div className="container-pro">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Things we&apos;ve{" "}
                <span className="text-gradient">shipped & loved</span>
              </>
            }
            intro="From stock management to mobile payments — a look at products PhiBrain has put into the world."
          />

          <Reveal>
            <div className="flex flex-wrap gap-2">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActive(f)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-all",
                    active === f
                      ? "border-transparent bg-brand-gradient text-white"
                      : "border-line bg-surface/50 text-muted hover:text-ink",
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.a
                key={p.title}
                layout
                href={p.href ?? "#contact"}
                target={p.href ? "_blank" : undefined}
                rel={p.href ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="card-pro group relative overflow-hidden p-0"
              >
                <div
                  className={cn(
                    "relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br",
                    p.accent,
                  )}
                >
                  <div className="absolute inset-0 bg-grid opacity-60" />
                  <span className="font-display text-3xl font-extrabold tracking-tight text-ink/80 transition-transform duration-500 group-hover:scale-110">
                    {p.title}
                  </span>
                </div>
                <div className="flex items-center justify-between p-6">
                  <div>
                    <span className="text-xs font-medium uppercase tracking-widest text-cyan">
                      {p.category}
                    </span>
                    <p className="mt-1.5 text-sm text-muted">{p.blurb}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan" />
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
