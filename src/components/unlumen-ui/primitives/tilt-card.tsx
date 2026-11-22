import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TiltProps {
  children: React.ReactNode;
  rotationFactor?: number;
  className?: string;
}

export function Tilt({ children, rotationFactor = 9, className }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const springConfig = { stiffness: 260, damping: 26, mass: 0.7 };
  const sx = useSpring(mx, springConfig);
  const sy = useSpring(my, springConfig);

  const rotateX = useTransform(sy, [0, 1], [rotationFactor, -rotationFactor]);
  const rotateY = useTransform(sx, [0, 1], [-rotationFactor, rotationFactor]);

  const shineX = useTransform(sx, [0, 1], ["0%", "100%"]);
  const shineY = useTransform(sy, [0, 1], ["0%", "100%"]);
  const shineBg = useMotionTemplate`radial-gradient(360px circle at ${shineX} ${shineY}, rgba(0, 0, 0, 0.045), transparent 70%)`;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full w-full">
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={cn("relative h-full w-full will-change-transform", className)}
      >
        {children}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: shineBg }}
        />
      </motion.div>
    </div>
  );
}

export interface TiltCardProps {
  title: string;
  description?: string;
  badge?: string;
  badgeLabel?: string;
  price?: string;
  badgeVariant?: "default" | "success" | "warning";
  imageSrc?: string;
  imageAlt?: string;
  imageClassName?: string;
  visual?: React.ReactNode;
  href?: string;
  tiltProps?: Omit<TiltProps, "children" | "className">;
  className?: string;
  children?: React.ReactNode;
}

export function TiltCard({
  title,
  description,
  badge,
  badgeLabel,
  price,
  imageSrc,
  imageAlt = "",
  imageClassName,
  visual,
  href,
  tiltProps,
  className,
  children,
}: TiltCardProps) {
  const primaryBadge = badgeLabel ?? badge;

  const content = (
    <Tilt rotationFactor={tiltProps?.rotationFactor ?? 8}>
      <div
        data-cursor={title}
        className={cn(
          "group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-white p-7 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.09)]",
          className
        )}
      >
        <div>
          {(primaryBadge || price) && (
            <div className="mb-5 flex items-center justify-between gap-2">
              {primaryBadge ? (
                <span className="rounded-full bg-neutral-100 px-3 py-1 font-mono text-[11px] font-medium text-neutral-700">
                  {primaryBadge}
                </span>
              ) : (
                <span />
              )}
              {price && (
                <span className="rounded-full bg-neutral-900 px-3 py-1 font-mono text-[11px] font-medium text-white">
                  {price}
                </span>
              )}
            </div>
          )}

          {(imageSrc || visual) && (
            <div
              style={{ transform: "translateZ(24px)" }}
              className="relative mb-6 flex h-52 w-full items-center justify-center overflow-hidden rounded-xl bg-[#f7f7f5] p-6 transition-transform duration-300 group-hover:scale-[1.015]"
            >
              {visual ? (
                <div className="relative z-10 h-full w-full">{visual}</div>
              ) : (
                <img
                  src={imageSrc}
                  alt={imageAlt || title}
                  className={cn(
                    "relative z-10 max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105",
                    imageClassName
                  )}
                />
              )}
            </div>
          )}

          <div style={{ transform: "translateZ(16px)" }}>
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-xl font-semibold tracking-tight text-neutral-950">
                {title}
              </h3>
              <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-neutral-950" />
            </div>
            {description && (
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                {description}
              </p>
            )}
          </div>
        </div>

        {children && (
          <div
            style={{ transform: "translateZ(12px)" }}
            className="mt-5 pt-4 text-xs text-neutral-500"
          >
            {children}
          </div>
        )}
      </div>
    </Tilt>
  );

  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="block h-full w-full"
      >
        {content}
      </a>
    );
  }
  return content;
}
