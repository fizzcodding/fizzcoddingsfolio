import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function usePrefersReducedMotionSync(): boolean {
  const framerReduced = useReducedMotion();
  const [initialReduced] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  return Boolean(framerReduced ?? initialReduced);
}

export interface PageLoaderProps {
  onComplete: () => void;
}

const TERMINAL_LINES = [
  { text: "> Initializing workspace...", start: 500, end: 1500 },
  { text: "> Loading assets and dependencies...", start: 2000, end: 3000 },
  { text: "> Connecting to the good stuff...", start: 3500, end: 4500 },
  { text: "> Almost there, hang tight...", start: 5000, end: 5500 },
];

const WELCOME_LINE = { text: "> welcome.", start: 6000, end: 6600 };
const PROMPT_DROP_MS = 6700;
const FADE_OUT_MS = 7500;
const DONE_MS = 8000;

/**
 * Full-screen minimalist dark terminal preloader matching the exact timed sequence:
 * 0.0-0.5s blank white -> switches to #0a0a0a -> 4 typed progress lines ->
 * "> welcome." with cursor -> drops cursor to empty "> " prompt -> fades out at 7.5-8.0s.
 * Skipped immediately when prefers-reduced-motion is enabled.
 */
export function PageLoader({ onComplete }: PageLoaderProps) {
  const reduced = usePrefersReducedMotionSync();
  const [mounted, setMounted] = useState(!reduced);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (reduced) {
      setMounted(false);
      onComplete();
      return;
    }

    let raf = 0;
    const start = performance.now();
    let notified = false;

    const tick = (now: number) => {
      const ms = now - start;
      setElapsed(ms);

      if (ms >= FADE_OUT_MS && !notified) {
        notified = true;
        onComplete();
      }

      if (ms < DONE_MS) {
        raf = requestAnimationFrame(tick);
      } else {
        setMounted(false);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, onComplete]);

  if (reduced || !mounted) return null;

  const isBlankWhite = elapsed < 500;
  const fadingOut = elapsed >= FADE_OUT_MS;
  const fadeAlpha = fadingOut
    ? Math.max(0, 1 - (elapsed - FADE_OUT_MS) / (DONE_MS - FADE_OUT_MS))
    : 1;

  const welcomeProgress =
    elapsed >= WELCOME_LINE.start
      ? Math.min(1, (elapsed - WELCOME_LINE.start) / (WELCOME_LINE.end - WELCOME_LINE.start))
      : 0;
  const welcomeChars = Math.floor(welcomeProgress * WELCOME_LINE.text.length);
  const showWelcome = elapsed >= WELCOME_LINE.start;
  const cursorDropped = elapsed >= PROMPT_DROP_MS;

  return (
    <AnimatePresence>
      <div
        aria-hidden="true"
        style={{
          backgroundColor: isBlankWhite ? "#ffffff" : "#0a0a0a",
          opacity: fadeAlpha,
          transition: "background-color 120ms linear",
        }}
        className="fixed inset-0 z-[100] flex items-center justify-center select-none"
      >
        {!isBlankWhite && (
          <div className="w-full max-w-[520px] px-6 text-left font-mono text-[13px] leading-[1.9] text-[#b8b8be] sm:text-[14px]">
            {TERMINAL_LINES.map((line) => {
              if (elapsed < line.start) return null;
              const p = Math.min(1, (elapsed - line.start) / (line.end - line.start));
              const typed = line.text.slice(0, Math.ceil(p * line.text.length));
              const pct = Math.min(100, Math.round(p * 100));
              return (
                <div
                  key={line.text}
                  className="flex items-baseline justify-between gap-4"
                >
                  <span className="truncate">{typed}</span>
                  <span className="shrink-0 tabular-nums text-[#8a8a92]">
                    [{pct}%]
                  </span>
                </div>
              );
            })}

            {showWelcome && (
              <div className="mt-1 text-[#e4e4e7]">
                <span>{WELCOME_LINE.text.slice(0, welcomeChars)}</span>
                {!cursorDropped && (
                  <span className="ml-0.5 inline-block text-[#e4e4e7]">|</span>
                )}
              </div>
            )}

            {cursorDropped && (
              <div className="text-[#e4e4e7]">
                <span>&gt; </span>
                <span className="inline-block text-[#e4e4e7]">|</span>
              </div>
            )}
          </div>
        )}
      </div>
    </AnimatePresence>
  );
}

export interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  ready?: boolean;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 20,
  duration = 0.56,
  ready,
}: RevealProps) {
  const reduced = usePrefersReducedMotionSync();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  if (typeof ready === "boolean") {
    return (
      <motion.div
        initial={{ opacity: 0, y }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y }}
        transition={{ duration, delay, ease: EASE_OUT }}
        className={cn("will-change-transform", className)}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: EASE_OUT }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
