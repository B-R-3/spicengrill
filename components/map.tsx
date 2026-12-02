"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { Archivo_Black, DM_Sans, Mukta } from "next/font/google";

/* Même police d'affichage que le menu : remplace par Trasandina (localFont) si tu l'as. */
const display = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});
const body = DM_Sans({ subsets: ["latin"], display: "swap" });
const devanagari = Mukta({
  subsets: ["devanagari"],
  weight: ["800"],
  display: "swap",
});

/* ------------------------------------------------------------------ */
/* À REMPLACER par les vraies infos du restaurant                      */
/* ------------------------------------------------------------------ */
const RESTAURANT = {
  name: "Nom du restaurant",
  address: "12 rue de l’Exemple, 75000 Ville",
  phone: "01 23 45 67 89",
  hours: [
    { days: "Mar – Jeu", time: "12h – 14h30 et 19h – 22h30" },
    { days: "Ven – Dim", time: "12h – 14h30 et 19h – 23h30" },
  ],
};

// Note globale affichée sur l'étiquette rose.
const RATING = { score: "4,8", count: 312 };

type Review = {
  name: string;
  date: string; // ISO : AAAA-MM-JJ
  stars: 1 | 2 | 3 | 4 | 5;
  text: string;
};

// Avis d'exemple : remplace-les par tes vrais avis (copie manuelle ou API Google Places).
const REVIEWS: Review[] = [
  {
    name: "Camille D.",
    date: "2026-11-22",
    stars: 5,
    text: "Le butter chicken est une dinguerie et le cheese naan part en dix secondes. On revient dès samedi.",
  },
  {
    name: "Karim B.",
    date: "2026-11-15",
    stars: 5,
    text: "Déco urbaine, musique au top, et les chaats m’ont ramené direct à Mumbai. Enfin un indien qui ose.",
  },
  {
    name: "Sophie L.",
    date: "2026-11-08",
    stars: 4,
    text: "Biryani parfumé au safran, service rapide malgré le monde. Petit bémol : on aurait voulu plus de piment !",
  },
  {
    name: "Julien M.",
    date: "2026-10-30",
    stars: 5,
    text: "Le poulet tikka sort du tandoor avec ce petit goût fumé qu’on cherche partout. Portions généreuses.",
  },
  {
    name: "Inès R.",
    date: "2026-10-19",
    stars: 5,
    text: "Une vraie carte végétarienne : palak paneer, dal makhani, tout est soigné. Mango lassi pour finir, parfait.",
  },
  {
    name: "Thomas P.",
    date: "2026-10-04",
    stars: 4,
    text: "Super ambiance pour un dîner entre amis. Le Chicken 65 est addictif et les naans au beurre à partager.",
  },
];

const PER_PAGE = 3;
const PAGES = Math.ceil(REVIEWS.length / PER_PAGE);
const AUTOPLAY_MS = 8000;

/*
 * Carte : avec une clé (NEXT_PUBLIC_GOOGLE_MAPS_KEY, API « Maps Embed », gratuite),
 * on utilise l'embed officiel ; sans clé, l'embed public fonctionne aussi.
 */
const MAPS_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;
const mapQuery = encodeURIComponent(
  `${RESTAURANT.name}, ${RESTAURANT.address}`,
);
const MAP_SRC = MAPS_KEY
  ? `https://www.google.com/maps/embed/v1/place?key=${MAPS_KEY}&q=${mapQuery}&zoom=16`
  : `https://www.google.com/maps?q=${mapQuery}&z=16&output=embed`;
const DIRECTIONS_HREF = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(RESTAURANT.address)}`;

const dateFormat = new Intl.DateTimeFormat("fr-FR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const BUBBLE_BG = ["bg-white", "bg-[#FFF4DC]", "bg-[#BFFBEF]", "bg-[#FFD6E6]"];
const AVATAR_BG = [
  "bg-[#FF6FA8]",
  "bg-[#19E3C8]",
  "bg-[#FF8A1F]",
  "bg-[#B197FC]",
];
/** Décalage et inclinaison de chaque bulle dans la pile (comme une conversation). */
const BUBBLE_LAYOUT = [
  "mr-6 -rotate-1 sm:mr-14",
  "ml-6 rotate-1 sm:ml-14",
  "mr-3 -rotate-1 sm:mr-8",
];

const rootStyle = {
  "--ink": "#1B0B2E",
  "--cream": "#FFF4DC",
} as CSSProperties;

function Star({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4"
      fill={filled ? "#FFD23F" : "none"}
      stroke="var(--ink)"
      strokeWidth="1.8"
      strokeLinejoin="miter"
    >
      <path d="M12 2l3 7 7.5.6-5.7 4.9 1.8 7.4L12 18l-6.6 3.9 1.8-7.4L1.5 9.6 9 9z" />
    </svg>
  );
}

export default function ReviewsMap() {
  const [page, setPage] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [styledMap, setStyledMap] = useState(true);

  const paused = hoverPaused || userPaused;

  // Défilement automatique : pausable, et coupé si l'utilisateur préfère moins d'animations.
  useEffect(() => {
    if (paused || PAGES < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setPage((p) => (p + 1) % PAGES), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, page]);

  const visible = REVIEWS.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE);

  return (
    <div style={rootStyle} className={`${body.className} bg-[var(--ink)]`}>
      <style>{`
        @keyframes rv-pop { from { opacity: 0; transform: translateY(26px) scale(.88); } to { opacity: 1; transform: none; } }
        @keyframes rv-drop { from { opacity: 0; transform: translateY(-24px) rotate(-4deg); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: no-preference) {
          .rv-pop { animation: rv-pop .55s cubic-bezier(.3,1.4,.5,1) both; transform-origin: 10% 100%; }
          .rv-drop { animation: rv-drop .6s cubic-bezier(.3,1.4,.5,1) .15s both; }
        }
      `}</style>

      <section
        aria-labelledby="avis-titre"
        className="relative overflow-hidden bg-[#FFD23F] px-5 py-[calc(2.5vw_+_3rem)] text-[var(--ink)] sm:px-8 lg:h-[100svh] lg:px-12 lg:py-[calc(2.5vw_+_1.5rem)] [clip-path:polygon(0_2.5vw,100%_0,100%_calc(100%_-_2.5vw),0_100%)]"
      >
        {/* Trame de points */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/fond.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:h-full lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          {/* ----------------------------- AVIS ----------------------------- */}
          <div
            className="flex min-h-0 flex-col"
            onMouseEnter={() => setHoverPaused(true)}
            onMouseLeave={() => setHoverPaused(false)}
            onFocus={() => setHoverPaused(true)}
            onBlur={() => setHoverPaused(false)}
          >
            <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
              <h2
                id="avis-titre"
                className={`${display.className} -rotate-2 border-4 border-[var(--ink)] bg-white px-5 py-2 text-3xl uppercase leading-none shadow-[6px_6px_0_var(--ink)] sm:text-4xl lg:text-5xl`}
              >
                Ils en parlent
              </h2>
              <div className="rv-drop rotate-2 border-4 border-[var(--ink)] bg-[#FF6FA8] px-4 py-2 shadow-[6px_6px_0_var(--ink)]">
                <p className={`${display.className} text-2xl leading-none`}>
                  {RATING.score} / 5
                </p>
                <p className="mt-1 text-xs font-bold">
                  {RATING.count} avis Google
                </p>
              </div>
            </div>

            {/* Bulles */}
            <ul
              key={page}
              className="flex min-h-0 flex-1 flex-col justify-center gap-9 py-10"
            >
              {visible.map((review, i) => {
                const globalIndex = page * PER_PAGE + i;
                const tailRight = i === 1;
                return (
                  <li
                    key={review.name + review.date}
                    className={[
                      "transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 motion-reduce:transition-none",
                      BUBBLE_LAYOUT[i % BUBBLE_LAYOUT.length],
                      i === 2 ? "[@media(max-height:720px)]:hidden" : "",
                    ].join(" ")}
                  >
                    <div
                      className="rv-pop"
                      style={{ animationDelay: `${i * 130}ms` }}
                    >
                      <figure
                        className={`relative border-[3px] border-[var(--ink)] p-4 shadow-[6px_6px_0_var(--ink)] ${BUBBLE_BG[globalIndex % BUBBLE_BG.length]}`}
                      >
                        {/* Pointe de la bulle */}
                        <span
                          aria-hidden="true"
                          className={`absolute -bottom-5 h-5 w-7 bg-[var(--ink)] ${
                            tailRight
                              ? "right-8 [clip-path:polygon(0_0,100%_0,100%_100%)]"
                              : "left-8 [clip-path:polygon(0_0,100%_0,0_100%)]"
                          }`}
                        />

                        <blockquote className="line-clamp-3 text-[15px] font-semibold leading-snug">
                          {review.text}
                        </blockquote>

                        <figcaption className="mt-3 flex items-center justify-between gap-3 border-t-[3px] border-[var(--ink)] pt-3">
                          <div className="flex items-center gap-3">
                            <span
                              aria-hidden="true"
                              className={`${display.className} flex h-9 w-9 shrink-0 items-center justify-center border-[3px] border-[var(--ink)] text-sm ${AVATAR_BG[globalIndex % AVATAR_BG.length]}`}
                            >
                              {review.name.charAt(0)}
                            </span>
                            <div className="leading-tight">
                              <p
                                className={`${display.className} text-sm uppercase`}
                              >
                                {review.name}
                              </p>
                              <time
                                dateTime={review.date}
                                className="text-xs font-semibold"
                              >
                                {dateFormat.format(new Date(review.date))}
                              </time>
                            </div>
                          </div>
                          <span
                            role="img"
                            aria-label={`${review.stars} étoiles sur 5`}
                            className="inline-flex gap-0.5"
                          >
                            {[1, 2, 3, 4, 5].map((n) => (
                              <Star key={n} filled={n <= review.stars} />
                            ))}
                          </span>
                        </figcaption>
                      </figure>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Pagination + pause */}
            <div className="flex items-center gap-3">
              {Array.from({ length: PAGES }, (_, p) => (
                <button
                  key={p}
                  type="button"
                  aria-label={`Afficher les avis, page ${p + 1} sur ${PAGES}`}
                  aria-current={p === page}
                  onClick={() => setPage(p)}
                  className={`${display.className} h-10 w-10 border-[3px] border-[var(--ink)] text-sm transition-all duration-150 motion-reduce:transition-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[color:var(--ink)] ${
                    p === page
                      ? "translate-x-[4px] translate-y-[4px] bg-[var(--ink)] text-white shadow-none"
                      : "bg-white shadow-[4px_4px_0_var(--ink)] hover:-translate-y-0.5"
                  }`}
                >
                  {p + 1}
                </button>
              ))}
              <button
                type="button"
                aria-pressed={userPaused}
                aria-label={
                  userPaused
                    ? "Relancer le défilement des avis"
                    : "Mettre en pause le défilement des avis"
                }
                onClick={() => setUserPaused((v) => !v)}
                className="flex h-10 w-10 items-center justify-center border-[3px] border-[var(--ink)] bg-white shadow-[4px_4px_0_var(--ink)] transition-all duration-150 hover:-translate-y-0.5 motion-reduce:transition-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[color:var(--ink)]"
              >
                <svg
                  viewBox="0 0 12 12"
                  aria-hidden="true"
                  className="h-4 w-4 fill-[var(--ink)]"
                >
                  {userPaused ? (
                    <path d="M2 1l9 5-9 5z" />
                  ) : (
                    <path d="M2 1h3v10H2zM7 1h3v10H7z" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* ----------------------------- CARTE ---------------------------- */}
          <div className="relative min-h-0">
            <div className="relative h-[70svh] min-h-[420px] overflow-hidden border-4 border-[var(--ink)] bg-white shadow-[10px_10px_0_#FF6FA8] lg:h-full lg:min-h-0">
              <iframe
                title={`Carte Google Maps : ${RESTAURANT.name}`}
                src={MAP_SRC}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className={`absolute inset-0 h-full w-full border-0 transition-[filter] duration-500 ${
                  styledMap ? "[filter:grayscale(1)_contrast(1.1)]" : ""
                }`}
              />
              {/* Teinte turquoise multipliée sur la carte en niveaux de gris */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0  mix-blend-multiply transition-opacity duration-500 ${
                  styledMap ? "opacity-100" : "opacity-0"
                }`}
              />

              {/* Bouton : couleurs d'origine / vue stylée */}
              <button
                type="button"
                aria-pressed={styledMap}
                onClick={() => setStyledMap((v) => !v)}
                className={`${display.className} absolute right-4 top-4 rotate-2 border-[3px] border-[var(--ink)] bg-[#FFD23F] px-3 py-2 text-xs uppercase shadow-[4px_4px_0_var(--ink)] transition-all duration-150 hover:-translate-y-0.5 hover:rotate-0 motion-reduce:transition-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[color:var(--ink)]`}
              >
                {styledMap ? "Couleurs d’origine" : "Noir et blanc"}
              </button>

              {/* Fiche pratique */}
              <div className="rv-drop absolute bottom-4 left-4 right-4 -rotate-1 border-[3px] border-[var(--ink)] bg-white p-4 shadow-[6px_6px_0_var(--ink)] sm:right-auto sm:max-w-xs">
                <div className="flex items-start justify-between gap-3">
                  <p
                    className={`${display.className} text-lg uppercase leading-tight`}
                  >
                    {RESTAURANT.name}
                  </p>
                  <span
                    aria-hidden="true"
                    className={`${devanagari.className} shrink-0 border-[3px] border-[var(--ink)] bg-[#FFD23F] px-2 text-lg leading-[1.4]`}
                  >
                    स्वागत
                  </span>
                </div>
                <address className="mt-2 text-sm font-semibold not-italic">
                  {RESTAURANT.address}
                </address>
                <dl className="mt-2 space-y-1 text-sm">
                  {RESTAURANT.hours.map((h) => (
                    <div key={h.days} className="flex flex-wrap gap-x-2">
                      <dt className="font-bold">{h.days}</dt>
                      <dd>{h.time}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={DIRECTIONS_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${display.className} border-[3px] border-[var(--ink)] bg-[#FFD23F] px-4 py-2 text-xs uppercase shadow-[4px_4px_0_var(--ink)] transition-all duration-150 hover:-translate-y-0.5 active:translate-x-[4px] active:translate-y-[4px] active:shadow-none motion-reduce:transition-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[color:var(--ink)]`}
                  >
                    Itinéraire
                  </a>
                  <a
                    href={`tel:${RESTAURANT.phone.replace(/\s/g, "")}`}
                    className={`${display.className} border-[3px] border-[var(--ink)] bg-white px-4 py-2 text-xs uppercase shadow-[4px_4px_0_var(--ink)] transition-all duration-150 hover:-translate-y-0.5 active:translate-x-[4px] active:translate-y-[4px] active:shadow-none motion-reduce:transition-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[color:var(--ink)]`}
                  >
                    Appeler
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
