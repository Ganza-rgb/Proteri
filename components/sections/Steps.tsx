import type { CSSProperties } from "react";
import { Words } from "@/components/ui";
import { steps } from "@/lib/content";

export default function Steps() {
  return (
    <section className="section on-grey center">
      <div className="wrap">
        <Words text={"Three steps.\nZero effort."} className="t-h2" />
        <div className="steps" role="list" data-reveal="fade">
          <span className="steps__line" aria-hidden="true" />
          {steps.map((s, i) => (
            <div key={s.title} role="listitem" className="step" style={{ "--d": `${300 + i * 550}ms` } as CSSProperties}>
              <span className="step__n">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
