import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface Sample {
  u: number;
  v: number;
  nu: number;
  nv: number;
}

interface PlateCfg {
  id: string;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  r: number;
  b: number;
  h: number;
  z0: number;
  dots: number;
}

const PLATES: PlateCfg[] = [
  { id: "01 · base-z", x0: 54, y0: 58, x1: 112, y1: 92, r: 10, b: 1.8, h: 6, z0: 3, dots: 1 },
  { id: "02 · loop-f", x0: 4, y0: 40, x1: 48, y1: 84, r: 16, b: 1.8, h: 6, z0: 12, dots: 2 },
  { id: "03 · stem", x0: 32, y0: 14, x1: 64, y1: 54, r: 6, b: 1.5, h: 6.5, z0: 22, dots: 3 },
  { id: "04 · datum", x0: 14, y0: 32, x1: 98, y1: 50, r: 5.5, b: 1.4, h: 5.5, z0: 33, dots: 4 },
  { id: "05 · crown", x0: 22, y0: 6, x1: 108, y1: 24, r: 5.5, b: 1.4, h: 5.5, z0: 44, dots: 5 },
];
const REST_HI = 3;
const STAG = 42;
const TOUR_STOPS: ([number, number] | null)[] = [
  [148, 182],
  [202, 146],
  [238, 114],
  null,
];

const r2 = (n: number) => Math.round(n * 100) / 100;
const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const sampleX = (t: number) => ((1 - 3 * x2 + 3 * x1) * t + (3 * x2 - 6 * x1)) * t * t + 3 * x1 * t;
  const sampleY = (t: number) => ((1 - 3 * y2 + 3 * y1) * t + (3 * y2 - 6 * y1)) * t * t + 3 * y1 * t;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0, hi = 1, t = x;
    for (let i = 0; i < 10; i++) {
      t = (lo + hi) / 2;
      if (sampleX(t) < x) lo = t;
      else hi = t;
    }
    return sampleY(t);
  };
}
const EASE_LIFT = cubicBezier(0.32, 0.72, 0, 1);

function rrect(u0: number, v0: number, u1: number, v1: number, radius: number, steps = 4): Sample[] {
  const r = Math.min(radius, (u1 - u0) / 2, (v1 - v0) / 2);
  const corners = [
    [u1 - r, v0 + r, -Math.PI / 2, 0],
    [u1 - r, v1 - r, 0, Math.PI / 2],
    [u0 + r, v1 - r, Math.PI / 2, Math.PI],
    [u0 + r, v0 + r, Math.PI, Math.PI * 1.5],
  ];
  const out: Sample[] = [];
  for (const [cx, cy, a0, a1] of corners) {
    for (let i = 0; i <= steps; i++) {
      const a = a0 + ((a1 - a0) * i) / steps;
      out.push({ u: cx + Math.cos(a) * r, v: cy + Math.sin(a) * r, nu: Math.cos(a), nv: Math.sin(a) });
    }
  }
  return out;
}

function hull(pts: [number, number][]): [number, number][] {
  const s = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: [number, number], a: [number, number], b: [number, number]) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower: [number, number][] = [];
  for (const p of s) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper: [number, number][] = [];
  for (let i = s.length - 1; i >= 0; i--) {
    const p = s[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  upper.pop();
  lower.pop();
  return lower.concat(upper);
}

const poly = (pts: [number, number][]) =>
  pts.length ? "M" + pts.map((p) => r2(p[0]) + "," + r2(p[1])).join("L") + "Z" : "";
const openPath = (pts: [number, number][]) =>
  pts.length ? "M" + pts.map((p) => r2(p[0]) + "," + r2(p[1])).join("L") : "";
const seg = (a: [number, number], b: [number, number]) =>
  `M${r2(a[0])},${r2(a[1])}L${r2(b[0])},${r2(b[1])}`;

function runFront(ring: Sample[], front: (s: Sample) => boolean): Sample[] {
  const n = ring.length;
  let start = -1;
  for (let i = 0; i < n; i++) {
    if (front(ring[i]) && !front(ring[(i - 1 + n) % n])) {
      start = i;
      break;
    }
  }
  if (start < 0) return ring.filter(front);
  const out: Sample[] = [];
  for (let k = 0; k < n; k++) {
    const q = ring[(start + k) % n];
    if (!front(q)) break;
    out.push(q);
  }
  return out;
}

export interface FZMonolithFigureProps {
  className?: string;
  initialPlay?: boolean;
  onRead?: (text: string) => void;
}

export function FZMonolithFigure({
  className,
  initialPlay = true,
  onRead,
}: FZMonolithFigureProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const onReadRef = useRef(onRead);
  onReadRef.current = onRead;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const az = (45 * Math.PI) / 180;
    const ca = Math.cos(az), sa = Math.sin(az);
    const k = 0.5, S = 1.48;
    const rawP = (x: number, y: number, z: number): [number, number] => [
      (x * ca - y * sa) * S,
      ((x * sa + y * ca) * k - z * Math.sqrt(1 - k * k)) * S,
    ];
    const boundsPts: [number, number, number][] = [
      [-10, -10, -8],
      [124, 104, -8],
      [124, -10, -8],
      [-10, 104, -8],
      [10, 10, 108],
      [112, 92, 108],
    ];
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const pt of boundsPts) {
      const [sx, sy] = rawP(pt[0], pt[1], pt[2]);
      if (sx < minX) minX = sx;
      if (sx > maxX) maxX = sx;
      if (sy < minY) minY = sy;
      if (sy > maxY) maxY = sy;
    }
    const ox = 200 - (minX + maxX) / 2;
    const oy = 170 - (minY + maxY) / 2;
    const P = (x: number, y: number, z: number): [number, number] => {
      const [sx, sy] = rawP(x, y, z);
      return [sx + ox, sy + oy];
    };
    const unproj = (sx: number, sy: number, z: number): [number, number] => {
      const u = (sx - ox) / S;
      const v = ((sy - oy) / S + z * Math.sqrt(1 - k * k)) / k;
      return [u * ca + v * sa, -u * sa + v * ca];
    };
    const front = (s: Sample) => s.nu * sa + s.nv * ca > 0;
    const ringAt = (ring: Sample[], z: number) => ring.map((q) => P(q.u, q.v, z));
    const prism = (ring: Sample[], inner: Sample[], z0: number, z1: number) => ({
      sil: poly(hull(ringAt(ring, z0).concat(ringAt(ring, z1)))),
      crease: openPath(ringAt(runFront(inner, front), z1)),
    });

    const NS = "http://www.w3.org/2000/svg";
    const mk = (tag: string, attrs: Record<string, string | number>, parent: Element) => {
      const el = document.createElementNS(NS, tag);
      for (const [kA, vA] of Object.entries(attrs)) el.setAttribute(kA, String(vA));
      parent.appendChild(el);
      return el;
    };

    svg.replaceChildren();
    const g = mk("g", {}, svg);

    const pr = rrect(-10, -10, 124, 104, 9, 5);
    const pi = rrect(-7.8, -7.8, 121.8, 101.8, 6.8, 5);
    const plinth = prism(pr, pi, -7, 0);
    const pg = mk("g", {}, g);
    mk("path", { d: plinth.sil, class: "hl-sil" }, pg);
    mk("path", { d: plinth.crease, class: "hl-nf hl-lo" }, pg);

    const piv = [[50, 46], [42, 46], [58, 46], [50, 38], [50, 54]];
    piv.forEach(([px, py], idx) => {
      const [sx, sy] = P(px, py, 0.2);
      mk("ellipse", {
        cx: r2(sx),
        cy: r2(sy),
        rx: idx === 0 ? 1.8 : 1.1,
        ry: idx === 0 ? 0.9 : 0.55,
        class: idx === 0 ? "hl-dot-m" : "hl-dot-off",
      }, g);
    });

    const items = PLATES.map((cfg, idx) => {
      const ring = rrect(cfg.x0, cfg.y0, cfg.x1, cfg.y1, cfg.r, 5);
      const inner = rrect(cfg.x0 + cfg.b, cfg.y0 + cfg.b, cfg.x1 - cfg.b, cfg.y1 - cfg.b, Math.max(0.5, cfg.r - cfg.b), 5);
      let eL = ring[0], eR = ring[0];
      let minSx = Infinity, maxSx = -Infinity;
      for (const q of ring) {
        const [sx] = P(q.u, q.v, 0);
        if (sx < minSx) { minSx = sx; eL = q; }
        if (sx > maxSx) { maxSx = sx; eR = q; }
      }
      const guide = mk("path", { class: "hl-dash" }, g);
      const grp = mk("g", {}, g);
      const sil = mk("path", { class: "hl-sil" }, grp);
      const cr = mk("path", { class: "hl-nf hl-lo" }, grp);
      const marks: Element[] = [];
      for (let m = 0; m < cfg.dots; m++) {
        marks.push(mk("ellipse", { rx: 1.35, ry: 0.68, class: idx === REST_HI ? "hl-dot" : "hl-dot-off" }, grp));
      }
      return {
        cfg,
        idx,
        ring,
        inner,
        eL,
        eR,
        guide,
        sil,
        cr,
        marks,
        cx: (cfg.x0 + cfg.x1) / 2,
        cy: (cfg.y0 + cfg.y1) / 2,
        tw: { from: 0, to: 0, t0: 0, delay: 0, dur: 700 },
      };
    });

    const tval = (tw: { from: number; to: number; t0: number; delay: number; dur: number }, now: number) => {
      if (now <= tw.t0 + tw.delay) return tw.from;
      const p = clamp((now - tw.t0 - tw.delay) / tw.dur, 0, 1);
      return tw.from + (tw.to - tw.from) * EASE_LIFT(p);
    };
    const tset = (tw: { from: number; to: number; t0: number; delay: number; dur: number }, to: number, now: number, delay: number) => {
      if (tw.to === to) return;
      tw.from = tval(tw, now);
      tw.to = to;
      tw.t0 = now;
      tw.delay = delay;
    };

    const spread = { x: 0, v: 0, t: 0 };
    let act = -1;
    let pointerInside = false;
    let raf = 0;
    let lastT = performance.now();

    const applyHighlight = () => {
      const lit = act >= 0 ? act : REST_HI;
      items.forEach((it, i) => {
        const on = i === lit;
        it.sil.setAttribute("class", on ? "hl-sil hl-hi" : "hl-sil");
        it.marks.forEach((m) => m.setAttribute("class", on ? "hl-dot" : "hl-dot-off"));
      });
    };
    applyHighlight();

    const hit = (sx: number, sy: number) => {
      let best = -1, bestD = Infinity;
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i], c = it.cfg;
        const w = unproj(sx, sy, c.z0 + c.h);
        if (w[0] >= c.x0 - 4 && w[0] <= c.x1 + 4 && w[1] >= c.y0 - 4 && w[1] <= c.y1 + 4) {
          const dist = Math.hypot(w[0] - it.cx, w[1] - it.cy);
          if (dist < bestD) { bestD = dist; best = i; }
        }
      }
      return best;
    };

    const clear = 22;

    const setActive = (a: number) => {
      if (a === act) return;
      const now = performance.now();
      const from = a >= 0 ? a : Math.max(0, act);
      act = a;
      items.forEach((it, i) => {
        const delay = Math.abs(i - from) * STAG;
        const target =
          a < 0
            ? 0
            : i === a
              ? clear * 0.55
              : i > a
                ? clear * 0.35
                : -Math.min(2, it.cfg.z0 * 0.25);
        tset(it.tw, target, now, delay);
      });
      applyHighlight();
      onReadRef.current?.(a < 0 ? "rest" : items[a].cfg.id);
    };

    const feedPoint = (pt: [number, number] | null) => {
      if (!pt) {
        spread.t = 0;
        setActive(-1);
        return;
      }
      const u = clamp((pt[0] - 80) / 240, 0, 1);
      spread.t = u * clear * 0.9;
      setActive(hit(pt[0], pt[1]));
    };

    let tourIdx = 0;
    const stepTour = () => {
      if (!initialPlay || pointerInside) return;
      feedPoint(TOUR_STOPS[tourIdx]);
      tourIdx = (tourIdx + 1) % TOUR_STOPS.length;
    };
    const tourInterval = window.setInterval(stepTour, 2100);
    const tourTimer = window.setTimeout(stepTour, 600);

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;

      const force = 100 * (spread.t - spread.x) - 18 * spread.v;
      spread.v += force * dt;
      spread.x += spread.v * dt;

      for (const it of items) {
        const zBase = it.cfg.z0 + it.idx * spread.x * 0.28 + tval(it.tw, now);
        const zTop = zBase + it.cfg.h;
        const p = prism(it.ring, it.inner, zBase, zTop);
        it.sil.setAttribute("d", p.sil);
        it.cr.setAttribute("d", p.crease);
        it.guide.setAttribute(
          "d",
          seg(P(it.eL.u, it.eL.v, 0), P(it.eL.u, it.eL.v, zBase)) +
            seg(P(it.eR.u, it.eR.v, 0), P(it.eR.u, it.eR.v, zBase))
        );
        const span = (it.cfg.dots - 1) * 3.6;
        it.marks.forEach((m, idxM) => {
          const [mx, my] = P(it.cx - span / 2 + idxM * 3.6, it.cy, zTop + 0.1);
          m.setAttribute("cx", String(r2(mx)));
          m.setAttribute("cy", String(r2(my)));
        });
      }
      raf = requestAnimationFrame(drawFrame);
    };
    raf = requestAnimationFrame(drawFrame);

    const onMove = (e: PointerEvent) => {
      pointerInside = true;
      const rect = svg.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * 400;
      const sy = ((e.clientY - rect.top) / rect.height) * 320;
      feedPoint([sx, sy]);
    };
    const onLeave = () => {
      pointerInside = false;
      feedPoint(null);
    };

    svg.addEventListener("pointermove", onMove);
    svg.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(tourInterval);
      window.clearTimeout(tourTimer);
      svg.removeEventListener("pointermove", onMove);
      svg.removeEventListener("pointerleave", onLeave);
    };
  }, [initialPlay]);

  return (
    <div className={cn("relative aspect-[5/4] w-full", className)}>
      <style>{`
        .hl-fz-svg path { fill: #101012; stroke: #5a5a62; stroke-width: 0.95; vector-effect: non-scaling-stroke; stroke-linejoin: round; stroke-linecap: round; transition: stroke 240ms ease; }
        .hl-fz-svg .hl-sil { stroke: #a1a1aa; }
        .hl-fz-svg .hl-hi { stroke: #ffffff; stroke-width: 1.35; }
        .hl-fz-svg .hl-lo { stroke: #27272a; }
        .hl-fz-svg .hl-nf { fill: none; }
        .hl-fz-svg .hl-dash { fill: none; stroke: #27272a; stroke-dasharray: 2.5 3.5; }
        .hl-fz-svg .hl-dot { fill: #ffffff; stroke: none; }
        .hl-fz-svg .hl-dot-m { fill: #a1a1aa; stroke: none; }
        .hl-fz-svg .hl-dot-off { fill: #27272a; stroke: none; }
      `}</style>
      <svg
        ref={svgRef}
        viewBox="0 0 400 320"
        role="img"
        aria-label="FZ Monogram isometric line sketch"
        className="hl-fz-svg block h-full w-full"
      />
    </div>
  );
}
