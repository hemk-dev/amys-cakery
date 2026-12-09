"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cart, useCartSummary } from "@/lib/cart";
import { BagIcon } from "./icons";

const links = [
  { href: "/#menu", label: "Menu" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#order", label: "How to order" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#faq", label: "FAQ" },
];

export default function Header({ solid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(solid);
  const { count } = useCartSummary();
  const badge = useRef<HTMLSpanElement>(null);
  const prev = useRef(count);

  useEffect(() => {
    if (solid) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [solid]);

  // Bump the badge when an item is added (feedback, not on first paint).
  useEffect(() => {
    const el = badge.current;
    if (el && count > prev.current) {
      el.classList.remove("badge-bump");
      void el.offsetWidth;
      el.classList.add("badge-bump");
    }
    prev.current = count;
  }, [count]);

  return (
    <header
      data-scrolled={scrolled}
      className="site-header fixed inset-x-0 top-0 z-50 data-[scrolled=true]:bg-cream/90 data-[scrolled=true]:shadow-[0_1px_0_var(--color-line)] data-[scrolled=true]:backdrop-blur-md"
    >
      <div className="mx-auto flex h-[var(--header-h)] max-w-[88rem] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="relative block h-14 w-[82px] shrink-0 sm:h-[3.75rem] sm:w-[88px]">
          <Image
            src="/images/amy/logo-wordmark.png"
            alt="Amy's Cakery, home"
            fill
            sizes="88px"
            priority
            className="object-contain object-left"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 text-[0.95rem] font-semibold lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="slink whitespace-nowrap text-ink/80 transition-colors duration-200 hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/#menu" className="btn btn-primary !min-h-11 !px-4 text-sm max-lg:hidden">
            Order treats
          </Link>
          <button
            type="button"
            onClick={() => cart.open()}
            className="btn btn-dark !min-h-11 !px-4 text-sm"
            aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
          >
            <BagIcon className="size-[1.15rem]" />
            <span aria-hidden className="hidden sm:inline">Cart</span>
            <span
              ref={badge}
              aria-hidden
              className="grid min-w-6 place-items-center rounded-full bg-pink px-1.5 text-xs font-bold leading-6 text-white tabular-nums"
            >
              {count}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
