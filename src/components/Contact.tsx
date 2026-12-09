import { site } from "@/content/site";
import CopyButton from "./CopyButton";
import { ArrowRight, FacebookIcon, InstagramIcon, MailIcon, PhoneIcon } from "./icons";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="on-dark grain relative overflow-clip bg-cocoa text-cream">
      <div className="mx-auto max-w-[88rem] px-5 py-20 sm:px-8 sm:py-28">
        <h2 id="contact-title" className="display text-[clamp(3.4rem,11vw,9.5rem)]" data-reveal>
          Let&rsquo;s make
          <br />
          <span className="text-pink">your</span> cake
        </h2>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div data-reveal>
            <p className="max-w-lg text-lg leading-relaxed text-cream/85">
              Fill in one of Amy&rsquo;s order forms, or call, text or email with your date and idea. If the date is free she&rsquo;ll
              send an invoice to confirm.
            </p>
            <ul className="mt-8 flex flex-wrap gap-3">
              <li>
                <a href={site.forms.general} target="_blank" rel="noopener" className="btn btn-primary">
                  General order form <ArrowRight className="arrow size-4" />
                </a>
              </li>
              <li>
                <a href={site.forms.twentyFirst} target="_blank" rel="noopener" className="btn btn-ghost">
                  21st birthday treats
                </a>
              </li>
              <li>
                <a href={site.forms.college} target="_blank" rel="noopener" className="btn btn-ghost">
                  College deliveries
                </a>
              </li>
            </ul>
          </div>

          <dl className="grid gap-6 text-lg" data-reveal style={{ ["--stagger" as string]: 1 }}>
            <div>
              <dt className="text-sm font-bold uppercase tracking-[0.16em] text-cream/60">Call or text</dt>
              <dd className="mt-1 flex flex-wrap items-center gap-3">
                <a href={site.phoneHref} className="slink flex items-center gap-2 font-bold">
                  <PhoneIcon className="size-5 text-pink" /> {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-bold uppercase tracking-[0.16em] text-cream/60">Email</dt>
              <dd className="mt-1 flex flex-wrap items-center gap-3">
                <a href={`mailto:${site.email}`} className="slink flex items-center gap-2 font-bold break-all">
                  <MailIcon className="size-5 shrink-0 text-pink" /> {site.email}
                </a>
                <CopyButton value={site.email} label="Copy email" />
              </dd>
            </div>
            <div>
              <dt className="text-sm font-bold uppercase tracking-[0.16em] text-cream/60">Where</dt>
              <dd className="mt-1 font-bold">
                {site.area}, CA {site.address.postalCode}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-bold uppercase tracking-[0.16em] text-cream/60">Follow along</dt>
              <dd className="mt-2 flex gap-3">
                <a href={site.instagram} target="_blank" rel="noopener" className="icon-btn border border-cream/30" aria-label="Amy's Cakery on Instagram">
                  <InstagramIcon className="size-5" />
                </a>
                <a href={site.facebook} target="_blank" rel="noopener" className="icon-btn border border-cream/30" aria-label="Amy's Cakery on Facebook">
                  <FacebookIcon className="size-5" />
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
