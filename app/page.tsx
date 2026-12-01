
import Header from "@/components/layout/header";
import ParallaxHero from "@/components/parallax-hero";
import ZoomParallax from "@/components/parallax-zoom";
import MenuSelection from "@/components/menu";
import ImageCarousel from "@/components/imageCarousel";
import ReviewsMap from "@/components/map";

export default function Home() {
  return (
    <main className="w-full overflow-clip">
      <Header />

      {/* HERO : Ciel, montagnes, titre et plats */}
      <ParallaxHero />

      {/* SECTION 333 */}
      <section className="relative z-10 w-full">

        <div className="relative h-screen w-full">
          <img
            src="/333.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        <section className="h-screen">
          Intro
        </section>

        <ZoomParallax />

        <MenuSelection />

        <ImageCarousel />

        <ReviewsMap/>

        <section className="h-screen">
          Suite de la page
        </section>

      </section>
    </main>
  );
}
