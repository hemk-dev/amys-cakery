import Image from "next/image";
import { site } from "@/content/site";
import Parallax from "./Parallax";
import { ArrowRight, HeartDoodle, StarIcon } from "./icons";

const lines = ["Sweet", "little", "showstoppers"];

const sprinkles = [
  { c: "bg-pink", x: "8%", y: "14%", r: "28deg" },
  { c: "bg-butter", x: "86%", y: "8%", r: "-18deg" },
  { c: "bg-sky", x: "92%", y: "62%", r: "64deg" },
  { c: "bg-mint", x: "4%", y: "78%", r: "-40deg" },
  { c: "bg-gold", x: "48%", y: "96%", r: "12deg" },
];

export default function Hero() {
  return (
    <section id="top" className="grain relative overflow-clip pt-[calc(var(--header-h)+1.5rem)] pb-16 sm:pb-24">
      <div className="mx-auto grid max-w-[88rem] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        <div className="relative z-10 min-w-0">
          <p className="hero-fade mb-5 inline-flex items-center gap-2 rounded-full bg-blush px-3.5 py-1.5 text-sm font-bold text-berry" style={{ ["--d" as string]: "-300ms" }}>
            <HeartDoodle className="size-4" />
            Custom cakes, cookies &amp; cake pops in San Diego
          </p>
          <h1 className="display text-[clamp(3.2rem,14.2vw,10.5rem)] lg:text-[min(8.4vw,9.5rem)] text-ink">
            {lines.map((l, i) => (
              <span key={l} className="mask-line">
                <span style={{ ["--i" as string]: i }} className={i === 2 ? "text-berry" : undefined}>
                  {l}
                </span>
              </span>
            ))}
          </h1>
          <p className="hero-fade mt-7 max-w-[34rem] text-lg leading-relaxed text-ink/85 sm:text-xl" style={{ ["--d" as string]: "0ms" }}>
            Amy designs, bakes and hand-decorates every order in Tierrasanta: birthday cakes, sugar cookie sets, cupcakes and cake
            pops shaped like just about anything.
          </p>
          <div className="hero-fade mt-8 flex flex-wrap items-center gap-3" style={{ ["--d" as string]: "90ms" }}>
            <a href="#menu" className="btn btn-primary">
              See the menu <ArrowRight className="arrow size-4" />
            </a>
            <a href={site.smsHref} className="btn btn-ghost">
              Text Amy
            </a>
          </div>
          <p className="hero-fade mt-7 flex items-center gap-2 text-sm font-semibold text-muted" style={{ ["--d" as string]: "160ms" }}>
            <span className="flex text-gold" aria-hidden>
              {Array.from({ length: 5 }, (_, i) => (
                <StarIcon key={i} className="size-4" />
              ))}
            </span>
            {site.rating.recommendPercent}% recommend on Facebook · {site.rating.count} reviews
          </p>
        </div>

        {/* Collage: positions stay inside the box on small screens */}
        <div className="relative mx-auto aspect-[5/6] w-full max-w-[34rem] lg:max-w-none">
          {sprinkles.map((s, i) => (
            <span
              key={i}
              aria-hidden
              className={`hero-pop absolute h-2.5 w-8 rounded-full ${s.c}`}
              style={{ left: s.x, top: s.y, rotate: s.r, ["--d" as string]: `${300 + i * 60}ms` }}
            />
          ))}

          <div className="hero-rise absolute inset-y-[4%] left-[14%] right-[10%]">
            <Parallax distance={24} className="arch relative h-full shadow-[0_30px_60px_-30px_rgba(43,23,32,0.45)]">
              <Image
                src="/images/amy/hero-21st-rose-cake.webp"
                alt="Pink and white drip cake with fresh red roses, a gold 21 topper and Happy Birthday Malia"
                fill
                priority
                fetchPriority="high"
                sizes="(min-width: 1024px) 40vw, 80vw"
                className="scale-110 object-cover"
              />
            </Parallax>
          </div>

          <div className="hero-pop absolute bottom-[2%] left-0 w-[40%] sm:w-[36%]" style={{ ["--d" as string]: "260ms", ["--r0" as string]: "-14deg" }}>
            <div className="-rotate-6 overflow-hidden rounded-[1.4rem] border-[6px] border-white shadow-xl">
              <Parallax distance={14} className="relative aspect-[4/5]">
                <Image
                  src="/images/amy/hero-sunflower-cookies.webp"
                  alt="Sunflower and pink gingham baby shower sugar cookies"
                  fill
                  sizes="(min-width: 1024px) 16vw, 36vw"
                  className="scale-110 object-cover"
                />
              </Parallax>
            </div>
          </div>

          <div className="hero-pop absolute right-0 top-[6%] w-[30%] sm:w-[28%]" style={{ ["--d" as string]: "380ms", ["--r0" as string]: "10deg" }}>
            <div className="relative aspect-square rotate-3 overflow-hidden rounded-full border-[6px] border-white shadow-xl">
              <Image
                src="/images/amy/hero-sea-pops.webp"
                alt="Smiling clam, starfish and crab cake pops held against green leaves"
                fill
                sizes="(min-width: 1024px) 12vw, 28vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Rotating sticker */}
          <div className="hero-pop absolute bottom-[10%] right-[2%] aspect-square w-[30%] max-w-36" style={{ ["--d" as string]: "500ms" }}>
            <div className="relative grid size-full place-items-center rounded-full bg-pink text-white shadow-lg">
              <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 size-full" aria-hidden>
                <defs>
                  <path id="ring" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
                </defs>
                <text fill="currentColor" fontSize="10.5" fontWeight="700" letterSpacing="1.7" style={{ fontFamily: "var(--font-figtree)" }}>
                  <textPath href="#ring">COTTAGE BAKERY ✦ MADE WITH LOVE ✦</textPath>
                </text>
              </svg>
              <HeartDoodle className="size-[30%]" />
              <span className="sr-only">Licensed California cottage food operator</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
