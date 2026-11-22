import React, { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { EncryptedText } from "@/components/unlumen-ui/primitives/encrypted-text";
import { ScrambleText } from "@/components/unlumen-ui/primitives/scramble-text";
import Text3DFlip from "@/components/ui/text-3d-flip";
import FoldText from "@/components/ui/FoldText";
import { Reveal, usePrefersReducedMotionSync } from "@/components/ui/reveal";
import {
  FZ_FULL_D,
  FZ_OUTER_D,
  FZ_F_LOOP_D,
  FZ_Z_LOOP_D,
} from "@/lib/fz-svg-data";

const HERO_ROLES = [
  "Robotics Engineer",
  "Firmware Engineer — ESP32 & 14 Sensors",
  "Artificial Intelligence Engineer",
  "Software Engineer",
  "Founder & President · FALSCHEN",
  "Competitive Programmer",
  "Mechanical Engineer — Onshape & FreeCAD",
  "Optics & Physics Researcher",
];

const DEGREE_STAGES = [
  { deg: "000°", stage: "drawings", progress: 0.08, note: "Initial axis & four tangency circles" },
  { deg: "054°", stage: "handoff", progress: 0.44, note: "Vector wireframe & extension datum" },
  { deg: "104°", stage: "gap", progress: 0.64, note: "23.6° angled plane bisection" },
  { deg: "128°", stage: "production", progress: 0.82, note: "Solid surface extrusion & boolean union" },
  { deg: "169°", stage: "production", progress: 1.0, note: "Shipped hardware & production code" },
];

// Exact geometry from fz-sketch-on-dark.svg (viewBox 0 0 2000 2000)
const GUIDE_CIRCLES = [
  { id: "g-circle-left", cx: 740.1, cy: 824.0, r: 509.9 },
  { id: "g-loop-f", cx: 541.7, cy: 1051.5, r: 275.9 },
  { id: "g-loop-z", cx: 1011.0, cy: 1448.3, r: 228.8 },
  { id: "g-circle-far", cx: 740.1, cy: 824.0, r: 1035.4 },
];

const GUIDE_AXES = [
  { id: "g-cross-axis", x1: 0, y1: 824.0, x2: 2000, y2: 824.0 },
  { id: "g-vertical", x1: 740.1, y1: 0, x2: 740.1, y2: 2000 },
  { id: "g-stem-axis", x1: 939.4, y1: 80, x2: 443.7, y2: 1930 },
  { id: "g-z-diagonal", x1: 1739.9, y1: 458.1, x2: 785.9, y2: 1482.7 },
];

const EXTENSION_LINES = [
  { x1: 0, y1: 457.4, x2: 2000, y2: 457.4 },
  { x1: 0, y1: 597.1, x2: 2000, y2: 597.1 },
  { x1: 0, y1: 754.1, x2: 2000, y2: 754.1 },
  { x1: 0, y1: 893.9, x2: 2000, y2: 893.9 },
  { x1: 0, y1: 1666.1, x2: 2000, y2: 1666.1 },
  { x1: 273.5, y1: 0, x2: 273.5, y2: 2000 },
  { x1: 1773.0, y1: 0, x2: 1773.0, y2: 2000 },
  { x1: 867.1, y1: 80, x2: 371.4, y2: 1930 },
  { x1: 1011.8, y1: 80, x2: 516.1, y2: 1930 },
];

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const mechEase = (t: number) => {
  const x = clamp01(t);
  return x < 0.12
    ? 4.16 * x * x
    : x > 0.88
      ? 1 - 4.16 * (1 - x) * (1 - x)
      : 0.06 + ((x - 0.12) / 0.76) * 0.88;
};

interface MechanicalHeroLogoProps {
  ready: boolean;
  slashPct: number;
  stageProgress: number;
  onStepStage: () => void;
}

function MechanicalHeroLogo({
  ready,
  slashPct,
  stageProgress,
  onStepStage,
}: MechanicalHeroLogoProps) {
  const reduced = usePrefersReducedMotionSync();
  const outerPathRef = useRef<SVGPathElement>(null);
  const fLoopPathRef = useRef<SVGPathElement>(null);
  const zLoopPathRef = useRef<SVGPathElement>(null);

  const [sketchRun, setSketchRun] = useState(0);
  const [drawState, setDrawState] = useState(() => ({
    pivot: reduced ? 1 : 0,
    axes: reduced ? 1 : 0,
    circles: reduced ? 1 : 0,
    extensions: reduced ? 1 : 0,
    outer: reduced ? 1 : 0,
    fLoop: reduced ? 1 : 0,
    zLoop: reduced ? 1 : 0,
    solidReveal: reduced ? 1 : 0,
    pen: null as { x: number; y: number } | null,
    done: reduced,
  }));

  useEffect(() => {
    if (reduced) {
      setDrawState({
        pivot: 1,
        axes: 1,
        circles: 1,
        extensions: 1,
        outer: 1,
        fLoop: 1,
        zLoop: 1,
        solidReveal: 1,
        pen: null,
        done: true,
      });
      return;
    }

    if (!ready) return;

    const outerEl = outerPathRef.current;
    const fEl = fLoopPathRef.current;
    const zEl = zLoopPathRef.current;
    const outerLen = outerEl ? outerEl.getTotalLength() : 1;
    const fLen = fEl ? fEl.getTotalLength() : 1;
    const zLen = zEl ? zEl.getTotalLength() : 1;

    let raf = 0;
    const start = performance.now();
    const TOTAL_MS = 2350;

    const tick = (now: number) => {
      const elapsed = now - start;

      const pivot = clamp01(elapsed / 200);
      const axes = mechEase((elapsed - 120) / 380);
      const circles = mechEase((elapsed - 280) / 560);
      const extensions = mechEase((elapsed - 440) / 420);

      const outer = mechEase((elapsed - 680) / 960);
      const fLoop = mechEase((elapsed - 1520) / 300);
      const zLoop = mechEase((elapsed - 1720) / 320);
      const solidReveal = mechEase((elapsed - 1920) / 430);

      let pen: { x: number; y: number } | null = null;
      if (outer > 0 && outer < 1 && outerEl) {
        const pt = outerEl.getPointAtLength(outer * outerLen);
        pen = { x: pt.x, y: pt.y };
      } else if (fLoop > 0 && fLoop < 1 && fEl) {
        const pt = fEl.getPointAtLength(fLoop * fLen);
        pen = { x: pt.x, y: pt.y };
      } else if (zLoop > 0 && zLoop < 1 && zEl) {
        const pt = zEl.getPointAtLength(zLoop * zLen);
        pen = { x: pt.x, y: pt.y };
      }

      const done = elapsed >= TOTAL_MS;
      setDrawState({
        pivot,
        axes,
        circles,
        extensions,
        outer,
        fLoop,
        zLoop,
        solidReveal,
        pen: done ? null : pen,
        done,
      });

      if (!done) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ready, reduced, sketchRun]);

  const effectiveSlash = slashPct * drawState.solidReveal;

  return (
    <div
      data-cursor="Click or scroll to step angle"
      onClick={onStepStage}
      onDoubleClick={(e) => {
        e.stopPropagation();
        if (!reduced) setSketchRun((r) => r + 1);
      }}
      className="group relative flex aspect-square w-full max-w-[460px] cursor-pointer items-center justify-center select-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-12 rounded-full bg-white/[0.03] blur-3xl transition-opacity duration-500 group-hover:bg-white/[0.05]"
      />

      <svg
        viewBox="0 0 2000 2000"
        role="img"
        aria-label="fz monogram mechanical construction and solid architectural centerpiece"
        className="h-full w-full overflow-visible"
      >
        <defs>
          <radialGradient id="fz-sheet-fade" cx="50%" cy="50%" r="54%">
            <stop offset="52%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="88%" stopColor="#FFFFFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <mask id="fz-construction-mask">
            <rect x="0" y="0" width="2000" height="2000" fill="url(#fz-sheet-fade)" />
          </mask>

          <clipPath id="fz-solid-slash">
            <polygon
              points={`-400,-400 ${400 + effectiveSlash * 22},-400 ${-200 + effectiveSlash * 22},2400 -400,2400`}
            />
          </clipPath>
        </defs>

        {/* Construction Guides & Compass Circles (exact coordinates from fz-sketch-on-dark.svg) */}
        <g mask="url(#fz-construction-mask)">
          <g
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity={0.28 - stageProgress * 0.08}
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          >
            {GUIDE_CIRCLES.map((c, idx) => {
              const local = clamp01((drawState.circles - idx * 0.12) / 0.64);
              return (
                <circle
                  key={c.id}
                  cx={c.cx}
                  cy={c.cy}
                  r={c.r}
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={1 - local}
                  style={{ opacity: local > 0 ? 1 : 0 }}
                />
              );
            })}
            {GUIDE_AXES.map((ln, idx) => {
              const local = clamp01((drawState.axes - idx * 0.12) / 0.64);
              return (
                <line
                  key={ln.id}
                  x1={ln.x1}
                  y1={ln.y1}
                  x2={ln.x2}
                  y2={ln.y2}
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={1 - local}
                  style={{ opacity: local > 0 ? 1 : 0 }}
                />
              );
            })}
          </g>

          {/* Dashed Extension Datum Lines */}
          <g
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity={0.22 * drawState.extensions}
            strokeWidth="1.15"
            strokeDasharray="7 9"
            vectorEffect="non-scaling-stroke"
          >
            {EXTENSION_LINES.map((ln, idx) => {
              const local = clamp01((drawState.extensions - idx * 0.06) / 0.5);
              const mx = (ln.x1 + ln.x2) / 2;
              const my = (ln.y1 + ln.y2) / 2;
              return (
                <line
                  key={idx}
                  x1={mx + (ln.x1 - mx) * local}
                  y1={my + (ln.y1 - my) * local}
                  x2={mx + (ln.x2 - mx) * local}
                  y2={my + (ln.y2 - my) * local}
                />
              );
            })}
          </g>
        </g>

        {/* Calibrated Pivot Crosshair at (740.1, 824.0) */}
        <g
          fill="none"
          stroke="#E4E4E7"
          strokeWidth="1.9"
          vectorEffect="non-scaling-stroke"
          style={{ opacity: drawState.pivot }}
        >
          <circle cx="740.1" cy="824.0" r={30 * drawState.pivot} strokeOpacity="0.75" />
          <line
            x1={740.1 - 46 * drawState.pivot}
            y1="824.0"
            x2={740.1 + 46 * drawState.pivot}
            y2="824.0"
          />
          <line
            x1="740.1"
            y1={824.0 - 46 * drawState.pivot}
            x2="740.1"
            y2={824.0 + 46 * drawState.pivot}
          />
          <circle cx="740.1" cy="824.0" r={8.5 * drawState.pivot} fill="#FFFFFF" stroke="none" />
        </g>

        {/* Layer 1: Exact Mechanical Wireframe Outline */}
        <g
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        >
          <path
            ref={outerPathRef}
            d={FZ_OUTER_D}
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - drawState.outer}
            style={{ opacity: drawState.outer > 0 ? 1 : 0 }}
          />
          <path
            ref={fLoopPathRef}
            d={FZ_F_LOOP_D}
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - drawState.fLoop}
            style={{ opacity: drawState.fLoop > 0 ? 1 : 0 }}
          />
          <path
            ref={zLoopPathRef}
            d={FZ_Z_LOOP_D}
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - drawState.zLoop}
            style={{ opacity: drawState.zLoop > 0 ? 1 : 0 }}
          />
        </g>

        {/* Layer 2: Exact Solid Monogram Form clipped by the 23.6° Angled Slash */}
        {drawState.solidReveal > 0 && (
          <g clipPath="url(#fz-solid-slash)" style={{ opacity: drawState.solidReveal }}>
            <path d={FZ_FULL_D} fill="#FFFFFF" fillRule="evenodd" />
          </g>
        )}

        {/* Visible 23.6° Slash Cutting Line across the SVG */}
        {drawState.solidReveal > 0 && (
          <line
            x1={380 + effectiveSlash * 22}
            y1={-100}
            x2={-180 + effectiveSlash * 22}
            y2={2100}
            stroke="#FFFFFF"
            strokeOpacity={0.45 * drawState.solidReveal}
            strokeWidth="1.2"
            strokeDasharray="4 6"
            vectorEffect="non-scaling-stroke"
          />
        )}

        {/* Live Mechanical Drafting Toolhead / CNC Reticle while sketching */}
        {drawState.pen && (
          <g pointerEvents="none">
            <line
              x1={drawState.pen.x}
              y1="140"
              x2={drawState.pen.x}
              y2="1860"
              stroke="#FFFFFF"
              strokeOpacity="0.14"
              strokeWidth="1"
              strokeDasharray="4 8"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="140"
              y1={drawState.pen.y}
              x2="1860"
              y2={drawState.pen.y}
              stroke="#FFFFFF"
              strokeOpacity="0.14"
              strokeWidth="1"
              strokeDasharray="4 8"
              vectorEffect="non-scaling-stroke"
            />
            <circle
              cx={drawState.pen.x}
              cy={drawState.pen.y}
              r="34"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.85"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={drawState.pen.x - 52}
              y1={drawState.pen.y}
              x2={drawState.pen.x + 52}
              y2={drawState.pen.y}
              stroke="#FFFFFF"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={drawState.pen.x}
              y1={drawState.pen.y - 52}
              x2={drawState.pen.x}
              y2={drawState.pen.y + 52}
              stroke="#FFFFFF"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx={drawState.pen.x} cy={drawState.pen.y} r="9" fill="#FFFFFF" />
          </g>
        )}
      </svg>

      {!drawState.done && drawState.pen && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-[#070708]/90 px-3 py-0.5 font-mono text-[10px] tracking-wider text-neutral-300 tabular-nums"
        >
          PLOT X:{Math.round(drawState.pen.x).toString().padStart(4, "0")} Y:
          {Math.round(drawState.pen.y).toString().padStart(4, "0")}
        </div>
      )}
    </div>
  );
}

export interface DennyHeroSectionProps {
  heroReady?: boolean;
}

export function DennyHeroSection({ heroReady = true }: DennyHeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [roleIdx, setRoleIdx] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(1); // Default 054° handoff state
  const [manualOverride, setManualOverride] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (manualOverride) return;
    const norm = Math.max(0, Math.min(1, v / 0.72));
    const idx = Math.min(
      DEGREE_STAGES.length - 1,
      Math.floor(norm * DEGREE_STAGES.length),
    );
    setActiveStageIdx(idx);
  });

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % HERO_ROLES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  const current = DEGREE_STAGES[activeStageIdx] ?? DEGREE_STAGES[1];
  const slashPct = Math.round(current.progress * 100);

  return (
    <section
      id="top"
      ref={containerRef}
      className="section-dark relative min-h-screen w-full overflow-hidden pb-20 pt-10 sm:pb-28 sm:pt-14"
    >
      <div
        aria-hidden="true"
        className="vignette-grid-dark pointer-events-none absolute inset-0"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <div
          style={{ transform: "rotate(-23.6deg)" }}
          className="h-px w-[140vw] bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between px-6 sm:px-10">
        {/* Top Row: Encrypted Welcome + Scramble Role */}
        <Reveal ready={heroReady} delay={0.02} y={14}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="font-mono text-xs tracking-wide text-neutral-400">
              <EncryptedText
                text="fizzcodding // FZ — Engineering & Design Portfolio"
                revealDelayMs={26}
                flipDelayMs={38}
                encryptedClassName="text-neutral-600"
                revealedClassName="text-neutral-300"
              />
            </div>

            <div className="font-mono text-xs text-neutral-400">
              <span className="mr-2 text-neutral-600">Role /</span>
              <ScrambleText
                key={roleIdx}
                text={HERO_ROLES[roleIdx]}
                scrambleSpeed={25}
                className="text-white font-medium"
                scrambledClassName="text-neutral-500"
              />
            </div>
          </div>
        </Reveal>

        {/* Center Main Stage */}
        <div className="my-12 grid grid-cols-1 items-center gap-10 lg:my-16 lg:grid-cols-12 lg:gap-6">
          {/* Left Column */}
          <Reveal ready={heroReady} delay={0.12} className="lg:col-span-3 flex flex-col items-start">
            <span className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
              01 · CAD &amp; Architecture
            </span>
            <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl xl:text-[54px]">
              <Text3DFlip
                textClassName="text-white"
                flipTextClassName="text-neutral-400"
              >
                I design it.
              </Text3DFlip>
            </h1>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-400">
              Onshape mechanical assemblies, 14-sensor wearable PCBs, Mach-Zehnder
              optics setups, and monochrome interface systems.
            </p>
          </Reveal>

          {/* Center Focal Point */}
          <Reveal
            ready={heroReady}
            delay={0.18}
            y={14}
            className="lg:col-span-6 flex flex-col items-center justify-center"
          >
            <MechanicalHeroLogo
              ready={heroReady}
              slashPct={slashPct}
              stageProgress={current.progress}
              onStepStage={() => {
                setManualOverride(true);
                setActiveStageIdx((prev) => (prev + 1) % DEGREE_STAGES.length);
              }}
            />
          </Reveal>

          {/* Right Column */}
          <Reveal
            ready={heroReady}
            delay={0.24}
            className="lg:col-span-3 flex flex-col lg:items-end lg:text-right"
          >
            <span className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
              02 · Firmware &amp; Code
            </span>
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl xl:text-[54px]">
              <Text3DFlip
                textClassName="text-white"
                flipTextClassName="text-neutral-400"
              >
                I build it.
              </Text3DFlip>
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-neutral-400">
              ESP32 C++ firmware, ROS 2 SLAM navigation, FastAPI &amp; MQTT
              pipelines, and full-stack React applications shipped to production.
            </p>
          </Reveal>
        </div>

        {/* Bottom HUD Bar */}
        <Reveal ready={heroReady} delay={0.32}>
          <div className="mt-4 flex flex-col items-start justify-between gap-8 pt-6 lg:flex-row lg:items-end">
            {/* Degree Readout + Stage Pills (015° removed) */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-8">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                  ANGLE PROGRESSION // CLICK TO SCRUB
                </div>
                <div className="mt-1 flex items-baseline gap-4">
                  <span className="font-condensed text-6xl font-bold leading-none tracking-tight text-white tabular-nums sm:text-7xl">
                    {current.deg}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-300">
                    [{current.stage}]
                  </span>
                </div>
                <p className="mt-2 font-mono text-xs text-neutral-500">
                  {current.note}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {DEGREE_STAGES.map((st, idx) => {
                  const active = idx === activeStageIdx;
                  return (
                    <button
                      key={st.deg}
                      type="button"
                      onClick={() => {
                        setManualOverride(true);
                        setActiveStageIdx(idx);
                      }}
                      className={`rounded-full px-3 py-1.5 font-mono text-[11px] tabular-nums transition-all ${
                        active
                          ? "bg-white text-black font-semibold"
                          : "bg-white/[0.05] text-neutral-400 hover:bg-white/[0.12] hover:text-white"
                      }`}
                    >
                      {st.deg}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Achievement & Discipline Stats (Signature Axis removed) */}
            <div className="grid grid-cols-2 gap-10 font-mono">
              <div>
                <div className="font-condensed text-3xl font-bold text-white tabular-nums">
                  30+
                </div>
                <div className="mt-0.5 text-[10px] uppercase tracking-wider text-neutral-500">
                  Competition Wins
                </div>
              </div>
              <div>
                <div className="font-condensed text-3xl font-bold text-white tabular-nums">
                  21
                </div>
                <div className="mt-0.5 text-[10px] uppercase tracking-wider text-neutral-500">
                  Active Disciplines
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * Mark Construction & Angled Split-Line Blueprint Scrubbing Section
 */
export function MarkConstructionSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(52);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(5, Math.min(95, pct)));
  };

  return (
    <section
      id="construction"
      className="section-dark relative overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="vignette-grid-dark pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10">
        <div className="mb-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          <Reveal delay={0}>
            <div className="font-mono text-xs text-neutral-500">01 / Geometry</div>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
              <FoldText text="One angle, eleven points." trigger="scroll" splitBy="word" stagger={0.04} />
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-400">
              Every curve and stem of the fz monogram locks to a primary
              inclination and four tangential construction circles.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="font-mono text-xs text-neutral-500">02 / Execution</div>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
              <FoldText text="Drawn, then built." trigger="scroll" splitBy="word" stagger={0.04} />
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-400">
              No throwaway mockups. Schematic geometry translates directly into
              Onshape CAD, KiCad traces, and production code.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="font-mono text-xs text-neutral-500">03 / Unity</div>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
              <FoldText text="One project. Both sides of the line." trigger="scroll" splitBy="word" stagger={0.04} />
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-400">
              Move your cursor across the frame below to scrub the 23.6° angled
              split between structural blueprint and solid production form.
            </p>
          </Reveal>
        </div>

        {/* Interactive Angled Split-Line Blueprint Scrubber */}
        <Reveal delay={0.12}>
          <div
            ref={stageRef}
            onPointerMove={handleMove}
            data-cursor="Scrub blueprint vs production"
            className="relative h-[440px] w-full overflow-hidden rounded-3xl bg-[#0d0d10] select-none sm:h-[520px]"
          >
            {/* Layer A (Base): Raw Structural Wireframe Blueprint View */}
            <div className="absolute inset-0 flex items-center justify-between p-8 sm:p-14">
              <div className="hidden max-w-xs space-y-4 font-mono text-xs text-neutral-400 md:block">
                <div className="text-white font-semibold">
                  [WIREFRAME // CONSTRUCTION]
                </div>
                <div>PIVOT: (740.1, 824.0)</div>
                <div>OUTER RADIUS: R 1035.4</div>
                <div>F-LOOP RADIUS: R 275.9</div>
                <div>Z-LOOP RADIUS: R 228.8</div>
              </div>

              <div className="mx-auto flex h-full max-w-[420px] items-center justify-center">
                <img
                  src="/assets/fz-sketch-on-dark.svg"
                  alt="FZ Wireframe Construction"
                  className="h-full w-full object-contain grayscale contrast-125"
                />
              </div>

              <div className="hidden text-right font-mono text-xs text-neutral-500 md:block">
                <div>LAYER 01 · GUIDES</div>
                <div>LAYER 02 · EXTENSIONS</div>
                <div>LAYER 03 · OUTLINE</div>
              </div>
            </div>

            {/* Layer B (Clipped along 23.6° angled split line): Solid Production View */}
            <div
              style={{
                clipPath: `polygon(${split - 14}% 0%, 100% 0%, 100% 100%, ${split + 14}% 100%)`,
              }}
              className="absolute inset-0 flex items-center justify-between bg-[#f5f5f3] p-8 text-neutral-950 sm:p-14"
            >
              <div className="hidden max-w-xs space-y-4 font-mono text-xs text-neutral-600 md:block">
                <div className="text-neutral-950 font-semibold">
                  [WIREFRAME // CONSTRUCTION]
                </div>
                <div>PIVOT: (740.1, 824.0)</div>
                <div>OUTER RADIUS: R 1035.4</div>
                <div>F-LOOP RADIUS: R 275.9</div>
                <div>Z-LOOP RADIUS: R 228.8</div>
              </div>

              <div className="mx-auto flex h-full max-w-[340px] items-center justify-center">
                <img
                  src="/assets/fz-logo-dark.svg"
                  alt="FZ Solid Production Monogram"
                  className="h-4/5 w-4/5 object-contain grayscale"
                />
              </div>

              <div className="hidden text-right font-mono text-xs text-neutral-700 md:block">
                <div className="font-semibold text-neutral-950">
                  [SOLID // PRODUCTION]
                </div>
                <div>BOOLEAN UNION COMPLETE</div>
                <div>SHIPPED MARK</div>
              </div>
            </div>

            {/* Angled Divider Line Visual */}
            <div
              aria-hidden="true"
              style={{
                left: `${split}%`,
                transform: "translateX(-50%) rotate(15deg)",
              }}
              className="pointer-events-none absolute -top-20 bottom-[-80px] w-[2px] bg-neutral-400 shadow-[0_0_20px_rgba(255,255,255,0.6)]"
            />

            {/* Bottom Scrubber Readout */}
            <div className="pointer-events-none absolute bottom-4 left-6 right-6 flex items-center justify-between font-mono text-[11px]">
              <span className="rounded-full bg-black/70 px-3 py-1 text-neutral-300 backdrop-blur-md">
                ← Blueprint Wireframe ({Math.round(split)}%)
              </span>
              <span className="rounded-full bg-neutral-900/90 px-3 py-1 text-white backdrop-blur-md">
                Production Solid ({Math.round(100 - split)}%) →
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
