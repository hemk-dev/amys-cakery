import { faqs } from "@/content/site";
import { PlusIcon } from "./icons";

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-[64rem] px-5 py-20 sm:px-8 sm:py-28">
      <h2 id="faq-title" className="display text-center text-[clamp(3rem,8vw,6.4rem)]" data-reveal>
        Good to <span className="text-berry">know</span>
      </h2>
      <div className="mt-12 divide-y divide-line border-y border-line" data-reveal>
        {faqs.map((f) => (
          <details key={f.q} className="faq group">
            <summary className="flex items-center justify-between gap-6 py-6 text-lg font-bold sm:text-xl">
              {f.q}
              <span className="plus grid size-10 shrink-0 place-items-center rounded-full bg-blush text-berry">
                <PlusIcon className="size-5" />
              </span>
            </summary>
            <p className="max-w-2xl pb-6 text-[1.05rem] leading-relaxed text-ink/80">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
