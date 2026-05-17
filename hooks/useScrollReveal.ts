"use client";

import { useEffect } from "react";

/**
 * Lightweight IntersectionObserver-based reveal.
 * Adds `.is-in` to any `.reveal` element when it enters the viewport.
 * Cheaper than mounting a motion component per element.
 */
export function useScrollReveal(rootSelector = "[data-reveal-root]") {
  useEffect(() => {
    const roots = document.querySelectorAll(rootSelector);
    const els: Element[] = [];
    roots.forEach((r) => els.push(...Array.from(r.querySelectorAll(".reveal"))));

    if (!("IntersectionObserver" in window) || els.length === 0) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.transitionDelay =
              `${(entry.target as HTMLElement).dataset.delay ?? "0"}ms`;
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [rootSelector]);
}
