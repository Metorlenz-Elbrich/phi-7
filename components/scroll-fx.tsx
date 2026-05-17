"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function ScrollFx() {
  useScrollReveal();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.3,
  });
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-brand-gradient"
      />
      <motion.a
        href="#top"
        aria-label="Back to top"
        initial={false}
        animate={{ opacity: showTop ? 1 : 0, scale: showTop ? 1 : 0.8 }}
        className="fixed bottom-6 right-6 z-50 grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/80 text-cyan backdrop-blur shadow-soft"
        style={{ pointerEvents: showTop ? "auto" : "none" }}
      >
        <ArrowUp className="h-5 w-5" />
      </motion.a>
    </>
  );
}
