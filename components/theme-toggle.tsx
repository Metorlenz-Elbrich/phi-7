"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/components/theme-provider";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <button
      onClick={toggle}
      aria-label="Toggle colour theme"
      className="group relative grid h-10 w-10 place-items-center rounded-full border border-line bg-surface/60 backdrop-blur transition-colors hover:border-cyan/60"
    >
      <span className="absolute inset-0 rounded-full bg-cyan/0 transition-colors group-hover:bg-cyan/10" />
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={mounted ? theme : "init"}
          initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.28 }}
        >
          {mounted && theme === "dark" ? (
            <Moon className="h-[18px] w-[18px] text-cyan" />
          ) : (
            <Sun className="h-[18px] w-[18px] text-cyan" />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
