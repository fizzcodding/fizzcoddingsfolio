import React, { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

// Strict Black & White / Monochrome Silver palette
const CURVE_STYLES = [
  { stroke: "#FFFFFF", dash: undefined, width: 2.2 },
  { stroke: "#A1A1AA", dash: "6 4", width: 1.8 },
  { stroke: "#71717A", dash: "2 3", width: 1.8 },
  { stroke: "#D4D4D8", dash: "10 4 2 4", width: 1.6 },
];

const SINGLE_PRESET = {
  label: "Mach-Zehnder Visibility",
  exprs: ["0.5*(1+cos(x))", "0.5*(1+0.6*cos(x))"],
  domain: [-2 * Math.PI, 2 * Math.PI] as [number, number],
};

function compileExpression(raw: string): ((x: number) => number) | null {
  const cleaned = raw.trim();
  if (!cleaned) return null;
  if (/[^0-9xX+\-*/^().,\sA-Za-z_]/.test(cleaned)) return null;
  const normalized = cleaned
    .replace(/\^/g, "**")
    .replace(/\bPI\b/g, "Math.PI")
    .replace(/\bE\b/g, "Math.E")
    .replace(
      /\b(sin|cos|tan|asin|acos|atan|sinh|cosh|tanh|sqrt|cbrt|abs|log|log2|log10|exp|floor|ceil|round|min|max|sign)\b/g,
      "Math.$1",
    );
  try {
    const fn = new Function("x", `"use strict"; return (${normalized});`) as (
      x: number,
    ) => number;
    const test = fn(0.5);
    if (typeof test !== "number") return null;
    return fn;
  } catch {
    return null;
  }
}

export interface MathGraphProps {
  initialExpressions?: string[];
  xMin?: number;
  xMax?: number;
  resolution?: number;
  showGrid?: boolean;
  showLabels?: boolean;
  animated?: boolean;
  caption?: string;
  compact?: boolean;
  className?: string;
}

export function MathGraph({
  initialExpressions = SINGLE_PRESET.exprs,
  xMin: initialXMin = SINGLE_PRESET.domain[0],
  xMax: initialXMax = SINGLE_PRESET.domain[1],
  resolution = 420,
  showGrid = true,
  showLabels = true,
  animated = true,
  caption = "",
  compact = false,
  className,
}: MathGraphProps) {
  const [expressions, setExpressions] = useState<string[]>(
    initialExpressions.slice(0, 4),
  );
  const [range, setRange] = useState<[number, number]>([
    initialXMin,
    initialXMax,
  ]);
  const [hoverX, setHoverX] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef<{ clientX: number; range: [number, number] } | null>(
    null,
  );
  const svgRef = useRef<SVGSVGElement>(null);

  const W = 720;
  const H = compact ? 230 : 320;
  const [xMin, xMax] = range;
  const xSpan = xMax - xMin;
  // Keep vertical window framed nicely around [0, 1] interference intensity while scaling smoothly when zoomed
  const yMin = -0.25;
  const yMax = 1.25;

  const toScreenX = (x: number) => ((x - xMin) / (xMax - xMin)) * W;
  const toScreenY = (y: number) => H - ((y - yMin) / (yMax - yMin)) * H;

  const compiled = useMemo(
    () =>
      expressions.map((expr) => ({
        expr,
        fn: compileExpression(expr),
      })),
    [expressions],
  );

  const paths = useMemo(() => {
    return compiled.map(({ fn }) => {
      if (!fn) return "";
      let d = "";
      let penDown = false;
      for (let i = 0; i <= resolution; i++) {
        const t = i / resolution;
        const x = xMin + t * (xMax - xMin);
        let y: number;
        try {
          y = fn(x);
        } catch {
          penDown = false;
          continue;
        }
        if (!Number.isFinite(y) || Math.abs(y) > 20) {
          penDown = false;
          continue;
        }
        const sx = toScreenX(x);
        const sy = toScreenY(y);
        d += `${penDown ? "L" : "M"}${sx.toFixed(1)} ${sy.toFixed(1)} `;
        penDown = true;
      }
      return d.trim();
    });
  }, [compiled, xMin, xMax, resolution]);

  const xTicks = useMemo(() => {
    const raw = xSpan / 8;
    const pow = Math.pow(10, Math.floor(Math.log10(raw)));
    const norm = raw / pow;
    const step = norm < 1.5 ? pow : norm < 3.5 ? 2 * pow : norm < 7.5 ? 5 * pow : 10 * pow;
    const ticks: number[] = [];
    const start = Math.ceil(xMin / step) * step;
    for (let x = start; x <= xMax; x += step) {
      if (Math.abs(x) < step * 0.01) continue;
      ticks.push(Number(x.toFixed(4)));
    }
    return ticks;
  }, [xMin, xMax, xSpan]);

  const yTicks = [0, 0.25, 0.5, 0.75, 1.0];

  const handleWheel = (e: React.WheelEvent<SVGSVGElement>) => {
    e.preventDefault();
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const u = (e.clientX - rect.left) / rect.width;
    const pivotX = xMin + u * xSpan;
    const zoom = e.deltaY > 0 ? 1.12 : 0.89;
    const nextSpan = Math.max(1, Math.min(60, xSpan * zoom));
    const nextMin = pivotX - u * nextSpan;
    setRange([nextMin, nextMin + nextSpan]);
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStart.current = { clientX: e.clientX, range };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const u = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setHoverX(xMin + u * xSpan);

    if (dragging && dragStart.current) {
      const dxPx = e.clientX - dragStart.current.clientX;
      const [sMin, sMax] = dragStart.current.range;
      const dxWorld = (dxPx / rect.width) * (sMax - sMin);
      setRange([sMin - dxWorld, sMax - dxWorld]);
    }
  };

  const handlePointerUp = () => {
    setDragging(false);
    dragStart.current = null;
  };

  const resetView = () => {
    setExpressions(initialExpressions.slice(0, 4));
    setRange([initialXMin, initialXMax]);
  };

  const updateExpr = (idx: number, val: string) => {
    setExpressions((prev) => prev.map((e, i) => (i === idx ? val : e)));
  };

  const hoverValues =
    hoverX !== null
      ? compiled.map(({ fn }, idx) => {
          let y = NaN;
          try {
            if (fn) y = fn(hoverX);
          } catch {
            y = NaN;
          }
          return {
            idx,
            y,
            style: CURVE_STYLES[idx % CURVE_STYLES.length],
            valid: Number.isFinite(y),
          };
        })
      : [];

  return (
    <div className={cn("overflow-hidden rounded-2xl bg-[#101012] text-white", className)}>
      {/* Compact single-preset header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2">
        {caption ? (
          <span className="font-mono text-[11px] text-neutral-300">{caption}</span>
        ) : (
          <span />
        )}
        <button
          type="button"
          onClick={resetView}
          className="inline-flex items-center gap-1 rounded-lg bg-white/[0.06] px-2.5 py-1 font-mono text-[10px] text-neutral-300 transition-colors hover:bg-white hover:text-black"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>

      {/* Expression inputs */}
      <div className="grid grid-cols-1 gap-1.5 px-4 pb-2 sm:grid-cols-2">
        {expressions.map((expr, idx) => {
          const ok = Boolean(compiled[idx]?.fn);
          const st = CURVE_STYLES[idx % CURVE_STYLES.length];
          return (
            <div
              key={idx}
              className="flex items-center gap-2 rounded-lg bg-black/45 px-2.5 py-1.5"
            >
              <span
                className="h-0.5 w-3.5 shrink-0"
                style={{ backgroundColor: st.stroke }}
              />
              <span className="font-mono text-[10px] text-neutral-500">
                I{idx + 1}(φ)=
              </span>
              <input
                type="text"
                value={expr}
                onChange={(e) => updateExpr(idx, e.target.value)}
                spellCheck={false}
                aria-label={`Interference expression ${idx + 1}`}
                className={cn(
                  "min-w-0 flex-1 bg-transparent font-mono text-[11px] text-white outline-none",
                  !ok && "line-through opacity-50",
                )}
              />
            </div>
          );
        })}
      </div>

      {/* SVG Plot Stage */}
      <div className="relative select-none bg-[#0a0a0c]" data-cursor="Convergō">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={() => {
            setHoverX(null);
            setDragging(false);
          }}
          className={cn("block w-full touch-none", compact ? "h-[132px]" : "h-[260px]")}
        >
          {showGrid && (
            <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
              {xTicks.map((x) => {
                const sx = toScreenX(x);
                return <line key={`gx-${x}`} x1={sx} y1={0} x2={sx} y2={H} />;
              })}
              {yTicks.map((y) => {
                const sy = toScreenY(y);
                return <line key={`gy-${y}`} x1={0} y1={sy} x2={W} y2={sy} />;
              })}
            </g>
          )}

          <g stroke="rgba(255,255,255,0.18)" strokeWidth="1">
            {xMin <= 0 && xMax >= 0 && (
              <line x1={toScreenX(0)} y1={0} x2={toScreenX(0)} y2={H} />
            )}
            <line x1={0} y1={toScreenY(0)} x2={W} y2={toScreenY(0)} />
          </g>

          {showLabels && (
            <g fill="#71717A" fontFamily="JetBrains Mono, monospace" fontSize="10">
              {xTicks.map((x) => {
                const sx = toScreenX(x);
                const yAxis = Math.max(14, Math.min(H - 8, toScreenY(0) + 14));
                return (
                  <text key={`tx-${x}`} x={sx + 3} y={yAxis}>
                    {Math.abs(x) < 10 ? Number(x.toFixed(1)) : Math.round(x)}
                  </text>
                );
              })}
              {yTicks.map((y) => {
                const sy = toScreenY(y);
                const xAxis = Math.max(6, Math.min(W - 32, toScreenX(0) + 5));
                return (
                  <text key={`ty-${y}`} x={xAxis} y={sy - 4}>
                    {y}
                  </text>
                );
              })}
            </g>
          )}

          {paths.map((d, idx) => {
            if (!d) return null;
            const st = CURVE_STYLES[idx % CURVE_STYLES.length];
            return (
              <motion.path
                key={`${idx}-${expressions[idx]}`}
                d={d}
                fill="none"
                stroke={st.stroke}
                strokeWidth={st.width}
                strokeDasharray={st.dash}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={animated ? { pathLength: 0, opacity: 0.3 } : false}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              />
            );
          })}

          {hoverX !== null && (
            <g pointerEvents="none">
              <line
                x1={toScreenX(hoverX)}
                y1={0}
                x2={toScreenX(hoverX)}
                y2={H}
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              {hoverValues.map(
                (v) =>
                  v.valid &&
                  toScreenY(v.y) >= -10 &&
                  toScreenY(v.y) <= H + 10 && (
                    <circle
                      key={`dot-${v.idx}`}
                      cx={toScreenX(hoverX)}
                      cy={toScreenY(v.y)}
                      r="4"
                      fill="#070708"
                      stroke={v.style.stroke}
                      strokeWidth="2"
                    />
                  ),
              )}
            </g>
          )}
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-1.5 font-mono text-[11px] text-neutral-400">
          <div className="flex flex-wrap items-center gap-3">
            <span>
              φ:{" "}
              <strong className="text-white">
                {hoverX !== null ? hoverX.toFixed(2) : "—"}
              </strong>
            </span>
            {hoverValues.map((v) => (
              <span key={v.idx} className="inline-flex items-center gap-1">
                <span
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: v.style.stroke }}
                />
                I{v.idx + 1}:{" "}
                <strong className="text-white">
                  {v.valid ? v.y.toFixed(3) : "—"}
                </strong>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
