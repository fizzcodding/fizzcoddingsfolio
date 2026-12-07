import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotionSync } from "@/components/ui/reveal";

type GlyphDef = {
  width: number;
  rows: string[];
};

const GLYPHS: Record<string, GlyphDef> = {
  A: { width: 5, rows: [".###.", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"] },
  B: { width: 5, rows: ["####.", "#...#", "#...#", "####.", "#...#", "#...#", "####."] },
  C: { width: 5, rows: [".###.", "#...#", "#....", "#....", "#....", "#...#", ".###."] },
  D: { width: 5, rows: ["###..", "#..#.", "#...#", "#...#", "#...#", "#..#.", "###.."] },
  E: { width: 5, rows: ["#####", "#....", "#....", "####.", "#....", "#....", "#####"] },
  F: { width: 5, rows: ["#####", "#....", "#....", "####.", "#....", "#....", "#...."] },
  G: { width: 5, rows: [".###.", "#...#", "#....", "#..##", "#...#", "#...#", ".###."] },
  H: { width: 5, rows: ["#...#", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"] },
  I: { width: 3, rows: [".#.", "...", ".#.", ".#.", ".#.", "...", ".#."] },
  J: { width: 5, rows: ["..###", "...#.", "...#.", "...#.", "#..#.", "#..#.", ".##.."] },
  K: { width: 5, rows: ["#...#", "#..#.", "#.#..", "##...", "#.#..", "#..#.", "#...#"] },
  L: { width: 4, rows: ["#...", "#...", "#...", "#...", "#...", "#...", "####"] },
  M: { width: 5, rows: ["#...#", "##.##", "#.#.#", "#...#", "#...#", "#...#", "#...#"] },
  N: { width: 5, rows: ["#...#", "##..#", "#.#.#", "#..##", "#...#", "#...#", "#...#"] },
  O: { width: 5, rows: [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."] },
  P: { width: 5, rows: ["####.", "#...#", "#...#", "####.", "#....", "#....", "#...."] },
  Q: { width: 5, rows: [".###.", "#...#", "#...#", "#...#", "#.#.#", "#..#.", ".##.#"] },
  R: { width: 5, rows: ["####.", "#...#", "#...#", "####.", "#.#..", "#..#.", "#...#"] },
  S: { width: 5, rows: [".####", "#....", "#....", ".###.", "....#", "....#", "####."] },
  T: { width: 5, rows: ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "..#.."] },
  U: { width: 5, rows: ["#...#", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."] },
  V: { width: 5, rows: ["#...#", "#...#", "#...#", "#...#", ".#.#.", ".#.#.", "..#.."] },
  W: { width: 5, rows: ["#...#", "#...#", "#...#", "#...#", "#.#.#", "##.##", "#...#"] },
  X: { width: 5, rows: ["#...#", ".#.#.", "..#..", "..#..", "..#..", ".#.#.", "#...#"] },
  Y: { width: 5, rows: ["#...#", ".#.#.", "..#..", "..#..", "..#..", "..#..", "..#.."] },
  Z: { width: 5, rows: ["#####", "....#", "...#.", "..#..", ".#...", "#....", "#####"] },
  "0": { width: 5, rows: [".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###."] },
  "1": { width: 3, rows: [".#.", "##.", ".#.", ".#.", ".#.", ".#.", "###"] },
  "2": { width: 5, rows: [".###.", "#...#", "....#", "..##.", ".#...", "#....", "#####"] },
  "3": { width: 5, rows: ["####.", "....#", "....#", ".###.", "....#", "....#", "####."] },
  "4": { width: 5, rows: ["...#.", "..##.", ".#.#.", "#..#.", "#####", "...#.", "...#."] },
  "5": { width: 5, rows: ["#####", "#....", "####.", "....#", "....#", "#...#", ".###."] },
  "6": { width: 5, rows: [".###.", "#....", "####.", "#...#", "#...#", "#...#", ".###."] },
  "7": { width: 5, rows: ["#####", "....#", "...#.", "..#..", ".#...", ".#...", ".#..."] },
  "8": { width: 5, rows: [".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###."] },
  "9": { width: 5, rows: [".###.", "#...#", "#...#", ".####", "....#", "...#.", ".##.."] },
  "/": { width: 4, rows: ["...#", "...#", "..#.", "..#.", ".#..", "#...", "#..."] },
  "-": { width: 4, rows: ["....", "....", "....", "####", "....", "....", "...."] },
  "–": { width: 4, rows: ["....", "....", "....", "####", "....", "....", "...."] },
  "·": { width: 2, rows: ["..", "..", "..", "##", "..", "..", ".."] },
  "&": { width: 5, rows: [".##..", "#..#.", ".##..", "#.#..", "#..#.", "#..#.", ".##.#"] },
  ".": { width: 2, rows: ["..", "..", "..", "..", "..", "##", "##"] },
  ":": { width: 2, rows: ["..", "##", "..", "..", "..", "##", ".."] },
  " ": { width: 2, rows: ["..", "..", "..", "..", "..", "..", ".."] },
};

const CIPHER_POOL = "ABCDEFGHKMNOPRSTUVWXYZ0123456789";

export interface ModularTypeProps {
  text: string;
  className?: string;
  align?: "left" | "right";
  variant?: "hero" | "label";
  decryptOnChange?: boolean;
  onHoverEnter?: () => void;
  onClick?: () => void;
}

export const ModularType = React.memo(function ModularType({
  text,
  className,
  align = "left",
  variant = "hero",
  decryptOnChange = false,
  onHoverEnter,
  onClick,
}: ModularTypeProps) {
  const uid = useId().replace(/:/g, "");
  const filterId = `mod-goo-${uid}`;
  const reduced = usePrefersReducedMotionSync();
  const [renderedText, setRenderedText] = useState(text);
  const firstRunRef = useRef(true);

  useEffect(() => {
    if (!decryptOnChange || reduced) {
      setRenderedText(text);
      firstRunRef.current = false;
      return;
    }

    if (firstRunRef.current) {
      firstRunRef.current = false;
      setRenderedText(text);
      return;
    }

    const target = text;
    let locked = 0;
    let tick = 0;
    const id = window.setInterval(() => {
      tick += 1;
      if (tick % 2 === 0) locked += 1;

      const next = Array.from(target)
        .map((ch, idx) => {
          if (ch === " " || ch === ".") return ch;
          if (idx < locked) return ch;
          return CIPHER_POOL[Math.floor(Math.random() * CIPHER_POOL.length)];
        })
        .join("");

      setRenderedText(next);
      if (locked >= target.length) {
        setRenderedText(target);
        window.clearInterval(id);
      }
    }, 34);

    return () => window.clearInterval(id);
  }, [text, decryptOnChange, reduced]);

  const isLabel = variant === "label";
  const cell = 14;
  const padX = isLabel ? 6 : 10;
  const padY = isLabel ? 6 : 10;
  const charGap = isLabel ? 1.15 : 0.95;

  const layout = useMemo(() => {
    const chars = Array.from(renderedText.toUpperCase());
    const nodeParts: string[] = [];
    const edgeParts: string[] = [];
    const r = isLabel ? 5.6 : 6.6;

    let cursorX = 0;

    chars.forEach((ch) => {
      const def = GLYPHS[ch] ?? GLYPHS[" "];
      const grid: boolean[][] = def.rows.map((row) =>
        Array.from(row).map((c) => c === "#"),
      );
      const startX = cursorX;

      for (let row = 0; row < grid.length; row++) {
        for (let col = 0; col < def.width; col++) {
          if (!grid[row]?.[col]) continue;
          const cx = padX + (startX + col + 0.5) * cell;
          const cy = padY + (row + 0.5) * cell;
          nodeParts.push(`M${cx - r},${cy}a${r},${r} 0 1,0 ${r * 2},0a${r},${r} 0 1,0 ${-r * 2},0`);

          const neighbors: [number, number][] = [
            [0, 1],
            [1, 0],
            [1, 1],
            [1, -1],
          ];
          for (const [dr, dc] of neighbors) {
            const nr = row + dr;
            const nc = col + dc;
            if (grid[nr]?.[nc]) {
              const nx = padX + (startX + nc + 0.5) * cell;
              const ny = padY + (nr + 0.5) * cell;
              edgeParts.push(`M${cx},${cy}L${nx},${ny}`);
            }
          }
        }
      }

      cursorX += def.width + (ch === " " ? 0.3 : charGap);
    });

    const totalCols = Math.max(1, cursorX - charGap);
    const width = Math.round(padX * 2 + totalCols * cell);
    const height = Math.round(padY * 2 + 7 * cell);
    return {
      nodesD: nodeParts.join(""),
      edgesD: edgeParts.join(""),
      width,
      height,
    };
  }, [renderedText, padX, padY, charGap, isLabel]);

  return (
    <span
      onMouseEnter={onHoverEnter}
      onClick={onClick}
      className={cn(
        "relative inline-flex max-w-full select-none items-center",
        align === "right" ? "justify-end" : "justify-start",
        !isLabel && "cursor-pointer",
        className,
      )}
      data-cursor={isLabel ? undefined : "Hover to decrypt"}
    >
      <span className="sr-only">{text}</span>
      <svg
        viewBox={`0 0 ${layout.width} ${layout.height}`}
        aria-hidden="true"
        className="h-[1em] w-auto max-w-full overflow-visible"
      >
        {!isLabel && (
          <defs>
            <filter
              id={filterId}
              x="-12%"
              y="-16%"
              width="124%"
              height="132%"
              colorInterpolationFilters="sRGB"
            >
              <feGaussianBlur in="SourceGraphic" stdDeviation="2.4" result="blur" />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10.2"
                result="goo"
              />
              <feComposite in="SourceGraphic" in2="goo" operator="atop" />
            </filter>
          </defs>
        )}

        <g
          filter={isLabel ? undefined : `url(#${filterId})`}
          fill="currentColor"
          stroke="currentColor"
        >
          <path
            d={layout.edgesD}
            fill="none"
            strokeWidth={isLabel ? 5.2 : 4.6}
            strokeLinecap="round"
          />
          <path d={layout.nodesD} stroke="none" />
        </g>
      </svg>
    </span>
  );
});
