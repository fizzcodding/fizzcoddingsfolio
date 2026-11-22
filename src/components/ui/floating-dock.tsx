import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  MotionValue,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotionSync } from "@/components/ui/reveal";

export interface FloatingDockItem {
  title: string;
  icon: React.ReactNode;
  href: string;
  active?: boolean;
}

export function FloatingDock({
  items,
  position = "bottom",
  desktopClassName,
  mobileClassName,
}: {
  items: FloatingDockItem[];
  position?: "bottom" | "top";
  desktopClassName?: string;
  mobileClassName?: string;
}) {
  return (
    <>
      <FloatingDockDesktop
        items={items}
        position={position}
        className={desktopClassName}
      />
      <FloatingDockMobile
        items={items}
        position={position}
        className={mobileClassName}
      />
    </>
  );
}

function FloatingDockMobile({
  items,
  position = "bottom",
  className,
}: {
  items: FloatingDockItem[];
  position?: "bottom" | "top";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const isTop = position === "top";

  return (
    <div className={cn("relative block md:hidden", className)}>
      <AnimatePresence>
        {open && (
          <motion.div
            layoutId="fz-nav-mobile"
            className={cn(
              "absolute inset-x-0 flex flex-col items-end gap-1.5",
              isTop ? "top-full mt-2" : "bottom-full mb-2",
            )}
          >
            {items.map((item, idx) => (
              <motion.a
                key={item.title}
                href={item.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: isTop ? -10 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{
                  opacity: 0,
                  y: isTop ? -10 : 10,
                  transition: { delay: idx * 0.025 },
                }}
                transition={{ delay: (items.length - 1 - idx) * 0.025 }}
                aria-current={item.active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2.5 rounded-full px-3.5 py-2 backdrop-blur-2xl shadow-2xl transition-colors",
                  item.active
                    ? "bg-white text-black"
                    : "bg-[#141416]/90 text-white",
                )}
              >
                <span className="text-xs font-medium">{item.title}</span>
                <span className="flex h-4 w-4 items-center justify-center">
                  {item.icon}
                </span>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle navigation dock"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#141416]/90 text-white backdrop-blur-2xl shadow-2xl"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
    </div>
  );
}

function FloatingDockDesktop({
  items,
  position = "bottom",
  className,
}: {
  items: FloatingDockItem[];
  position?: "bottom" | "top";
  className?: string;
}) {
  const mouseX = useMotionValue(Infinity);
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);
  const reduced = usePrefersReducedMotionSync();
  const isTop = position === "top";

  return (
    <motion.nav
      aria-label="Floating dock navigation"
      onMouseMove={(e) => {
        if (!reduced) mouseX.set(e.clientX);
      }}
      onMouseLeave={() => {
        mouseX.set(Infinity);
        setHoveredTitle(null);
      }}
      className={cn(
        "relative mx-auto hidden h-16 items-center gap-2 rounded-full bg-[#111113]/82 px-3.5 backdrop-blur-2xl shadow-[0_20px_54px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,0.14)] md:flex",
        className,
      )}
    >
      {items.map((item) => (
        <IconContainer
          mouseX={mouseX}
          isTop={isTop}
          reduced={reduced}
          isHovered={hoveredTitle === item.title}
          active={!!item.active}
          onHoverStart={() => setHoveredTitle(item.title)}
          key={item.title}
          {...item}
        />
      ))}
    </motion.nav>
  );
}

function IconContainer({
  mouseX,
  isTop,
  reduced,
  isHovered,
  active,
  onHoverStart,
  title,
  icon,
  href,
}: {
  mouseX: MotionValue<number>;
  isTop: boolean;
  reduced: boolean;
  isHovered: boolean;
  active: boolean;
  onHoverStart: () => void;
  title: string;
  icon: React.ReactNode;
  href: string;
}) {
  const slotRef = useRef<HTMLAnchorElement>(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = slotRef.current?.getBoundingClientRect();
    if (!bounds) return 9999;
    return val - (bounds.left + bounds.width / 2);
  });

  const scaleTransform = useTransform(distance, [-110, 0, 110], [1, 1.32, 1]);
  const liftTransform = useTransform(
    distance,
    [-110, 0, 110],
    [0, isTop ? 5 : -5, 0],
  );

  const scale = useSpring(scaleTransform, {
    mass: 0.25,
    stiffness: 260,
    damping: 24,
  });
  const y = useSpring(liftTransform, {
    mass: 0.25,
    stiffness: 260,
    damping: 24,
  });

  const isExternal = /^https?:/.test(href);

  return (
    <a
      ref={slotRef}
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-label={title}
      aria-current={active ? "page" : undefined}
      data-cursor={title}
      onMouseEnter={onHoverStart}
      onFocus={onHoverStart}
      className="relative flex h-11 w-11 items-center justify-center"
    >
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: isTop ? -6 : 6, scale: 0.92, x: "-50%" }}
            animate={{ opacity: 1, y: 0, scale: 1, x: "-50%" }}
            exit={{ opacity: 0, y: isTop ? -4 : 4, scale: 0.94, x: "-50%" }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "pointer-events-none absolute left-1/2 z-20 w-fit whitespace-pre rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-black shadow-lg",
              isTop ? "top-full mt-3" : "bottom-full mb-3",
            )}
          >
            {title}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fluid liquid highlight pill gliding smoothly between hovered icons */}
      <motion.div
        style={reduced ? undefined : { scale, y }}
        className="relative flex h-10 w-10 items-center justify-center rounded-full"
      >
        {isHovered && (
          <motion.span
            layoutId="fz-dock-liquid-pill"
            transition={{ type: "spring", stiffness: 320, damping: 28, mass: 0.6 }}
            className="absolute inset-0 rounded-full bg-white shadow-[0_6px_22px_rgba(255,255,255,0.28)]"
          />
        )}
        {!isHovered && (
          <span
            className={cn(
              "absolute inset-0 rounded-full transition-colors duration-300",
              active ? "bg-white/[0.16]" : "bg-white/[0.07]",
            )}
          />
        )}
        <div
          className={cn(
            "relative z-10 flex h-[18px] w-[18px] items-center justify-center transition-colors duration-200",
            isHovered ? "text-black" : active ? "text-white" : "text-neutral-200",
          )}
        >
          {icon}
        </div>
        {active && !isHovered && (
          <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-white" />
        )}
      </motion.div>
    </a>
  );
}
