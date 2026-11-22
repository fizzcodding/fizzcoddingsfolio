import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";

export interface ScrambleTextHandle {
  start: () => void;
  reset: () => void;
}

export interface ScrambleTextProps {
  text: string;
  scrambleSpeed?: number;
  scrambledLetterCount?: number;
  characters?: string;
  className?: string;
  scrambledClassName?: string;
  autoStart?: boolean;
  delay?: number;
  onStart?: () => void;
  onComplete?: () => void;
}

const DEFAULT_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-°·";

export const ScrambleText = forwardRef<ScrambleTextHandle, ScrambleTextProps>(
  (
    {
      text,
      scrambleSpeed = 30,
      scrambledLetterCount = 3,
      characters = DEFAULT_CHARS,
      className,
      scrambledClassName,
      autoStart = true,
      delay = 0,
      onStart,
      onComplete,
    },
    ref
  ) => {
    const [revealed, setRevealed] = useState("");
    const [scrambled, setScrambled] = useState("");
    const timerRef = useRef<number | null>(null);
    const delayRef = useRef<number | null>(null);

    const stop = useCallback(() => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (delayRef.current !== null) {
        window.clearTimeout(delayRef.current);
        delayRef.current = null;
      }
    }, []);

    const start = useCallback(() => {
      stop();
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        setRevealed(text);
        setScrambled("");
        onComplete?.();
        return;
      }

      const run = () => {
        onStart?.();
        let pos = 0;
        let subTick = 0;

        timerRef.current = window.setInterval(() => {
          subTick += 1;
          if (subTick % 2 === 0) {
            pos += 1;
          }
          const rev = text.slice(0, pos);
          const left = Math.min(scrambledLetterCount, text.length - pos);
          let scr = "";
          for (let i = 0; i < left; i++) {
            scr += characters[Math.floor(Math.random() * characters.length)];
          }
          setRevealed(rev);
          setScrambled(scr);

          if (pos >= text.length) {
            stop();
            setRevealed(text);
            setScrambled("");
            onComplete?.();
          }
        }, scrambleSpeed);
      };

      if (delay > 0) {
        delayRef.current = window.setTimeout(run, delay);
      } else {
        run();
      }
    }, [
      text,
      scrambleSpeed,
      scrambledLetterCount,
      characters,
      delay,
      onStart,
      onComplete,
      stop,
    ]);

    const reset = useCallback(() => {
      stop();
      setRevealed("");
      setScrambled("");
    }, [stop]);

    useImperativeHandle(ref, () => ({ start, reset }), [start, reset]);

    useEffect(() => {
      if (autoStart) start();
      return stop;
    }, [autoStart, start, stop]);

    return (
      <span className="inline-block" aria-label={text}>
        <span className={cn(className)}>{revealed}</span>
        {scrambled && (
          <span className={cn("text-neutral-500", scrambledClassName)} aria-hidden="true">
            {scrambled}
          </span>
        )}
      </span>
    );
  }
);
ScrambleText.displayName = "ScrambleText";
