"use client";

import { cn } from "@/lib/utils";

type RevealTag = "div" | "section" | "span" | "li" | "article" | "p";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: RevealTag;
}

/**
 * Declarative wrapper around the `.reveal` IntersectionObserver system
 * (see hooks/useScrollReveal). Cheap — no per-element motion runtime.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: RevealProps) {
  const Comp = Tag as React.ElementType<{
    className?: string;
    "data-delay"?: number;
    children?: React.ReactNode;
  }>;
  return (
    <Comp className={cn("reveal", className)} data-delay={delay}>
      {children}
    </Comp>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
      )}
    >
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={140}>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
