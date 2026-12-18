import type { CSSProperties } from "react";
import { Chevron, Sunburst, Words } from "@/components/ui";
import { Unit } from "@/components/product/Unit";

// [flight x, flight y, delay] for each bird leaving the field
const birds: [number, number, number][] = [
  [-420, -260, 0],
  [380, -300, 0.9],
  [-300, -380, 1.8],
  [460, -180, 2.6],
  [-480, -120, 3.4],
  [260, -400, 4.3],
];

const Bird = () => (
  <svg viewBox="0 0 40 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 10 Q11 0 20 10 Q29 0 38 10" />
  </svg>
);

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__copy">
        <p className="t-eyebrow" data-reveal style={{ "--d": "0ms" } as CSSProperties}>
          <Sunburst /> Proteri
        </p>
        <Words as="h1" className="t-hero" text={"Guards your rice.\nPowered by the sun."} start={120} />
        <p className="t-lead" data-reveal style={{ "--d": "600ms" } as CSSProperties}>
          Automated, non-lethal bird protection for rice farmers.
        </p>
        <div className="hero__ctas" data-reveal style={{ "--d": "750ms" } as CSSProperties}>
          <a className="btn" href="#contact">
            Book a free visit
          </a>
          <a className="link" href="#story">
            See how it works <Chevron />
          </a>
        </div>
      </div>

      <div className="hero__stage" data-reveal="scale" style={{ "--d": "300ms" } as CSSProperties}>
        <div className="hero__aura" />
        <Sunburst className="hero__halo" />
        <div className="birds" aria-hidden="true">
          {birds.map(([x, y, d], i) => (
            <span key={i} className="bird" style={{ "--fx": `${x}px`, "--fy": `${y}px`, "--delay": `${d}s` } as CSSProperties}>
              <Bird />
            </span>
          ))}
        </div>
        <div className="hero__unit">
          <Unit id="hero" fx={{ sound: true, motion: true }} />
        </div>
      </div>
    </section>
  );
}
