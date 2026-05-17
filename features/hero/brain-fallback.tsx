"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/**
 * Lightweight, premium hero centerpiece for mobile and reduced-motion.
 * Uses the real logo brain with layered cyan lighting — same identity,
 * zero GPU cost.
 */
export function BrainFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="absolute h-72 w-72 rounded-full bg-cyan/25 blur-[90px] sm:h-96 sm:w-96" />
      <div className="absolute h-56 w-56 rounded-full bg-indigo/20 blur-[80px]" />

      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute rounded-full border border-cyan/30 animate-pulse-ring"
          style={{
            width: 240,
            height: 240,
            animationDelay: `${i * 0.8}s`,
          }}
        />
      ))}

      <motion.div
        initial={{ scale: 0.86, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative animate-float"
      >
        <Image
          src="/phibrain-logo.png"
          alt="PhiBrain logo brain"
          width={420}
          height={280}
          priority
          className="h-auto w-[min(78vw,420px)] select-none drop-shadow-[0_0_40px_rgba(34,211,238,0.45)]"
        />
      </motion.div>
    </div>
  );
}
