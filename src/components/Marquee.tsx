import { Sprinkle } from "./icons";

const items = ["Cake pops", "Sugar cookies", "Cupcakes", "Cookie cakes", "Drip cakes", "Tray cakes", "Variety boxes", "College deliveries"];
const colors = ["text-pink", "text-butter", "text-mint", "text-sky"];

export default function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <li key={t} className="flex items-center gap-6 pr-6 sm:gap-8 sm:pr-8">
          <span className="display whitespace-nowrap text-[clamp(2rem,5vw,3.6rem)]">{t}</span>
          <Sprinkle className={`h-3 w-9 ${colors[i % colors.length]} ${i % 2 ? "rotate-45" : "-rotate-12"}`} />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee-wrap -rotate-[1.5deg] overflow-clip bg-ink py-4 text-cream sm:py-5">
      <div className="marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
