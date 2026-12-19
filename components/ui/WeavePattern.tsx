import { useId } from "react";
import { cn } from "@/lib/cn";

/**
 * Warp and weft threads: ivory horizontals drifting left, bronze verticals drifting up.
 * The gaps in each thread read as the over/under of a weave.
 */
export function WeavePattern({ className, animated = true }: { className?: string; animated?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg aria-hidden="true" className={cn("h-full w-full", className)}>
      <defs>
        <pattern id={`weft-${id}`} width="60" height="28" patternUnits="userSpaceOnUse">
          <path d="M0 14H44" stroke="rgba(233,229,222,0.09)" strokeWidth="1" />
        </pattern>
        <pattern id={`warp-${id}`} width="28" height="60" patternUnits="userSpaceOnUse">
          <path d="M14 16V60" stroke="rgba(165,140,112,0.16)" strokeWidth="1" />
        </pattern>
      </defs>
      <g className={animated ? "animate-weft" : undefined}>
        <rect width="140%" height="100%" fill={`url(#weft-${id})`} />
      </g>
      <g className={animated ? "animate-warp" : undefined}>
        <rect width="100%" height="140%" fill={`url(#warp-${id})`} />
      </g>
    </svg>
  );
}
