"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

interface TypewriterProps {
  text: string;
  /** ms per character */
  speed?: number;
  /** ms to wait before typing starts */
  startDelay?: number;
  className?: string;
  /** show the blinking block cursor */
  cursor?: boolean;
  onDone?: () => void;
}

/**
 * Types out `text` one character at a time with a blinking block cursor — the
 * Pokémon dialogue-box effect. Restarts whenever `text` changes.
 */
export function Typewriter({
  text,
  speed = 28,
  startDelay = 0,
  className,
  cursor = true,
  onDone,
}: TypewriterProps) {
  const [count, setCount] = useState(0);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    setCount(0);
    let i = 0;
    let interval: ReturnType<typeof setInterval>;
    const startTimer = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) {
          clearInterval(interval);
          onDoneRef.current?.();
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(startTimer);
      clearInterval(interval);
    };
  }, [text, speed, startDelay]);

  const done = count >= text.length;

  return (
    <span className={className}>
      {text.slice(0, count)}
      {cursor && (
        <span
          aria-hidden
          className={cn(
            "ml-0.5 inline-block -mb-[0.1em] w-[0.55ch] bg-foreground align-baseline",
            "h-[1em]",
            done && "animate-blink"
          )}
        />
      )}
    </span>
  );
}
