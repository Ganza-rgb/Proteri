"use client";

import { useId, useState } from "react";
import { Words } from "@/components/ui";

type QA = { q: string; a: string };

export default function Faq({ title, items, grey = true }: { title: string; items: QA[]; grey?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <section id="faq" className={`section center${grey ? " on-grey" : ""}`}>
      <div className="wrap">
        <Words text={title} className="t-h2" />
        <div className="faq" data-reveal>
          {items.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className="faq__item" data-open={on || undefined}>
                <button className="faq__q" aria-expanded={on} aria-controls={`${uid}-${i}`} onClick={() => setOpen(on ? null : i)}>
                  <span>{f.q}</span>
                  <span aria-hidden="true" />
                </button>
                <div className="faq__a" id={`${uid}-${i}`} role="region">
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
