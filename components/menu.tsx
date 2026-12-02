'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, RefObject } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Archivo_Black, DM_Sans, Mukta } from 'next/font/google';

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

type Drink = {
  id: string;
  name: string;
  /** Mot géant affiché derrière la canette */
  ghost: string;
  description: string;
  /** Canette détourée (PNG/WebP transparent) */
  can: string;
  /** Dégradé de fond (haut → bas) */
  from: string;
  to: string;
  /** Fruits utilisés pour le décor (noms de fichiers dans /public/drinks) */
  fruits: { big: string[]; small: string[] };
};

type Category = {
  id: string;
  label: string;
  word: string;
  bg: string;
  intro: string;
  kind?: 'drinks';
  dishes: Dish[];
};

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
  {
    id: 'boissons',
    label: 'Boissons',
    word: 'शरबत',
    bg: 'bg-[#19E3C8]',
    intro: 'Trois saveurs servies bien fraîches. Choisis la tienne.',
    kind: 'drinks',
    dishes: [],
  },
  {
    id: 'sauces',
    label: 'Sauces',
    word: 'चटनी',
    bg: 'bg-[#9BE564]',
    intro: 'Chutneys et sauces à tremper.',
    dishes: [],
  },
];

/* -------------------------------------------------------------------------- */
/*  BOISSONS                                                                  */
/* -------------------------------------------------------------------------- */

const DRINKS: Drink[] = [
  {
    id: 'mangue',
    name: 'Mangue',
    ghost: 'MANGUE',
    description: 'Mangue bien mûre, douce et solaire. Servie glacée.',
    can: '/drinks/can-mangue.webp',
    from: '#FFC83D',
    to: '#FF9A1F',
    fruits: {
      big: ['mangue-cubes', 'mangue-tranche', 'mangue-cubes'],
      small: ['mangue-tranche', 'mangue-cubes'],
    },
  },
  {
    id: 'passion',
    name: 'Ananas passion',
    ghost: 'PASSION',
    description: 'Ananas juteux et fruit de la passion, vif et acidulé.',
    can: '/drinks/can-passion.webp',
    from: '#CDBBFF',
    to: '#8F73F0',
    fruits: {
      big: ['passion', 'ananas', 'passion'],
      small: ['ananas', 'passion'],
    },
  },
  {
    id: 'rose',
    name: 'Rose',
    ghost: 'ROSE',
    description: 'Pétales de rose, léger et floral. Parfait après un curry.',
    can: '/drinks/can-rose.webp',
    from: '#FFB6D0',
    to: '#EE6C9E',
    fruits: {
      big: ['rose', 'petale-g', 'petale-c'],
      small: ['petale-a', 'petale-b', 'petale-d', 'petale-e', 'petale-f'],
    },
  },
];

/** Dimensions réelles des fruits détourés (pour next/image) */
const FRUIT_DIMS: Record<string, [number, number]> = {
  ananas: [349, 366],
  'mangue-tranche': [359, 374],
  'mangue-cubes': [416, 366],
  passion: [340, 358],
  rose: [414, 365],
  'pomme-a': [389, 293],
  'pomme-b': [303, 294],
  'petale-a': [234, 164],
  'petale-b': [272, 194],
  'petale-c': [276, 223],
  'petale-d': [150, 159],
  'petale-e': [245, 156],
  'petale-f': [155, 221],
  'petale-g': [306, 292],
};

/** Les pétales sont plus petits que les fruits à taille égale */
const FRUIT_SCALE: Record<string, number> = {
  'petale-a': 0.75,
  'petale-b': 0.75,
  'petale-c': 0.8,
  'petale-d': 0.6,
  'petale-e': 0.7,
  'petale-f': 0.6,
  'petale-g': 0.8,
};

const CAN_RATIO = 397 / 1050;

type Tier = 'lg' | 'md' | 'sm';

const TIER_SIZE: Record<Tier, string> = {
  lg: 'clamp(84px, 13vw, 220px)',
  md: 'clamp(60px, 9vw, 150px)',
  sm: 'clamp(42px, 6vw, 96px)',
};

type Fruit = {
  id: string;
  src: string;
  w: number;
  h: number;
  tier: Tier;
  scale: number;
  x: number; // % de la section
  y: number; // % de la section
  rot: number;
  flip: boolean;
  depth: number; // amplitude du mouvement à la souris (px)
  fy: number; // amplitude de la flottaison (px)
  dr: number; // rotation de la flottaison (deg)
  dur: number;
  delay: number;
};

/* Générateur pseudo-aléatoire déterministe : positions « aléatoires » mais stables */
const hashStr = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const mulberry32 = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/**
 * Répartit les fruits au hasard autour de la canette.
 * `seed` change à chaque clic sur une saveur → nouvelle disposition.
 */
function buildFruits(drink: Drink, seed: number): { back: Fruit[]; front: Fruit[] } {
  const rnd = mulberry32(hashStr(drink.id) + seed * 7919);
  const { big, small } = drink.fruits;

  const plan: { tier: Tier; n: number; pool: string[] }[] = [
    { tier: 'lg', n: 3, pool: big },
    { tier: 'md', n: 4, pool: [...big, ...small] },
    { tier: 'sm', n: 4, pool: small },
  ];

  const placed: { x: number; y: number }[] = [];
  const all: Fruit[] = [];

  plan.forEach(({ tier, n, pool }) => {
    const offset = Math.floor(rnd() * pool.length);
    const minDist = tier === 'lg' ? 24 : tier === 'md' ? 15 : 10;
    const clearCenter = tier === 'lg' ? 20 : 11;
    const [yMin, yMax] = tier === 'lg' ? [42, 94] : [8, 94];

    for (let i = 0; i < n; i++) {
      let x = 50;
      let y = 50;

      for (let t = 0; t < 40; t++) {
        x = 3 + rnd() * 94;
        y = yMin + rnd() * (yMax - yMin);

        const farFromCan = Math.abs(x - 50) >= clearCenter;
        const farFromOthers = placed.every((p) => Math.hypot(p.x - x, (p.y - y) * 0.6) >= minDist);

        if (farFromCan && farFromOthers) break;
      }

      placed.push({ x, y });

      const name = pool[(offset + i) % pool.length];
      const [w, h] = FRUIT_DIMS[name];

      all.push({
        id: `${drink.id}-${seed}-${tier}-${i}`,
        src: `/drinks/${name}.webp`,
        w,
        h,
        tier,
        scale: FRUIT_SCALE[name] ?? 1,
        x,
        y,
        rot: (rnd() - 0.5) * 70,
        flip: rnd() > 0.5,
        depth: tier === 'lg' ? 55 + rnd() * 25 : tier === 'md' ? 28 + rnd() * 16 : 12 + rnd() * 12,
        fy: -(10 + rnd() * 16),
        dr: (rnd() - 0.5) * 16,
        dur: 5 + rnd() * 4,
        delay: rnd() * 5,
      });
    }
  });

  return {
    front: all.filter((f) => f.tier === 'lg'),
    back: all.filter((f) => f.tier !== 'lg'),
  };
}

const drinkBg = (d: Drink) => `linear-gradient(180deg, ${d.from} 0%, ${d.to} 100%)`;

/** Décalage lié à la souris (variables --mx / --my entre -1 et 1) */
const layer = (depth: number): CSSProperties => ({
  transform: `translate3d(calc(var(--mx) * ${depth}px), calc(var(--my) * ${depth}px), 0)`,
});

/**
 * Suit la souris sur toute la section et écrit --mx / --my (-1 → 1)
 * avec un lissage (lerp) pour que les fruits glissent doucement.
 */
function usePointerParallax(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let raf = 0;

    const tick = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;

      el.style.setProperty('--mx', current.x.toFixed(4));
      el.style.setProperty('--my', current.y.toFixed(4));

      const settled = Math.abs(target.x - current.x) < 0.001 && Math.abs(target.y - current.y) < 0.001;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = el.getBoundingClientRect();
      target.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      target.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      kick();
    };

    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      kick();
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);

    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);
}

/** Fond de la section : l'ancienne couleur est recouverte par la nouvelle, de droite à gauche */
function DrinkBackdrop({ drink, from }: { drink: Drink; from: Drink | null }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      <div className="absolute inset-0" style={{ background: drinkBg(from ?? drink) }} />
      {from && (
        <div
          key={drink.id}
          className="drink-sweep absolute inset-0"
          style={{ background: drinkBg(drink) }}
        />
      )}
    </div>
  );
}

/** Fruits flottants. `mode` : entrée (depuis la droite) ou sortie (vers la gauche) */
function FruitLayer({
  fruits,
  mode,
  className,
}: {
  fruits: Fruit[];
  mode: 'in' | 'out';
  className: string;
}) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {fruits.map((f, i) => (
        <div
          key={f.id}
          className="absolute will-change-transform"
          style={{
            left: `${f.x}%`,
            top: `${f.y}%`,
            width: `calc(${TIER_SIZE[f.tier]} * ${f.scale})`,
            transform: `translate3d(calc(-50% + var(--mx) * -${f.depth}px), calc(-50% + var(--my) * -${f.depth}px), 0)`,
          }}
        >
          <div
            className={mode === 'in' ? 'fruit-in' : 'fruit-out'}
            style={{ animationDelay: mode === 'in' ? `${0.25 + i * 0.07}s` : `${i * 0.04}s` }}
          >
            <div
              className="fruit-float"
              style={
                {
                  '--r': `${f.rot}deg`,
                  '--fy': `${f.fy}px`,
                  '--dr': `${f.dr}deg`,
                  transform: `rotate(${f.rot}deg)`,
                  animationDuration: `${f.dur}s`,
                  animationDelay: `-${f.delay}s`,
                  filter: f.tier === 'sm' ? undefined : 'drop-shadow(0 16px 14px rgba(0,0,0,0.22))',
                } as CSSProperties
              }
            >
              <Image
                src={f.src}
                alt=""
                width={f.w}
                height={f.h}
                sizes="220px"
                draggable={false}
                className="h-auto w-full select-none"
                style={f.flip ? { transform: 'scaleX(-1)' } : undefined}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Grand mot blanc derrière la canette : l'ancien sort à gauche, le nouveau arrive par la droite */
function GhostWord({ drink, from }: { drink: Drink; from: Drink | null }) {
  const word = (d: Drink, cls: string) => (
    <div key={`${cls}-${d.id}`} className={`absolute inset-0 flex items-center justify-center ${cls}`}>
      <span
        className={`${display.className} select-none whitespace-nowrap uppercase leading-none text-white`}
        style={{ fontSize: `min(${(88 / (d.ghost.length * 0.8)).toFixed(1)}vw, 22rem)` }}
      >
        {d.ghost}
      </span>
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 h-full w-screen -translate-x-1/2 -translate-y-1/2"
    >
      <div className="absolute inset-0" style={layer(14)}>
        {from && word(from, 'ghost-out')}
        {word(drink, from ? 'ghost-in' : '')}
      </div>
    </div>
  );
}

function DrinksShowcase({
  index,
  drink,
  from,
  onSelect,
}: {
  index: number;
  drink: Drink;
  from: Drink | null;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="relative z-10 flex h-full flex-col items-center justify-center gap-5 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-16">
      {/* Centre : titres des saveurs au-dessus de la canette */}
      <div className="flex flex-col items-center gap-5 lg:order-2">
        <div
          role="group"
          aria-label="Choisir une saveur"
          className="relative z-20 flex items-center justify-center gap-4 sm:gap-8"
        >
          {DRINKS.map((d, i) => {
            const isActive = i === index;

            return (
              <button
                key={d.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelect(i)}
                className={[
                  `${display.className} border-b-4 pb-1 text-xs uppercase tracking-wide transition-all duration-150 motion-reduce:transition-none sm:text-sm`,
                  'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[color:var(--ink)]',
                  isActive
                    ? 'border-[var(--ink)]'
                    : 'border-transparent opacity-60 hover:opacity-100',
                ].join(' ')}
              >
                {d.name}
              </button>
            );
          })}
        </div>

        {/* Canette : immobile, seule la transition la fait pivoter */}
        <div
          className="drink-can relative"
          style={{
            height: 'var(--ch)',
            width: `calc(var(--ch) * ${CAN_RATIO.toFixed(4)})`,
            perspective: 1000,
          }}
        >
          <GhostWord drink={drink} from={from} />

          {/* Ombre au sol */}
          <div
            aria-hidden="true"
            className="absolute -bottom-4 left-1/2 h-5 w-[130%] -translate-x-1/2 rounded-[50%] bg-black/30 blur-md"
          />

          <div className="relative z-10 h-full w-full">
            {from && (
              <div key={`out-${from.id}`} aria-hidden="true" className="can-out absolute inset-0">
                <Image
                  src={from.can}
                  alt=""
                  width={397}
                  height={1050}
                  sizes="260px"
                  className="h-full w-full object-contain"
                />
              </div>
            )}

            <div key={drink.id} className={`absolute inset-0 ${from ? 'can-in' : ''}`}>
              <Image
                src={drink.can}
                alt={`Canette Culture of Flavor, ${drink.name}`}
                width={397}
                height={1050}
                priority
                sizes="260px"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Texte : nom, description et commande, sur des cartes opaques pour rester lisibles */}
      <div className="relative z-20 flex w-full max-w-[17rem] flex-col items-center gap-4 text-center lg:order-1 lg:items-start lg:text-left xl:max-w-xs">
        <div key={drink.id} aria-live="polite" className="flex flex-col items-center gap-4 lg:items-start">
          <div className="menu-pop">
            <h3 className={`${display.className} -rotate-2 border-4 border-[var(--ink)] bg-white px-5 py-3 text-2xl uppercase leading-none shadow-[6px_6px_0_var(--ink)] sm:text-3xl`}>
              {drink.name}
            </h3>
          </div>

          <div className="menu-pop" style={{ animationDelay: '120ms' }}>
            <p className="rotate-1 border-[3px] border-[var(--ink)] bg-white px-4 py-3 text-sm font-semibold leading-snug shadow-[5px_5px_0_var(--ink)] sm:text-base">
              {drink.description}
            </p>
          </div>
        </div>

        <Link
          href="/commander"
          className={`${display.className} -rotate-1 border-[3px] border-[var(--ink)] bg-[#FFD23F] px-6 py-3 text-sm uppercase text-[var(--ink)] shadow-[5px_5px_0_var(--ink)] transition-all duration-150 hover:-translate-y-1 hover:rotate-1 hover:shadow-[5px_9px_0_var(--ink)] active:translate-x-[5px] active:translate-y-[5px] active:shadow-none motion-reduce:transition-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[color:var(--ink)]`}
        >
          Commander
        </Link>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  CARTE                                                                     */
/* -------------------------------------------------------------------------- */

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
  const [drinkIndex, setDrinkIndex] = useState(0);
  const [seed, setSeed] = useState(0);
  // Saveur précédente pendant la transition (null = pas de transition)
  const [from, setFrom] = useState<{ index: number; seed: number } | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  usePointerParallax(sectionRef);

  const active = CATEGORIES.find((c) => c.id === activeId) ?? CATEGORIES[0];
  const activeDrink = DRINKS[drinkIndex];
  const fromDrink = from ? DRINKS[from.index] : null;
  const activeIndex = CATEGORIES.indexOf(active);

  const isDrinks = active.kind === 'drinks';
  const isEmpty = !isDrinks && active.dishes.length === 0;

  const fruits = useMemo(() => buildFruits(activeDrink, seed), [activeDrink, seed]);
  const prevFruits = useMemo(
    () => (from ? buildFruits(DRINKS[from.index], from.seed) : null),
    [from],
  );

  const selectDrink = (i: number) => {
    if (i === drinkIndex) return;
    setFrom({ index: drinkIndex, seed });
    setDrinkIndex(i);
    setSeed((s) => s + 1);
  };

  // Fin de la transition : on retire l'ancienne saveur
  useEffect(() => {
    if (!from) return;
    const t = window.setTimeout(() => setFrom(null), 1300);
    return () => window.clearTimeout(t);
  }, [from]);

  return (
    <div style={rootStyle} className={`${body.className} bg-[var(--ink)]`}>
      <style>{`
        @keyframes menu-pop {
          from { opacity: 0; transform: scale(.6) rotate(-10deg); }
          to { opacity: 1; transform: none; }
        }

        @keyframes menu-card {
          from { opacity: 0; transform: translateY(48px) rotate(4deg); }
          to { opacity: 1; transform: none; }
        }

        /* Fond : la nouvelle couleur balaie l'écran de droite à gauche */
        @keyframes drink-sweep {
          from { clip-path: inset(0 0 0 100%); }
          to { clip-path: inset(0 0 0 0); }
        }

        @keyframes ghost-in {
          from { transform: translateX(105%); }
          to { transform: none; }
        }

        @keyframes ghost-out {
          from { transform: none; }
          to { transform: translateX(-105%); }
        }

        /* Canette : elle pivote pour sortir, la nouvelle pivote pour entrer */
        @keyframes can-out {
          from { transform: none; opacity: 1; }
          to { transform: translateX(-70%) rotateY(-80deg) scale(.85); opacity: 0; }
        }

        @keyframes can-in {
          from { transform: translateX(70%) rotateY(80deg) scale(.85); opacity: 0; }
          to { transform: none; opacity: 1; }
        }

        @keyframes fruit-in {
          from { transform: translateX(75vw) rotate(50deg) scale(.5); opacity: 0; }
          to { transform: none; opacity: 1; }
        }

        @keyframes fruit-out {
          from { transform: none; opacity: 1; }
          to { transform: translateX(-75vw) rotate(-50deg) scale(.6); opacity: 0; }
        }

        @keyframes fruit-float {
          0%, 100% { transform: translateY(0) rotate(var(--r)); }
          50% { transform: translateY(var(--fy)) rotate(calc(var(--r) + var(--dr))); }
        }

        /* Hauteur de la canette : s'adapte pour que la section tienne dans 100vh */
        .drink-can { --ch: clamp(180px, calc(100svh - 540px), 520px); }
        @media (min-width: 1024px) {
          .drink-can { --ch: clamp(200px, calc(100svh - 500px), 520px); }
        }

        @media (prefers-reduced-motion: no-preference) {
          .menu-pop { animation: menu-pop .5s cubic-bezier(.3,1.5,.5,1) both; }
          .menu-card { animation: menu-card .55s cubic-bezier(.2,.8,.2,1) both; }
          .drink-sweep { animation: drink-sweep .9s cubic-bezier(.76,0,.24,1) both; }
          .ghost-in { animation: ghost-in .9s cubic-bezier(.76,0,.24,1) both; }
          .ghost-out { animation: ghost-out .9s cubic-bezier(.76,0,.24,1) both; }
          .can-out { animation: can-out .5s cubic-bezier(.5,0,.8,.4) both; }
          .can-in { animation: can-in .75s cubic-bezier(.2,.8,.2,1) .4s both; }
          .fruit-in { animation: fruit-in .9s cubic-bezier(.2,.9,.25,1) both; }
          .fruit-out { animation: fruit-out .8s cubic-bezier(.6,0,.9,.4) both; }
          .fruit-float { animation: fruit-float 6s ease-in-out infinite; }
        }
      `}</style>

      {/* Section principale */}
      <section
        ref={sectionRef}
        style={
          {
            '--mx': 0,
            '--my': 0,
            backgroundColor: isDrinks ? activeDrink.from : undefined,
          } as CSSProperties
        }
        className={`${isDrinks ? '' : active.bg} flex min-h-[100svh] flex-col px-5 pb-[calc(4vw+0.75rem)] pt-[calc(4vw+1.25rem)] sm:px-8 lg:h-[100svh] lg:min-h-[720px] lg:px-12 relative overflow-hidden text-[var(--ink)] transition-colors duration-700 [clip-path:polygon(0_4vw,100%_0,100%_calc(100%_-_4vw),0_100%)]`}
      >
        {/* Décor immersif des boissons : fond + fruits arrière-plan */}
        {isDrinks && (
          <>
            <DrinkBackdrop drink={activeDrink} from={fromDrink} />

            {prevFruits && (
              <FruitLayer key={`back-out-${from?.seed}`} fruits={prevFruits.back} mode="out" className="z-[4]" />
            )}
            <FruitLayer key={`back-${activeDrink.id}-${seed}`} fruits={fruits.back} mode="in" className="z-[5]" />
          </>
        )}

        {/* Trame de points */}
        {!isDrinks && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.3)_1.5px,transparent_1.5px)] [background-size:22px_22px]"
          />
        )}

        <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col">
          {/* Titre */}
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
            className={`-mx-5 flex justify-start gap-4 overflow-x-auto px-5 pb-4 pr-6 pt-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 mt-6`}
          >
            {CATEGORIES.map((category) => {
              const isActive = category.id === activeId;

              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setActiveId(category.id);
                    setFrom(null);
                  }}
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

          {!isDrinks && (
            <p className="mx-auto mt-4 max-w-xl text-center text-lg font-semibold">
              {active.intro}
            </p>
          )}

          {/* Légende des plats */}
          {!isDrinks && !isEmpty && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-medium">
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
          )}

          {/* Contenu */}
          {isDrinks ? (
            <div key={active.id} className="relative z-10 mt-4 min-h-0 flex-1">
              <DrinksShowcase
                index={drinkIndex}
                drink={activeDrink}
                from={fromDrink}
                onSelect={selectDrink}
              />
            </div>
          ) : isEmpty ? (
            <div key={active.id} className="flex min-h-0 flex-1 items-center py-8">
              <div className="menu-pop mx-auto max-w-md">
                <p className="rotate-1 border-4 border-dashed border-[var(--ink)] px-6 py-10 text-center text-lg font-semibold">
                  Les sauces arrivent bientôt.
                </p>
              </div>
            </div>
          ) : (
            <ul
              key={active.id}
              className="mt-8 grid min-h-0 flex-1 gap-x-8 gap-y-14 pb-6 sm:grid-cols-2 lg:mt-6 lg:grid-cols-4 lg:grid-rows-1 lg:gap-y-0 lg:pb-4"
            >
              {active.dishes.map((dish, index) => (
                <li
                  key={`${active.id}-${dish.name}`}
                  className={[
                    'group relative transition-transform duration-300 hover:-translate-y-2 hover:rotate-0 motion-reduce:transition-none lg:even:mt-6',
                    TILTS[index % TILTS.length],
                  ].join(' ')}
                >
                  <div className="menu-card lg:h-full" style={{ animationDelay: `${index * 90}ms` }}>
                    <div
                      className={`relative aspect-[2/3] overflow-hidden bg-[var(--ink)] lg:aspect-auto lg:h-full transition-shadow duration-300 motion-reduce:transition-none ${SHADOWS[(index + activeIndex) % SHADOWS.length]}`}
                    >
                      <Image
                        src={dish.image}
                        alt={dish.name}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                      />

                      <div className="absolute left-3 top-3 bg-[var(--cream)] p-1.5">
                        <DietMark veg={dish.veg} />
                      </div>

                      {dish.spice > 0 && (
                        <div className="absolute right-3 top-3 bg-[var(--cream)] px-1.5 py-1">
                          <SpiceLevel level={dish.spice} />
                        </div>
                      )}

                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/75 to-transparent p-4 pt-20 text-white">
                        <h3 className={`${display.className} text-lg uppercase leading-tight`}>
                          {dish.name}
                        </h3>

                        <p className="mt-1 text-sm font-medium text-white/90">
                          {dish.description}
                        </p>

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
          )}

          {/* Appel à l'action */}
          {!isDrinks && (
          <div className="mt-5 flex flex-col items-center gap-3 text-center lg:flex-row lg:justify-center lg:gap-6">
            <Link
              href="/commander"
              className={`${display.className} -rotate-1 border-[3px] border-[var(--ink)] bg-[#FFD23F] px-6 py-3 text-sm uppercase text-[var(--ink)] shadow-[6px_6px_0_var(--ink)] transition-all duration-150 hover:-translate-y-1 hover:rotate-1 hover:shadow-[6px_10px_0_var(--ink)] active:translate-x-[6px] active:translate-y-[6px] active:shadow-none motion-reduce:transition-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[color:var(--ink)]`}
            >
              Toute la carte et commander
            </Link>

            <p className="text-sm font-medium">
              Prix et disponibilités à jour sur la commande en ligne.
            </p>
          </div>
          )}
        </div>

        {/* Fruits de premier plan (devant le contenu, sans bloquer les clics) */}
        {isDrinks && (
          <>
            {prevFruits && (
              <FruitLayer key={`front-out-${from?.seed}`} fruits={prevFruits.front} mode="out" className="z-[19]" />
            )}
            <FruitLayer key={`front-${activeDrink.id}-${seed}`} fruits={fruits.front} mode="in" className="z-20" />
          </>
        )}
      </section>
    </div>
  );
}