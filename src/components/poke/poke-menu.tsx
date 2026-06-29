"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { playMove, playSelect } from "./use-sfx";

export interface MenuOption {
  id: string;
  label: string;
  star?: boolean;
}

interface PokeMenuProps {
  options: readonly MenuOption[];
  onSelect: (id: string) => void;
  className?: string;
}

/**
 * Pokémon-style option list with a moving `▶` cursor. Arrow keys move the
 * cursor, Enter/Space selects; hovering moves the cursor and clicking selects.
 */
export function PokeMenu({ options, onSelect, className }: PokeMenuProps) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  // Drive the cursor from the keyboard anywhere on the page — no click needed.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        playMove();
        setActive((a) => (a + 1) % options.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        playMove();
        setActive((a) => (a - 1 + options.length) % options.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        playSelect();
        setActive((a) => {
          onSelect(options[a].id);
          return a;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [options, onSelect]);

  return (
    <ul
      ref={listRef}
      role="menu"
      aria-label="What do you want to learn about?"
      className={cn(
        "font-pixel text-[10px] leading-none outline-none sm:text-xs",
        className
      )}
    >
      {options.map((opt, i) => (
        <li key={opt.id} role="none">
          <button
            type="button"
            role="menuitem"
            onMouseEnter={() =>
              setActive((prev) => {
                if (prev !== i) playMove();
                return i;
              })
            }
            onClick={() => {
              playSelect();
              onSelect(opt.id);
            }}
            className={cn(
              "flex w-full items-center gap-2 whitespace-nowrap py-2.5 pr-2 text-left transition-colors",
              active === i
                ? "text-primary"
                : "text-foreground/70 hover:text-foreground"
            )}
          >
            <span
              aria-hidden
              className={cn(
                "w-3 shrink-0",
                active === i ? "animate-bob opacity-100" : "opacity-0"
              )}
            >
              ▶
            </span>
            <span>
              {opt.star ? "★ " : ""}
              {opt.label}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
