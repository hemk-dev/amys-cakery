"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState, useSyncExternalStore, type FormEvent } from "react";
import { delivery, formatPrice, site } from "@/content/site";
import { cart, lineDetails, useCartSummary, type CartLine } from "@/lib/cart";
import { ArrowRight, CheckIcon, HeartDoodle } from "./icons";

const ease = [0.23, 1, 0.32, 1] as const;
const DAY = 86_400_000;

function isoDate(d: Date) {
  const off = d.getTimezoneOffset() * 60_000;
  return new Date(d.getTime() - off).toISOString().slice(0, 10);
}

/** Amy's policy: more than 7 days ahead gets 10% off the treats. */
function daysAhead(date: string) {
  if (!date) return 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const d = new Date(`${date}T00:00:00`);
  return Math.round((d.getTime() - today.getTime()) / DAY);
}

type Errors = Partial<Record<"date" | "name" | "email" | "phone" | "allergies" | "recipient" | "address" | "agree", string>>;

type Placed = { ref: string; lines: CartLine[]; total: number; date: string; method: string };

const noop = () => () => {};
const tomorrow = () => isoDate(new Date(Date.now() + DAY));

export default function Checkout() {
  const { items, subtotal } = useCartSummary();
  const client = useSyncExternalStore(noop, () => true, () => false);
  const minDate = useSyncExternalStore(noop, tomorrow, () => undefined);
  const reduce = useReducedMotion();
  const id = useId();

  const [date, setDate] = useState("");
  const [method, setMethod] = useState<(typeof delivery)[number]["id"]>("pickup");
  const [errors, setErrors] = useState<Errors>({});
  const [placed, setPlaced] = useState<Placed | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const fee = delivery.find((d) => d.id === method)!.fee;
  const ahead = daysAhead(date);
  const discount = date && ahead > 7 ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount + fee;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const next: Errors = {};
    if (!date) next.date = "Choose the date you need your treats.";
    else if (ahead < 1) next.date = "Same-day orders aren't possible. Pick tomorrow or later.";
    if (!get("name")) next.name = "Add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) next.email = "Add an email so the invoice can reach you.";
    if (get("phone").replace(/\D/g, "").length < 10) next.phone = "Add a phone number with area code.";
    if (!get("allergies")) next.allergies = "Write “none” if there are no allergies.";
    if (method !== "pickup") {
      if (!get("recipient")) next.recipient = "Who should Amy deliver to?";
      if (!get("address")) next.address = "Add the full address, including dorm room number.";
    }
    if (!f.get("agree")) next.agree = "Please confirm you've read how payment works.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    setSubmitting(true);
    // Demo only: nothing leaves the browser.
    setTimeout(() => {
      setPlaced({
        ref: `DEMO-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
        lines: items.map(({ key, productId, option, qty }) => ({ key, productId, option, qty })),
        total,
        date,
        method: delivery.find((d) => d.id === method)!.label,
      });
      cart.clear();
      setSubmitting(false);
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    }, 700);
  };

  const field = (name: keyof Errors) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-err` : undefined,
    className: "field",
  });
  const err = (name: keyof Errors) =>
    errors[name] ? (
      <p id={`${id}-${name}-err`} className="mt-1.5 text-sm font-semibold text-[#b3261e]">
        {errors[name]}
      </p>
    ) : null;

  return (
    <div className="mx-auto max-w-[80rem] px-5 pb-24 pt-8 sm:px-8 sm:pt-12">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-butter px-4 py-3 text-sm font-semibold sm:text-[0.95rem]">
        <span className="rounded-full bg-ink px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-butter">Demo</span>
        This checkout shows how online ordering could work. No payment is taken and no order is sent to Amy.
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {placed ? (
          <Confirmation key="done" placed={placed} />
        ) : !client ? (
          <div key="loading" className="h-96" />
        ) : items.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid place-items-center gap-5 py-28 text-center"
          >
            <h1 className="display text-[clamp(3rem,8vw,5.5rem)]">Your box is empty</h1>
            <p className="max-w-md text-lg text-muted">Add a few treats from the menu, then come back here to try the checkout.</p>
            <Link href="/#menu" className="btn btn-primary">
              Browse the menu <ArrowRight className="arrow size-4" />
            </Link>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: reduce ? 0 : -12 }}
            transition={{ duration: 0.3, ease }}
            className="mt-10 grid gap-10 lg:grid-cols-[1fr_24rem] lg:gap-14"
          >
            <div>
              <h1 className="display text-[clamp(3.2rem,8vw,6rem)]">
                Check<span className="text-berry">out</span>
              </h1>

              <fieldset className="mt-10">
                <legend className="text-sm font-bold uppercase tracking-[0.16em] text-berry">1 · When</legend>
                <label htmlFor={`${id}-date`} className="mt-4 block font-bold">
                  Date you need your treats
                </label>
                <input type="date" min={minDate} value={date} onChange={(e) => setDate(e.target.value)} {...field("date")} className="field mt-2 max-w-xs" />
                {err("date")}
                <AnimatePresence initial={false}>
                  {date && ahead > 7 && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25, ease }}
                      className="mt-3 inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1.5 text-sm font-bold"
                    >
                      <CheckIcon className="size-4" /> Booked more than 7 days ahead: 10% off
                    </motion.p>
                  )}
                </AnimatePresence>
                <p className="mt-3 text-sm text-muted">
                  Custom cookies need 3 weeks and custom or 3-layer cakes 4 weeks. Amy confirms every date by email.
                </p>
              </fieldset>

              <fieldset className="mt-10">
                <legend className="text-sm font-bold uppercase tracking-[0.16em] text-berry">2 · Pickup or delivery</legend>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {delivery.map((d) => (
                    <label key={d.id} className="choice flex cursor-pointer flex-col gap-1 rounded-2xl border-[1.5px] border-line bg-white p-4">
                      <input
                        type="radio"
                        name="method"
                        value={d.id}
                        checked={method === d.id}
                        onChange={() => setMethod(d.id)}
                        className="sr-only"
                      />
                      <span className="font-bold leading-snug">{d.label}</span>
                      <span className="text-sm font-semibold text-muted">{d.fee ? `+ ${formatPrice(d.fee)}` : "Free"}</span>
                    </label>
                  ))}
                </div>
                <AnimatePresence initial={false}>
                  {method !== "pickup" && (
                    <motion.div
                      initial={{ opacity: 0, y: reduce ? 0 : -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, transition: { duration: 0.15 } }}
                      transition={{ duration: 0.3, ease }}
                    >
                      <div className="grid gap-4 pt-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor={`${id}-recipient`} className="font-bold">
                            Recipient&rsquo;s name and phone
                          </label>
                          <input type="text" autoComplete="off" {...field("recipient")} className="field mt-2" />
                          {err("recipient")}
                        </div>
                        <div>
                          <label htmlFor={`${id}-address`} className="font-bold">
                            Delivery address (with room number)
                          </label>
                          <input type="text" autoComplete="off" {...field("address")} className="field mt-2" />
                          {err("address")}
                        </div>
                      </div>
                      <p className="mt-3 text-sm text-muted">Amy contacts the student directly to agree a delivery time.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </fieldset>

              <fieldset className="mt-10">
                <legend className="text-sm font-bold uppercase tracking-[0.16em] text-berry">3 · Your details</legend>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor={`${id}-name`} className="font-bold">
                      Full name
                    </label>
                    <input type="text" autoComplete="name" {...field("name")} className="field mt-2" />
                    {err("name")}
                  </div>
                  <div>
                    <label htmlFor={`${id}-email`} className="font-bold">
                      Email for the invoice
                    </label>
                    <input type="email" autoComplete="email" inputMode="email" {...field("email")} className="field mt-2" />
                    {err("email")}
                  </div>
                  <div>
                    <label htmlFor={`${id}-phone`} className="font-bold">
                      Phone
                    </label>
                    <input type="tel" autoComplete="tel" inputMode="tel" {...field("phone")} className="field mt-2" />
                    {err("phone")}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor={`${id}-allergies`} className="font-bold">
                      Any allergies Amy should know about?
                    </label>
                    <input type="text" {...field("allergies")} className="field mt-2" placeholder="e.g. none, or tree nuts" />
                    {err("allergies")}
                    <p className="mt-1.5 text-sm text-muted">The kitchen is not nut free or gluten free. No dairy-free or vegan options.</p>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor={`${id}-notes`} className="font-bold">
                      Colours, names and message <span className="font-semibold text-muted">(optional)</span>
                    </label>
                    <textarea id={`${id}-notes`} name="notes" rows={3} className="field mt-2" />
                  </div>
                </div>
              </fieldset>

              <div className="mt-8">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    name="agree"
                    id={`${id}-agree`}
                    aria-invalid={errors.agree ? true : undefined}
                    aria-describedby={errors.agree ? `${id}-agree-err` : undefined}
                    className="mt-1 size-5 shrink-0 accent-[var(--color-berry)]"
                  />
                  <span>
                    I understand Amy emails an invoice once the date is confirmed, and it must be paid electronically within 24 hours.
                  </span>
                </label>
                {err("agree")}
              </div>
            </div>

            {/* Summary */}
            <aside aria-label="Order summary" className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start">
              <div className="rounded-[2rem] bg-white p-6 shadow-[0_1px_0_var(--color-line)]">
                <h2 className="display text-3xl">Your box</h2>
                <ul className="mt-5 grid gap-3">
                  {items.map((i) => (
                    <li key={i.key} className="flex items-center gap-3">
                      <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-blush">
                        <Image src={i.product.image} alt="" fill sizes="56px" className="object-cover" />
                        <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-ink text-[0.7rem] font-bold text-cream">
                          {i.qty}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-bold leading-tight">{i.product.name}</p>
                        {i.option && <p className="truncate text-sm text-muted">{i.option}</p>}
                      </div>
                      <p className="font-semibold tabular-nums">{formatPrice(i.total)}</p>
                    </li>
                  ))}
                </ul>
                <dl className="mt-6 grid gap-2 border-t border-line pt-4 text-[0.95rem]">
                  <div className="flex justify-between">
                    <dt>Subtotal</dt>
                    <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
                  </div>
                  <AnimatePresence initial={false}>
                    {discount > 0 && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, transition: { duration: 0.12 } }}
                        transition={{ duration: 0.25, ease }}
                        className="flex justify-between font-semibold text-berry"
                      >
                        <dt>Early booking (10%)</dt>
                        <dd className="tabular-nums">−{formatPrice(discount)}</dd>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <div className="flex justify-between">
                    <dt>{fee ? "Delivery" : "Pickup"}</dt>
                    <dd className="tabular-nums">{fee ? formatPrice(fee) : "Free"}</dd>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between border-t border-line pt-3">
                    <dt className="font-bold">Total</dt>
                    <dd className="text-2xl font-extrabold tabular-nums">{formatPrice(total)}</dd>
                  </div>
                </dl>
                <button type="submit" disabled={submitting} className="btn btn-primary mt-6 w-full">
                  {submitting ? "Placing demo order…" : "Place demo order"}
                  {!submitting && <ArrowRight className="arrow size-4" />}
                </button>
                <p className="mt-3 text-center text-xs text-muted">Demo only. You won&rsquo;t be charged.</p>
              </div>
            </aside>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

const confetti = ["bg-pink", "bg-butter", "bg-mint", "bg-sky", "bg-gold", "bg-berry"];

function Confirmation({ placed }: { placed: Placed }) {
  const reduce = useReducedMotion();
  const lines = placed.lines.map(lineDetails);
  const when = new Date(`${placed.date}T00:00:00`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <motion.section
      initial={{ opacity: 0, y: reduce ? 0 : 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease }}
      className="relative mx-auto mt-10 max-w-2xl overflow-clip rounded-[2.5rem] bg-white px-6 py-14 text-center sm:px-12"
      aria-live="polite"
    >
      {!reduce &&
        Array.from({ length: 14 }, (_, i) => (
          <motion.span
            key={i}
            aria-hidden
            className={`absolute left-1/2 top-24 h-2 w-6 rounded-full ${confetti[i % confetti.length]}`}
            initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
            animate={{ x: Math.cos((i / 14) * Math.PI * 2) * (140 + (i % 3) * 40), y: Math.sin((i / 14) * Math.PI * 2) * 90 + 60, rotate: i * 47, opacity: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.15 }}
          />
        ))}
      <span className="mx-auto grid size-16 place-items-center rounded-full bg-pink text-white">
        <HeartDoodle className="size-8" />
      </span>
      <h1 className="display mt-6 text-[clamp(2.8rem,7vw,4.5rem)]">Thank you!</h1>
      <p className="mt-2 font-bold text-berry">Demo order {placed.ref}</p>
      <p className="mx-auto mt-5 max-w-md text-lg text-ink/80">
        In the live version, Amy would now check {when} against her calendar and email an invoice to confirm.
      </p>
      <ul className="mx-auto mt-8 grid max-w-sm gap-2 text-left">
        {lines.map((l) => (
          <li key={l.key} className="flex justify-between gap-4 border-b border-line pb-2">
            <span>
              {l.qty} × {l.product.name}
              {l.option ? ` (${l.option})` : ""}
            </span>
            <span className="tabular-nums">{formatPrice(l.total)}</span>
          </li>
        ))}
        <li className="flex justify-between pt-1 text-sm text-muted">
          <span>{placed.method}</span>
        </li>
        <li className="flex justify-between font-extrabold">
          <span>Total</span>
          <span className="tabular-nums">{formatPrice(placed.total)}</span>
        </li>
      </ul>
      <p className="mx-auto mt-8 max-w-md rounded-2xl bg-butter px-4 py-3 text-sm font-semibold">
        Nothing was sent or charged. To order for real today, use Amy&rsquo;s{" "}
        <a href={site.forms.general} target="_blank" rel="noopener" className="underline underline-offset-2">
          order form
        </a>
        .
      </p>
      <Link href="/" className="btn btn-dark mt-8">
        Back to the bakery
      </Link>
    </motion.section>
  );
}
