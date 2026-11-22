import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface TextRevealProps {
  text: string;
  as?: "p" | "h1" | "h2" | "h3" | "div" | "span";
  splitBy?: "words" | "characters";
  staggerDelay?: number;
  duration?: number;
  once?: boolean;
  className?: string;
}

export function TextReveal({
  text,
  as = "p",
  splitBy = "words",
  staggerDelay = 0.035,
  duration = 0.55,
  once = true,
  className,
}: TextRevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    const PlainTag = as;
    return <PlainTag className={className}>{text}</PlainTag>;
  }

  const Tag = motion[as] as typeof motion.p;
  const units = splitBy === "words" ? text.split(" ") : text.split("");

  return (
    <Tag
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.25 }}
      className={cn("flex flex-wrap", splitBy === "words" ? "gap-x-[0.28em]" : "", className)}
    >
      {units.map((unit, i) => (
        <motion.span
          key={`${unit}-${i}`}
          className="inline-block will-change-transform"
          variants={{
            hidden: {
              opacity: 0,
              y: 12,
              filter: "blur(8px)",
            },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: {
                duration,
                delay: i * staggerDelay,
                ease: [0.22, 1, 0.36, 1],
              },
            },
          }}
        >
          {unit === " " ? "\u00A0" : unit}
        </motion.span>
      ))}
    </Tag>
  );
}
