import About from "@/components/About";
import ActionBar from "@/components/ActionBar";
import CartDrawer from "@/components/CartDrawer";
import College from "@/components/College";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Menu from "@/components/Menu";
import RevealObserver from "@/components/RevealObserver";
import Reviews from "@/components/Reviews";
import Statement from "@/components/Statement";
import Steps from "@/components/Steps";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Statement />
        <Menu />
        <Gallery />
        <College />
        <Steps />
        <Reviews />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <ActionBar />
      <CartDrawer />
      <RevealObserver />
    </>
  );
}
