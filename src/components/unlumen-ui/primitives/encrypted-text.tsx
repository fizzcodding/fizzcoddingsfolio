import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const DEFAULT_CHARSET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-={}[];:,.<>/?";

export interface EncryptedTextProps {
  text: string;
  className?: string;
  revealDelayMs?: number;
  charset?: string;
  flipDelayMs?: number;
  encryptedClassName?: string;
  revealedClassName?: string;
}

export function EncryptedText({
  text,
  className,
  revealDelayMs = 38,
  charset = DEFAULT_CHARSET,
  flipDelayMs = 45,
  encryptedClassName,
  revealedClassName,
}: EncryptedTextProps) {
  const [revealedCount, setRevealedCount] = useState(0);
  const [scrambleTick, setScrambleTick] = useState(0);

  useEffect(() => {
    setRevealedCount(0);
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setRevealedCount(text.length);
      return;
    }

    const revealTimer = window.setInterval(() => {
      setRevealedCount((prev) => {
        if (prev >= text.length) {
          window.clearInterval(revealTimer);
          return prev;
        }
        return prev + 1;
      });
    }, revealDelayMs);

    const flipTimer = window.setInterval(() => {
      setScrambleTick((t) => t + 1);
    }, flipDelayMs);

    return () => {
      window.clearInterval(revealTimer);
      window.clearInterval(flipTimer);
    };
  }, [text, revealDelayMs, flipDelayMs]);

  const revealed = text.slice(0, revealedCount);
  const remaining = text.slice(revealedCount);

  const encrypted = remaining
    .split("")
    .map((ch, i) => {
      if (ch === " ") return " ";
      const idx = (i * 13 + scrambleTick * 7 + revealedCount * 3) % charset.length;
      return charset[idx];
    })
    .join("");

  return (
    <span className={cn("inline-block", className)} aria-label={text}>
      <span className={revealedClassName}>{revealed}</span>
      {encrypted && (
        <span className={encryptedClassName} aria-hidden="true">
          {encrypted}
        </span>
      )}
    </span>
  );
}
