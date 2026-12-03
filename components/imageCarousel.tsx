"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import SpiceButton from "@/components/ui/SpiceButton";

/* -------------------------------------------------------------------------- */
/* RÉGLAGES                                                                   */
/* -------------------------------------------------------------------------- */

/**
 * true  : les vidéos se lancent toutes seules (lecteur TikTok, muet, en boucle)
 * false : aperçu seulement, la vidéo s'ouvre sur TikTok au clic (plus léger)
 */
const LIVE_PLAYER = true;

const TIKTOK_USER = "spicengrill95";

/* -------------------------------------------------------------------------- */
/* DONNÉES : pour ajouter une vidéo, ajoutez une ligne (ID du lien TikTok)    */
/* -------------------------------------------------------------------------- */

type Reel = {
  id: string; // le numéro à la fin du lien TikTok
  title: string;
};

const REELS: Reel[] = [
  { id: "7617795878811667734", title: "Vidéo 1" },
  { id: "7690988573088091425", title: "Vidéo 2" },
  { id: "7408125202061708577", title: "Vidéo 3" },
  { id: "7486113540294577430", title: "Vidéo 4" },
  { id: "7215997418603547910", title: "Vidéo 5" },
];

// Avec peu de vidéos, il faut plus de copies pour que la boucle n'ait jamais de vide.
const COPIES = REELS.length < 8 ? 4 : 2;

const tiktokUrl = (id: string) =>
  `https://www.tiktok.com/@${TIKTOK_USER}/video/${id}`;

const playerUrl = (id: string) =>
  `https://www.tiktok.com/player/v1/${id}?` +
  new URLSearchParams({
    autoplay: "1",
    loop: "1",
    muted: "1",
    controls: "0",
    progress_bar: "0",
    play_button: "0",
    volume_control: "0",
    fullscreen_button: "0",
    timestamp: "0",
    music_info: "0",
    description: "0",
    rel: "0",
    native_context_menu: "0",
    closed_caption: "0",
  }).toString();

/* -------------------------------------------------------------------------- */
/* HOOK : true quand l'élément est visible à l'écran                          */
/* -------------------------------------------------------------------------- */

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return [ref, inView] as const;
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
  const [cardRef, inView] = useInView<HTMLElement>();
  const [thumbFailed, setThumbFailed] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);

  const tilt = index % 2 === 0 ? -1.5 : 1.5;

  // Le lecteur n'existe dans le DOM que quand la carte est visible
  const shouldLoadPlayer = LIVE_PLAYER && inView;

  return (
    <article
      ref={cardRef}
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
      {/* APERÇU : toujours présent, léger */}
      {!thumbFailed && (
        <img
          src={`/api/tiktok-thumb?id=${reel.id}`}
          alt={decorative ? "" : reel.title}
          loading="lazy"
          decoding="async"
          onError={() => setThumbFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      {/* LECTEUR TIKTOK : monté seulement quand visible, apparaît en fondu */}
      {shouldLoadPlayer && (
        <iframe
          src={playerUrl(reel.id)}
          title={decorative ? "" : reel.title}
          allow="autoplay; encrypted-media"
          referrerPolicy="strict-origin-when-cross-origin"
          tabIndex={-1}
          onLoad={() => setPlayerReady(true)}
          className={`pointer-events-none absolute inset-0 h-full w-full border-0 transition-opacity duration-500 ${
            playerReady ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* VOILE SOMBRE */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />

      {/* TEXTE */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
        <div className="mb-2 h-[2px] w-10 bg-[#FBD200]" />
        <h3 className="text-lg font-black uppercase leading-tight tracking-tight text-white">
          {reel.title}
        </h3>
        <p className="mt-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[1px] text-[#FBD200]">
          <span>▶</span>
          Voir sur TikTok ↗
        </p>
      </div>

      {/* LIEN : toute la carte est cliquable (au-dessus du lecteur) */}
      <a
        href={tiktokUrl(reel.id)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${reel.title} : voir sur TikTok`}
        tabIndex={decorative ? -1 : 0}
        className="absolute inset-0 z-20"
      />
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
          <ul
            className="carousel-track flex w-max"
            style={{ "--shift": `-${100 / COPIES}%` } as CSSProperties}
          >
            {Array.from({ length: COPIES }).flatMap((_, copy) =>
              REELS.map((reel, i) => (
                <li
                  key={`${reel.id}-${copy}`}
                  className="pr-10"
                  aria-hidden={copy > 0 ? true : undefined}
                >
                  <ReelCard reel={reel} index={i} decorative={copy > 0} />
                </li>
              )),
            )}
          </ul>
        </div>


        {/* BOUTONS RÉSEAUX SOCIAUX */}
        <div className="flex flex-col items-center gap-5 px-5">
          <p className="text-center text-xs font-bold uppercase tracking-[3px] text-white/60">
            Retrouvez SPICE au quotidien
          </p>

          <div className="flex flex-row items-center justify-center gap-3">
            <SpiceButton
              variant="light"
              className="min-h-[42px] min-w-0 gap-2 px-5 py-2 !text-[10px] tracking-[2px] sm:!text-xs"
            >
              TikTok
            </SpiceButton>

            <SpiceButton
              variant="light"
              className="min-h-[42px] min-w-0 gap-2 px-5 py-2 !text-[10px] tracking-[2px] sm:!text-xs"
            >
              Instagram
            </SpiceButton>
          </div>
        </div>
      </div>

      {/* ANIMATION */}
      <style>{`
        @keyframes carousel-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(var(--shift)); }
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
