"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { cart, useCartOpen, useCartSummary } from "@/lib/cart";
import { formatPrice } from "@/content/site";
import { BagIcon, CloseIcon, MinusIcon, PlusIcon, ArrowRight } from "./icons";

export default function CartDrawer() {
  const open = useCartOpen();
  const { items, count, subtotal } = useCartSummary();
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement as HTMLElement;
      const t = setTimeout(() => closeBtn.current?.focus(), 60);
      document.documentElement.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && cart.close();
      window.addEventListener("keydown", onKey);
      return () => {
        clearTimeout(t);
        window.removeEventListener("keydown", onKey);
        document.documentElement.style.overflow = "";
      };
    }
    lastFocus.current?.focus?.();
  }, [open]);

  return (
    <div data-open={open} className="drawer fixed inset-0 z-[70]" inert={!open}>
      <div className="drawer-backdrop absolute inset-0 bg-cocoa/45 backdrop-blur-[2px]" onClick={() => cart.close()} aria-hidden />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="drawer-panel absolute inset-y-0 right-0 flex w-full max-w-[27rem] flex-col bg-cream shadow-2xl sm:rounded-l-[2rem]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-7">
          <h2 id="cart-title" className="display text-[2rem]">
            Your box <span className="text-berry tabular-nums">({count})</span>
          </h2>
          <button ref={closeBtn} type="button" onClick={() => cart.close()} className="icon-btn -mr-2" aria-label="Close cart">
            <CloseIcon className="size-5" />
          </button>
        </div>

        <p className="bg-butter/70 px-5 py-2 text-[0.8rem] font-semibold text-ink sm:px-7">
          Demo cart for this website preview. Nothing is charged or sent.
        </p>

        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4 sm:px-7">
          {items.length === 0 ? (
            <div className="grid h-full place-content-center gap-4 text-center">
              <BagIcon className="mx-auto size-10 text-pink" />
              <p className="text-lg font-semibold">Your box is empty</p>
              <p className="text-muted">Add a dozen cake pops or a cookie cake to see how ordering works.</p>
              <Link href="/#menu" onClick={() => cart.close()} className="btn btn-primary mx-auto mt-1">
                Browse the menu
              </Link>
            </div>
          ) : (
            <ul className="grid gap-3">
              <AnimatePresence initial={false}>
                {items.map((i) => (
                  <motion.li
                    key={i.key}
                    layout={!reduce}
                    initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: reduce ? 0 : 24, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                    className="flex gap-3 rounded-2xl bg-white p-2.5 shadow-[0_1px_0_var(--color-line)]"
                  >
                    <div className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-xl bg-blush">
                      <Image src={i.product.image} alt="" fill sizes="80px" className="object-cover" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-bold leading-tight">{i.product.name}</p>
                          <p className="truncate text-sm text-muted">
                            {i.option ? `${i.option} · ` : ""}
                            {i.product.unit}
                          </p>
                        </div>
                        <p className="font-bold tabular-nums">{formatPrice(i.total)}</p>
                      </div>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center rounded-full border border-line">
                          <button type="button" className="icon-btn !size-9" aria-label={`One less ${i.product.name}`} onClick={() => cart.setQty(i.key, i.qty - 1)}>
                            <MinusIcon className="size-4" />
                          </button>
                          <span className="w-6 text-center font-bold tabular-nums" aria-live="polite">{i.qty}</span>
                          <button type="button" className="icon-btn !size-9" aria-label={`One more ${i.product.name}`} onClick={() => cart.setQty(i.key, i.qty + 1)}>
                            <PlusIcon className="size-4" />
                          </button>
                        </div>
                        <button type="button" onClick={() => cart.remove(i.key)} className="slink text-sm font-semibold text-muted">
                          Remove
                        </button>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-line px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 sm:px-7">
            <div className="flex items-baseline justify-between">
              <span className="font-semibold">Subtotal</span>
              <span className="text-xl font-bold tabular-nums">{formatPrice(subtotal)}</span>
            </div>
            <p className="mt-1 text-sm text-muted">Delivery and the 10% early-booking discount are worked out at checkout.</p>
            <Link href="/checkout" onClick={() => cart.close()} className="btn btn-primary mt-4 w-full">
              Checkout <ArrowRight className="arrow size-4" />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
