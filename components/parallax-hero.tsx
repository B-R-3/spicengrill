"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ParallaxHero() {
  const sectionRef = useRef<HTMLElement>(null);

  // Progression du scroll sur toute la section Hero
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // MONTAGNES : remontent progressivement
  const mountainsY = useTransform(scrollYProgress, [0, 1], [0, -250]);

  // TITRE : déplacement vertical
  const titleY = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

  // TITRE : déplacement horizontal
  const titleX = useTransform(scrollYProgress, [0, 0.5], [0, -10]);

  // PLATS : cachés au chargement, puis remontent au scroll
  const foodY = useTransform(
    scrollYProgress,
    [0, 0.80],
    ["65%", "0%"]
  );
  // Apparition progressive
  const foodOpacity = useTransform(
    scrollYProgress,
    [0, 0.08],
    [1, 1]
  );

  return (
    <section ref={sectionRef} className="relative z-20 h-[300vh] w-full">
      {/* CONTENEUR STICKY PRINCIPAL */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* SKY : reste immobile */}
        <img
          src="/sky.png"
          alt="sky"
          className="absolute inset-0 z-0 h-full w-full object-cover object-bottom"
        />

        {/* MOUNTAINS : remontent au scroll */}
        <motion.img
          src="/mountains.png"
          alt="mountains"
          style={{ y: mountainsY }}
          className="absolute inset-0 z-10 h-full w-full object-cover object-bottom will-change-transform"
        />

        {/* TITRE : Parallax indépendant */}
        <div className="relative z-20 flex h-full flex-col items-start ml-10 justify-start mt-70 font-sans">
          <motion.h1
            style={{
              x: titleX,
              y: titleY,
            }}
            className="text-7xl italic font-extrabold tracking-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)] md:text-9xl"
          >
            <span className="text-white">WINTER</span>{" "}
            <span className="text-blue-500">ARC</span>
          </motion.h1>
        </div>

        {/* PLATS : devant les montagnes */}
        <motion.img
          src="/222.png"
          alt="Plats"
          style={{
            y: foodY,
            opacity: foodOpacity,
          }}
          className="
    absolute
    z-30
    bottom-0
    left-1/2
    w-[110vw]
    max-w-none
    h-auto
    -translate-x-1/2
    will-change-transform
    pointer-events-none
  "
        />
      </div>
    </section>
  );
}
