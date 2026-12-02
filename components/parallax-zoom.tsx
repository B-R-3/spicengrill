"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

type Picture = {
  src: string;
  alt: string;
};

type ZoomParallaxProps = {
  /** 7 images maximum. La première est l'image centrale. */
  images?: Picture[];
};

/**
 * Images aléatoires (Picsum). Chaque "seed" donne une image différente
 * mais stable → pas de mismatch d'hydratation entre serveur et client.
 * Change les seeds pour obtenir d'autres images.
 */
const DEFAULT_IMAGES: Picture[] = [
  {
    src: "https://picsum.photos/seed/zoom-center-42/1600/1000",
    alt: "Image centrale",
  },
  {
    src: "https://picsum.photos/seed/zoom-haut-17/1200/800",
    alt: "Image aléatoire 2",
  },
  {
    src: "https://picsum.photos/seed/zoom-gauche-88/800/1200",
    alt: "Image aléatoire 3",
  },
  {
    src: "https://picsum.photos/seed/zoom-droite-03/1000/1000",
    alt: "Image aléatoire 4",
  },
  {
    src: "https://picsum.photos/seed/zoom-bas-61/1000/1000",
    alt: "Image aléatoire 5",
  },
  {
    src: "https://picsum.photos/seed/zoom-bas-gauche-25/1200/800",
    alt: "Image aléatoire 6",
  },
  {
    src: "https://picsum.photos/seed/zoom-bas-droite-79/800/800",
    alt: "Image aléatoire 7",
  },
];

/**
 * Configuration de chaque image.
 * - width / height : taille du conteneur de l'image
 * - top / left     : décalage par rapport à la position centrée (en vh / vw)
 * - scale          : index du tableau de scales ci-dessous
 */
const LAYOUT = [
  { width: "25vw", height: "25vh", top: "0vh", left: "0vw", scaleIndex: 0 }, // centre
  { width: "35vw", height: "30vh", top: "-30vh", left: "5vw", scaleIndex: 1 },
  { width: "20vw", height: "45vh", top: "-10vh", left: "-25vw", scaleIndex: 2 },
  { width: "25vw", height: "25vh", top: "0vh", left: "27.5vw", scaleIndex: 1 },
  { width: "20vw", height: "25vh", top: "27.5vh", left: "5vw", scaleIndex: 2 },
  {
    width: "30vw",
    height: "25vh",
    top: "27.5vh",
    left: "-22.5vw",
    scaleIndex: 3,
  },
  { width: "15vw", height: "15vh", top: "22.5vh", left: "25vw", scaleIndex: 4 },
] as const;

export default function ZoomParallax({
  images = DEFAULT_IMAGES,
}: ZoomParallaxProps) {
  const container = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const BACKGROUND_HALF: "bottom" | "top" = "bottom";

  // 0 → 1 pendant que le conteneur de 300vh traverse la fenêtre
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  // Centre : 25vw × 4 = 100vw. Les autres vont plus loin pour la profondeur.
  const scale4 = useTransform(scrollYProgress, [0, 1], [1, 4]);
  const scale5 = useTransform(scrollYProgress, [0, 1], [1, 5]);
  const scale6 = useTransform(scrollYProgress, [0, 1], [1, 6]);
  const scale8 = useTransform(scrollYProgress, [0, 1], [1, 8]);
  const scale9 = useTransform(scrollYProgress, [0, 1], [1, 9]);

  const scales: MotionValue<number>[] = [
    scale4,
    scale5,
    scale6,
    scale8,
    scale9,
  ];

  return (
    <div ref={container} style={{ position: "relative", height: "300vh" }}>
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
        }}
      >
        {/* FOND : moitié de 222.png.
          L'image occupe 200% de la hauteur du conteneur et est ancrée en bas :
          le conteneur (overflow hidden) n'en montre donc que la moitié basse. */}
        <img
          src="/222.png"
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 0,
            width: "100%",
            height: "200%",
            [BACKGROUND_HALF]: 0,
            objectFit: "cover",
            objectPosition: `center ${BACKGROUND_HALF}`,
            zIndex: 0,
            pointerEvents: "none",
          }}
        />
        {images.slice(0, LAYOUT.length).map(({ src, alt }, index) => {
          const { width, height, top, left, scaleIndex } = LAYOUT[index];

          return (
            // "element" : 100% × 100% → même point d'origine (le centre de l'écran) pour tout le monde
            <motion.div
              key={`${src}-${index}`}
              style={{
                scale: reduceMotion ? 1 : scales[scaleIndex],
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Conteneur propre à l'image : dimensions + décalage */}
              <div
                style={{
                  position: "relative",
                  width,
                  height,
                  top,
                  left,
                }}
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="100vw"
                  priority={index === 0}
                  style={{ objectFit: "cover" }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
