import type { CSSProperties } from "react";
import { Petals, Words } from "@/components/ui";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function SunArt() {
  return (
    <div className="sun-art" aria-hidden="true">
      <div className="sun-art__beam" />
      <svg className="sun-art__burst" viewBox="-100 -100 200 200">
        <Petals />
      </svg>
      <svg className="sun-art__panel" viewBox="0 0 400 70">
        <defs>
          <linearGradient id="sa-glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2a3140" />
            <stop offset="1" stopColor="#07090c" />
          </linearGradient>
        </defs>
        <polygon points="40,0 360,0 400,56 0,56" fill="url(#sa-glass)" />
        <path d="M120 0 L100 56 M200 0 L200 56 M280 0 L300 56 M20 28 L380 28" stroke="#3b4456" strokeWidth="1.5" />
        <polygon points="70,0 130,0 70,56 10,56" fill="#fff" opacity=".08" />
        <rect x="0" y="56" width="400" height="8" fill="#2c2c30" />
      </svg>
    </div>
  );
}

const blips: [string, string, string][] = [
  ["30%", "28%", "0s"],
  ["70%", "62%", "1.1s"],
  ["38%", "74%", "2s"],
];

export default function Features() {
  return (
    <section id="features" className="section on-grey">
      <div className="wrap">
        <div className="center">
          <Words text={"Built to just work."} className="t-h2" />
        </div>

        <div className="bento">
          <article className="tile tile--wide tile--dark" data-reveal style={d(0)}>
            <h3>Solar powered.</h3>
            <p>No cables. No fuel. No bills.</p>
            <div className="tile__art">
              <SunArt />
            </div>
          </article>

          <article className="tile tile--third" data-reveal style={d(100)}>
            <h3>Non-lethal.</h3>
            <p>Scares birds. Never harms them.</p>
            <div className="tile__art">
              <div className="calm" aria-hidden="true">
                <svg viewBox="0 0 40 16" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 10 Q11 0 20 10 Q29 0 38 10" />
                </svg>
              </div>
            </div>
          </article>

          <article className="tile tile--third" data-reveal style={d(0)}>
            <h3>Smart sensor.</h3>
            <p>Wakes up when birds arrive.</p>
            <div className="tile__art">
              <div className="radar" aria-hidden="true">
                {blips.map(([l, t, delay]) => (
                  <i key={l} style={{ left: l, top: t, animationDelay: delay }} />
                ))}
              </div>
            </div>
          </article>

          <article className="tile tile--third" data-reveal style={d(100)}>
            <h3>Always changing.</h3>
            <p>Birds never get used to it.</p>
            <div className="tile__art">
              <div className="eq" aria-hidden="true">
                {[0.1, 0.5, 0.2, 0.7, 0.35, 0.9, 0.15, 0.6, 0.3].map((x, i) => (
                  <i key={i} style={{ "--d": `${-x * 1.1}s` } as CSSProperties} />
                ))}
              </div>
            </div>
          </article>

          <article className="tile tile--third" data-reveal style={d(200)}>
            <h3>Set and forget.</h3>
            <p>We install, check and repair.</p>
            <div className="tile__art">
              <div className="toggle" aria-hidden="true" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
