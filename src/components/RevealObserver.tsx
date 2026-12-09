"use client";

import { useEffect } from "react";

/**
 * Adds .is-in to [data-reveal] and [data-wipe] elements once they enter the viewport.
 * A [data-wipe] element is fully clipped while hidden, and a clipped element never
 * reports as intersecting, so its parent is observed instead.
 */
export default function RevealObserver() {
  useEffect(() => {
    const targets = new Map<Element, HTMLElement[]>();
    const add = (watch: Element | null, el: HTMLElement) => {
      if (!watch) return;
      targets.set(watch, [...(targets.get(watch) ?? []), el]);
    };
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => add(el, el));
    document.querySelectorAll<HTMLElement>("[data-wipe]").forEach((el) => add(el.parentElement, el));

    if (!("IntersectionObserver" in window)) {
      targets.forEach((els) => els.forEach((el) => el.classList.add("is-in")));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          targets.get(e.target)?.forEach((el) => el.classList.add("is-in"));
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.01 },
    );
    targets.forEach((_, watch) => io.observe(watch));
    return () => io.disconnect();
  }, []);
  return null;
}
