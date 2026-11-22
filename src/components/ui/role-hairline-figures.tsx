import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface Sample {
  u: number;
  v: number;
  nu: number;
  nv: number;
}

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

function circ(R: number, n = 24): Sample[] {
  const out: Sample[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const c = Math.cos(a), s = Math.sin(a);
    out.push({ u: c * R, v: s * R, nu: c, nv: s });
  }
  return out;
}

const shiftRing = (ring: Sample[], dx: number, dy: number): Sample[] =>
  ring.map((q) => ({ ...q, u: q.u + dx, v: q.v + dy }));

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

function makeCamera(S: number, boundsPts: [number, number, number][], cx: number, cy: number) {
  const az = (45 * Math.PI) / 180;
  const ca = Math.cos(az), sa = Math.sin(az);
  const k = 0.5;
  const rawP = (x: number, y: number, z: number): [number, number] => [
    (x * ca - y * sa) * S,
    ((x * sa + y * ca) * k - z * Math.sqrt(1 - k * k)) * S,
  ];
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const pt of boundsPts) {
    const [sx, sy] = rawP(pt[0], pt[1], pt[2]);
    if (sx < minX) minX = sx;
    if (sx > maxX) maxX = sx;
    if (sy < minY) minY = sy;
    if (sy > maxY) maxY = sy;
  }
  const ox = cx - (minX + maxX) / 2;
  const oy = cy - (minY + maxY) / 2;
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
  const extremes = (ring: Sample[]): [Sample, Sample] => {
    let eL = ring[0], eR = ring[0];
    let minSx = Infinity, maxSx = -Infinity;
    for (const q of ring) {
      const [sx] = P(q.u, q.v, 0);
      if (sx < minSx) { minSx = sx; eL = q; }
      if (sx > maxSx) { maxSx = sx; eR = q; }
    }
    return [eL, eR];
  };
  return { P, unproj, front, prism, extremes };
}

const HAIRLINE_STYLE = `
  .hl-custom-svg path { fill: #101012; stroke: #5a5a62; stroke-width: 0.95; vector-effect: non-scaling-stroke; stroke-linejoin: round; stroke-linecap: round; transition: stroke 240ms ease; }
  .hl-custom-svg .hl-sil { stroke: #a1a1aa; }
  .hl-custom-svg .hl-hi { stroke: #ffffff; stroke-width: 1.35; }
  .hl-custom-svg .hl-lo { stroke: #27272a; }
  .hl-custom-svg .hl-nf { fill: none; }
  .hl-custom-svg .hl-dash { fill: none; stroke: #27272a; stroke-dasharray: 2.5 3.5; }
  .hl-custom-svg .hl-dot { fill: #ffffff; stroke: none; }
  .hl-custom-svg .hl-dot-m { fill: #a1a1aa; stroke: none; }
  .hl-custom-svg .hl-dot-off { fill: #27272a; stroke: none; }
  .hl-custom-svg-light path { fill: #f5f5f3; stroke: #71717a; stroke-width: 0.95; vector-effect: non-scaling-stroke; stroke-linejoin: round; stroke-linecap: round; transition: stroke 240ms ease; }
  .hl-custom-svg-light .hl-sil { stroke: #3f3f46; }
  .hl-custom-svg-light .hl-hi { stroke: #0a0a0b; stroke-width: 1.4; }
  .hl-custom-svg-light .hl-lo { stroke: #d4d4d8; }
  .hl-custom-svg-light .hl-nf { fill: none; }
  .hl-custom-svg-light .hl-dash { fill: none; stroke: #a1a1aa; stroke-dasharray: 2.5 3.5; }
  .hl-custom-svg-light .hl-dot { fill: #0a0a0b; stroke: none; }
  .hl-custom-svg-light .hl-dot-m { fill: #52525b; stroke: none; }
  .hl-custom-svg-light .hl-dot-off { fill: #d4d4d8; stroke: none; }
`;

export interface RoleHairlineFigureProps {
  className?: string;
  initialPlay?: boolean;
  theme?: "dark" | "light";
  onRead?: (text: string) => void;
}

/**
 * M — Mechanical Engineer: Machined Sliding Vernier Caliper (matches caliper.js)
 */
export function CaliperFigure({
  className,
  initialPlay = true,
  onRead,
}: RoleHairlineFigureProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const onReadRef = useRef(onRead);
  onReadRef.current = onRead;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const MIN_POS = 40, REST_POS = 54, BEAM_X0 = 14, BEAM_X1 = 124;
    const BEAM_Z0 = 4, BEAM_Z1 = 13, JAW_Y0 = 6, JAW_Y1 = 68;
    const PUCK_CX = 28, PUCK_CY = 46, PUCK_R = 9.5;
    const N_PINS = 9, PIN_X0 = 36, PIN_STEP = 9.5;
    const TRAVEL = 48;
    const TOUR: ([number, number] | null)[] = [[199, 140], [232, 156], [265, 173], null];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const { P, unproj, prism, extremes } = makeCamera(
      1.56,
      [[-10, -8, -7], [134, 78, -7], [134, -8, -7], [-10, 78, -7], [-10, -8, 28], [134, 78, 28]],
      200,
      166,
    );

    const NS = "http://www.w3.org/2000/svg";
    const mk = (tag: string, attrs: Record<string, string | number>, parent: Element) => {
      const el = document.createElementNS(NS, tag);
      for (const [kA, vA] of Object.entries(attrs)) el.setAttribute(kA, String(vA));
      parent.appendChild(el);
      return el;
    };
    const mkSolid = (parent: Element) => {
      const grp = mk("g", {}, parent);
      const sil = mk("path", { class: "hl-sil" }, grp);
      const cr = mk("path", { class: "hl-nf hl-lo" }, grp);
      return { grp, sil, cr };
    };
    const putSolid = (s: { sil: Element; cr: Element }, p: { sil: string; crease: string }) => {
      s.sil.setAttribute("d", p.sil);
      s.cr.setAttribute("d", p.crease);
    };

    svg.replaceChildren();
    const g = mk("g", {}, svg);

    // Inspection plinth
    putSolid(mkSolid(g), prism(rrect(-10, -8, 134, 78, 9, 5), rrect(-7.8, -5.8, 131.8, 75.8, 6.8, 5), -6, 0));

    // Graduated beam rail
    putSolid(mkSolid(g), prism(rrect(BEAM_X0, 8, BEAM_X1, 20, 2.4, 4), rrect(BEAM_X0 + 1, 9, BEAM_X1 - 1, 19, 1.4, 4), BEAM_Z0, BEAM_Z1));

    // Datum pins on beam
    const pinG = mk("g", {}, g);
    const pins: { x: number; el: Element }[] = [];
    for (let i = 0; i < N_PINS; i++) {
      const px = PIN_X0 + i * PIN_STEP;
      const [sx, sy] = P(px, 14, BEAM_Z1 + 0.15);
      const d = mk("ellipse", { cx: r2(sx), cy: r2(sy), rx: 1.5, ry: 0.75, class: "hl-dot-off" }, pinG);
      pins.push({ x: px, el: d });
    }

    // Fixed jaw + stepped tip
    putSolid(mkSolid(g), prism(rrect(0, JAW_Y0, 16, JAW_Y1, 3.6, 4), rrect(1.4, JAW_Y0 + 1.4, 14.6, JAW_Y1 - 1.4, 2.2, 4), 4, 18));
    putSolid(mkSolid(g), prism(rrect(2, 52, 16, JAW_Y1, 2.4, 4), rrect(3, 53, 15, JAW_Y1 - 1, 1.4, 4), 18, 22));

    // Cylindrical gauge puck
    const puck = mkSolid(g);
    putSolid(puck, prism(shiftRing(circ(PUCK_R, 28), PUCK_CX, PUCK_CY), shiftRing(circ(PUCK_R - 1.6, 28), PUCK_CX, PUCK_CY), 0, 15));
    const [pkx, pky] = P(PUCK_CX, PUCK_CY, 15.1);
    const puckDot = mk("ellipse", { cx: r2(pkx), cy: r2(pky), rx: 1.9, ry: 0.95, class: "hl-dot" }, puck.grp);

    // Movable jaw guides + sliding carriage solids
    const jawGuide = mk("path", { class: "hl-dash" }, g);
    const movJaw = mkSolid(g);
    const saddle = mkSolid(g);
    const roller = mkSolid(g);
    const saddleDot = mk("ellipse", { rx: 1.7, ry: 0.85, class: "hl-dot-off" }, saddle.grp);

    const rOut0 = circ(4.4, 18), rIn0 = circ(3.2, 18);
    const pos = { x: REST_POS, v: 0, t: REST_POS };
    let over = false;
    let activePin = -1;
    let pointerInside = false;
    let drawnKey = NaN;
    let raf = 0;
    let lastT = performance.now();

    const applyHighlight = () => {
      puck.sil.setAttribute("class", !over ? "hl-sil hl-hi" : "hl-sil");
      puckDot.setAttribute("class", !over ? "hl-dot" : "hl-dot-off");
      movJaw.sil.setAttribute("class", over ? "hl-sil hl-hi" : "hl-sil");
      saddle.sil.setAttribute("class", over ? "hl-sil hl-hi" : "hl-sil");
      saddleDot.setAttribute("class", over ? "hl-dot" : "hl-dot-off");
      pins.forEach((p, i) => p.el.setAttribute("class", over && i === activePin ? "hl-dot" : "hl-dot-off"));
    };
    applyHighlight();

    const drawCarriage = (x: number) => {
      const key = Math.round(x * 100);
      if (key === drawnKey) return;
      drawnKey = key;

      const mjR = rrect(x, 20, x + 16, JAW_Y1, 3.4, 4);
      const mjI = rrect(x + 1.3, 21.3, x + 14.7, JAW_Y1 - 1.3, 2.1, 4);
      const [eL, eR] = extremes(mjR);
      jawGuide.setAttribute("d", seg(P(eL.u, eL.v, 0), P(eL.u, eL.v, 4)) + seg(P(eR.u, eR.v, 0), P(eR.u, eR.v, 4)));
      putSolid(movJaw, prism(mjR, mjI, 4, 18));

      putSolid(saddle, prism(rrect(x - 2, 5.5, x + 20, 23.5, 3.2, 4), rrect(x - 0.8, 6.7, x + 18.8, 22.3, 2.0, 4), 12, 22));
      const [sdx, sdy] = P(x + 9, 14.5, 22.15);
      saddleDot.setAttribute("cx", String(r2(sdx)));
      saddleDot.setAttribute("cy", String(r2(sdy)));

      putSolid(roller, prism(shiftRing(rOut0, x + 18, 26), shiftRing(rIn0, x + 18, 26), 11, 17.5));
    };
    drawCarriage(REST_POS);

    const feedPoint = (pt: [number, number] | null) => {
      if (!pt) {
        over = false;
        activePin = -1;
        pos.t = REST_POS;
        if (reduced) { pos.x = pos.t; pos.v = 0; drawCarriage(pos.x); }
        applyHighlight();
        onReadRef.current?.("rest");
        return;
      }
      const w = unproj(pt[0], pt[1], BEAM_Z1);
      const clamped = clamp(w[0] - 8, MIN_POS, Math.min(BEAM_X1 - 24, MIN_POS + TRAVEL));
      over = true;
      pos.t = clamped;
      if (reduced) { pos.x = pos.t; pos.v = 0; drawCarriage(pos.x); }
      let best = 0, bestD = Infinity;
      for (let i = 0; i < N_PINS; i++) {
        const dist = Math.abs(pins[i].x - (clamped + 24));
        if (dist < bestD) { bestD = dist; best = i; }
      }
      activePin = best;
      applyHighlight();
      onReadRef.current?.(`span ${Math.round((clamped - 16) * 0.85)}mm`);
    };

    let tourIdx = 0;
    const stepTour = () => {
      if (!initialPlay || reduced || pointerInside) return;
      feedPoint(TOUR[tourIdx]);
      tourIdx = (tourIdx + 1) % TOUR.length;
    };
    const tourInterval = window.setInterval(stepTour, 2100);
    const tourTimer = window.setTimeout(stepTour, 650);

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      if (!reduced) {
        const force = 100 * (pos.t - pos.x) - 18 * pos.v;
        pos.v += force * dt;
        pos.x += pos.v * dt;
        drawCarriage(pos.x);
      }
      raf = requestAnimationFrame(drawFrame);
    };
    raf = requestAnimationFrame(drawFrame);

    const onMove = (e: PointerEvent) => {
      pointerInside = true;
      const rect = svg.getBoundingClientRect();
      feedPoint([((e.clientX - rect.left) / rect.width) * 400, ((e.clientY - rect.top) / rect.height) * 320]);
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
      <style>{HAIRLINE_STYLE}</style>
      <svg
        ref={svgRef}
        viewBox="0 0 400 320"
        role="img"
        aria-label="Mechanical caliper isometric line sketch"
        className="hl-custom-svg block h-full w-full"
      />
    </div>
  );
}

/**
 * S — Software Engineer: Stepped Compilation Pipeline Rack (matches pipeline.js)
 */
export function PipelineFigure({
  className,
  initialPlay = true,
  onRead,
}: RoleHairlineFigureProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const onReadRef = useRef(onRead);
  onReadRef.current = onRead;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const STAGES = [
      { id: "01 · lex", h: 20, dots: 1 },
      { id: "02 · parse", h: 30, dots: 2 },
      { id: "03 · type", h: 40, dots: 3 },
      { id: "04 · opt", h: 28, dots: 4 },
      { id: "05 · emit", h: 36, dots: 5 },
      { id: "06 · link", h: 22, dots: 6 },
    ];
    const N = STAGES.length, STEP = 20, MOD_W = 14.5, MOD_Y0 = 10, MOD_Y1 = 42;
    const LIFT_MAX = 22, REST_HI = 2, STAG = 44;
    const X0 = -8, X1 = (N - 1) * STEP + MOD_W + 8, Y0 = -10, Y1 = 54;
    const TOUR: ([number, number] | null)[] = [[138, 168], [184, 172], [254, 224], null];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const { P, prism, extremes } = makeCamera(
      1.64,
      [[X0, Y0, -7], [X1, Y1, -7], [X1, Y0, -7], [X0, Y1, -7], [X0, Y0, 44 + LIFT_MAX], [X1, Y1, 44 + LIFT_MAX]],
      200,
      170,
    );

    const NS = "http://www.w3.org/2000/svg";
    const mk = (tag: string, attrs: Record<string, string | number>, parent: Element) => {
      const el = document.createElementNS(NS, tag);
      for (const [kA, vA] of Object.entries(attrs)) el.setAttribute(kA, String(vA));
      parent.appendChild(el);
      return el;
    };
    const mkSolid = (parent: Element) => {
      const grp = mk("g", {}, parent);
      const sil = mk("path", { class: "hl-sil" }, grp);
      const cr = mk("path", { class: "hl-nf hl-lo" }, grp);
      return { grp, sil, cr };
    };
    const putSolid = (s: { sil: Element; cr: Element }, p: { sil: string; crease: string }) => {
      s.sil.setAttribute("d", p.sil);
      s.cr.setAttribute("d", p.crease);
    };

    svg.replaceChildren();
    const g = mk("g", {}, svg);

    // Bus tray base + rear spine rail
    putSolid(mkSolid(g), prism(rrect(X0, Y0, X1, Y1, 8, 5), rrect(X0 + 2, Y0 + 2, X1 - 2, Y1 - 2, 6, 5), -6, 0));
    putSolid(mkSolid(g), prism(rrect(X0 + 4, Y0 + 3, X1 - 4, 4, 3, 4), rrect(X0 + 5.2, Y0 + 4.2, X1 - 5.2, 2.8, 1.8, 4), 0, 10));

    // Six stepped compilation modules
    const mods = STAGES.map((cfg, i) => {
      const x0 = i * STEP, x1 = x0 + MOD_W, cx = (x0 + x1) / 2, cy = (MOD_Y0 + MOD_Y1) / 2;
      const ring = rrect(x0, MOD_Y0, x1, MOD_Y1, 3, 4);
      const inner = rrect(x0 + 1.1, MOD_Y0 + 1.1, x1 - 1.1, MOD_Y1 - 1.1, 1.9, 4);
      const [eL, eR] = extremes(ring);
      const guide = mk("path", { class: "hl-dash" }, g);
      const el = mkSolid(g);
      const marks: Element[] = [];
      for (let k = 0; k < 6; k++) {
        marks.push(
          mk(
            "ellipse",
            { rx: 1.25, ry: 0.62, class: k < cfg.dots ? (i === REST_HI ? "hl-dot" : "hl-dot-m") : "hl-dot-off" },
            el.grp,
          ),
        );
      }
      return {
        cfg, i, cx, cy, ring, inner, eL, eR, guide, el, marks,
        tw: { from: 0, to: 0, t0: 0, delay: 0, dur: 700 },
        drawn: NaN,
      };
    });

    // Front bus channel indicator dots
    const busG = mk("g", {}, g);
    const busDots = mods.map((m, i) => {
      const [bx, by] = P(m.cx, 48, 0.2);
      return mk("ellipse", { cx: r2(bx), cy: r2(by), rx: 1.65, ry: 0.82, class: i === REST_HI ? "hl-dot" : "hl-dot-off" }, busG);
    });

    const tval = (tw: { from: number; to: number; t0: number; delay: number; dur: number }, now: number) => {
      if (reduced) return tw.to;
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

    const restPts = mods.map((m) => P(m.cx, m.cy, m.cfg.h * 0.65));
    const minSx = Math.min(...restPts.map((p) => p[0])) - 26;
    const maxSx = Math.max(...restPts.map((p) => p[0])) + 26;
    const minSy = Math.min(...restPts.map((p) => p[1])) - 46;
    const maxSy = Math.max(...restPts.map((p) => p[1])) + 52;

    const hit = (sx: number, sy: number) => {
      if (sx < minSx || sx > maxSx || sy < minSy || sy > maxSy) return -1;
      let best = 0, bestD = Infinity;
      for (let i = 0; i < N; i++) {
        const dist = Math.abs(sx - restPts[i][0]);
        if (dist < bestD) { bestD = dist; best = i; }
      }
      return best;
    };

    let act = -1;
    let pointerInside = false;
    let raf = 0;

    const applyHighlight = () => {
      const lit = act >= 0 ? act : REST_HI;
      mods.forEach((m, i) => {
        const on = i === lit;
        m.el.sil.setAttribute("class", on ? "hl-sil hl-hi" : "hl-sil");
        m.marks.forEach((d, k) => d.setAttribute("class", k < m.cfg.dots ? (on ? "hl-dot" : "hl-dot-m") : "hl-dot-off"));
        busDots[i].setAttribute("class", on ? "hl-dot" : "hl-dot-off");
      });
    };
    applyHighlight();

    const drawMod = (m: (typeof mods)[number], now: number) => {
      const z0 = Math.max(0, tval(m.tw, now));
      const key = Math.round(z0 * 100);
      if (key === m.drawn) return;
      m.drawn = key;
      const z1 = z0 + m.cfg.h;
      putSolid(m.el, prism(m.ring, m.inner, z0, z1));
      m.guide.setAttribute(
        "d",
        z0 > 0.2
          ? seg(P(m.eL.u, m.eL.v, 0), P(m.eL.u, m.eL.v, z0)) + seg(P(m.eR.u, m.eR.v, 0), P(m.eR.u, m.eR.v, z0))
          : "",
      );
      m.marks.forEach((d, k) => {
        const [mx, my] = P(m.cx + ((k % 2) - 0.5) * 3.8, m.cy + (Math.floor(k / 2) - 1) * 4.4, z1 + 0.15);
        d.setAttribute("cx", String(r2(mx)));
        d.setAttribute("cy", String(r2(my)));
      });
    };

    const setActive = (a: number) => {
      if (a === act) return;
      const now = performance.now();
      const from = a >= 0 ? a : Math.max(0, act);
      act = a;
      mods.forEach((m, i) => {
        const dist = Math.abs(i - from);
        const target = a < 0 ? 0 : i === a ? LIFT_MAX : dist === 1 ? LIFT_MAX * 0.42 : dist === 2 ? LIFT_MAX * 0.16 : 0;
        tset(m.tw, target, now, dist * STAG);
      });
      applyHighlight();
      onReadRef.current?.(a < 0 ? "rest" : mods[a].cfg.id);
    };

    const feedPoint = (pt: [number, number] | null) => {
      if (!pt) { setActive(-1); return; }
      setActive(hit(pt[0], pt[1]));
    };

    let tourIdx = 0;
    const stepTour = () => {
      if (!initialPlay || reduced || pointerInside) return;
      feedPoint(TOUR[tourIdx]);
      tourIdx = (tourIdx + 1) % TOUR.length;
    };
    const tourInterval = window.setInterval(stepTour, 2100);
    const tourTimer = window.setTimeout(stepTour, 650);

    const drawFrame = (now: number) => {
      for (const m of mods) drawMod(m, now);
      raf = requestAnimationFrame(drawFrame);
    };
    raf = requestAnimationFrame(drawFrame);

    const onMove = (e: PointerEvent) => {
      pointerInside = true;
      const rect = svg.getBoundingClientRect();
      feedPoint([((e.clientX - rect.left) / rect.width) * 400, ((e.clientY - rect.top) / rect.height) * 320]);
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
      <style>{HAIRLINE_STYLE}</style>
      <svg
        ref={svgRef}
        viewBox="0 0 400 320"
        role="img"
        aria-label="Software compilation pipeline isometric line sketch"
        className="hl-custom-svg block h-full w-full"
      />
    </div>
  );
}

/**
 * FALSCHEN / RESOR Research Division: Terraced Research Manuscript Folios (matches folio.js)
 */
export function FolioFigure({
  className,
  initialPlay = true,
  theme = "light",
  onRead,
}: RoleHairlineFigureProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const onReadRef = useRef(onRead);
  onReadRef.current = onRead;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const SHEETS = [
      { id: "01 · lit", x0: 10, y0: 8, x1: 86, y1: 66, z0: 4, h: 6, dots: 1 },
      { id: "02 · study", x0: 20, y0: 16, x1: 96, y1: 74, z0: 15, h: 6, dots: 2 },
      { id: "03 · paper", x0: 30, y0: 24, x1: 106, y1: 82, z0: 26, h: 6, dots: 3 },
    ];
    const REST_HI = 1, STAG = 48, LIFT_MAX = 22;
    const TOUR: ([number, number] | null)[] = [[154, 154], [198, 152], [234, 154], null];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const { P, unproj, prism, extremes } = makeCamera(
      1.56,
      [[-6, -6, -7], [122, 98, -7], [122, -6, -7], [-6, 98, -7], [10, 8, 68], [106, 82, 68]],
      200,
      170,
    );

    const NS = "http://www.w3.org/2000/svg";
    const mk = (tag: string, attrs: Record<string, string | number>, parent: Element) => {
      const el = document.createElementNS(NS, tag);
      for (const [kA, vA] of Object.entries(attrs)) el.setAttribute(kA, String(vA));
      parent.appendChild(el);
      return el;
    };
    const mkSolid = (parent: Element) => {
      const grp = mk("g", {}, parent);
      const sil = mk("path", { class: "hl-sil" }, grp);
      const cr = mk("path", { class: "hl-nf hl-lo" }, grp);
      return { grp, sil, cr };
    };
    const putSolid = (s: { sil: Element; cr: Element }, p: { sil: string; crease: string }) => {
      s.sil.setAttribute("d", p.sil);
      s.cr.setAttribute("d", p.crease);
    };

    svg.replaceChildren();
    const g = mk("g", {}, svg);

    putSolid(mkSolid(g), prism(rrect(-6, -6, 122, 98, 9, 5), rrect(-3.8, -3.8, 119.8, 95.8, 6.8, 5), -6, 0));

    const items = SHEETS.map((cfg, i) => {
      const ring = rrect(cfg.x0, cfg.y0, cfg.x1, cfg.y1, 5.5, 4);
      const inner = rrect(cfg.x0 + 1.6, cfg.y0 + 1.6, cfg.x1 - 1.6, cfg.y1 - 1.6, 3.9, 4);
      const [eL, eR] = extremes(ring);
      const guide = mk("path", { class: "hl-dash" }, g);
      const el = mkSolid(g);
      const marks: Element[] = [];
      for (let k = 0; k < 3; k++) {
        marks.push(
          mk(
            "ellipse",
            { rx: 1.5, ry: 0.75, class: k < cfg.dots ? (i === REST_HI ? "hl-dot" : "hl-dot-m") : "hl-dot-off" },
            el.grp,
          ),
        );
      }
      return { cfg, i, ring, inner, eL, eR, guide, el, marks, tw: { from: 0, to: 0, t0: 0, delay: 0, dur: 700 }, drawn: NaN };
    });

    putSolid(mkSolid(g), prism(shiftRing(circ(7.5, 24), 10, 82), shiftRing(circ(6.0, 24), 10, 82), 0, 8));
    const [sx0, sy0] = P(10, 82, 8.15);
    mk("ellipse", { cx: r2(sx0), cy: r2(sy0), rx: 1.6, ry: 0.8, class: "hl-dot-m" }, g);

    const tval = (tw: { from: number; to: number; t0: number; delay: number; dur: number }, now: number) => {
      if (reduced) return tw.to;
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

    const hit = (sx: number, sy: number) => {
      for (let i = items.length - 1; i >= 0; i--) {
        const c = items[i].cfg;
        const w = unproj(sx, sy, c.z0 + c.h);
        if (w[0] >= c.x0 - 3 && w[0] <= c.x1 + 3 && w[1] >= c.y0 - 3 && w[1] <= c.y1 + 3) return i;
      }
      return -1;
    };

    let act = -1;
    let pointerInside = false;
    let raf = 0;

    const applyHighlight = () => {
      const lit = act >= 0 ? act : REST_HI;
      items.forEach((it, i) => {
        const on = i === lit;
        it.el.sil.setAttribute("class", on ? "hl-sil hl-hi" : "hl-sil");
        it.marks.forEach((m, k) => m.setAttribute("class", k < it.cfg.dots ? (on ? "hl-dot" : "hl-dot-m") : "hl-dot-off"));
      });
    };
    applyHighlight();

    const drawItem = (it: (typeof items)[number], now: number) => {
      const z0 = it.cfg.z0 + tval(it.tw, now);
      const key = Math.round(z0 * 100);
      if (key === it.drawn) return;
      it.drawn = key;
      const z1 = z0 + it.cfg.h;
      putSolid(it.el, prism(it.ring, it.inner, z0, z1));
      it.guide.setAttribute(
        "d",
        seg(P(it.eL.u, it.eL.v, 0), P(it.eL.u, it.eL.v, z0)) + seg(P(it.eR.u, it.eR.v, 0), P(it.eR.u, it.eR.v, z0)),
      );
      it.marks.forEach((m, k) => {
        const [mx, my] = P(it.cfg.x0 + 12 + k * 6.5, it.cfg.y0 + 10, z1 + 0.15);
        m.setAttribute("cx", String(r2(mx)));
        m.setAttribute("cy", String(r2(my)));
      });
    };

    const setActive = (a: number) => {
      if (a === act) return;
      const now = performance.now();
      const from = a >= 0 ? a : Math.max(0, act);
      act = a;
      items.forEach((it, i) => {
        const delay = Math.abs(i - from) * STAG;
        const target = a < 0 ? 0 : i === a ? LIFT_MAX * 0.6 : i > a ? LIFT_MAX : -Math.min(2.5, it.cfg.z0 * 0.4);
        tset(it.tw, target, now, delay);
      });
      applyHighlight();
      onReadRef.current?.(a < 0 ? "rest" : items[a].cfg.id);
    };

    let tourIdx = 0;
    const stepTour = () => {
      if (!initialPlay || reduced || pointerInside) return;
      const pt = TOUR[tourIdx];
      setActive(pt ? hit(pt[0], pt[1]) : -1);
      tourIdx = (tourIdx + 1) % TOUR.length;
    };
    const tourInterval = window.setInterval(stepTour, 2200);
    const tourTimer = window.setTimeout(stepTour, 700);

    const drawFrame = (now: number) => {
      for (const it of items) drawItem(it, now);
      raf = requestAnimationFrame(drawFrame);
    };
    raf = requestAnimationFrame(drawFrame);

    const onMove = (e: PointerEvent) => {
      pointerInside = true;
      const rect = svg.getBoundingClientRect();
      setActive(hit(((e.clientX - rect.left) / rect.width) * 400, ((e.clientY - rect.top) / rect.height) * 320));
    };
    const onLeave = () => {
      pointerInside = false;
      setActive(-1);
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
      <style>{HAIRLINE_STYLE}</style>
      <svg
        ref={svgRef}
        viewBox="0 0 400 320"
        role="img"
        aria-label="Research division manuscript folios isometric line icon"
        className={cn(
          theme === "light" ? "hl-custom-svg-light" : "hl-custom-svg",
          "block h-full w-full",
        )}
      />
    </div>
  );
}

/**
 * FALSCHEN / RESOR 03 / Research Division: Writing Papers — Tapered Stylus & Manuscript Sheet (matches manuscript.js)
 */
export function ManuscriptFigure({
  className,
  initialPlay = true,
  theme = "light",
  onRead,
}: RoleHairlineFigureProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const onReadRef = useRef(onRead);
  onReadRef.current = onRead;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const LINES = [
      { id: "01 · abstract", y: 18, x0: 22, x1: 68 },
      { id: "02 · methods", y: 34, x0: 22, x1: 88 },
      { id: "03 · results", y: 50, x0: 22, x1: 80 },
      { id: "04 · cite", y: 66, x0: 22, x1: 60 },
    ];
    const PAPER_Z = 9, REST_LINE = 1, REST_X = 76, HOVER_Z = 6;
    const TOUR: ([number, number] | null)[] = [[180, 152], [214, 174], [202, 198], null];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const { P, unproj, front, prism } = makeCamera(
      1.56,
      [[-8, -6, -7], [116, 96, -7], [116, -6, -7], [-8, 96, -7], [12, 8, 66], [108, 86, 66]],
      200,
      174,
    );
    const ringAt = (ring: Sample[], z: number) => ring.map((q) => P(q.u, q.v, z));
    const tapered = (foot: Sample[], top: Sample[], inner: Sample[], z0: number, z1: number) => ({
      sil: poly(hull(ringAt(foot, z0).concat(ringAt(top, z1)))),
      crease: openPath(ringAt(runFront(inner, front), z1)),
    });

    const NS = "http://www.w3.org/2000/svg";
    const mk = (tag: string, attrs: Record<string, string | number>, parent: Element) => {
      const el = document.createElementNS(NS, tag);
      for (const [kA, vA] of Object.entries(attrs)) el.setAttribute(kA, String(vA));
      parent.appendChild(el);
      return el;
    };
    const mkSolid = (parent: Element) => {
      const grp = mk("g", {}, parent);
      const sil = mk("path", { class: "hl-sil" }, grp);
      const cr = mk("path", { class: "hl-nf hl-lo" }, grp);
      return { grp, sil, cr };
    };
    const putSolid = (s: { sil: Element; cr: Element }, p: { sil: string; crease: string }) => {
      s.sil.setAttribute("d", p.sil);
      s.cr.setAttribute("d", p.crease);
    };

    svg.replaceChildren();
    const g = mk("g", {}, svg);

    // Desk plinth + stacked paper sheets
    putSolid(mkSolid(g), prism(rrect(-8, -6, 116, 96, 9, 5), rrect(-5.8, -3.8, 113.8, 93.8, 6.8, 5), -6, 0));
    putSolid(mkSolid(g), prism(rrect(6, 10, 96, 86, 4.5, 4), rrect(7.4, 11.4, 94.6, 84.6, 3.1, 4), 0, 4.5));
    putSolid(mkSolid(g), prism(rrect(12, 4, 102, 80, 4.5, 4), rrect(13.5, 5.5, 100.5, 78.5, 3.0, 4), 4.5, PAPER_Z));

    // Margin dots
    const dotG = mk("g", {}, g);
    LINES.forEach((ln) => {
      const [dx, dy] = P(17, ln.y, PAPER_Z + 0.12);
      mk("ellipse", { cx: r2(dx), cy: r2(dy), rx: 1.5, ry: 0.75, class: "hl-dot-off" }, dotG);
    });

    // Four drafted line bars
    const lineEls = LINES.map((ln) => {
      const el = mkSolid(g);
      putSolid(el, prism(rrect(ln.x0, ln.y - 3, ln.x1, ln.y + 3, 2.2, 4), rrect(ln.x0 + 0.9, ln.y - 2.1, ln.x1 - 0.9, ln.y + 2.1, 1.3, 4), PAPER_Z, PAPER_Z + 2.4));
      return { ln, el };
    });

    // Pen guide + stylus solids
    const penGuide = mk("path", { class: "hl-dash" }, g);
    const penTipDot = mk("ellipse", { rx: 1.7, ry: 0.85, class: "hl-dot-m" }, g);
    const penNib = mkSolid(g);
    const penBody = mkSolid(g);
    const penCap = mk("ellipse", { rx: 1.6, ry: 0.8, class: "hl-dot-off" }, penBody.grp);

    const tip0 = circ(1.6, 16), mid0 = circ(4.4, 20), midIn0 = circ(3.2, 20);
    const px = { x: REST_X, v: 0, t: REST_X };
    const py = { x: LINES[REST_LINE].y, v: 0, t: LINES[REST_LINE].y };
    const pz = { x: PAPER_Z + 4.5, v: 0, t: PAPER_Z + 4.5 };

    let over = false, actLine = REST_LINE, pointerInside = false, drawnKey = "";
    let raf = 0, lastT = performance.now();

    const applyHighlight = () => {
      lineEls.forEach((item, i) => item.el.sil.setAttribute("class", i === actLine ? "hl-sil hl-hi" : "hl-sil"));
      penBody.sil.setAttribute("class", over ? "hl-sil hl-hi" : "hl-sil");
      penNib.sil.setAttribute("class", over ? "hl-sil hl-hi" : "hl-sil");
      penTipDot.setAttribute("class", over ? "hl-dot" : "hl-dot-m");
      penCap.setAttribute("class", over ? "hl-dot" : "hl-dot-off");
    };
    applyHighlight();

    const drawPen = (x: number, y: number, zTip: number) => {
      const key = `${Math.round(x * 40)},${Math.round(y * 40)},${Math.round(zTip * 40)}`;
      if (key === drawnKey) return;
      drawnKey = key;

      const bx = x + 6, by = y - 6, zMid = zTip + 11, zTop = zMid + 26;
      penGuide.setAttribute("d", seg(P(x, y, PAPER_Z + 0.15), P(x, y, zTip)));
      const [tx, ty] = P(x, y, PAPER_Z + 0.15);
      penTipDot.setAttribute("cx", String(r2(tx)));
      penTipDot.setAttribute("cy", String(r2(ty)));

      putSolid(penNib, tapered(shiftRing(tip0, x, y), shiftRing(mid0, bx, by), shiftRing(midIn0, bx, by), zTip, zMid));
      putSolid(penBody, tapered(shiftRing(mid0, bx, by), shiftRing(mid0, bx + 9, by - 9), shiftRing(midIn0, bx + 9, by - 9), zMid, zTop));
      const [cx, cy] = P(bx + 9, by - 9, zTop + 0.15);
      penCap.setAttribute("cx", String(r2(cx)));
      penCap.setAttribute("cy", String(r2(cy)));
    };
    drawPen(px.x, py.x, pz.x);

    const feedPoint = (pt: [number, number] | null) => {
      if (!pt) {
        over = false;
        actLine = REST_LINE;
        px.t = REST_X;
        py.t = LINES[REST_LINE].y;
        pz.t = PAPER_Z + 3 + HOVER_Z * 0.25;
        if (reduced) { px.x = px.t; py.x = py.t; pz.x = pz.t; drawPen(px.x, py.x, pz.x); }
        applyHighlight();
        onReadRef.current?.("rest");
        return;
      }
      const w = unproj(pt[0], pt[1], PAPER_Z);
      let best = 0, bestD = Infinity;
      for (let i = 0; i < LINES.length; i++) {
        const dist = Math.abs(w[1] - LINES[i].y);
        if (dist < bestD) { bestD = dist; best = i; }
      }
      over = true;
      actLine = best;
      const ln = LINES[best];
      px.t = clamp(w[0], ln.x0 + 4, ln.x1);
      py.t = ln.y;
      pz.t = PAPER_Z + 2.6 + HOVER_Z * 0.5;
      if (reduced) { px.x = px.t; py.x = py.t; pz.x = pz.t; drawPen(px.x, py.x, pz.x); }
      applyHighlight();
      onReadRef.current?.(ln.id);
    };

    let tourIdx = 0;
    const stepTour = () => {
      if (!initialPlay || reduced || pointerInside) return;
      feedPoint(TOUR[tourIdx]);
      tourIdx = (tourIdx + 1) % TOUR.length;
    };
    const tourInterval = window.setInterval(stepTour, 2100);
    const tourTimer = window.setTimeout(stepTour, 650);

    const stepSp = (s: { x: number; v: number; t: number }, dt: number) => {
      const f = 100 * (s.t - s.x) - 18 * s.v;
      s.v += f * dt;
      s.x += s.v * dt;
    };

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      if (!reduced) {
        stepSp(px, dt);
        stepSp(py, dt);
        stepSp(pz, dt);
        drawPen(px.x, py.x, pz.x);
      }
      raf = requestAnimationFrame(drawFrame);
    };
    raf = requestAnimationFrame(drawFrame);

    const onMove = (e: PointerEvent) => {
      pointerInside = true;
      const rect = svg.getBoundingClientRect();
      feedPoint([((e.clientX - rect.left) / rect.width) * 400, ((e.clientY - rect.top) / rect.height) * 320]);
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
      <style>{HAIRLINE_STYLE}</style>
      <svg
        ref={svgRef}
        viewBox="0 0 400 320"
        role="img"
        aria-label="Research paper writing stylus isometric line icon"
        className={cn(
          theme === "light" ? "hl-custom-svg-light" : "hl-custom-svg",
          "block h-full w-full",
        )}
      />
    </div>
  );
}

/**
 * M — Mechanical Engineer: three interlocking spur gears on a machined baseplate.
 * Ported from gears.js onto the shared in-file isometric engine.
 */
export function GearsFigure({
  className,
  initialPlay = true,
  theme = "dark",
  onRead,
}: RoleHairlineFigureProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const onReadRef = useRef(onRead);
  onReadRef.current = onRead;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const GEARS = [
      { id: "01 · drive", cx: 24, cy: 42, r: 22, teeth: 10, dir: 1, ratio: 1, phase: 0, h: 12 },
      { id: "02 · idler", cx: 61, cy: 36, r: 16, teeth: 8, dir: -1, ratio: 1.25, phase: 0.39, h: 10 },
      { id: "03 · output", cx: 92, cy: 48, r: 18, teeth: 9, dir: 1, ratio: 1.11, phase: 0.18, h: 14 },
    ];
    const REST_HI = 0;
    const TOUR: ([number, number] | null)[] = [[148, 168], [202, 166], [262, 178], null];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const { P, unproj, prism } = makeCamera(
      1.56,
      [[-10, 4, -7], [122, 82, -7], [122, 4, -7], [-10, 82, -7], [-10, 4, 24], [122, 82, 24]],
      200,
      168,
    );

    const NS = "http://www.w3.org/2000/svg";
    const mk = (tag: string, attrs: Record<string, string | number>, parent: Element) => {
      const el = document.createElementNS(NS, tag);
      for (const [kA, vA] of Object.entries(attrs)) el.setAttribute(kA, String(vA));
      parent.appendChild(el);
      return el;
    };
    const dot = (parent: Element, sx: number, sy: number, rx: number, cls: string) =>
      mk("ellipse", { cx: r2(sx), cy: r2(sy), rx, ry: rx * 0.5, class: cls }, parent);
    const mkSolid = (parent: Element) => {
      const grp = mk("g", {}, parent);
      const sil = mk("path", { class: "hl-sil" }, grp);
      const cr = mk("path", { class: "hl-nf hl-lo" }, grp);
      return { grp, sil, cr };
    };
    const putSolid = (s: { sil: Element; cr: Element }, p: { sil: string; crease: string }) => {
      s.sil.setAttribute("d", p.sil);
      s.cr.setAttribute("d", p.crease);
    };

    const gearRing = (cx: number, cy: number, rOuter: number, teeth: number, ang: number): Sample[] => {
      const rRoot = rOuter * 0.77;
      const step = (Math.PI * 2) / teeth;
      const out: Sample[] = [];
      const profile: [number, number][] = [
        [0, rRoot], [0.16, rOuter], [0.44, rOuter], [0.60, rRoot], [0.88, rRoot],
      ];
      for (let i = 0; i < teeth; i++) {
        const a0 = ang + i * step;
        for (const [t, rr] of profile) {
          const a = a0 + step * t;
          out.push({ u: cx + Math.cos(a) * rr, v: cy + Math.sin(a) * rr, nu: Math.cos(a), nv: Math.sin(a) });
        }
      }
      return out;
    };

    svg.replaceChildren();
    const g = mk("g", {}, svg);

    putSolid(
      mkSolid(g),
      prism(rrect(-10, 4, 122, 82, 9, 5), rrect(-8, 6, 120, 80, 7, 5), -6, 0),
    );

    [[0, 14], [112, 14], [0, 72], [112, 72]].forEach(([bx, by]) => {
      const [sx, sy] = P(bx, by, 0.15);
      dot(g, sx, sy, 1.7, "hl-dot-off");
    });

    const items = GEARS.map((cfg, i) => {
      const grp = mk("g", {}, g);
      const bot = mk("path", { class: "hl-sil" }, grp);
      const top = mk("path", { class: "hl-sil" }, grp);
      const hub = mkSolid(grp);
      const hubOut = shiftRing(circ(cfg.r * 0.34, 20), cfg.cx, cfg.cy);
      const hubIn = shiftRing(circ(cfg.r * 0.22, 20), cfg.cx, cfg.cy);
      putSolid(hub, prism(hubOut, hubIn, cfg.h, cfg.h + 4));
      const [pcx, pcy] = P(cfg.cx, cfg.cy, cfg.h + 4.15);
      const pin = dot(grp, pcx, pcy, 1.6, i === REST_HI ? "hl-dot" : "hl-dot-off");
      const idxDot = dot(grp, pcx, pcy, 1.3, i === REST_HI ? "hl-dot" : "hl-dot-m");
      return { cfg, i, bot, top, hub, pin, idxDot };
    });

    let act = -1;
    const applyHighlight = () => {
      const lit = act >= 0 ? act : REST_HI;
      items.forEach((it, i) => {
        const on = i === lit;
        it.bot.setAttribute("class", on ? "hl-sil hl-hi" : "hl-sil");
        it.top.setAttribute("class", on ? "hl-sil hl-hi" : "hl-sil");
        it.hub.sil.setAttribute("class", on ? "hl-sil hl-hi" : "hl-sil");
        it.pin.setAttribute("class", on ? "hl-dot" : "hl-dot-off");
        it.idxDot.setAttribute("class", on ? "hl-dot" : "hl-dot-m");
      });
    };
    applyHighlight();

    const drawGears = (theta: number) => {
      for (const it of items) {
        const c = it.cfg;
        const ang = theta * c.dir * c.ratio + c.phase;
        const ring = gearRing(c.cx, c.cy, c.r, c.teeth, ang);
        const pBot = ring.map((q) => P(q.u, q.v, 1));
        const pTop = ring.map((q) => P(q.u, q.v, c.h));
        it.bot.setAttribute("d", poly(hull(pBot.concat(pTop))));
        it.top.setAttribute("d", poly(pTop));
        const rDot = c.r * 0.56;
        const [ix, iy] = P(c.cx + Math.cos(ang) * rDot, c.cy + Math.sin(ang) * rDot, c.h + 0.12);
        it.idxDot.setAttribute("cx", String(r2(ix)));
        it.idxDot.setAttribute("cy", String(r2(iy)));
      }
    };

    const spin = { x: 0.28, v: 0, t: 0.28 };
    const stepSpin = (dt: number) => {
      const f = 100 * (spin.t - spin.x) - 18 * spin.v;
      spin.v += f * dt;
      spin.x += spin.v * dt;
    };

    let raf = 0;
    let lastT = performance.now();
    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;
      if (!reduced) stepSpin(dt);
      drawGears(spin.x);
      raf = requestAnimationFrame(drawFrame);
    };
    raf = requestAnimationFrame(drawFrame);

    let lastRead = "";
    const say = (text: string) => {
      if (text === lastRead) return;
      lastRead = text;
      onReadRef.current?.(text);
    };

    let tourId = 0;
    let tourIndex = 0;
    const startTour = () => {
      if (!initialPlay || reduced) return;
      window.clearInterval(tourId);
      tourId = window.setInterval(() => {
        const pt = TOUR[tourIndex % TOUR.length];
        tourIndex += 1;
        if (!pt) {
          act = -1;
          spin.t = 0.28;
          applyHighlight();
          say("rest");
          return;
        }
        const w = unproj(pt[0], pt[1], 10);
        let best = 0;
        let bestD = Infinity;
        GEARS.forEach((c, i) => {
          const d = Math.hypot(w[0] - c.cx, w[1] - c.cy);
          if (d < bestD) { bestD = d; best = i; }
        });
        act = best;
        spin.t = 0.28 + clamp((pt[0] - 80) / 240, 0, 1) * 0.9;
        applyHighlight();
        say(GEARS[best].id);
      }, 1800);
    };
    startTour();

    const onMove = (e: PointerEvent) => {
      window.clearInterval(tourId);
      const rect = svg.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * 400;
      const sy = ((e.clientY - rect.top) / rect.height) * 320;
      const w = unproj(sx, sy, 10);
      let best = 0;
      let bestD = Infinity;
      GEARS.forEach((c, i) => {
        const d = Math.hypot(w[0] - c.cx, w[1] - c.cy);
        if (d < bestD) { bestD = d; best = i; }
      });
      act = best;
      const u = clamp((sx - 80) / 240, 0, 1);
      spin.t = 0.28 + (u - 0.5) * 1.2;
      applyHighlight();
      say(`${GEARS[best].id} · ${Math.round((u * 220) % 360)}°`);
    };
    const onLeave = () => {
      act = -1;
      spin.t = 0.28;
      applyHighlight();
      say("rest");
      tourIndex = 0;
      startTour();
    };

    svg.addEventListener("pointermove", onMove);
    svg.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(tourId);
      svg.removeEventListener("pointermove", onMove);
      svg.removeEventListener("pointerleave", onLeave);
    };
  }, [initialPlay]);

  return (
    <div className={cn("relative aspect-[5/4] w-full", className)}>
      <style>{HAIRLINE_STYLE}</style>
      <svg
        ref={svgRef}
        viewBox="0 0 400 320"
        role="img"
        aria-label="Three meshed spur gears on an isometric machined baseplate"
        className={cn(
          theme === "light" ? "hl-custom-svg-light" : "hl-custom-svg",
          "block h-full w-full",
        )}
      />
    </div>
  );
}

/**
 * S — Software Engineer: an isometric editor chassis with a file rail and
 * indented code modules. Ported from codebase.js onto the shared engine.
 */
export function CodebaseFigure({
  className,
  initialPlay = true,
  theme = "dark",
  onRead,
}: RoleHairlineFigureProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const onReadRef = useRef(onRead);
  onReadRef.current = onRead;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const BLOCKS = [
      { id: "01 · api", x0: 26, x1: 88, y0: 12, y1: 21, dots: 1 },
      { id: "02 · auth", x0: 36, x1: 102, y0: 26, y1: 35, dots: 2 },
      { id: "03 · core", x0: 44, x1: 108, y0: 40, y1: 49, dots: 3 },
      { id: "04 · state", x0: 36, x1: 94, y0: 54, y1: 63, dots: 4 },
      { id: "05 · tests", x0: 26, x1: 78, y0: 68, y1: 77, dots: 5 },
    ];
    const BASE_Z = 6, BLOCK_H = 5.5, LIFT_MAX = 16, REST_HI = 2, STAG = 44;
    const TOUR: ([number, number] | null)[] = [[210, 134], [202, 166], [178, 202], null];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const { P, unproj, prism, extremes } = makeCamera(
      1.54,
      [[-8, -6, -7], [122, 92, -7], [122, -6, -7], [-8, 92, -7], [-8, -6, 36], [122, 92, 36]],
      200,
      170,
    );

    const NS = "http://www.w3.org/2000/svg";
    const mk = (tag: string, attrs: Record<string, string | number>, parent: Element) => {
      const el = document.createElementNS(NS, tag);
      for (const [kA, vA] of Object.entries(attrs)) el.setAttribute(kA, String(vA));
      parent.appendChild(el);
      return el;
    };
    const dot = (parent: Element, sx: number, sy: number, rx: number, cls: string) =>
      mk("ellipse", { cx: r2(sx), cy: r2(sy), rx, ry: rx * 0.5, class: cls }, parent);
    const mkSolid = (parent: Element) => {
      const grp = mk("g", {}, parent);
      const sil = mk("path", { class: "hl-sil" }, grp);
      const cr = mk("path", { class: "hl-nf hl-lo" }, grp);
      return { grp, sil, cr };
    };
    const putSolid = (s: { sil: Element; cr: Element }, p: { sil: string; crease: string }) => {
      s.sil.setAttribute("d", p.sil);
      s.cr.setAttribute("d", p.crease);
    };

    svg.replaceChildren();
    const g = mk("g", {}, svg);

    putSolid(
      mkSolid(g),
      prism(rrect(-8, -6, 122, 92, 8.5, 5), rrect(-5.5, -3.5, 119.5, 89.5, 6, 5), -6, BASE_Z),
    );

    [4, 11, 18].forEach((wx, idx) => {
      const [sx, sy] = P(wx, 1, BASE_Z + 0.15);
      dot(g, sx, sy, 0.85, idx === 0 ? "hl-dot-m" : "hl-dot-off");
    });

    putSolid(
      mkSolid(g),
      prism(rrect(0, 10, 18, 80, 3.2, 5), rrect(1.1, 11.1, 16.9, 78.9, 2, 5), BASE_Z, BASE_Z + 4),
    );

    const items = BLOCKS.map((cfg, i) => {
      const ring = rrect(cfg.x0, cfg.y0, cfg.x1, cfg.y1, 2.6, 4);
      const inner = rrect(cfg.x0 + 1, cfg.y0 + 1, cfg.x1 - 1, cfg.y1 - 1, 1.8, 4);
      const [eL, eR] = extremes(ring);
      const guide = mk("path", { class: "hl-dash" }, g);
      const el = mkSolid(g);
      const [sx, sy] = P(9, (cfg.y0 + cfg.y1) / 2, BASE_Z + 4.15);
      const sideDot = dot(g, sx, sy, 0.95, i === REST_HI ? "hl-dot" : "hl-dot-off");
      const [hx, hy] = P(cfg.x0 + 6, (cfg.y0 + cfg.y1) / 2, BASE_Z + BLOCK_H + 0.12);
      const headDot = dot(el.grp, hx, hy, 0.78, i === REST_HI ? "hl-dot" : "hl-dot-m");
      return {
        cfg, i, ring, inner, eL, eR, guide, el, sideDot, headDot,
        lift: { from: 0, to: 0, t0: 0, delay: 0, dur: 700 },
        drawn: NaN,
      };
    });

    const tval = (tw: { from: number; to: number; t0: number; delay: number; dur: number }, now: number) => {
      if (reduced) return tw.to;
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

    const hit = (sx: number, sy: number) => {
      const w = unproj(sx, sy, BASE_Z + BLOCK_H);
      if (w[0] < -4 || w[0] > 116 || w[1] < 4 || w[1] > 84) return -1;
      let best = 0;
      let bestD = Infinity;
      BLOCKS.forEach((c, i) => {
        const d = Math.abs(w[1] - (c.y0 + c.y1) / 2);
        if (d < bestD) { bestD = d; best = i; }
      });
      return best;
    };

    let act = -1;
    let lastRead = "";
    const say = (text: string) => {
      if (text === lastRead) return;
      lastRead = text;
      onReadRef.current?.(text);
    };

    const applyHighlight = () => {
      const lit = act >= 0 ? act : REST_HI;
      items.forEach((it, i) => {
        const on = i === lit;
        it.el.sil.setAttribute("class", on ? "hl-sil hl-hi" : "hl-sil");
        it.sideDot.setAttribute("class", on ? "hl-dot" : "hl-dot-off");
        it.headDot.setAttribute("class", on ? "hl-dot" : "hl-dot-m");
      });
    };
    applyHighlight();

    const drawItem = (it: (typeof items)[number], now: number) => {
      const z0 = BASE_Z + Math.max(0, tval(it.lift, now));
      const key = Math.round(z0 * 100);
      if (key === it.drawn) return;
      it.drawn = key;
      const z1 = z0 + BLOCK_H;
      putSolid(it.el, prism(it.ring, it.inner, z0, z1));
      it.guide.setAttribute(
        "d",
        z0 > BASE_Z + 0.25
          ? seg(P(it.eL.u, it.eL.v, BASE_Z), P(it.eL.u, it.eL.v, z0)) +
              seg(P(it.eR.u, it.eR.v, BASE_Z), P(it.eR.u, it.eR.v, z0))
          : "",
      );
      const [hx, hy] = P(it.cfg.x0 + 6, (it.cfg.y0 + it.cfg.y1) / 2, z1 + 0.12);
      it.headDot.setAttribute("cx", String(r2(hx)));
      it.headDot.setAttribute("cy", String(r2(hy)));
    };

    let raf = 0;
    const drawFrame = () => {
      const now = performance.now();
      items.forEach((it) => drawItem(it, now));
      raf = requestAnimationFrame(drawFrame);
    };
    raf = requestAnimationFrame(drawFrame);

    const setActive = (a: number) => {
      if (a === act) return;
      const now = performance.now();
      const from = a >= 0 ? a : Math.max(0, act);
      act = a;
      items.forEach((it, i) => {
        const dist = Math.abs(i - from);
        const target = a < 0 ? 0 : i === a ? LIFT_MAX : dist === 1 ? LIFT_MAX * 0.42 : dist === 2 ? LIFT_MAX * 0.14 : 0;
        tset(it.lift, target, now, dist * STAG);
      });
      applyHighlight();
      say(a < 0 ? "rest" : items[a].cfg.id);
    };

    let tourId = 0;
    let tourIndex = 0;
    const startTour = () => {
      if (!initialPlay || reduced) return;
      window.clearInterval(tourId);
      tourId = window.setInterval(() => {
        const pt = TOUR[tourIndex % TOUR.length];
        tourIndex += 1;
        if (!pt) { setActive(-1); return; }
        setActive(hit(pt[0], pt[1]));
      }, 1700);
    };
    startTour();

    const onMove = (e: PointerEvent) => {
      window.clearInterval(tourId);
      const rect = svg.getBoundingClientRect();
      const sx = ((e.clientX - rect.left) / rect.width) * 400;
      const sy = ((e.clientY - rect.top) / rect.height) * 320;
      setActive(hit(sx, sy));
    };
    const onLeave = () => {
      setActive(-1);
      tourIndex = 0;
      startTour();
    };

    svg.addEventListener("pointermove", onMove);
    svg.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(tourId);
      svg.removeEventListener("pointermove", onMove);
      svg.removeEventListener("pointerleave", onLeave);
    };
  }, [initialPlay]);

  return (
    <div className={cn("relative aspect-[5/4] w-full", className)}>
      <style>{HAIRLINE_STYLE}</style>
      <svg
        ref={svgRef}
        viewBox="0 0 400 320"
        role="img"
        aria-label="Isometric code editor with file rail and indented software modules"
        className={cn(
          theme === "light" ? "hl-custom-svg-light" : "hl-custom-svg",
          "block h-full w-full",
        )}
      />
    </div>
  );
}
