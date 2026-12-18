"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/** "PROTÉGER LE RIZ": the pieces marked false fade away, leaving PROT·E·RI = PROTERI. */
export const NAME: [string, boolean][] = [
  ["PROT", true],
  ["ÉGER L", false],
  ["E", true],
  [" ", false],
  ["RI", true],
  ["Z", false],
];
const KEEP = NAME.filter(([, keep]) => keep).map(([s]) => s);

type Props = {
  /** Accessible name; leave empty when a parent (e.g. the logo link) already names it. */
  label?: string;
  as?: "h1" | "span";
  className?: string;
  /** true: play once when mounted (navbar, i.e. on refresh). false: play when scrolled into view (MotionRoot). */
  playOnMount?: boolean;
};

/**
 * "PROTÉGER LE RIZ" -> PROTERI, animated with transform + opacity only (smooth, no re-layout):
 * two stacked layers — the light sentence and the heavy wordmark. The kept letters of the
 * sentence slide to their exact spot in the wordmark, then the wordmark fades in over them.
 * Styles: .morph in proteri.css.
 */
export function NameMorph({ label, as: Tag = "span", className = "", playOnMount = false }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const from = root.querySelectorAll<HTMLElement>(".morph__from .keep");
    const to = root.querySelectorAll<HTMLElement>(".morph__to span");

    // offsetLeft/offsetWidth ignore transforms, so re-measuring mid-animation stays correct
    const measure = () =>
      from.forEach((a, k) => {
        const b = to[k];
        const dx = b.offsetLeft + b.offsetWidth / 2 - (a.offsetLeft + a.offsetWidth / 2);
        a.style.setProperty("--x", `${dx}px`);
      });

    let alive = true;
    measure();
    const fonts = document.fonts?.ready ?? Promise.resolve();
    fonts.then(() => {
      if (!alive) return;
      measure();
      // wait a frame so the start state is painted, then play
      if (playOnMount) requestAnimationFrame(() => alive && root.setAttribute("data-in", ""));
    });
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    return () => {
      alive = false;
      ro.disconnect();
    };
  }, [playOnMount]);

  let k = 0;
  return (
    <Tag
      ref={ref as never}
      className={`morph ${className}`}
      {...(playOnMount ? {} : { "data-reveal": "fade" })}
      {...(label ? { "aria-label": label } : { "aria-hidden": true })}
    >
      <span className="morph__from" aria-hidden="true">
        {NAME.map(([s, keep], i) => (
          <span key={i} className={keep ? "keep" : "drop"} style={{ "--i": keep ? k++ : i } as CSSProperties}>
            {s}
          </span>
        ))}
      </span>
      <span className="morph__to" aria-hidden="true">
        {KEEP.map((s, i) => (
          <span key={i}>{s}</span>
        ))}
      </span>
    </Tag>
  );
}
