"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { categories, formatPrice, products, type Category, type Product } from "@/content/site";
import { cart } from "@/lib/cart";
import { CheckIcon, MinusIcon, PlusIcon } from "./icons";

const ease = [0.23, 1, 0.32, 1] as const;

function ProductCard({ p }: { p: Product }) {
  const [option, setOption] = useState(p.options?.values[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const id = useId();

  useEffect(() => () => clearTimeout(timer.current), []);

  const add = () => {
    cart.add(p, option, qty);
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1600);
  };

  return (
    <article className="card group flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-blush">
        <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 90vw" className="card-img object-cover" />
        <span className="absolute left-3 top-3 rounded-full bg-cream/95 px-3 py-1.5 text-sm font-bold text-ink shadow-sm tabular-nums">
          {p.from && <span className="font-semibold text-muted">from </span>}
          {formatPrice(p.price)}
        </span>
        {p.lead && (
          <span className="absolute right-3 top-3 rounded-full bg-ink/85 px-2.5 py-1 text-xs font-semibold text-cream">
            {p.lead}&rsquo; notice
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-1 pt-4">
        <h3 className="text-xl font-extrabold leading-tight">{p.name}</h3>
        <p className="mt-0.5 text-sm font-semibold text-berry">{p.unit}</p>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{p.blurb}</p>

        <div className="mt-auto pt-4">
          {p.options && (
            <div className="mb-3">
              <label htmlFor={`${id}-opt`} className="sr-only">
                {p.options.label}
              </label>
              <select
                id={`${id}-opt`}
                value={option}
                onChange={(e) => setOption(e.target.value)}
                className="field !min-h-11 cursor-pointer !rounded-full !py-2 font-semibold"
              >
                {p.options.values.map((v) => (
                  <option key={v} value={v}>
                    {p.options!.label}: {v}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-full border-[1.5px] border-line bg-white">
              <button type="button" className="icon-btn" aria-label={`Fewer ${p.name}`} onClick={() => setQty((q) => Math.max(1, q - 1))}>
                <MinusIcon className="size-4" />
              </button>
              <span className="w-5 text-center font-bold tabular-nums" aria-label={`Quantity ${qty}`}>
                {qty}
              </span>
              <button type="button" className="icon-btn" aria-label={`More ${p.name}`} onClick={() => setQty((q) => Math.min(20, q + 1))}>
                <PlusIcon className="size-4" />
              </button>
            </div>
            <button type="button" onClick={add} className="btn btn-primary relative flex-1 overflow-hidden !px-3" aria-live="polite">
              <AnimatePresence mode="popLayout" initial={false}>
                {added ? (
                  <motion.span
                    key="added"
                    className="flex items-center gap-1.5"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.22, ease }}
                  >
                    <CheckIcon className="size-4" /> Added
                  </motion.span>
                ) : (
                  <motion.span
                    key="add"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.22, ease }}
                  >
                    Add to box
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Menu() {
  const [cat, setCat] = useState<Category | "all">("all");
  const reduce = useReducedMotion();
  const shown = cat === "all" ? products : products.filter((p) => p.category === cat);

  return (
    <section id="menu" aria-labelledby="menu-title" className="bg-petal py-20 sm:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <h2 id="menu-title" className="display text-[clamp(3.2rem,9vw,7rem)]">
              The <span className="text-berry">menu</span>
            </h2>
            <p className="mt-4 max-w-xl text-lg text-ink/80">
              Prices from Amy&rsquo;s current order forms. Colours, names and themes are yours to choose, and anything here can be
              customised.
            </p>
          </div>
          <p className="max-w-xs rounded-2xl bg-butter px-4 py-3 text-sm font-semibold">
            Book more than 7 days ahead and Amy takes 10% off your order.
          </p>
        </div>

        <div role="group" aria-label="Filter the menu" className="-mx-5 mt-10 flex gap-1 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0">
          {categories.map((c) => {
            const active = c.id === cat;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCat(c.id)}
                className={`tab ${active ? "text-cream" : "text-ink/75 hover:text-ink"}`}
              >
                {active && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={reduce ? { duration: 0 } : { type: "spring", duration: 0.45, bounce: 0.15 }}
                  />
                )}
                <span className="relative">{c.label}</span>
              </button>
            );
          })}
        </div>

        <div data-reveal style={{ ["--stagger" as string]: 1 }}>
          <motion.ul id="menu-grid" aria-live="polite" className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((p) => (
                <motion.li
                  key={p.id}
                  layout={!reduce}
                  initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
                  transition={{ duration: 0.35, ease }}
                >
                  <ProductCard p={p} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
