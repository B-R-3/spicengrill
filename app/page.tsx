
import Header from "@/components/layout/header";
import ParallaxHero from "@/components/parallax-hero";
import ZoomParallax from "@/components/parallax-zoom";
import MenuSelection from "@/components/menu";
import ImageCarousel from "@/components/imageCarousel";
import ReviewsMap from "@/components/map";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="w-full overflow-clip">

      <Header />

      {/* HERO */}
      <ParallaxHero />

      {/* CONTENU */}
      <section className="relative z-10 w-full">

        <ZoomParallax />

        <MenuSelection />

        <ImageCarousel />

        <ReviewsMap />

        <Footer/>

      </section>

    </main>
  );
}
