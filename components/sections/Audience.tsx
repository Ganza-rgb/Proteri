import type { CSSProperties } from "react";
import { Sunburst } from "@/components/ui";
import type { Dict } from "@/lib/i18n";

const tones = ["sun", "ink"];

export default function Audience({ t }: { t: Dict["audience"] }) {
  return (
    <section className="section">
      <div className="wrap duo">
        {t.map((c, i) => (
          <article key={c.t} className={`duo__card duo__card--${tones[i % 2]}`} data-reveal style={{ "--d": `${i * 120}ms` } as CSSProperties}>
            <Sunburst className="duo__burst" />
            <h3>{c.t}</h3>
            <p>{c.p}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
