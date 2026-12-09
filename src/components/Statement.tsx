"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useSyncExternalStore } from "react";

const noop = () => () => {};

const text =
  "Every order starts with your idea: a name, a theme, a colour, a reason to celebrate. Amy turns it into something your guests photograph before they eat it.";

function Word({ word, i, total, progress }: { word: string; i: number; total: number; progress: MotionValue<number> }) {
  const start = i / total;
  const opacity = useTransform(progress, [start, start + 1.5 / total], [0.16, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

/** Words fill in as the paragraph scrolls through the viewport (guides the eye; static when reduced). */
export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  // Server HTML (and no-JS) shows the full-strength text; the fill effect starts after hydration.
  const client = useSyncExternalStore(noop, () => true, () => false);

  return (
    <section aria-label="About the work" className="mx-auto max-w-[80rem] px-5 py-24 sm:px-8 sm:py-36">
      <p ref={ref} className="display text-[clamp(2.4rem,6.4vw,5.6rem)] !leading-[0.95] text-ink">
        {reduce || !client
          ? text
          : words.map((w, i) => <Word key={i} word={w} i={i} total={words.length} progress={scrollYProgress} />)}
      </p>
    </section>
  );
}
