import React, { useMemo } from "react";
import { cn } from "@/lib/utils";

export interface TopographicFieldProps {
  variant?: "light" | "dark";
  seed?: number;
  density?: number;
  className?: string;
}

function makeRng(seed: number) {
  let a = (Math.floor(seed) || 1) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function TopographicField({
  variant = "light",
  seed = 7,
  density = 8,
  className,
}: TopographicFieldProps) {
  const paths = useMemo(() => {
    const rng = makeRng(seed * 97 + 13);
    const W = 1200;
    const H = 800;

    const peaks = [
      {
        cx: (0.16 + rng() * 0.16) * W,
        cy: (0.22 + rng() * 0.22) * H,
        rx: (0.28 + rng() * 0.1) * W,
        ry: (0.22 + rng() * 0.1) * W,
        rings: density,
        rot: (rng() - 0.5) * 0.9,
        h: [2, 3, 5] as const,
        p: [rng() * 6.28, rng() * 6.28, rng() * 6.28] as const,
      },
      {
        cx: (0.72 + rng() * 0.16) * W,
        cy: (0.62 + rng() * 0.2) * H,
        rx: (0.32 + rng() * 0.12) * W,
        ry: (0.24 + rng() * 0.1) * W,
        rings: density + 1,
        rot: (rng() - 0.5) * 0.9,
        h: [2, 4, 5] as const,
        p: [rng() * 6.28, rng() * 6.28, rng() * 6.28] as const,
      },
      {
        cx: (0.48 + (rng() - 0.5) * 0.2) * W,
        cy: (0.12 + rng() * 0.18) * H,
        rx: (0.22 + rng() * 0.08) * W,
        ry: (0.16 + rng() * 0.08) * W,
        rings: Math.max(4, density - 2),
        rot: (rng() - 0.5) * 1.1,
        h: [3, 4, 6] as const,
        p: [rng() * 6.28, rng() * 6.28, rng() * 6.28] as const,
      },
    ];

    const out: { d: string; isIndex: boolean }[] = [];
    const steps = 64;

    for (const pk of peaks) {
      const cosR = Math.cos(pk.rot);
      const sinR = Math.sin(pk.rot);

      for (let rIdx = 1; rIdx <= pk.rings; rIdx++) {
        const frac = rIdx / pk.rings;
        const baseRx = pk.rx * frac;
        const baseRy = pk.ry * frac;
        const pts: string[] = [];

        for (let s = 0; s < steps; s++) {
          const a = (s / steps) * Math.PI * 2;
          const wobble =
            1 +
            0.13 * Math.sin(pk.h[0] * a + pk.p[0] + frac * 1.4) +
            0.08 * Math.cos(pk.h[1] * a + pk.p[1] - frac * 1.1) +
            0.045 * Math.sin(pk.h[2] * a + pk.p[2] + frac * 2.1);

          const lx = Math.cos(a) * baseRx * wobble;
          const ly = Math.sin(a) * baseRy * wobble;
          const x = Math.round((pk.cx + lx * cosR - ly * sinR) * 10) / 10;
          const y = Math.round((pk.cy + lx * sinR + ly * cosR) * 10) / 10;
          pts.push(`${s === 0 ? "M" : "L"}${x},${y}`);
        }

        out.push({ d: `${pts.join("")}Z`, isIndex: rIdx % 4 === 0 });
      }
    }

    return out;
  }, [seed, density]);

  const strokeBase =
    variant === "light" ? "rgba(10, 10, 11, 0.085)" : "rgba(255, 255, 255, 0.065)";
  const strokeIndex =
    variant === "light" ? "rgba(10, 10, 11, 0.145)" : "rgba(255, 255, 255, 0.11)";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
      style={{
        maskImage: "radial-gradient(ellipse 84% 80% at 50% 50%, #000 35%, transparent 100%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 84% 80% at 50% 50%, #000 35%, transparent 100%)",
      }}
    >
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        fill="none"
      >
        {paths.map((p, i) => (
          <path
            key={i}
            d={p.d}
            stroke={p.isIndex ? strokeIndex : strokeBase}
            strokeWidth={p.isIndex ? 1.15 : 0.75}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </div>
  );
}
