"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { gallery } from "@/content/site";

/**
 * Swipeable rail of arch-framed photos. Native horizontal scroll (touch, trackpad, keyboard),
 * plus mouse drag-to-scroll and a cursor-follow "Drag" label on fine pointers.
 */
export default function Gallery() {
  const rail = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 500, damping: 40, mass: 0.6 });
  const y = useSpring(my, { stiffness: 500, damping: 40, mass: 0.6 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = rail.current!.getBoundingClientRect();
    mx.set(e.clientX - r.left + rail.current!.scrollLeft);
    my.set(e.clientY - r.top);
    if (drag.current) {
      const dx = e.clientX - drag.current.x;
      if (Math.abs(dx) > 3) drag.current.moved = true;
      rail.current!.scrollLeft = drag.current.left - dx;
    }
  };

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="overflow-clip py-20 sm:py-28">
      <div className="mx-auto flex max-w-[88rem] flex-wrap items-end justify-between gap-6 px-5 sm:px-8" data-reveal>
        <h2 id="gallery-title" className="display text-[clamp(3rem,8vw,6.4rem)]">
          The best part
          <br />
          is <span className="text-berry">the details</span>
        </h2>
        <p className="max-w-sm text-lg text-ink/80">
          A few recent orders from Amy&rsquo;s Facebook page. Drag or swipe through, then picture yours.
        </p>
      </div>

      <div
        ref={rail}
        tabIndex={0}
        role="region"
        aria-label="Photo gallery, scrolls sideways"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={() => {
          setHover(false);
          setDown(false);
          drag.current = null;
        }}
        onPointerMove={onMove}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") return;
          drag.current = { x: e.clientX, left: rail.current!.scrollLeft, moved: false };
          setDown(true);
        }}
        onPointerUp={() => {
          drag.current = null;
          setDown(false);
        }}
        onClickCapture={(e) => drag.current?.moved && e.preventDefault()}
        className={`relative mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 [scrollbar-width:none] sm:gap-6 sm:px-8 scroll-px-5 sm:scroll-px-8 lg:px-[max(2rem,calc((100vw_-_88rem)/2_+_2rem))] lg:scroll-px-[max(2rem,calc((100vw_-_88rem)/2_+_2rem))] ${
          hover ? (reduce ? "cursor-grab select-none" : "cursor-none select-none") : ""
        } ${down ? "!snap-none" : ""}`}
      >
        {gallery.map((g, i) => (
          <figure
            key={g.src}
            className={`w-[68vw] shrink-0 snap-start sm:w-[19rem] ${i % 2 ? "sm:mt-16" : ""}`}
            data-reveal
            style={{ ["--stagger" as string]: Math.min(i, 5) }}
          >
            <div className="arch relative aspect-[3/4] bg-blush">
              <Image src={g.src} alt={g.alt} fill draggable={false} sizes="(min-width: 640px) 19rem, 68vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 flex items-center gap-2 px-1 text-sm font-bold">
              <span className="size-2 rounded-full bg-pink" aria-hidden />
              {g.label}
            </figcaption>
          </figure>
        ))}

        {hover && !reduce && (
          <motion.span
            aria-hidden
            style={{ x, y }}
            animate={{ scale: down ? 0.85 : 1, opacity: 1 }}
            initial={{ scale: 0.6, opacity: 0 }}
            transition={{ type: "spring", duration: 0.35, bounce: 0.2 }}
            className="pointer-events-none absolute left-0 top-0 z-10 -ml-11 -mt-11 grid size-22 place-items-center rounded-full bg-ink text-sm font-bold uppercase tracking-wider text-cream"
          >
            Drag
          </motion.span>
        )}
      </div>
    </section>
  );
}
