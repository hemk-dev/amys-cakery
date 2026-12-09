// Every fact here comes from Amy's Cakery's Facebook page, its Linktree
// (linked from Facebook) or Amy's own order forms linked from that Linktree.
// Change details here, not in components.

export const site = {
  name: "Amy's Cakery",
  // Set NEXT_PUBLIC_SITE_URL to the live address (e.g. the vercel.app URL) before deploying.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://amys-cakery.vercel.app",
  description:
    "Custom cakes, cupcakes, sugar cookies and cake pops, designed and hand-decorated by Amy in Tierrasanta, San Diego. Licensed California cottage food operator.",
  tagline: "Cakes, cupcakes, cookies & cake pops. Sweets made with love.",
  phone: "+1 619-394-9041",
  phoneHref: "tel:+16193949041",
  smsHref: "sms:+16193949041",
  email: "amyscakery2014@gmail.com",
  area: "Tierrasanta, San Diego",
  address: { locality: "San Diego", region: "CA", postalCode: "92124", country: "US" },
  facebook: "https://www.facebook.com/amyscakery2014",
  instagram: "https://www.instagram.com/amyscakery2014",
  linktree: "https://linktr.ee/amyscakery2014",
  forms: {
    general: "https://forms.gle/BxjHec2oK47c71TN9",
    college: "https://forms.gle/MDaHR91xR3iGqrPf7",
    twentyFirst: "https://forms.gle/G9QsnPvibzsyDcUn9",
  },
  rating: { recommendPercent: 100, count: 50 },
} as const;

export type Category = "pops" | "cookies" | "cupcakes" | "cakes" | "boxes";

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "pops", label: "Cake pops" },
  { id: "cookies", label: "Cookies" },
  { id: "cupcakes", label: "Cupcakes" },
  { id: "cakes", label: "Cakes" },
  { id: "boxes", label: "Boxes" },
];

export type Product = {
  id: string;
  name: string;
  category: Category;
  /** Price in US cents. "from" marks a starting price for custom work. */
  price: number;
  from?: boolean;
  unit: string;
  blurb: string;
  image: string;
  alt: string;
  options?: { label: string; values: string[] };
  lead?: string;
};

const cakeFlavours = ["Vanilla", "Chocolate", "Churro", "Red velvet", "Strawberry", "Funfetti"];

export const products: Product[] = [
  {
    id: "cake-pops-dozen",
    name: "Cake pops",
    category: "pops",
    price: 5000,
    unit: "per dozen",
    blurb: "Dipped, sprinkled and individually bagged. Tell Amy the colour and she matches it.",
    image: "/images/amy/pops-pink-21.webp",
    alt: "Pink and gold 21st birthday cake pops, one shaped like a margarita glass",
    options: { label: "Flavour", values: ["Chocolate", "Vanilla", "Churro", "Strawberry", "Lemon"] },
  },
  {
    id: "cake-pops-shaped",
    name: "Shaped pops in a stand",
    category: "pops",
    price: 5800,
    unit: "6 shaped + 6 round",
    blurb: "Half shaped, half round, set in a stand under a window box. A party table in one go.",
    image: "/images/amy/pops-fiesta-stand.webp",
    alt: "Fiesta cake pops shaped like tacos, cactus and piñatas standing in a white display box",
    options: { label: "Flavour", values: ["Vanilla", "Chocolate", "Churro"] },
  },
  {
    id: "cupcakes-dozen",
    name: "Cupcakes",
    category: "cupcakes",
    price: 5555,
    unit: "per dozen",
    blurb: "Half piped with sprinkles, half topped with fondant details. One flavour per dozen.",
    image: "/images/amy/cupcakes-pink-19.webp",
    alt: "A dozen pink rosette cupcakes with gold and fondant 19th birthday toppers",
    options: { label: "Flavour", values: cakeFlavours },
  },
  {
    id: "cupcakes-custom",
    name: "Custom cupcakes",
    category: "cupcakes",
    price: 6700,
    from: true,
    unit: "per dozen",
    blurb: "A full theme on every cupcake, like this fiesta set for a second birthday.",
    image: "/images/amy/cupcakes-fiesta.webp",
    alt: "Rainbow swirl cupcakes with fondant chillies, cactus and number two toppers",
    options: { label: "Flavour", values: cakeFlavours },
  },
  {
    id: "variety-box-cookies",
    name: "Small variety box",
    category: "boxes",
    price: 4700,
    unit: "6 cookies, 6 pops, 1 sugar cookie",
    blurb: "Chocolate chip cookies, cake pops and a personalised sugar cookie in one box.",
    image: "/images/amy/box-cookies-pops.webp",
    alt: "Chocolate chip cookies, white cake pops and a Happy Birthday Gabe sugar cookie on a tray",
    options: { label: "Sugar cookie", values: ["Birthday", "Welcome back", "Good luck", "Back to school"] },
  },
  {
    id: "variety-box-cupcakes",
    name: "Cupcake variety box",
    category: "boxes",
    price: 5800,
    unit: "6 cupcakes, 6 pops, 1 sugar cookie",
    blurb: "Cupcakes and cake pops in the same flavour, plus a cookie with their name on it.",
    image: "/images/amy/box-cupcakes-pops.webp",
    alt: "Pink birthday cupcakes, cake pops and a Happy Birthday Ellie sugar cookie",
    options: { label: "Flavour", values: ["Vanilla", "Chocolate", "Funfetti", "Churro", "Strawberry"] },
  },
  {
    id: "variety-pack-large",
    name: "Large variety pack",
    category: "boxes",
    price: 6900,
    unit: "4 each of 5 treats",
    blurb: "Sugar cookies, cake pops, chocolate chip cookies, chocolate pretzel rods and chocolate covered Oreos.",
    image: "/images/amy/platter-large-variety.webp",
    alt: "Platter of western themed sugar cookies, cake pops, chocolate pretzel rods and covered Oreos",
  },
  {
    id: "cookie-cake",
    name: "Cookie cake",
    category: "cookies",
    price: 3900,
    unit: "8 inch, or 13 inch for $50",
    blurb: "A giant chocolate chip or sugar cookie, piped with your message.",
    image: "/images/amy/cookie-cake-21.webp",
    alt: "Chocolate chip cookie cake piped with pink rosettes and Happy 21st Birthday Enzo",
    options: { label: "Cookie", values: ["Chocolate chip", "Sugar cookie"] },
  },
  {
    id: "birthday-cookie-set",
    name: "Birthday sugar cookie set",
    category: "cookies",
    price: 7600,
    unit: "per set · 2 weeks' notice",
    blurb: "A full set of decorated sugar cookies in your colours, with the age they are turning.",
    image: "/images/amy/cookies-rainbow-birthday.webp",
    alt: "Pastel sugar cookies with rainbows, daisies and the numbers one and two",
    lead: "2 weeks",
  },
  {
    id: "custom-cookies",
    name: "Custom sugar cookies",
    category: "cookies",
    price: 7600,
    from: true,
    unit: "per dozen · 3 weeks' notice",
    blurb: "Any theme, any names. Detail and design can raise the price.",
    image: "/images/amy/cookies-mermaid.webp",
    alt: "Seashell, starfish and mermaid tail sugar cookies with names piped on",
    lead: "3 weeks",
  },
  {
    id: "tray-cake",
    name: "Tray cake",
    category: "cakes",
    price: 4500,
    unit: "8 inch square · 7 days' notice",
    blurb: "Baked in the pan, decorated and lidded. Chocolate lovers version is $55.55.",
    image: "/images/amy/tray-cake-blue.webp",
    alt: "Square tray cake with blue and peach piping reading Happy Sweet 20th Birthday Brynn",
    options: { label: "Flavour", values: ["Vanilla", "Chocolate", "Churro", "Red velvet", "Strawberry", "Funfetti"] },
    lead: "7 days",
  },
  {
    id: "drip-cake",
    name: "Drip cake",
    category: "cakes",
    price: 12500,
    unit: "6 inch, 3 layers · 4 weeks' notice",
    blurb: "Three layers, ganache drip, sprinkles and toppers in your colours.",
    image: "/images/amy/cake-pink-drip.webp",
    alt: "Pink three-layer drip cake with a number three topper and a chocolate heart",
    options: { label: "Flavour", values: [...cakeFlavours, "Lemon"] },
    lead: "4 weeks",
  },
  {
    id: "champagne-cake",
    name: "Champagne candle cake",
    category: "cakes",
    price: 13500,
    unit: "6 inch, 3 layers · 4 weeks' notice",
    blurb: "A 21st birthday cake with champagne candle, ganache drip and a gold topper.",
    image: "/images/amy/cake-champagne-21.webp",
    alt: "White drip cake with mini champagne bottles, gold 21 topper and Lindsay piped on the board",
    options: { label: "Flavour", values: [...cakeFlavours, "Lemon"] },
    lead: "4 weeks",
  },
  {
    id: "custom-cake",
    name: "Custom celebration cake",
    category: "cakes",
    price: 9500,
    from: true,
    unit: "6 inch, serves 10-15 · 4 weeks' notice",
    blurb: "Your idea, designed by Amy. Toppers, edible images and flowers are extra.",
    image: "/images/amy/cake-kitty.webp",
    alt: "Pastel cake with a white kitten face on top and Annie 7 in lilac letters",
    options: { label: "Flavour", values: [...cakeFlavours, "Lemon"] },
    lead: "4 weeks",
  },
];

export const gallery = [
  { src: "/images/amy/cake-unicorn.webp", alt: "Two-tier unicorn cake with a rainbow and Summer in pastel letters", label: "Unicorn summer" },
  { src: "/images/amy/cookies-cowboy.webp", alt: "Western first birthday sugar cookies with cactus, boots and cowboy hats", label: "Rodeo one" },
  { src: "/images/amy/pops-tulip.webp", alt: "Tulip shaped cake pops in pink, lilac, white and yellow", label: "Tulip pops" },
  { src: "/images/amy/cake-heart-bunny.webp", alt: "Heart shaped vintage piped cake with a bunny face", label: "Bunny heart" },
  { src: "/images/amy/cookies-travel.webp", alt: "Travel themed baby shower cookies with planes, passports and suitcases", label: "Bon voyage" },
  { src: "/images/amy/cake-taco.webp", alt: "Smiling taco shaped cake for Lucia's second birthday", label: "Taco Lucia" },
  { src: "/images/amy/pops-dinosaur.webp", alt: "Pastel dinosaur and egg shaped cake pops", label: "Dino pops" },
  { src: "/images/amy/cake-heart-bows.webp", alt: "Red and white heart cake with bows reading One Degree Hotter", label: "Red bows" },
  { src: "/images/amy/cookies-wedding.webp", alt: "White and gold wedding cookies with rings, champagne and dress shapes", label: "Wedding set" },
  { src: "/images/amy/pops-teddy.webp", alt: "Teddy bear, paw and baby onesie cake pops in a kraft stand", label: "Teddy pops" },
  { src: "/images/amy/cake-cats.webp", alt: "Mint and lilac cake with fondant cats, stars and the number two", label: "Kitty party" },
  { src: "/images/amy/cake-floral.webp", alt: "Tall white cake with a crown of pink piped roses", label: "Rose crown" },
];

export const reviews = [
  {
    name: "Barbara Noriega",
    text: "Knowing Amy's expertise, we knew we would have her make a retirement cake to celebrate my husband's 25 years of naval service. The cake was beautiful and delicious. All of our guests loved it.",
  },
  {
    name: "Munira Nasser Webb",
    text: "Amazing cupcakes for my daughter's 18th birthday!! Not only was the design super adorable but Amy was super easy to work with and very flexible!",
  },
  {
    name: "Lillian Murillo Perez",
    text: "Amy is amazing, and delivered a last minute treat to my son and even sent me a picture. I will be using her again.",
  },
  {
    name: "Joanna Dietzman",
    text: "I chose Amy to make a cake for my 50th Birthday and I'm so glad I did! It was beautiful and tasted delicious.",
  },
  {
    name: "Carolyn Hayes Ponds",
    text: "Amazing cake and cookies. Would definitely use her again!",
  },
  {
    name: "Allison Beard Wall",
    text: "Wonderful cakes, cookies and cupcakes!",
  },
];

export const steps = [
  {
    title: "Pick your treats and a date",
    text: "Choose from the menu or describe something custom. Same-day orders aren't possible, and custom work needs two to four weeks.",
  },
  {
    title: "Amy checks her calendar",
    text: "Her availability changes with each week's orders. If your date is free, she emails an invoice.",
  },
  {
    title: "Pay within 24 hours",
    text: "Electronic payments only. Paying the invoice confirms the order and holds your date.",
  },
  {
    title: "Pickup or delivery",
    text: "Collect in Tierrasanta, or have it delivered. Students get a message to arrange a time that suits them.",
  },
];

export const faqs = [
  {
    q: "Is the kitchen nut free or gluten free?",
    a: "No. Most items are made without nuts, but the kitchen is not nut free or gluten free, and some ingredients come from plants that process nuts and peanuts. Amy doesn't offer dairy-free or vegan desserts. Mention any allergy when you order.",
  },
  {
    q: "How far ahead should I order?",
    a: "Tray cakes need 7 days, birthday cookie sets 2 weeks, custom sugar cookies 3 weeks and custom or tiered cakes 4 weeks. Same-day orders aren't available.",
  },
  {
    q: "Is there a discount for booking early?",
    a: "Yes. Orders placed more than 7 days before the date get 10% off. Submit at least 8 days ahead to qualify.",
  },
  {
    q: "Do you deliver to college campuses?",
    a: "Yes, around San Diego. Delivery to the SDSU and USD area is $23, and to UCSD and Pacific Beach $28. Amy contacts the student directly to arrange a time.",
  },
  {
    q: "Can you add a school, sorority or fraternity logo?",
    a: "No, Amy doesn't make school logos or Greek letters and lettering. She can match school colours and add a personal message instead.",
  },
  {
    q: "How do I pay?",
    a: "Once Amy confirms your date she emails an invoice. Pay it within 24 hours to keep the booking. Only electronic payments are accepted.",
  },
];

export const delivery = [
  { id: "pickup", label: "Pickup in Tierrasanta", fee: 0 },
  { id: "sdsu", label: "Delivery: SDSU / USD area", fee: 2300 },
  { id: "ucsd", label: "Delivery: UCSD / Pacific Beach", fee: 2800 },
] as const;

export const formatPrice = (cents: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
