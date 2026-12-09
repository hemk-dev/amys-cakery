# Amy's Cakery website

One-page site for Amy's Cakery (Tierrasanta, San Diego) with a **demo** cart drawer and checkout.
Next.js 16 (App Router) · Tailwind CSS 4 · Motion.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint
```

## Edit content

All business facts, products and prices, reviews, FAQs and delivery fees live in `src/content/site.ts`.
Photos are in `public/images/amy/` (see `CREDITS.md`).

## Demo cart and checkout

- Cart is client-side only (`src/lib/cart.ts`, saved in `localStorage`).
- `/checkout` validates the form, applies Amy's real policies (no same-day orders, 10% off when booked more than 7 days
  ahead, SDSU/USD $23 and UCSD/Pacific Beach $28 delivery) and shows a confirmation. Nothing is sent or charged.
- To go live: connect a payment or invoicing provider (e.g. Square or Stripe) and send orders to Amy by email.
  `/checkout` is excluded from search engines while it is a demo.

## Deploy (Vercel)

1. Push to a GitHub repo and import it in Vercel.
2. Set `NEXT_PUBLIC_SITE_URL` to the live address (see `.env.example`).
