"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";

/* -------------------------------------------------------------------------- */
/* DONNÉES                                                                    */
/* -------------------------------------------------------------------------- */

type Media =
  | { type: "image"; src: string }
  | { type: "video"; src: string; poster?: string };

type Reel = {
  id: string;
  title: string;
  media: Media;
};

const img = (src: string): Media => ({
  type: "image",
  src,
});

const REELS: Reel[] = [
  {
    id: "tandoori",
    title: "Le poulet tandoori",
    media: img("/2.jpg"),
  },
  {
    id: "naan",
    title: "Les naans au beurre",
    media: img("/naanza.jpg"),
  },
  {
    id: "butter",
    title: "Le butter chicken",
    media: img("/Madras.jpg"),
  },
  {
    id: "samoussas",
    title: "Les samoussas",
    media: img("/Bowl.jpg"),
  },
  {
    id: "biryani",
    title: "Le biryani du jour",
    media: img("/chiken.jpg"),
  },
  {
    id: "chutneys",
    title: "Les chutneys maison",
    media: img("/Yellow.jpg"),
  },
  {
    id: "street",
    title: "Les street snacks",
    media: img("/Naan.jpg"),
  },
  {
    id: "chai",
    title: "L'univers SPICE",
    media: img("/tony.png"),
  },
];

/* -------------------------------------------------------------------------- */
/* BOUTON SIGNATURE SPICE                                                     */
/* -------------------------------------------------------------------------- */

function SpiceButton({
  children,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        group relative inline-flex
        bg-[#FBD200] p-[2px]
        [clip-path:polygon(7%_0,100%_0,91%_100%,0_100%)]
        drop-shadow-[0_0_7px_rgba(251,210,0,0.35)]
        transition-all duration-300
        hover:drop-shadow-[0_0_14px_rgba(251,210,0,0.75)]
        ${className}
      `}
    >
      <span
        className="
          relative flex items-center justify-center gap-3
          bg-black px-5 py-3
          text-[10px] font-black uppercase tracking-[2px]
          text-white
          transition-all duration-300
          group-hover:bg-[#FBD200]
          group-hover:text-black
        "
      >
        {children}
      </span>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* CARTE REEL                                                                 */
/* -------------------------------------------------------------------------- */

function ReelCard({
  reel,
  index,
  decorative = false,
}: {
  reel: Reel;
  index: number;
  decorative?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [soundOn, setSoundOn] = useState(false);

  const tilt = index % 2 === 0 ? -1.5 : 1.5;
  const isVideo = reel.media.type === "video";

  const toggleSound = () => {
    const video = videoRef.current;

    if (!video) return;

    video.muted = !video.muted;
    setSoundOn(!video.muted);
  };

  return (
    <article
      className="
        reel-card relative
        aspect-[9/16] w-[220px]
        overflow-hidden
        border border-[#FBD200]/50
        bg-black
        sm:w-[260px]
      "
      style={
        {
          "--tilt": `${tilt}deg`,
          boxShadow: "7px 7px 0 #FBD200",
        } as CSSProperties
      }
    >
      {/* IMAGE */}
      {reel.media.type === "image" ? (
        <Image
          src={reel.media.src}
          alt={decorative ? "" : reel.title}
          fill
          sizes="260px"
          className="object-cover transition-transform duration-700 hover:scale-105"
        />
      ) : (
        <video
          ref={videoRef}
          src={reel.media.src}
          poster={reel.media.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {/* VOILE SOMBRE */}
      <div
        className="
        absolute inset-0
        bg-gradient-to-t
        from-black via-black/25 to-transparent
      "
      />

      {/* PETIT INDICATEUR SPICE */}
      <div
        className="
        absolute right-3 top-3
        border border-[#FBD200]
        bg-black/80 px-2 py-1
        text-[9px] font-black tracking-[2px]
        text-[#FBD200]
      "
      >
        SPICE
      </div>

      {/* TEXTE */}
      <div className="absolute inset-x-0 bottom-0 p-4">
        <div className="mb-2 h-[2px] w-10 bg-[#FBD200]" />

        <h3
          className="
          text-lg font-black uppercase
          leading-tight tracking-tight
          text-white
        "
        >
          {reel.title}
        </h3>

        {isVideo ? (
          <SpiceButton onClick={toggleSound} className="mt-3">
            <span aria-hidden="true">{soundOn ? "Ⅱ" : "▶"}</span>
            {soundOn ? "Couper le son" : "Avec le son"}
          </SpiceButton>
        ) : (
          <p
            className="
            mt-3 flex items-center gap-2
            text-[10px] font-bold uppercase
            tracking-[1px] text-[#FBD200]
          "
          >
            <span>▶</span>
            Découvrez SPICE
          </p>
        )}
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/* SECTION CAROUSEL                                                           */
/* -------------------------------------------------------------------------- */

export default function ImageCarousel() {
  return (
    <section
      id="socials"
      className="
        relative isolate
        overflow-hidden
        bg-black
        py-24 sm:py-32
      "
    >
      {/* LUEUR JAUNE DISCRÈTE */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          left-1/2 top-0
          h-[450px] w-[850px]
          -translate-x-1/2
          rounded-full
          bg-[#FBD200]/[0.07]
          blur-[140px]
        "
      />

      {/* TEXTURE DE FOND */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: "url('/fond.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* CONTENU */}
      <div className="relative z-10">
        {/* TITRE */}
        <div
          className="
          mx-auto flex max-w-6xl
          flex-col items-center
          px-5 sm:px-8 lg:px-12
        "
        >
          {/* SURTITRE */}
          <div
            className="
            mb-6 flex items-center gap-3
            text-[10px] font-black
            uppercase tracking-[5px]
            text-[#FBD200]
          "
          >
            <span className="h-px w-8 bg-[#FBD200]" />
            L univers SPICE
            <span className="h-px w-8 bg-[#FBD200]" />
          </div>

          {/* CADRE SIGNATURE */}
          <div
            className="
            bg-[#FBD200] p-[3px]
            [clip-path:polygon(5%_0,100%_0,95%_100%,0_100%)]
            drop-shadow-[0_0_15px_rgba(251,210,0,0.25)]
          "
          >
            <div
              className="
              flex items-center justify-center
              gap-3 sm:gap-6
              bg-black px-8 py-4 sm:px-14 sm:py-5
              [clip-path:polygon(5%_0,100%_0,95%_100%,0_100%)]
            "
            >
              <h2
                className="
                text-3xl font-black italic
                uppercase tracking-tight
                text-white sm:text-5xl
              "
              >
                Ça sort du <span className="text-[#FBD200]">tandoor</span>
              </h2>

              <span
                className="
                text-3xl font-black italic
                text-[#FBD200] sm:text-5xl
              "
              >
                ↗
              </span>
            </div>
          </div>

          {/* DESCRIPTION */}
          <p
            className="
            mt-7 max-w-xl
            text-center text-xs
            leading-7 tracking-[1.5px]
            text-white/60 sm:text-sm
          "
          >
            Découvrez les coulisses, les créations et les saveurs qui font l
            identité de SPICE N GRILL.
          </p>

          {/* SIGNATURE */}
          <div
            className="
            mt-5 flex items-center gap-2
            text-[9px] font-bold
            uppercase tracking-[4px]
            text-[#FBD200]
          "
          >
            <span>Authentique</span>
            <span>✦</span>
            <span>Généreux</span>
            <span>✦</span>
            <span>SPICE</span>
          </div>
        </div>

        {/* CAROUSEL */}
        <div
          className="
          mt-20 overflow-hidden
          pb-12 pt-4
          motion-reduce:overflow-x-auto
        "
        >
          <ul className="carousel-track flex w-max">
            {REELS.map((reel, i) => (
              <li key={reel.id} className="pr-10">
                <ReelCard reel={reel} index={i} />
              </li>
            ))}

            {REELS.map((reel, i) => (
              <li key={`${reel.id}-copy`} className="pr-10" aria-hidden="true">
                <ReelCard reel={reel} index={i} decorative />
              </li>
            ))}
          </ul>
        </div>

        {/* BOUTON RÉSEAUX SOCIAUX */}
        <div
          className="
          flex flex-col items-center
          gap-5 px-5
        "
        >
          <p
            className="
            text-center text-xs
            font-bold uppercase
            tracking-[3px] text-white/60
          "
          >
            Retrouvez SPICE au quotidien
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                group relative inline-flex
                bg-[#FBD200] p-[2px]
                [clip-path:polygon(7%_0,100%_0,91%_100%,0_100%)]
                drop-shadow-[0_0_8px_rgba(251,210,0,0.3)]
                transition-all duration-300
                hover:drop-shadow-[0_0_16px_rgba(251,210,0,0.7)]
              "
            >
              <span
                className="
                flex items-center gap-3
                bg-black px-7 py-4
                text-xs font-black uppercase
                tracking-[2px] text-white
                transition-colors duration-300
                group-hover:bg-[#FBD200]
                group-hover:text-black
              "
              >
                Instagram
                <span className="text-[#FBD200] group-hover:text-black">↗</span>
              </span>
            </a>

            <a
              href="https://www.tiktok.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                group relative inline-flex
                border border-white
                bg-white p-[2px]
                [clip-path:polygon(7%_0,100%_0,91%_100%,0_100%)]
                transition-all duration-300
                hover:border-[#FBD200]
                hover:drop-shadow-[0_0_12px_rgba(251,210,0,0.6)]
              "
            >
              <span
                className="
                flex items-center gap-3
                bg-black px-7 py-4
                text-xs font-black uppercase
                tracking-[2px] text-white
                transition-colors duration-300
                group-hover:bg-[#FBD200]
                group-hover:text-black
              "
              >
                TikTok
                <span className="text-[#FBD200] group-hover:text-black">↗</span>
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* ANIMATION */}
      <style>{`
        @keyframes carousel-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .carousel-track {
          animation: carousel-scroll 55s linear infinite;
        }

        .carousel-track:hover {
          animation-play-state: paused;
        }

        .reel-card {
          rotate: var(--tilt);
          transition:
            rotate 300ms ease,
            transform 300ms ease,
            box-shadow 300ms ease;
        }

        .reel-card:hover {
          rotate: 0deg;
          transform: translateY(-12px);
          z-index: 10;
          box-shadow: 10px 10px 0 #FBD200 !important;
        }

        @media (prefers-reduced-motion: reduce) {
          .carousel-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
