import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

export interface RoleKeyBinding {
  key: string;
  title: string;
  detail: string;
  disabled?: boolean;
}

export interface KeyboardProps {
  className?: string;
  enableSound?: boolean;
  showPreview?: boolean;
  activeRoleKey?: string;
  roleBindings?: RoleKeyBinding[];
  onKeyTrigger?: (key: string) => void;
}

const ROWS: { label: string; code: string; width?: string }[][] = [
  [
    { label: "esc", code: "Escape", width: "w-12" },
    { label: "1", code: "1" },
    { label: "2", code: "2" },
    { label: "3", code: "3" },
    { label: "4", code: "4" },
    { label: "5", code: "5" },
    { label: "6", code: "6" },
    { label: "7", code: "7" },
    { label: "8", code: "8" },
    { label: "9", code: "9" },
    { label: "0", code: "0" },
    { label: "-", code: "-" },
    { label: "del", code: "Backspace", width: "w-16" },
  ],
  [
    { label: "tab", code: "Tab", width: "w-14" },
    { label: "Q", code: "q" },
    { label: "W", code: "w" },
    { label: "E", code: "e" },
    { label: "R", code: "r" },
    { label: "T", code: "t" },
    { label: "Y", code: "y" },
    { label: "U", code: "u" },
    { label: "I", code: "i" },
    { label: "O", code: "o" },
    { label: "P", code: "p" },
    { label: "[", code: "[" },
    { label: "]", code: "]" },
  ],
  [
    { label: "caps", code: "CapsLock", width: "w-16" },
    { label: "A", code: "a" },
    { label: "S", code: "s" },
    { label: "D", code: "d" },
    { label: "F", code: "f" },
    { label: "G", code: "g" },
    { label: "H", code: "h" },
    { label: "J", code: "j" },
    { label: "K", code: "k" },
    { label: "L", code: "l" },
    { label: ";", code: ";" },
    { label: "return", code: "Enter", width: "w-20" },
  ],
  [
    { label: "shift", code: "Shift", width: "w-20" },
    { label: "Z", code: "z" },
    { label: "X", code: "x" },
    { label: "C", code: "c" },
    { label: "V", code: "v" },
    { label: "B", code: "b" },
    { label: "N", code: "n" },
    { label: "M", code: "m" },
    { label: ",", code: "," },
    { label: ".", code: "." },
    { label: "shift", code: "ShiftRight", width: "w-20" },
  ],
  [
    { label: "fn", code: "Fn", width: "w-12" },
    { label: "ctrl", code: "Control", width: "w-12" },
    { label: "opt", code: "Alt", width: "w-12" },
    { label: "cmd", code: "Meta", width: "w-14" },
    { label: "", code: " ", width: "flex-1 min-w-[9rem]" },
    { label: "cmd", code: "MetaRight", width: "w-14" },
    { label: "opt", code: "AltRight", width: "w-12" },
  ],
];

function playMechClick(ctxRef: React.MutableRefObject<AudioContext | null>) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") ctx.resume();

    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.02);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1800 + Math.random() * 350;
    filter.Q.value = 2.0;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);

    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(170, now);
    osc.frequency.exponentialRampToValueAtTime(64, now + 0.028);
    oscGain.gain.setValueAtTime(0.09, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.032);
  } catch {}
}

export function Keyboard({
  className,
  enableSound = true,
  showPreview = true,
  activeRoleKey,
  roleBindings = [],
  onKeyTrigger,
}: KeyboardProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const [soundOn, setSoundOn] = useState(enableSound);
  const [pressed, setPressed] = useState<Set<string>>(new Set());
  const [lastPreview, setLastPreview] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const bindingMap = new Map(
    roleBindings.map((b) => [b.key.toLowerCase(), b])
  );

  const trigger = useCallback(
    (code: string, display: string) => {
      const norm = code.toLowerCase();
      const matchedRole = bindingMap.get(norm);
      if (matchedRole?.disabled) return;

      if (soundOn) playMechClick(audioRef);
      setPressed((prev) => new Set(prev).add(norm));
      if (matchedRole) {
        setLastPreview(`${display.toUpperCase()} — ${matchedRole.title}`);
        onKeyTrigger?.(norm);
      } else {
        setLastPreview(display.toUpperCase());
      }
      window.setTimeout(() => {
        setPressed((prev) => {
          const next = new Set(prev);
          next.delete(norm);
          return next;
        });
      }, 160);
    },
    [soundOn, onKeyTrigger, bindingMap]
  );

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      trigger(e.key, e.key === " " ? "SPACE" : e.key);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isVisible, trigger]);

  return (
    <div ref={wrapRef} className={cn("w-full select-none", className)}>
      {showPreview && (
        <div className="mb-4 flex items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="flex h-8 w-full min-w-0 items-center rounded-lg bg-white/[0.06] px-3 font-mono text-xs text-neutral-200 sm:px-3.5">
              <AnimatePresence mode="wait">
                <motion.span
                  key={lastPreview ?? activeRoleKey ?? "idle"}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.14 }}
                  className="truncate"
                >
                  {lastPreview ?? "Press any key A – Z to inspect discipline"}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white/[0.06] px-2.5 py-1.5 font-mono text-[11px] text-neutral-400 transition-colors hover:bg-white hover:text-black sm:px-3"
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5 text-white" /> : <VolumeX className="h-3.5 w-3.5" />}
            {soundOn ? "Sound On" : "Muted"}
          </button>
        </div>
      )}

      <div
        data-cursor="Press A – Z"
        className="overflow-x-auto rounded-2xl bg-[#111113] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.6)] sm:p-5"
      >
        <div className="min-w-[520px] space-y-1.5 sm:min-w-[580px] sm:space-y-2">
          {ROWS.map((row, rIdx) => (
            <div key={rIdx} className="flex items-center gap-2">
              {row.map((k, kIdx) => {
                const norm = k.code.toLowerCase();
                const isDown = pressed.has(norm);
                const role = bindingMap.get(norm);
                const isDisabled = Boolean(role?.disabled);
                const isActiveRole =
                  activeRoleKey && activeRoleKey.toLowerCase() === norm && !isDisabled;

                return (
                  <motion.button
                    key={`${rIdx}-${kIdx}-${k.code}`}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => trigger(k.code, k.label)}
                    animate={{
                      y: isDown ? 2 : 0,
                      scale: isDown ? 0.97 : 1,
                    }}
                    transition={{ type: "spring", stiffness: 650, damping: 32 }}
                    className={cn(
                      "relative flex h-12 flex-col items-center justify-center rounded-xl font-mono text-xs transition-all",
                      k.width ?? "flex-1",
                      isDisabled
                        ? "bg-[#0b0b0d] text-neutral-700 opacity-35 cursor-not-allowed"
                        : isActiveRole
                          ? "bg-white text-black font-semibold shadow-[0_4px_20px_rgba(255,255,255,0.25)]"
                          : role
                            ? "bg-[#1a1a1e] text-neutral-200 shadow-[0_3px_0_0_#09090b] hover:bg-[#242429] hover:text-white"
                            : "bg-[#141417] text-neutral-500 shadow-[0_3px_0_0_#09090b] hover:text-neutral-300",
                      isDown && "shadow-none"
                    )}
                  >
                    <span className="leading-none">{k.label}</span>
                    {isDisabled && (
                      <span className="mt-1 text-[8px] uppercase tracking-wider text-neutral-600">
                        OFF
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
