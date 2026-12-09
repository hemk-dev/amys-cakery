import type { Metadata } from "next";
import Header from "@/components/Header";
import CartDrawer from "@/components/CartDrawer";
import Checkout from "@/components/Checkout";

export const metadata: Metadata = {
  title: "Checkout (demo)",
  description: "Demo checkout for Amy's Cakery. No payment is taken and no order is sent.",
  alternates: { canonical: "/checkout" },
  robots: { index: false, follow: true },
};

export default function CheckoutPage() {
  return (
    <>
      <Header solid />
      <main id="main" className="min-h-dvh pt-[var(--header-h)]">
        <Checkout />
      </main>
      <CartDrawer />
    </>
  );
}
