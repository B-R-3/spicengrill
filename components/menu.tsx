
'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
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

type Sticker = { cx: number; cy: number };

type Drink = {
  id: string;
  name: string;
  ghost: string;
  description: string;
  image: string;
  stickers: [Sticker, Sticker];
  color: string;
  accent: string;
  glow: string;
  ornament: string;
  secondaryOrnament: string;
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

const DRINKS: Drink[] = [
  {
    id: 'mangue',
    name: 'Mangue',
    ghost: 'MANGUE',
    description: 'Mangue bien mûre, douce et solaire. Servie glacée.',
    image: '/mangue.png',
    color: '#F6A623',
    accent: '#FFD95A',
    glow: '#FFF0A8',
    ornament: '🥭',
    secondaryOrnament: '🍊',
    stickers: [
      { cx: 0.13, cy: 0.4 },
      { cx: 0.85, cy: 0.77 },
    ],
  },
  {
    id: 'passion',
    name: 'Ananas passion',
    ghost: 'PASSION',
    description: 'Ananas juteux et fruit de la passion, vif et acidulé.',
    image: '/passion.png',
    color: '#F17B35',
    accent: '#FFD34E',
    glow: '#E8A2C8',
    ornament: '🟣',
    secondaryOrnament: '🍍',
    stickers: [
      { cx: 0.85, cy: 0.77 },
      { cx: 0.32, cy: 0.09 },
    ],
  },
  {
    id: 'rose',
    name: 'Rose',
    ghost: 'ROSE',
    description: 'Pétales de rose, léger et floral. Parfait après un curry.',
    image: '/rose.png',
    color: '#E879A4',
    accent: '#FFC1D6',
    glow: '#FFE6EF',
    ornament: '🌹',
    secondaryOrnament: '🌸',
    stickers: [
      { cx: 0.9, cy: 0.52 },
      { cx: 0.14, cy: 0.09 },
    ],
  },
];

const STICKER_ZOOM = 3.5;
const IMAGE_RATIO = 960 / 720;

const clamp = (n: number, min: number, max: number) =>
  Math.min(Math.max(n, min), max);

function stickerStyle(image: string, { cx, cy }: Sticker): CSSProperties {
  const s = STICKER_ZOOM;
  const sy = s * IMAGE_RATIO;
  const x = clamp(cx, 0.5 / s, 1 - 0.5 / s);
  const y = clamp(cy, 0.5 / sy, 1 - 0.5 / sy);

  return {
    backgroundImage: `url(${image})`,
    backgroundSize: `${s * 100}% auto`,
    backgroundPosition: `${((x * s - 0.5) / (s - 1)) * 100}% ${((y * sy - 0.5) / (sy - 1)) * 100}%`,
  };
}

const layer = (depth: number): CSSProperties => ({
  transform: `translate3d(calc(var(--mx) * ${depth}px), calc(var(--my) * ${depth}px + var(--sp) * ${depth * 2}px), 0)`,
});

const STICKER_POS = [
  'absolute -left-12 top-4 sm:-left-16 lg:-left-28 lg:top-10',
  'absolute -right-10 bottom-8 sm:-right-14 lg:-right-24 lg:bottom-12',
];

const STICKER_TILT = ['-rotate-6', 'rotate-6'];

function DrinksShowcase({
  index,
  onSelect,
}: {
  index: number;
  onSelect: (i: number) => void;
}) {
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedRef = useRef(false);
  const drink = DRINKS[index];

  const select = (i: number) => {
    if (i === index) return;
    setPrevIndex(index);
    onSelect(i);
  };

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedRef.current) return;

    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
      el.style.setProperty('--sp', clamp(progress, -1, 1).toFixed(3));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || reducedRef.current) return;

    const el = rootRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();

    el.style.setProperty('--mx', (((e.clientX - rect.left) / rect.width - 0.5) * 2).toFixed(3));
    el.style.setProperty('--my', (((e.clientY - rect.top) / rect.height - 0.5) * 2).toFixed(3));
  };

  const onPointerLeave = () => {
    rootRef.current?.style.setProperty('--mx', '0');
    rootRef.current?.style.setProperty('--my', '0');
  };

  const smooth = 'transition-transform duration-300 ease-out motion-reduce:transition-none';

  return (
    <div
      ref={rootRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ '--sp': 0, '--mx': 0, '--my': 0 } as CSSProperties}
      className="relative py-6 lg:py-10"
    >
      {/* Grand nom de la boisson en arrière-plan */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          className={smooth}
          style={{ transform: 'translate3d(calc(var(--sp) * -18%), calc(var(--my) * -14px), 0)' }}
        >
          <span
            key={drink.id}
            className={`${display.className} drink-ghost inline-block select-none whitespace-nowrap text-[30vw] leading-none text-white/40 sm:text-[22vw] lg:text-[17rem]`}
          >
            {`${drink.ghost} ${drink.ghost} ${drink.ghost}`}
          </span>
        </div>
      </div>

      <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_auto_1fr] lg:gap-16">
        {/* Canette */}
        <div className="relative mx-auto w-[min(70vw,300px)] lg:order-2 lg:w-[340px] [perspective:1000px]">
          <div
            className={`relative ${smooth}`}
            style={{
              transform:
                'translate3d(0, calc(var(--sp) * 28px), 0) rotate(-2deg) rotateY(calc(var(--mx) * 9deg)) rotateX(calc(var(--my) * -9deg))',
            }}
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-[var(--ink)] shadow-[12px_12px_0_var(--ink)]">
              <div className={`absolute -inset-4 ${smooth}`} style={layer(-14)}>
                {prevIndex !== null && (
                  <Image
                    key={`prev-${DRINKS[prevIndex].id}`}
                    src={DRINKS[prevIndex].image}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="340px"
                    className="object-cover"
                  />
                )}

                <Image
                  key={drink.id}
                  src={drink.image}
                  alt={`Canette Culture of Flavor, ${drink.name}`}
                  fill
                  priority={index === 0}
                  sizes="340px"
                  onAnimationEnd={() => setPrevIndex(null)}
                  className="drink-wipe object-cover"
                />
              </div>
            </div>

            {/* Zooms circulaires */}
            {drink.stickers.map((sticker, i) => (
              <div key={`${drink.id}-${i}`} aria-hidden="true" className={STICKER_POS[i]}>
                <div className={smooth} style={layer(i === 0 ? 36 : 60)}>
                  <div className="menu-pop" style={{ animationDelay: `${180 + i * 120}ms` }}>
                    <div
                      className={`${STICKER_TILT[i]} aspect-square w-24 rounded-full border-4 border-[var(--ink)] bg-no-repeat shadow-[5px_5px_0_var(--ink)] sm:w-32 lg:w-40`}
                      style={stickerStyle(drink.image, sticker)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Nom, description et commande */}
        <div className="flex flex-col items-center gap-5 text-center lg:order-1 lg:items-start lg:text-left">
          <div key={drink.id} aria-live="polite" className="flex flex-col items-center gap-5 lg:items-start">
            <div className="menu-pop">
              <h3 className={`${display.className} -rotate-2 border-4 border-[var(--ink)] bg-white px-5 py-3 text-2xl uppercase leading-none shadow-[6px_6px_0_var(--ink)] sm:text-3xl`}>
                {drink.name}
              </h3>
            </div>

            <p className="max-w-xs text-lg font-semibold">{drink.description}</p>
          </div>

          <Link
            href="/commander"
            className={`${display.className} -rotate-1 border-[3px] border-[var(--ink)] bg-[#FFD23F] px-6 py-3 text-sm uppercase text-[var(--ink)] shadow-[5px_5px_0_var(--ink)] transition-all duration-150 hover:-translate-y-1 hover:rotate-1 hover:shadow-[5px_9px_0_var(--ink)] active:translate-x-[5px] active:translate-y-[5px] active:shadow-none motion-reduce:transition-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[color:var(--ink)]`}
          >
            Commander
          </Link>
        </div>

        {/* Sélecteur de boissons */}
        <div
          role="group"
          aria-label="Choisir une boisson"
          className="flex justify-center gap-4 lg:order-3 lg:flex-col lg:items-end"
        >
          {DRINKS.map((d, i) => {
            const isActive = i === index;

            return (
              <button
                key={d.id}
                type="button"
                aria-pressed={isActive}
                aria-label={d.name}
                onClick={() => select(i)}
                className={[
                  'relative h-28 w-20 shrink-0 border-[3px] border-[var(--ink)] p-1 transition-all duration-150 motion-reduce:transition-none',
                  'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-[color:var(--ink)]',
                  isActive
                    ? 'translate-x-[5px] translate-y-[5px] bg-[#FFD23F] shadow-none'
                    : 'bg-white shadow-[5px_5px_0_var(--ink)] hover:-translate-y-1 hover:-rotate-1 hover:shadow-[5px_9px_0_var(--ink)]',
                ].join(' ')}
              >
                <span className="relative block h-full w-full overflow-hidden">
                  <Image src={d.image} alt="" aria-hidden="true" fill sizes="80px" className="object-cover" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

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

  const active = CATEGORIES.find((c) => c.id === activeId) ?? CATEGORIES[0];
  const activeDrink = DRINKS[drinkIndex];
  const activeIndex = CATEGORIES.indexOf(active);

  const isDrinks = active.kind === 'drinks';
  const isEmpty = !isDrinks && active.dishes.length === 0;

  const drinkBackground = isDrinks
    ? `linear-gradient(135deg, ${activeDrink.color} 0%, ${activeDrink.accent} 55%, ${activeDrink.glow} 100%)`
    : undefined;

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

        @keyframes drink-wipe {
          from { clip-path: inset(100% 0 0 0); transform: scale(1.25); }
          to { clip-path: inset(0); transform: none; }
        }

        @keyframes drink-ghost {
          from { opacity: 0; transform: translateX(14%); }
          to { opacity: 1; transform: none; }
        }

        @keyframes drink-float {
          0%, 100% { transform: translateY(0) rotate(-8deg) scale(1); }
          50% { transform: translateY(-22px) rotate(8deg) scale(1.08); }
        }

        @keyframes drink-float-slow {
          0%, 100% { transform: translateY(0) rotate(5deg); }
          50% { transform: translateY(-15px) rotate(-8deg); }
        }

        @keyframes drink-glow {
          from { opacity: 0; transform: scale(.92); }
          to { opacity: .7; transform: scale(1); }
        }

        @media (prefers-reduced-motion: no-preference) {
          .menu-pop { animation: menu-pop .5s cubic-bezier(.3,1.5,.5,1) both; }
          .menu-card { animation: menu-card .55s cubic-bezier(.2,.8,.2,1) both; }
          .drink-wipe { animation: drink-wipe .7s cubic-bezier(.7,0,.2,1) both; }
          .drink-ghost { animation: drink-ghost .6s cubic-bezier(.2,.8,.2,1) both; }
          .drink-float { animation: drink-float 5s ease-in-out infinite; }
          .drink-float-slow { animation: drink-float-slow 7s ease-in-out infinite; }
          .drink-glow { animation: drink-glow 1s ease-out both; }
        }
      `}</style>

      {/* Section principale */}
      <section
        style={{
          background: drinkBackground,
          backgroundColor: isDrinks ? activeDrink.color : undefined,
          transition: 'background 700ms ease',
        }}
        className={`${isDrinks ? '' : active.bg} relative overflow-hidden px-5 py-28 text-[var(--ink)] transition-colors duration-700 sm:px-8 lg:px-12 lg:py-40 [clip-path:polygon(0_4vw,100%_0,100%_calc(100%_-_4vw),0_100%)]`}
      >
        {/* Décorations immersives des boissons */}
        {isDrinks && (
          <>
            {/* Halos lumineux */}
            <div
              key={`glow-${activeDrink.id}`}
              aria-hidden="true"
              className="drink-glow pointer-events-none absolute inset-0"
              style={{
                background: `
                  radial-gradient(circle at 15% 20%, ${activeDrink.glow} 0%, transparent 35%),
                  radial-gradient(circle at 85% 70%, ${activeDrink.accent} 0%, transparent 38%)
                `,
              }}
            />

            {/* Fruits et fleurs répartis sur toute la section */}
            <div
              key={`decor-${activeDrink.id}`}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <span className="drink-float absolute left-[3%] top-[12%] text-5xl opacity-80 sm:text-7xl">
                {activeDrink.ornament}
              </span>

              <span className="drink-float-slow absolute right-[5%] top-[20%] text-4xl opacity-70 sm:text-6xl">
                {activeDrink.secondaryOrnament}
              </span>

              <span className="drink-float-slow absolute left-[12%] top-[48%] text-3xl opacity-70 sm:text-5xl">
                {activeDrink.secondaryOrnament}
              </span>

              <span className="drink-float absolute right-[8%] top-[52%] text-5xl opacity-80 sm:text-7xl">
                {activeDrink.ornament}
              </span>

              <span className="drink-float absolute bottom-[12%] left-[5%] text-4xl opacity-70 sm:text-6xl">
                {activeDrink.secondaryOrnament}
              </span>

              <span className="drink-float-slow absolute bottom-[8%] right-[12%] text-4xl opacity-70 sm:text-6xl">
                {activeDrink.ornament}
              </span>

              <span className="drink-float absolute left-[45%] top-[8%] text-3xl opacity-60 sm:text-5xl">
                {activeDrink.secondaryOrnament}
              </span>

              <span className="drink-float-slow absolute bottom-[25%] left-[35%] text-3xl opacity-60 sm:text-4xl">
                {activeDrink.ornament}
              </span>

              {/* Cercles décoratifs */}
              <div className="absolute left-[25%] top-[25%] h-20 w-20 rounded-full border-4 border-white/30 bg-white/10 blur-[1px] sm:h-32 sm:w-32" />

              <div className="absolute bottom-[20%] right-[25%] h-12 w-12 rounded-full border-4 border-white/40 bg-white/10 sm:h-20 sm:w-20" />

              <div className="absolute right-[35%] top-[12%] h-8 w-8 rounded-full border-2 border-white/40 bg-white/20 sm:h-14 sm:w-14" />

              <div className="absolute bottom-[10%] left-[55%] h-16 w-16 rounded-full border-4 border-white/20 bg-white/10" />
            </div>
          </>
        )}

        {/* Trame de points */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.3)_1.5px,transparent_1.5px)] [background-size:22px_22px]"
        />

        <div className="relative z-10 mx-auto max-w-6xl">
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

          <p className="mx-auto mt-8 max-w-xl text-center text-lg font-semibold">
            {active.intro}
          </p>

          {/* Légende des plats */}
          {!isDrinks && !isEmpty && (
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
          )}

          {/* Contenu */}
          {isDrinks ? (
            <div key={active.id} className="relative z-10 mt-16 pb-12 lg:pb-16">
              <DrinksShowcase
                index={drinkIndex}
                onSelect={setDrinkIndex}
              />
            </div>
          ) : isEmpty ? (
            <div key={active.id} className="mt-16 pb-12 lg:pb-16">
              <div className="menu-pop mx-auto max-w-md">
                <p className="rotate-1 border-4 border-dashed border-[var(--ink)] px-6 py-10 text-center text-lg font-semibold">
                  Les sauces arrivent bientôt.
                </p>
              </div>
            </div>
          ) : (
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
