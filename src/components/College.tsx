import Image from "next/image";
import { site } from "@/content/site";
import Parallax from "./Parallax";
import { ArrowRight } from "./icons";

const fees = [
  { where: "SDSU & USD area", fee: "$23" },
  { where: "UCSD & Pacific Beach", fee: "$28" },
];

export default function College() {
  return (
    <section aria-labelledby="college-title" className="on-dark grain relative overflow-clip bg-berry text-white">
      <div className="mx-auto grid max-w-[88rem] items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2">
        <div className="relative grid grid-cols-2 gap-4" aria-hidden={false}>
          <div className="relative mt-12" data-wipe>
            <Parallax distance={20} className="arch relative aspect-[3/4]">
              <Image src="/images/amy/cake-grads.webp" alt="Red, black and white graduation cake reading Congrats Grads" fill sizes="(min-width: 1024px) 22vw, 45vw" className="scale-110 object-cover" />
            </Parallax>
          </div>
          <div className="relative" data-wipe style={{ ["--stagger" as string]: 2 }}>
            <Parallax distance={32} className="arch relative aspect-[3/4]">
              <Image src="/images/amy/pops-grads.webp" alt="Graduation cap and diploma cake pops in red, black and white" fill sizes="(min-width: 1024px) 22vw, 45vw" className="scale-110 object-cover" />
            </Parallax>
          </div>
        </div>

        <div data-reveal>
          <p className="font-bold uppercase tracking-[0.18em] text-blush">For parents of college students</p>
          <h2 id="college-title" className="display mt-4 text-[clamp(3rem,7.5vw,6rem)]">
            Birthday on campus? Amy delivers.
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/90">
            Send a dozen cookies, a cookie cake or a variety box to a student&rsquo;s dorm or apartment. Amy messages them directly to
            find a delivery time that fits their schedule.
          </p>
          <dl className="mt-8 grid max-w-lg gap-px overflow-hidden rounded-2xl bg-white/20">
            {fees.map((f) => (
              <div key={f.where} className="flex items-center justify-between bg-berry-deep/60 px-5 py-4">
                <dt className="font-semibold">{f.where}</dt>
                <dd className="display text-3xl">{f.fee}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8">
            <a href={site.forms.college} target="_blank" rel="noopener" className="btn bg-cream text-ink hover:bg-white">
              College delivery order form <ArrowRight className="arrow size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
