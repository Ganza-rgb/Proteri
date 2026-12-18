"use client";

import { useEffect } from "react";

/**
 * Proteri motion layer — no animation library needed.
 *
 * Mount <MotionRoot /> once. Any element with `data-reveal` fades and lifts in
 * the first time it scrolls into view. Variants: data-reveal="up" (default),
 * "scale", "left", "right", "fade". Delay with style={{ "--d": "120ms" }}.
 * Visitors with reduced motion see everything immediately (see motion.css).
 */
export function MotionRoot() {
  useEffect(() => {
    const els = () => document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])");
    if (!("IntersectionObserver" in window)) {
      els().forEach((el) => el.setAttribute("data-in", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute("data-in", "");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 }
    );
    els().forEach((el) => io.observe(el));
    // pick up elements rendered later (e.g. after client navigation)
    const mo = new MutationObserver(() => els().forEach((el) => io.observe(el)));
    mo.observe(document.body, { childList: true, subtree: true });
    document.documentElement.classList.add("motion-ready");
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
