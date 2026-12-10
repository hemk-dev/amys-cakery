import Image from "next/image";
import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="bg-cream pb-28 pt-16 lg:pb-12">
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
        <Image src="/images/amy/logo-wordmark.png" alt="Amy's Cakery" width={1030} height={706} sizes="(min-width: 1024px) 40rem, 90vw" className="mx-auto h-auto w-full max-w-[40rem]" />
        <p className="mt-8 text-center text-lg font-semibold">{site.tagline}</p>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row">
          <p>
            {site.name} · {site.area} · Licensed CA cottage food operator
          </p>
          <p>Website by <a href="https://hemkamli.vercel.app/" target="_blank" rel="noopener" className="slink">Hem Kamli</a></p>
          <nav aria-label="Footer" className="flex gap-5 font-semibold">
            <a className="slink" href={site.instagram} target="_blank" rel="noopener">Instagram</a>
            <a className="slink" href={site.facebook} target="_blank" rel="noopener">Facebook</a>
            <a className="slink" href={site.linktree} target="_blank" rel="noopener">Order forms</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
