import { cn } from "@/lib/utils";

/**
 * Asymmetric, slightly-uneven corner radii give a hand-drawn (Claude-sketch)
 * feel using a real, always-visible CSS border — no fragile SVG filters.
 */
const SKETCH_RADIUS =
  "1.5rem 1.1rem 1.6rem 1.2rem / 1.2rem 1.6rem 1.1rem 1.5rem";

interface HandDrawnBoxProps {
  children: React.ReactNode;
  /** classes on the outer wrapper (sizing, positioning) */
  className?: string;
  /** classes on the inner content surface (padding, etc.) */
  contentClassName?: string;
}

export function HandDrawnBox({
  children,
  className,
  contentClassName,
}: HandDrawnBoxProps) {
  return (
    <div className={cn("relative", className)}>
      <div
        style={{ borderRadius: SKETCH_RADIUS }}
        className={cn(
          "relative border-[2.5px] border-foreground bg-card text-card-foreground",
          contentClassName
        )}
      >
        {children}
      </div>
    </div>
  );
}
