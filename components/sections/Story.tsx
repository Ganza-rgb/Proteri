"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Unit } from "@/components/product/Unit";
import { story } from "@/lib/content";

/**
 * Sticky scroll story: the unit stays pinned while scrolling switches on
 * sound, then light, then motion.
 */
export default function Story() {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      setProgress(Math.min(1, Math.max(0, -r.top / total)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const phase = Math.min(story.length - 1, Math.floor(progress * story.length));
  const key = story[phase].key;

  return (
    <section ref={ref} id="story" className="story on-dark" aria-label="How Proteri protects your field">
      <div className="story__pin">
        <div className="story__text">
          <p className="t-eyebrow story__eyebrow">How it protects</p>
          {story.map((s, i) => (
            <div key={s.key} className="story__phase" data-on={i === phase || undefined}>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </div>
          ))}
          <div className="story__bars" aria-hidden="true">
            {story.map((s, i) => {
              const f = Math.min(1, Math.max(0, progress * story.length - i));
              return <i key={s.key} style={{ "--f": f } as CSSProperties} />;
            })}
          </div>
        </div>
        <div className="story__visual">
          <Unit id="story" viewBox="-280 -290 560 880" fx={{ sound: key === "sound", light: key === "light", motion: key === "motion" }} />
        </div>
      </div>
    </section>
  );
}
