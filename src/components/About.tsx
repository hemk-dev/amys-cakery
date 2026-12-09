import Image from "next/image";
import Parallax from "./Parallax";

export default function About() {
  return (
    <section aria-labelledby="about-title" className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1">
          <div data-wipe>
            <Parallax distance={28} className="arch relative aspect-[4/5] max-w-md">
              <Image src="/images/amy/cake-floral.webp" alt="Tall white cake topped with a crown of pink piped buttercream roses" fill sizes="(min-width: 1024px) 28rem, 90vw" className="scale-110 object-cover" />
            </Parallax>
          </div>
          <div className="absolute -bottom-6 right-0 w-[46%] max-w-60 rotate-3 rounded-[1.5rem] bg-white p-4 shadow-xl sm:right-[8%]" data-reveal>
            <Image src="/images/amy/logo-wordmark.png" alt="Amy's Cakery logo" width={1030} height={706} sizes="240px" className="h-auto w-full" />
          </div>
        </div>
        <div className="order-1 lg:order-2" data-reveal>
          <h2 id="about-title" className="display text-[clamp(3rem,8vw,6.4rem)]">
            Hi, it&rsquo;s <span className="text-berry">Amy</span>
          </h2>
          <div className="mt-6 grid max-w-xl gap-4 text-lg leading-relaxed text-ink/85">
            <p>
              Amy&rsquo;s Cakery is a cottage bakery in Tierrasanta, San Diego, licensed as a California cottage food operator.
              Every cake, cupcake, cookie and cake pop is designed and decorated by Amy.
            </p>
            <p>
              She also designs cookie stencils and 3D cookie cutters, so expect cake pops shaped like tacos, tulips, dinosaurs and
              candy corn. Follow along on Facebook and Instagram for the latest sets.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
