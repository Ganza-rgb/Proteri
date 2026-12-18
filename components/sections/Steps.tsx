import type { CSSProperties } from "react";
import { Words } from "@/components/ui";
import type { Dict } from "@/lib/i18n";

export default function Steps({ t }: { t: Dict["steps"] }) {
  return (
    <section className="section on-grey center">
      <div className="wrap">
        <Words text={t.title} className="t-h2" />
        <div className="steps" role="list" data-reveal="fade">
          <span className="steps__line" aria-hidden="true" />
          {t.items.map((s, i) => (
            <div key={s.t} role="listitem" className="step" style={{ "--d": `${300 + i * 550}ms` } as CSSProperties}>
              <span className="step__n">{i + 1}</span>
              <h3>{s.t}</h3>
              <p>{s.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
