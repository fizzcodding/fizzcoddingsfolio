import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
  type SpringOptions,
} from "framer-motion";
import { cn } from "@/lib/utils";

export type CursorFollowSide = "top" | "bottom" | "left" | "right";
export type CursorFollowAlign = "start" | "center" | "end";

interface CursorContextValue {
  x: ReturnType<typeof useMotionValue<number>>;
  y: ReturnType<typeof useMotionValue<number>>;
  rotation: ReturnType<typeof useSpring>;
  scale: ReturnType<typeof useSpring>;
  visible: boolean;
  label: string | null;
  setLabel: (label: string | null) => void;
  global: boolean;
}

const CursorContext = createContext<CursorContextValue | null>(null);

export function useCursorContext() {
  return useContext(CursorContext);
}

export interface CursorProviderProps {
  children: React.ReactNode;
  global?: boolean;
  className?: string;
}

export function CursorProvider({
  children,
  global = true,
  className,
}: CursorProviderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [isTouch, setIsTouch] = useState(false);

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);

  const smoothX = useSpring(rawX, { damping: 42, stiffness: 460, mass: 0.7 });
  const smoothY = useSpring(rawY, { damping: 42, stiffness: 460, mass: 0.7 });

  const rawRot = useMotionValue(0);
  const rotation = useSpring(rawRot, { damping: 28, stiffness: 320, mass: 0.6 });

  const rawScale = useMotionValue(1);
  const scale = useSpring(rawScale, { damping: 30, stiffness: 420, mass: 0.5 });

  const lastPos = useRef({ x: 0, y: 0, t: 0 });
  const accumulatedAngle = useRef(0);
  const prevAngle = useRef(0);

  useEffect(() => {
    const coarse =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;
    setIsTouch(coarse);
    if (coarse || !global) return;

    document.body.classList.add("fz-custom-cursor");

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const now = performance.now();
      const dt = Math.max(8, now - lastPos.current.t);
      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      const speed = Math.hypot(dx, dy) / dt;

      if (speed > 0.14) {
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
        let diff = angle - prevAngle.current;
        if (diff > 180) diff -= 360;
        if (diff < -180) diff += 360;
        accumulatedAngle.current += diff * 0.25;
        accumulatedAngle.current = Math.max(
          -28,
          Math.min(28, accumulatedAngle.current)
        );
        prevAngle.current = angle;
        rawRot.set(accumulatedAngle.current);
      } else {
        accumulatedAngle.current *= 0.85;
        rawRot.set(accumulatedAngle.current);
      }

      lastPos.current = { x: e.clientX, y: e.clientY, t: now };
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const tagged = target?.closest?.("[data-cursor]") as HTMLElement | null;
      const nextLabel = tagged?.getAttribute("data-cursor") || null;
      setLabel(nextLabel);

      const interactive = target?.closest?.("a, button, [role='button']");
      rawScale.set(interactive ? 0.9 : 1);
    };

    const onDown = () => rawScale.set(0.76);
    const onUp = () => rawScale.set(1);
    const onLeave = () => {
      setVisible(false);
      setLabel(null);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("fz-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [global, rawX, rawY, rawRot, rawScale]);

  return (
    <CursorContext.Provider
      value={{
        x: smoothX,
        y: smoothY,
        rotation,
        scale,
        visible: visible && !isTouch,
        label,
        setLabel,
        global,
      }}
    >
      <div ref={containerRef} className={cn("relative", className)}>
        {children}
      </div>
    </CursorContext.Provider>
  );
}

export function Cursor({ className }: { className?: string }) {
  const ctx = useCursorContext();
  if (!ctx || !ctx.visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed left-0 top-0 z-[9999] will-change-transform",
        className
      )}
      style={{
        x: ctx.x,
        y: ctx.y,
        rotate: ctx.rotation,
        scale: ctx.scale,
      }}
    >
      <svg
        width="24"
        height="26"
        viewBox="0 0 24 26"
        fill="none"
        className="-translate-x-[2px] -translate-y-[2px] drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
      >
        <path
          d="M3 2L20 12.8L11.8 14.8L7.8 22.8L3 2Z"
          fill="#111113"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}

export interface CursorFollowProps {
  children?: React.ReactNode;
  side?: CursorFollowSide;
  sideOffset?: number;
  align?: CursorFollowAlign;
  alignOffset?: number;
  transition?: SpringOptions;
  className?: string;
}

export function CursorFollow({
  children,
  side = "bottom",
  sideOffset = 16,
  align = "end",
  alignOffset = 8,
  transition = { stiffness: 500, damping: 50, bounce: 0 },
  className,
}: CursorFollowProps) {
  const ctx = useCursorContext();
  const followX = useSpring(-100, transition);
  const followY = useSpring(-100, transition);

  useEffect(() => {
    if (!ctx) return;
    const unsubX = ctx.x.on("change", (v) => followX.set(v));
    const unsubY = ctx.y.on("change", (v) => followY.set(v));
    return () => {
      unsubX();
      unsubY();
    };
  }, [ctx, followX, followY]);

  if (!ctx || !ctx.visible) return null;

  const content = ctx.label ?? children;

  const offsetX =
    side === "left"
      ? -sideOffset
      : side === "right"
        ? sideOffset
        : align === "start"
          ? -alignOffset
          : align === "end"
            ? alignOffset
            : 0;
  const offsetY =
    side === "top" ? -sideOffset : side === "bottom" ? sideOffset : 0;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9998] will-change-transform"
      style={{ x: followX, y: followY }}
    >
      <AnimatePresence mode="wait">
        {content && (
          <motion.div
            key={String(content)}
            initial={{ opacity: 0, scale: 0.88, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: -4 }}
            transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{
              transform: `translate(${offsetX}px, ${offsetY}px)`,
            }}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full bg-[#141416] px-3 py-1 text-[11px] font-medium tracking-tight text-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] ring-1 ring-white/15 whitespace-nowrap",
              className
            )}
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
