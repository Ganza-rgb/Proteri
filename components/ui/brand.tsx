import type { CSSProperties } from "react";
import Link from "next/link";
import { NameMorph } from "./NameMorph";

export const PETAL ="M0 -22 L-17 -70 A18 18 0 1 1 17 -70Z";
export const PETAL_COLORS = ["#fdbf12", "#fdba12", "#fdb40f", "#ff8c05", "#fdb40c", "#ff7608", "#ff6f06", "#ff7a08"];

/** Sunburst petals for use inside another <svg>, drawn in a -100..100 box. */
export function Petals({ colors = PETAL_COLORS }: { colors?: string[] }) {
  return (
    <>
      {colors.map((c, i) => (
        <path key={i} d={PETAL} fill={c} transform={`rotate(${i * 45})`} />
      ))}
    </>
  );
}

export function Sunburst({ className, size }: { className?: string; size?: number }) {
  return (
    <svg className={className} width={size} height={size} viewBox="-100 -100 200 200" aria-hidden="true">
      <Petals />
    </svg>
  );
}

/**
 * Sunburst whose petals can bloom one after another (see .bloom in proteri.css).
 * Each petal is wrapped in a rotated <g> so CSS can scale the path itself.
 */
export function BloomMark({ className }: { className?: string }) {
  return (
    <svg className={`bloom ${className ?? ""}`} viewBox="-100 -100 200 200" aria-hidden="true">
      {PETAL_COLORS.map((c, i) => (
        <g key={i} transform={`rotate(${i * 45})`}>
          <path d={PETAL} fill={c} style={{ "--i": i } as CSSProperties} />
        </g>
      ))}
    </svg>
  );
}

/**
 * Wordmark. `animate` (navbar): plays the PROTÉGER LE RIZ -> PROTERI intro once on page load,
 * which means on refresh only, since the nav stays mounted between pages. Elsewhere: static.
 */
export function Logo({ href = "/", animate = false }: { href?: string; animate?: boolean }) {
  return (
    <Link href={href} className="logo" aria-label="Proteri">
      <BloomMark />
      {animate ? <NameMorph className="logo__morph" playOnMount /> : <span className="logo__word" aria-hidden="true">PROTERI</span>}
    </Link>
  );
}

export const Chevron = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 3.5 4.5 4.5L6 12.5" />
  </svg>
);
