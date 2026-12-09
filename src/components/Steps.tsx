import { steps } from "@/content/site";

export default function Steps() {
  return (
    <section id="order" aria-labelledby="order-title" className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start" data-reveal>
          <h2 id="order-title" className="display text-[clamp(3rem,8vw,6.4rem)]">
            How
            <br />
            ordering <span className="text-berry">works</span>
          </h2>
          <p className="mt-5 max-w-md text-lg text-ink/80">
            Amy is a licensed California cottage food operator baking to order, so every date is booked by hand.
          </p>
        </div>
        <ol className="grid gap-4">
          {steps.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={{ ["--stagger" as string]: i }}
              className="grid grid-cols-[auto_1fr] gap-x-6 rounded-[2rem] bg-white p-6 shadow-[0_1px_0_var(--color-line)] sm:p-8"
            >
              <span className="display row-span-2 text-[4.5rem] text-pink tabular-nums">0{i + 1}</span>
              <h3 className="self-end text-xl font-extrabold">{s.title}</h3>
              <p className="mt-1 text-ink/75">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
