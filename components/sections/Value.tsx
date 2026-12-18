import type { CSSProperties } from "react";
import { Sunburst, Words } from "@/components/ui";
import { compare } from "@/lib/content";

export default function Value() {
  return (
    <section id="value" className="section center">
      <div className="wrap">
        <Words text={"Cheaper than a guard.\nBetter, too."} className="t-h2" />
        <p className="t-lead" data-reveal style={{ "--d": "200ms", marginTop: 20 } as CSSProperties}>
          One monthly fee. Installation and upkeep included.
        </p>

        <div className="versus">
          <div className="versus__col versus__col--them" data-reveal="left">
            <h3>Human guard</h3>
            <ul>
              {compare.map((c) => (
                <li key={c.guard}>
                  <b aria-hidden="true">–</b>
                  {c.guard}
                </li>
              ))}
            </ul>
          </div>
          <div className="versus__col versus__col--us" data-reveal="right" style={{ "--d": "120ms" } as CSSProperties}>
            <h3>
              <Sunburst /> Proteri
            </h3>
            <ul>
              {compare.map((c) => (
                <li key={c.proteri}>
                  <b aria-hidden="true">✓</b>
                  {c.proteri}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
