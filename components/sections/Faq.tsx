"use client";

import { useState } from "react";
import { Words } from "@/components/ui";
import { faq } from "@/lib/content";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section on-grey center">
      <div className="wrap">
        <Words text="Questions." className="t-h2" />
        <div className="faq" data-reveal>
          {faq.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className="faq__item" data-open={on || undefined}>
                <button className="faq__q" aria-expanded={on} aria-controls={`faq-${i}`} onClick={() => setOpen(on ? null : i)}>
                  <span>{f.q}</span>
                  <span aria-hidden="true" />
                </button>
                <div className="faq__a" id={`faq-${i}`} role="region">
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
