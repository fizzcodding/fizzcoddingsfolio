import React, { useState } from "react";
import { cn } from "@/lib/utils";

export type RebusGlyphKind =
  | "o-diamond"
  | "o-ring"
  | "o-sun"
  | "a-apex"
  | "p-half"
  | "i-stylus"
  | "t-cross"
  | "arrow";

export interface RebusGlyphProps {
  char: string;
  kind: RebusGlyphKind;
  className?: string;
}

function GlyphSvg({ kind }: { kind: RebusGlyphKind }) {
  switch (kind) {
    case "o-diamond":
      return (
        <svg viewBox="0 0 24 24" className="h-[0.7em] w-[0.7em] fill-current">
          <polygon points="12,2 22,12 12,22 2,12" />
        </svg>
      );
    case "o-ring":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-[0.72em] w-[0.72em] fill-none stroke-current"
          strokeWidth="2.2"
        >
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="3.4" fill="currentColor" stroke="none" />
        </svg>
      );
    case "o-sun":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-[0.76em] w-[0.76em] stroke-current"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * Math.PI) / 6;
            const x1 = 12 + Math.cos(a) * 3;
            const y1 = 12 + Math.sin(a) * 3;
            const x2 = 12 + Math.cos(a) * 10.2;
            const y2 = 12 + Math.sin(a) * 10.2;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
          })}
        </svg>
      );
    case "a-apex":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-[0.74em] w-[0.74em] fill-none stroke-current"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="12,3 21,20 3,20" />
          <line x1="7.5" y1="14.5" x2="16.5" y2="14.5" />
        </svg>
      );
    case "p-half":
      return (
        <svg viewBox="0 0 18 24" className="h-[0.74em] w-[0.54em] fill-current">
          <path d="M2 2 H6 A10 10 0 0 1 6 22 H2 Z" />
        </svg>
      );
    case "i-stylus":
      return (
        <svg viewBox="0 0 12 24" className="h-[0.78em] w-[0.38em] fill-current">
          <circle cx="6" cy="4.2" r="2.4" />
          <rect x="4" y="9" width="4" height="12.5" rx="1.5" />
        </svg>
      );
    case "t-cross":
      return (
        <svg
          viewBox="0 0 22 24"
          className="h-[0.76em] w-[0.68em] stroke-current"
          strokeWidth="2.4"
          strokeLinecap="round"
        >
          <line x1="4" y1="7" x2="18" y2="7" />
          <line x1="11" y1="3" x2="11" y2="21" />
        </svg>
      );
    case "arrow":
      return (
        <svg
          viewBox="0 0 36 16"
          className="h-[0.62em] w-[1.35em] fill-none stroke-current"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="1.5" y1="8" x2="33" y2="8" />
          <polyline points="26.5,2.5 33.5,8 26.5,13.5" />
        </svg>
      );
  }
}

export function RebusGlyph({ char, kind, className }: RebusGlyphProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <span
      role="button"
      tabIndex={0}
      aria-label={char}
      data-cursor={`"${char}"`}
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      onFocus={() => setRevealed(true)}
      onBlur={() => setRevealed(false)}
      onClick={() => setRevealed((v) => !v)}
      className={cn(
        "relative mx-[0.03em] inline-flex cursor-pointer items-center justify-center align-baseline select-none transition-transform duration-200 hover:scale-110",
        className,
      )}
    >
      <span className="sr-only">{char}</span>
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex items-center justify-center transition-all duration-200",
          revealed ? "scale-75 opacity-0" : "scale-100 opacity-100",
        )}
      >
        <GlyphSvg kind={kind} />
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 inline-flex items-center justify-center font-serif font-semibold transition-all duration-200",
          revealed ? "scale-100 opacity-100" : "scale-75 opacity-0",
        )}
      >
        {char}
      </span>
    </span>
  );
}

export function RebusBadge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "mr-[0.12em] inline-block bg-neutral-950 px-[0.22em] py-[0.02em] leading-[1.06] text-[#f5f5f3] transition-colors duration-200 hover:bg-neutral-800",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function RebusIndex({
  num,
  className,
}: {
  num: string;
  className?: string;
}) {
  return (
    <sup
      aria-hidden="true"
      className={cn(
        "ml-1 inline-block font-mono text-[0.42em] font-medium tracking-[0.14em] text-neutral-500 align-super",
        className,
      )}
    >
      ..{num}
    </sup>
  );
}
