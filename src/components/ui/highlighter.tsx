import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type HighlighterAction =
  | "highlight"
  | "underline"
  | "circle"
  | "box"
  | "bracket"
  | "strike-through";

export interface HighlighterProps {
  children: React.ReactNode;
  color?: string;
  action?: HighlighterAction;
  strokeWidth?: number;
  animationDuration?: number;
  isView?: boolean;
  className?: string;
}

export function Highlighter({
  children,
  color = "#0a0a0b",
  action = "underline",
  strokeWidth = 1.8,
  animationDuration = 650,
  isView = true,
  className,
}: HighlighterProps) {
  const durSec = animationDuration / 1000;
  const animProps = isView
    ? {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.6 },
      }
    : {
        initial: "hidden",
        animate: "visible",
      };

  return (
    <span className={cn("relative inline-block whitespace-nowrap px-0.5", className)}>
      {action === "highlight" && (
        <motion.span
          aria-hidden="true"
          {...animProps}
          variants={{
            hidden: { scaleX: 0, opacity: 0.1 },
            visible: {
              scaleX: 1,
              opacity: 0.11,
              transition: { duration: durSec, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          style={{
            backgroundColor: color,
            transformOrigin: "left center",
          }}
          className="pointer-events-none absolute -inset-x-1 bottom-0.5 top-1 rounded-[3px]"
        />
      )}

      <span className="relative z-10">{children}</span>

      {action === "underline" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 14"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-1 left-0 h-[10px] w-full overflow-visible"
        >
          <motion.path
            d="M 2 9 Q 32 5, 62 8 T 118 6"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            {...animProps}
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              visible: {
                pathLength: 1,
                opacity: 0.85,
                transition: { duration: durSec, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          />
        </svg>
      )}

      {action === "box" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 40"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -inset-x-1.5 -inset-y-0.5 h-[calc(100%+4px)] w-[calc(100%+12px)] overflow-visible"
        >
          <motion.path
            d="M 3 5 L 117 3 L 116 36 L 4 37 Z"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            {...animProps}
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              visible: {
                pathLength: 1,
                opacity: 0.7,
                transition: { duration: durSec, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          />
        </svg>
      )}

      {action === "circle" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 44"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -inset-x-2 -inset-y-1 h-[calc(100%+8px)] w-[calc(100%+16px)] overflow-visible"
        >
          <motion.path
            d="M 14 22 C 12 6, 108 4, 112 22 C 115 38, 18 42, 8 24 C 5 16, 20 8, 36 8"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            {...animProps}
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              visible: {
                pathLength: 1,
                opacity: 0.7,
                transition: { duration: durSec, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          />
        </svg>
      )}

      {action === "bracket" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 40"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -inset-x-2 -inset-y-0.5 h-[calc(100%+4px)] w-[calc(100%+16px)] overflow-visible"
        >
          <motion.path
            d="M 10 3 L 3 4 L 4 36 L 11 37 M 110 3 L 117 4 L 116 36 L 109 37"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            {...animProps}
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              visible: {
                pathLength: 1,
                opacity: 0.7,
                transition: { duration: durSec, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          />
        </svg>
      )}

      {action === "strike-through" && (
        <svg
          aria-hidden="true"
          viewBox="0 0 120 16"
          preserveAspectRatio="none"
          className="pointer-events-none absolute left-0 top-1/2 h-4 w-full -translate-y-1/2 overflow-visible"
        >
          <motion.path
            d="M 2 9 Q 58 6, 118 8"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            {...animProps}
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              visible: {
                pathLength: 1,
                opacity: 0.75,
                transition: { duration: durSec, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          />
        </svg>
      )}
    </span>
  );
}
