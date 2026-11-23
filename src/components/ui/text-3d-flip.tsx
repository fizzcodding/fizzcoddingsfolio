import React, { useState } from "react";
import { motion, type Transition } from "framer-motion";
import { cn } from "@/lib/utils";

export interface Text3DFlipProps {
  children: string;
  className?: string;
  textClassName?: string;
  flipTextClassName?: string;
  rotateDirection?: "top" | "bottom";
  staggerDuration?: number;
  staggerFrom?: "first" | "last" | "center";
  transition?: Transition;
}

export default function Text3DFlip({
  children,
  className,
  textClassName,
  flipTextClassName,
  rotateDirection = "top",
  staggerDuration = 0.025,
  staggerFrom = "first",
  transition = { type: "spring", damping: 24, stiffness: 170 },
}: Text3DFlipProps) {
  const [hovered, setHovered] = useState(false);
  const chars = Array.from(children);

  const getDelay = (idx: number) => {
    if (staggerFrom === "last") return (chars.length - 1 - idx) * staggerDuration;
    if (staggerFrom === "center") {
      return Math.abs(idx - (chars.length - 1) / 2) * staggerDuration;
    }
    return idx * staggerDuration;
  };

  const dir = rotateDirection === "top" ? 1 : -1;

  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "inline-flex flex-nowrap whitespace-nowrap cursor-pointer select-none leading-[1.08]",
        className
      )}
      style={{ perspective: "800px" }}
      aria-label={children}
    >
      {chars.map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          className="relative inline-block overflow-hidden"
          style={{ transformStyle: "preserve-3d" }}
          aria-hidden="true"
        >
          <motion.span
            className={cn("inline-block will-change-transform", textClassName)}
            animate={{
              rotateX: hovered ? dir * 90 : 0,
              y: hovered ? dir * -12 : 0,
              opacity: hovered ? 0 : 1,
            }}
            transition={{ ...transition, delay: getDelay(idx) }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
          <motion.span
            className={cn(
              "pointer-events-none absolute inset-0 inline-block will-change-transform",
              flipTextClassName
            )}
            initial={{ rotateX: dir * -90, y: dir * 12, opacity: 0 }}
            animate={{
              rotateX: hovered ? 0 : dir * -90,
              y: hovered ? 0 : dir * 12,
              opacity: hovered ? 1 : 0,
            }}
            transition={{ ...transition, delay: getDelay(idx) }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
