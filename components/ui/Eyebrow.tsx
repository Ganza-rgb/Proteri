import type { CSSProperties, ReactNode } from "react";
import { BloomMark } from "./brand";

/**
 * The small label above every page and section title:
 * the blooming Proteri sunburst followed by a short word. Same everywhere.
 * The petals bloom when the label scrolls into view (see .eyebrow in proteri.css).
 */
export function Eyebrow({ children, delay = 0, className = "", style }: { children: ReactNode; delay?: number; className?: string; style?: CSSProperties }) {
  return (
    <p className={`eyebrow ${className}`} data-reveal style={{ "--d": `${delay}ms`, ...style } as CSSProperties}>
      <BloomMark />
      <span>{children}</span>
    </p>
  );
}
