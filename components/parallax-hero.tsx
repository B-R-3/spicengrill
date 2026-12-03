"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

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
        <div className="relative z-30 ml-[8%] flex h-full flex-col items-start justify-center font-sans">
          <motion.h1
            style={{
              x: titleX,
              y: titleY,
              fontFamily: '"Transadina", sans-serif',
              fontWeight: 900,
              fontStyle: "italic",
            }}
            className="text-6xl tracking-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)] md:text-8xl"
          >
            <span className="text-white">WINTER</span>{" "}
            <span className="text-blue-500">ARC</span>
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
            <h2
              style={{
                fontFamily: '"Transandina", sans-serif',
                fontWeight: 900,
                fontStyle: "italic",
              }}
              className="
        text-center text-white
        text-[clamp(2.25rem,9vw,8rem)]
        leading-none tracking-tight
        drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]
      "
            >
              CULTURE <br /> OF<br />FLAVOR
            </h2>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
