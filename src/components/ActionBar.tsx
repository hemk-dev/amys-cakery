"use client";

import Link from "next/link";
import { site } from "@/content/site";
import { cart, useCartSummary } from "@/lib/cart";
import { BagIcon, PhoneIcon } from "./icons";

/** Sticky phone actions: call Amy, or open the box. */
export default function ActionBar() {
  const { count } = useCartSummary();
  return (
    <div className="action-bar fixed inset-x-0 bottom-0 z-40 flex gap-2 bg-cream/92 px-4 pt-3 shadow-[0_-1px_0_var(--color-line)] backdrop-blur-md lg:hidden">
      <a href={site.phoneHref} className="btn btn-ghost flex-1 !min-h-12">
        <PhoneIcon className="size-4" /> Call Amy
      </a>
      {count > 0 ? (
        <button type="button" onClick={() => cart.open()} className="btn btn-primary flex-[1.4] !min-h-12">
          <BagIcon className="size-4" /> View box ({count})
        </button>
      ) : (
        <Link href="/#menu" className="btn btn-primary flex-[1.4] !min-h-12">
          Order treats
        </Link>
      )}
    </div>
  );
}
