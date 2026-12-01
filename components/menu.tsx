'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Archivo_Black, DM_Sans, Mukta } from 'next/font/google';

/*
 * Police d'affichage : Archivo Black (très épaisse, proche de l'esprit Trasandina).
 * Si tu as les fichiers Trasandina, remplace simplement ces lignes :
 *
 *   import localFont from 'next/font/local';
 *   const display = localFont({ src: './fonts/Trasandina-Black.woff2', display: 'swap' });
 */
const display = Archivo_Black({ subsets: ['latin'], weight: '400', display: 'swap' });
const body = DM_Sans({ subsets: ['latin'], display: 'swap' });
const devanagari = Mukta({ subsets: ['devanagari'], weight: ['800'], display: 'swap' });

type Spice = 0 | 1 | 2 | 3;

type Dish = {
  name: string;
  description: string;
  image: string;
  veg: boolean;
  spice: Spice;
};

type Category = {
  id: string;
  label: string;
  /** Mot en devanagari affiché sur l'étiquette jaune quand la catégorie est active. */
  word: string;
  /** Couleur de fond de la section (classe complète pour que Tailwind la détecte). */
  bg: string;
  intro: string;
  dishes: Dish[];
};

// Remplace les URLs Picsum par tes vraies photos (/public ou CDN).
const photo = (seed: string) => `https://picsum.photos/seed/${seed}/800/1200`;

const CATEGORIES: Category[] = [
  {
    id: 'chaat',
    label: 'Chaat',
    word: 'चाट',
    bg: 'bg-[#FF8A1F]',
    intro: 'La street food de Mumbai : croquant, acidulé, piquant, à partager.',
    dishes: [
      { name: 'Samosa chaat', description: 'Samosa écrasé, pois chiches, yaourt, chutneys.', image: photo('chaat-1'), veg: true, spice: 1 },
      { name: 'Pani puri', description: 'Billes croustillantes, eau pimentée à la menthe.', image: photo('chaat-2'), veg: true, spice: 2 },
      { name: 'Vada pav', description: 'Galette de pomme de terre épicée, pain moelleux, chutney à l’ail.', image: photo('chaat-3'), veg: true, spice: 2 },
      { name: 'Chicken 65', description: 'Poulet frit, feuilles de curry, piment.', image: photo('chaat-4'), veg: false, spice: 3 },
    ],
  },
  {
    id: 'tandoor',
    label: 'Tandoor',
    word: 'तंदूर',
    bg: 'bg-[#FF5A5F]',
    intro: 'Marinés au yaourt et aux épices, saisis à très haute température.',
    dishes: [
      { name: 'Poulet tikka', description: 'Poulet mariné, cuit au tandoor, citron.', image: photo('tandoor-1'), veg: false, spice: 2 },
      { name: 'Seekh kebab', description: 'Agneau haché, coriandre, gingembre.', image: photo('tandoor-2'), veg: false, spice: 2 },
      { name: 'Paneer tikka', description: 'Fromage frais mariné, poivrons, oignons rouges.', image: photo('tandoor-3'), veg: true, spice: 1 },
      { name: 'Gambas tandoori', description: 'Gambas marinées au citron et au piment.', image: photo('tandoor-4'), veg: false, spice: 2 },
    ],
  },
  {
    id: 'currys',
    label: 'Currys',
    word: 'करी',
    bg: 'bg-[#FF6FA8]',
    intro: 'Des sauces mijotées longuement, faites pour être saucées au naan.',
    dishes: [
      { name: 'Butter chicken', description: 'Poulet tandoori, sauce tomate beurrée, crème.', image: photo('curry-1'), veg: false, spice: 1 },
      { name: 'Rogan josh', description: 'Agneau mijoté, épices douces du Cachemire.', image: photo('curry-2'), veg: false, spice: 2 },
      { name: 'Palak paneer', description: 'Épinards, paneer, ail, crème légère.', image: photo('curry-3'), veg: true, spice: 1 },
      { name: 'Dal makhani', description: 'Lentilles noires mijotées, beurre, crème.', image: photo('curry-4'), veg: true, spice: 1 },
    ],
  },
  {
    id: 'biryani',
    label: 'Biryani',
    word: 'बिरयानी',
    bg: 'bg-[#B197FC]',
    intro: 'Riz basmati cuit à l’étouffée avec la viande ou les légumes, parfumé au safran.',
    dishes: [
      { name: 'Biryani poulet', description: 'Basmati, poulet, safran, oignons dorés.', image: photo('biryani-1'), veg: false, spice: 2 },
      { name: 'Biryani agneau', description: 'Basmati, agneau, menthe, épices entières.', image: photo('biryani-2'), veg: false, spice: 2 },
      { name: 'Biryani légumes', description: 'Légumes de saison, safran, raïta.', image: photo('biryani-3'), veg: true, spice: 1 },
      { name: 'Riz au cumin', description: 'Basmati, graines de cumin, ghee.', image: photo('biryani-4'), veg: true, spice: 0 },
    ],
  },
  {
    id: 'naans',
    label: 'Naans',
    word: 'नान',
    bg: 'bg-[#6FA8FF]',
    intro: 'Étalés et collés à la paroi du tandoor, servis tout chauds.',
    dishes: [
      { name: 'Naan beurre', description: 'Pâte levée, ghee, cuit au tandoor.', image: photo('naan-1'), veg: true, spice: 0 },
      { name: 'Cheese naan', description: 'Farci au fromage fondant.', image: photo('naan-2'), veg: true, spice: 0 },
      { name: 'Garlic naan', description: 'Ail, coriandre fraîche.', image: photo('naan-3'), veg: true, spice: 0 },
      { name: 'Kulcha oignon', description: 'Pain farci aux oignons et aux épices.', image: photo('naan-4'), veg: true, spice: 1 },
    ],
  },
  {
    id: 'mithai',
    label: 'Mithai',
    word: 'मिठाई',
    bg: 'bg-[#FFA8C5]',
    intro: 'Pour finir en douceur : rose, safran, cardamome.',
    dishes: [
      { name: 'Gulab jamun', description: 'Boulettes de lait, sirop à la rose et à la cardamome.', image: photo('mithai-1'), veg: true, spice: 0 },
      { name: 'Kulfi', description: 'Glace dense à la pistache et à la cardamome.', image: photo('mithai-2'), veg: true, spice: 0 },
      { name: 'Rasmalai', description: 'Fromage frais poché dans un lait safrané.', image: photo('mithai-3'), veg: true, spice: 0 },
      { name: 'Mango lassi', description: 'Yaourt battu, mangue, pointe de cardamome.', image: photo('mithai-4'), veg: true, spice: 0 },
    ],
  },
];

/** Ombres décalées : noir, blanc, jaune, turquoise. On les fait tourner d'une carte à l'autre. */
const SHADOWS = [
  'shadow-[8px_8px_0_#1B0B2E] group-hover:shadow-[14px_14px_0_#1B0B2E]',
  'shadow-[8px_8px_0_#FFF4DC] group-hover:shadow-[14px_14px_0_#FFF4DC]',
  'shadow-[8px_8px_0_#FFD23F] group-hover:shadow-[14px_14px_0_#FFD23F]',
  'shadow-[8px_8px_0_#19E3C8] group-hover:shadow-[14px_14px_0_#19E3C8]',
];

const TILTS = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2'];

const rootStyle = {
  '--ink': '#1B0B2E',
  '--cream': '#FFF4DC',
} as CSSProperties;

/** Pastille des menus indiens : rond vert = végétarien, triangle = non végétarien. */
function DietMark({ veg }: { veg: boolean }) {
  const color = veg ? '#0E8A3A' : '#B3261E';
  return (
    <span
      role="img"
      aria-label={veg ? 'Végétarien' : 'Non végétarien'}
      className="inline-flex h-4 w-4 shrink-0 items-center justify-center border-2 bg-[var(--cream)]"
      style={{ borderColor: color }}
    >
      {veg ? (
        <span className="h-2 w-2 rounded-full" style={{ background: color }} />
      ) : (
        <span
          className="h-2 w-2"
          style={{ background: color, clipPath: 'polygon(50% 0, 100% 100%, 0 100%)' }}
        />
      )}
    </span>
  );
}

function Chili({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-4 w-4"
      fill={filled ? 'var(--ink)' : 'none'}
      stroke="var(--ink)"
      strokeWidth="1.5"
      strokeLinejoin="round"
      opacity={filled ? 1 : 0.35}
    >
      <path d="M18 3c1 0 2 .6 2 1.5 0 .8-.6 1.3-1.3 1.6C18 12 12 19 4 20.5c-1 .2-1.6-.6-1.2-1.4C6 14 8 9 13 6.5c.8-.4 1.4-1 1.8-2C15.2 3.6 16.5 3 18 3z" />
    </svg>
  );
}

function SpiceLevel({ level }: { level: Spice }) {
  if (level === 0) return null;
  return (
    <span role="img" aria-label={`Piment : ${level} sur 3`} className="inline-flex gap-0.5">
      {[1, 2, 3].map((n) => (
        <Chili key={n} filled={n <= level} />
      ))}
    </span>
  );
}

export default function MenuSelection() {
  const [activeId, setActiveId] = useState(CATEGORIES[0].id);
  const active = CATEGORIES.find((c) => c.id === activeId) ?? CATEGORIES[0];
  const activeIndex = CATEGORIES.indexOf(active);

  return (
    <div style={rootStyle} className={`${body.className} bg-[var(--ink)]`}>
      <style>{`
        @keyframes menu-pop { from { opacity: 0; transform: scale(.6) rotate(-10deg); } to { opacity: 1; transform: none; } }
        @keyframes menu-card { from { opacity: 0; transform: translateY(48px) rotate(4deg); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: no-preference) {
          .menu-pop { animation: menu-pop .5s cubic-bezier(.3,1.5,.5,1) both; }
          .menu-card { animation: menu-card .55s cubic-bezier(.2,.8,.2,1) both; }
        }
      `}</style>

      {/* Section en biais : le fond sombre du wrapper dessine les bandes noires */}
      <section
        className={`${active.bg} relative overflow-hidden px-5 py-28 text-[var(--ink)] transition-colors duration-500 sm:px-8 lg:px-12 lg:py-40 [clip-path:polygon(0_4vw,100%_0,100%_calc(100%_-_4vw),0_100%)]`}
      >
        {/* Trame de points */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.3)_1.5px,transparent_1.5px)] [background-size:22px_22px]"
        />

        <div className="relative mx-auto max-w-6xl">
          {/* Titre : deux étiquettes */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-6">
            <h2
              className={`${display.className} -rotate-2 border-4 border-[var(--ink)] bg-white px-6 py-3 text-3xl uppercase leading-none shadow-[7px_7px_0_var(--ink)] sm:text-5xl lg:text-6xl`}
            >
              La carte
            </h2>
            <span key={active.id} aria-hidden="true" className="menu-pop inline-block">
              <span
                className={`${devanagari.className} inline-block rotate-3 select-none border-4 border-[var(--ink)] bg-[#FFD23F] px-5 py-1 text-4xl leading-[1.4] shadow-[7px_7px_0_var(--ink)] sm:text-5xl lg:text-6xl`}
              >
                {active.word}
              </span>
            </span>
          </div>

          {/* Filtres */}
          <div
            role="group"
            aria-label="Catégories de la carte"
            className="-mx-5 mt-12 flex justify-start gap-4 overflow-x-auto px-5 pb-4 pr-6 pt-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
          >
            {CATEGORIES.map((category) => {
              const isActive = category.id === activeId;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveId(category.id)}
                  className={[
                    `${display.className} shrink-0 border-[3px] border-[var(--ink)] px-6 py-3 text-sm uppercase transition-all duration-150 motion-reduce:transition-none`,
                    'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[color:var(--ink)]',
                    isActive
                      ? 'translate-x-[5px] translate-y-[5px] bg-[#FFD23F] text-[var(--ink)] shadow-none'
                      : 'bg-white text-[var(--ink)] shadow-[5px_5px_0_var(--ink)] hover:-translate-y-1 hover:-rotate-1 hover:shadow-[5px_9px_0_var(--ink)]',
                  ].join(' ')}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <p className="mx-auto mt-8 max-w-xl text-center text-lg font-semibold">{active.intro}</p>

          {/* Légende */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium">
            <span className="inline-flex items-center gap-2">
              <DietMark veg /> Végétarien
            </span>
            <span className="inline-flex items-center gap-2">
              <DietMark veg={false} /> Non végétarien
            </span>
            <span className="inline-flex items-center gap-2">
              <SpiceLevel level={2} /> Intensité du piment
            </span>
          </div>

          {/* Plats */}
          <ul
            key={active.id}
            className="mt-16 grid gap-x-8 gap-y-14 pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:pb-16"
          >
            {active.dishes.map((dish, index) => (
              <li
                key={`${active.id}-${dish.name}`}
                className={[
                  'group relative transition-transform duration-300 hover:-translate-y-2 hover:rotate-0 motion-reduce:transition-none lg:even:mt-10',
                  TILTS[index % TILTS.length],
                ].join(' ')}
              >
                <div className="menu-card" style={{ animationDelay: `${index * 90}ms` }}>
                  <div
                    className={`relative aspect-[2/3] overflow-hidden bg-[var(--ink)] transition-shadow duration-300 motion-reduce:transition-none ${SHADOWS[(index + activeIndex) % SHADOWS.length]}`}
                  >
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                    />

                    {/* Pastilles en haut de carte */}
                    <div className="absolute left-3 top-3 bg-[var(--cream)] p-1.5">
                      <DietMark veg={dish.veg} />
                    </div>
                    {dish.spice > 0 && (
                      <div className="absolute right-3 top-3 bg-[var(--cream)] px-1.5 py-1">
                        <SpiceLevel level={dish.spice} />
                      </div>
                    )}

                    {/* Texte sur dégradé sombre */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/75 to-transparent p-4 pt-20 text-white">
                      <h3 className={`${display.className} text-lg uppercase leading-tight`}>
                        {dish.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-white/90">{dish.description}</p>
                      <Link
                        href="/commander"
                        className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#FFD23F] after:absolute after:inset-0 hover:underline focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-4 focus-visible:after:outline-[color:var(--ink)]"
                      >
                        <svg viewBox="0 0 10 12" aria-hidden="true" className="h-3 w-2.5 fill-current">
                          <path d="M0 0l10 6-10 6z" />
                        </svg>
                        Commander
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Appel à l'action */}
          <div className="mt-8 flex flex-col items-center gap-4 text-center">
            <Link
              href="/commander"
              className={`${display.className} -rotate-1 border-[3px] border-[var(--ink)] bg-[#FFD23F] px-8 py-4 text-base uppercase text-[var(--ink)] shadow-[6px_6px_0_var(--ink)] transition-all duration-150 hover:-translate-y-1 hover:rotate-1 hover:shadow-[6px_10px_0_var(--ink)] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none motion-reduce:transition-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[color:var(--ink)]`}
            >
              Toute la carte et commander
            </Link>
            <p className="text-sm font-medium">
              Prix et disponibilités à jour sur la commande en ligne.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}