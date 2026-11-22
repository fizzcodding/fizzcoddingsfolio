import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface AsciiArtProps {
  src: string;
  resolution?: number;
  charset?: string;
  color?: string;
  animationStyle?: "fade" | "wave" | "none";
  animationDuration?: number;
  animateOnView?: boolean;
  className?: string;
}

interface Cell {
  ch: string;
  a: number;
  lum: number;
}

export function AsciiArt({
  src,
  resolution = 68,
  charset = " .:-=+*#%@",
  color = "#0a0a0b",
  animationStyle = "fade",
  animationDuration = 1.4,
  animateOnView = true,
  className,
}: AsciiArtProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [grid, setGrid] = useState<{ cols: number; rows: number; cells: Cell[] } | null>(null);
  const [inView, setInView] = useState(!animateOnView);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });

  useEffect(() => {
    if (!animateOnView) {
      setInView(true);
      return;
    }
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [animateOnView]);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (cancelled) return;
      const cols = resolution;
      const aspect = img.naturalHeight / Math.max(1, img.naturalWidth);
      const rows = Math.max(12, Math.round(cols * aspect * 0.56));

      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const ctx = off.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      ctx.clearRect(0, 0, cols, rows);
      ctx.drawImage(img, 0, 0, cols, rows);
      const data = ctx.getImageData(0, 0, cols, rows).data;

      const cells: Cell[] = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3] / 255;

          if (a < 0.12) {
            cells.push({ ch: " ", a: 0, lum: 0 });
            continue;
          }

          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          const density = Math.max(0.2, Math.min(1, (1 - lum * 0.65) * a));
          const charIdx = Math.min(
            charset.length - 1,
            Math.max(1, Math.floor(density * (charset.length - 1)))
          );
          cells.push({
            ch: charset[charIdx],
            a,
            lum: density,
          });
        }
      }
      setGrid({ cols, rows, cells });
    };
    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src, resolution, charset]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = containerRef.current;
    if (!canvas || !wrap || !grid) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const startTime = performance.now();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const draw = (now: number) => {
      const rect = wrap.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const pad = 16;
      const cellW = (w - pad * 2) / grid.cols;
      const cellH = (h - pad * 2) / grid.rows;
      const fontSize = Math.max(6, Math.min(cellW * 1.45, cellH * 1.05));

      ctx.font = `600 ${fontSize.toFixed(1)}px "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const elapsed = (now - startTime) / 1000;
      const progress =
        !inView
          ? 0
          : reduced || animationStyle === "none"
            ? 1
            : Math.min(1, elapsed / animationDuration);

      const ptr = pointerRef.current;
      const keepAnimating = progress < 1 || ptr.active;

      for (let y = 0; y < grid.rows; y++) {
        for (let x = 0; x < grid.cols; x++) {
          const cell = grid.cells[y * grid.cols + x];
          if (cell.a === 0 || cell.ch === " ") continue;

          const px = pad + (x + 0.5) * cellW;
          const py = pad + (y + 0.5) * cellH;

          const order = (x / grid.cols + y / grid.rows) * 0.5;
          const localP = Math.max(0, Math.min(1, (progress - order * 0.55) / 0.45));
          if (localP <= 0.01) continue;

          let drawChar = cell.ch;
          let alpha = Math.min(1, localP * (0.4 + cell.lum * 0.6));
          let ox = 0;
          let oy = 0;

          if (ptr.active && !reduced) {
            const dx = px - ptr.x;
            const dy = py - ptr.y;
            const dist = Math.hypot(dx, dy);
            const R = 78;
            if (dist < R) {
              const force = 1 - dist / R;
              const angle = Math.atan2(dy, dx);
              ox = Math.cos(angle) * force * 6;
              oy = Math.sin(angle) * force * 6;
              if (force > 0.35) {
                const alt = "+*#@";
                drawChar = alt[Math.floor((now / 80 + x + y) % alt.length)];
              }
              alpha = 1;
            }
          }

          ctx.globalAlpha = alpha;
          ctx.fillStyle = color;
          ctx.fillText(drawChar, px + ox, py + oy);
        }
      }
      ctx.globalAlpha = 1;

      if (keepAnimating) {
        raf = requestAnimationFrame(draw);
      }
    };

    raf = requestAnimationFrame(draw);

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - r.left,
        y: e.clientY - r.top,
        active: true,
      };
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };

    const onLeave = () => {
      pointerRef.current.active = false;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    });
    ro.observe(wrap);

    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, [grid, inView, color, animationStyle, animationDuration]);

  return (
    <div
      ref={containerRef}
      data-cursor="LifeSphere ASCII"
      className={cn("relative overflow-hidden select-none", className)}
    >
      <canvas
        ref={canvasRef}
        aria-label="LifeSphere interactive ASCII art visualization"
        className="block h-full w-full"
      />
    </div>
  );
}
