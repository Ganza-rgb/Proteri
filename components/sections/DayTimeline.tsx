import type { CSSProperties } from "react";
import { Sunburst } from "@/components/ui";

const START = 6;
const SPAN = 12; // 6:00 -> 18:00
const pct = (h: number) => `${((h - START) / SPAN) * 100}%`;

// Illustrative guard day: late start, long lunch, leaves early.
const GUARD: [number, number][] = [
  [7.5, 10],
  [10.75, 12.25],
  [13.75, 16.5],
];
// Gaps between shifts, where birds land.
const GAPS = [6.75, 10.375, 13, 17.25];

const Bird = () => (
  <svg viewBox="0 0 40 16" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 10 Q11 0 20 10 Q29 0 38 10" />
  </svg>
);

type Props = {
  label: string;
  ticks: string[];
  gap: string;
  guard: { name: string; note: string };
  proteri: { name: string; note: string };
};

/**
 * "A typical day": a sun crosses the sky while a playhead sweeps both rows.
 * The guard row has gaps where birds land; the Proteri row covers the whole day.
 */
export default function DayTimeline({ label, ticks, gap, guard, proteri }: Props) {
  return (
    <figure className="day" data-reveal="fade" aria-label={`${label}. ${guard.name}: ${guard.note}. ${proteri.name}: ${proteri.note}.`}>
      <figcaption className="day__cap">{label}</figcaption>
      <div className="day__stage" aria-hidden="true">
        <div className="day__sky">
          <svg viewBox="0 0 100 40" preserveAspectRatio="none">
            <path d="M0 40 Q50 -30 100 40" />
          </svg>
          <span className="day__sun">
            <Sunburst />
          </span>
        </div>

        <div className="day__row">
          <div className="day__label">
            <b>{guard.name}</b>
            <small>{guard.note}</small>
          </div>
          <div className="day__track">
            {GUARD.map(([a, b], i) => (
              <i key={a} className="day__seg" style={{ left: pct(a), width: pct(START + b - a), "--d": `${400 + i * 220}ms` } as CSSProperties} />
            ))}
            {GAPS.map((h, i) => (
              <span key={h} className="day__bird" title={gap} style={{ left: pct(h), "--d": `${1300 + i * 160}ms` } as CSSProperties}>
                <Bird />
              </span>
            ))}
          </div>
        </div>

        <div className="day__row day__row--us">
          <div className="day__label">
            <b>
              <Sunburst /> {proteri.name}
            </b>
            <small>{proteri.note}</small>
          </div>
          <div className="day__track">
            <i className="day__fill" />
          </div>
        </div>

        <div className="day__ticks">
          {ticks.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>

        <span className="day__head" />
      </div>
    </figure>
  );
}
