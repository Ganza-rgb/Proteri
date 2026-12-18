export const PETAL = "M0 -22 L-17 -70 A18 18 0 1 1 17 -70Z";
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

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <a href={href} className="logo" aria-label="Proteri home">
      <Sunburst />
      PROTERI
    </a>
  );
}

export const Chevron = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 3.5 4.5 4.5L6 12.5" />
  </svg>
);
