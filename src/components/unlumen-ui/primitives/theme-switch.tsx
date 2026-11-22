import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";

export interface ThemeSwitchProps {
  iconSize?: number;
  className?: string;
}

export function ThemeSwitch({ iconSize = 15, className }: ThemeSwitchProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={`Switch to ${isDark ? "light drafting" : "obsidian dark"} theme`}
      data-cursor={isDark ? "VELLUM MODE" : "OBSIDIAN MODE"}
      className={cn(
        "group relative inline-flex h-9 items-center gap-2 border border-[var(--rule-strong)] bg-[var(--surface-elevated)] px-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink)] transition-colors hover:border-[var(--signal)]",
        className
      )}
    >
      <span className="relative flex h-4 w-4 items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="moon"
              initial={{ y: -12, opacity: 0, rotate: -45 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: 12, opacity: 0, rotate: 45 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center"
            >
              <Moon size={iconSize} strokeWidth={1.75} />
            </motion.span>
          ) : (
            <motion.span
              key="sun"
              initial={{ y: -12, opacity: 0, rotate: -45 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: 12, opacity: 0, rotate: 45 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center text-[var(--signal)]"
            >
              <Sun size={iconSize} strokeWidth={1.75} />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span className="hidden sm:inline">{isDark ? "DARK" : "LIGHT"}</span>
    </button>
  );
}
