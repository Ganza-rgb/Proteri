import type { CSSProperties } from "react";
import { Sunburst } from "@/components/ui";

const cards = [
  { tone: "sun", title: "For farmers.", text: "Your days back. Your harvest safe." },
  { tone: "ink", title: "For cooperatives.", text: "One contract for the whole valley." },
];

export default function Audience() {
  return (
    <section className="section">
      <div className="wrap duo">
        {cards.map((c, i) => (
          <article key={c.title} className={`duo__card duo__card--${c.tone}`} data-reveal style={{ "--d": `${i * 120}ms` } as CSSProperties}>
            <Sunburst className="duo__burst" />
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
