import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TooltipPreviewProps {
  href: string;
  title: string;
  description?: string;
  image?: string;
  favicon?: string;
  tag?: string;
  children: React.ReactNode;
  className?: string;
}

export function TooltipPreview({
  href,
  title,
  description,
  image,
  favicon,
  tag,
  children,
  className,
}: TooltipPreviewProps) {
  const [open, setOpen] = useState(false);
  const timer = useRef<number | null>(null);

  const show = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setOpen(true);
  };

  const hide = () => {
    timer.current = window.setTimeout(() => setOpen(false), 120);
  };

  const isExternal = /^https?:/.test(href);
  let hostname = "fizzcodding";
  try {
    hostname = isExternal ? new URL(href).hostname.replace(/^www\./, "") : "fizzcodding";
  } catch {
    hostname = "fizzcodding";
  }

  return (
    <span
      className="relative inline-block"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        data-cursor={title}
        className={cn(
          "group inline-flex items-baseline gap-0.5 font-semibold text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-950",
          className
        )}
      >
        <span>{children}</span>
        <ArrowUpRight className="inline h-3 w-3 shrink-0 translate-y-[1px] opacity-50 transition-transform group-hover:translate-x-[1px] group-hover:-translate-y-[1px] group-hover:opacity-100" />
      </a>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-3 w-72 -translate-x-1/2 overflow-hidden rounded-2xl bg-neutral-950 text-left text-white shadow-[0_20px_50px_rgba(0,0,0,0.35)]"
          >
            {image && (
              <div className="relative h-32 w-full overflow-hidden bg-white p-4">
                <img
                  src={image}
                  alt={title}
                  className="h-full w-full object-contain"
                />
                {tag && (
                  <span className="absolute right-2.5 top-2.5 rounded-full bg-neutral-950 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-white">
                    {tag}
                  </span>
                )}
              </div>
            )}
            <div className="p-4">
              <div className="flex items-center gap-2">
                {favicon ? (
                  <img
                    src={favicon}
                    alt=""
                    className="h-4 w-4 shrink-0 rounded-sm object-contain grayscale"
                  />
                ) : (
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/10 font-mono text-[9px] font-semibold uppercase text-white">
                    {title.charAt(0)}
                  </span>
                )}
                <span className="truncate text-xs font-semibold tracking-tight text-white">
                  {title}
                </span>
                <span className="ml-auto font-mono text-[9.5px] text-neutral-500">
                  {hostname}
                </span>
              </div>
              {description && (
                <p className="mt-2 line-clamp-3 text-[11.5px] leading-relaxed text-neutral-400">
                  {description}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
