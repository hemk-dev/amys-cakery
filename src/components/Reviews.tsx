import { reviews, site } from "@/content/site";
import { StarIcon } from "./icons";

export default function Reviews() {
  const [lead, ...rest] = reviews;
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="bg-cream-2 py-20 sm:py-28">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <h2 id="reviews-title" className="display text-[clamp(3rem,8vw,6.4rem)]">
            Kind <span className="text-berry">words</span>
          </h2>
          <a href={`${site.facebook}/reviews`} target="_blank" rel="noopener" className="flex items-center gap-2 font-bold">
            <span className="flex text-gold" aria-hidden>
              {Array.from({ length: 5 }, (_, i) => (
                <StarIcon key={i} className="size-5" />
              ))}
            </span>
            <span className="slink">
              {site.rating.recommendPercent}% recommend · {site.rating.count} Facebook reviews
            </span>
          </a>
        </div>

        <figure className="mt-12 rounded-[2.5rem] bg-ink p-8 text-cream sm:p-14" data-reveal>
          <span className="display block text-[6rem] leading-[0.5] text-pink" aria-hidden>
            &ldquo;
          </span>
          <blockquote className="mt-4 max-w-5xl text-[clamp(1.5rem,3.2vw,2.6rem)] font-semibold leading-snug">
            {lead.text}
          </blockquote>
          <figcaption className="mt-8 font-bold text-blush">{lead.name}</figcaption>
        </figure>

        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {rest.map((r, i) => (
            <li key={r.name} data-reveal style={{ ["--stagger" as string]: i }} className="flex flex-col rounded-[2rem] bg-white p-6">
              <blockquote className="text-[1.05rem] leading-relaxed">&ldquo;{r.text}&rdquo;</blockquote>
              <p className="mt-auto pt-5 text-sm font-bold text-berry">{r.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
