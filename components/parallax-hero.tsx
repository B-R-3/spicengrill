"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function ParallaxHero() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // MONTAGNES
  const mountainsY = useTransform(scrollYProgress, [0, 1], [0, -250]);

  // LOGO EN ARRIÈRE-PLAN
  const logoY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const logoOpacity = useTransform(scrollYProgress, [0.1], [1]);
  const logoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  // TITRE
  const titleY = useTransform(scrollYProgress, [0, 0.5], [0, -100]);
  const titleX = useTransform(scrollYProgress, [0, 0.5], [0, -10]);

  // PLATS
  const foodY = useTransform(scrollYProgress, [0, 0.8], ["65%", "0%"]);

  return (
    <section ref={sectionRef} className="relative z-20 h-[300vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* CIEL */}
        <img
          src="/sky.png"
          alt=""
          className="absolute inset-0 z-0 h-full w-full object-cover object-bottom"
        />

        {/* LOGO SPICE : DERRIÈRE LES MONTAGNES */}
        <motion.div
          style={{
            y: logoY,
            opacity: logoOpacity,
            scale: logoScale,
          }}
          className="
            pointer-events-none
            absolute inset-0 z-10
            flex items-center justify-center
            pb-[15vh]
          "
        >
          <img
            src="/LOGO.png"
            alt=""
            className="
              w-[65vw]
              max-w-[1000px]
              min-w-[300px]
              object-contain
              drop-shadow-[0_0_35px_rgba(255,200,0,0.2)]
            "
          />
        </motion.div>

        {/* MONTAGNES : DEVANT LE LOGO */}
        <motion.img
          src="/mountains.png"
          alt="Montagnes"
          style={{ y: mountainsY }}
          className="
            absolute inset-0 z-20
            h-full w-full
            object-cover object-bottom
            will-change-transform
          "
        />

        {/* TITRE */}
        <div className="relative z-30 ml-[3%] flex h-full flex-col items-start justify-center">
          <motion.h1 style={{ x: titleX, y: titleY }} className="m-0">
            <Image
              src="/winter_arc.png"
              alt="Winter Arc"
              width={1000}
              height={200}
              priority
              sizes="(min-width: 668px) 20rem, 70vw"
              className="h-auto w-[min(80vw,18rem)] drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)] md:w-[35rem]"
            />
          </motion.h1>
        </div>

        {/* PLATS : PREMIER PLAN + TITRE (même conteneur, donc même parallaxe) */}
        <motion.div
          style={{ y: foodY }}
          className="
    pointer-events-none
    absolute bottom-0 -left-[5vw] z-40
    w-[110vw]
    will-change-transform
  "
        >
          <img
            src="/222.png"
            alt="Plats"
            className="block h-auto w-full max-w-none"
          />

          {/* Titre : occupe uniquement la 2e moitié de l'image */}
          <div className="absolute inset-x-0 bottom-0 top-1/2 flex items-center justify-center px-[5vw]">
            <h2 className="m-0">
              <Image
                src="/culture.png"
                alt="Culture of Flavor"
                width={1200}
                height={900}
                sizes="(min-width: 768px) 40rem, 80vw"
                className="h-auto w-[min(70vw,60rem)] max-h-full object-contain drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]"
              />
            </h2>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
