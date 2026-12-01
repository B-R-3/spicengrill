'use client';

import { useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import GoldPalm from '@/components/GoldPalm';

/* -------------------------------------------------------------------------- */
/*  Données                                                                   */
/* -------------------------------------------------------------------------- */

type Media =
  | { type: 'image'; src: string }
  | { type: 'video'; src: string; poster?: string };

type Reel = {
  id: string;
  title: string;
  media: Media;
};

const img = (seed: string): Media => ({
  type: 'image',
  src: `https://picsum.photos/seed/${seed}/720/1280`,
});

/**
 * Pour passer aux vidéos courtes, remplace simplement `media` :
 *   media: { type: 'video', src: '/videos/tandoori.mp4', poster: '/videos/tandoori.jpg' }
 * Les vidéos sont lues en boucle, sans son, et le bouton "Regarder avec le son" active l'audio.
 */
const REELS: Reel[] = [
  { id: 'tandoori', title: 'Le poulet tandoori', media: img('reel-tandoori-11') },
  { id: 'naan', title: 'Les naans au beurre', media: img('reel-naan-27') },
  { id: 'butter', title: 'Le butter chicken', media: img('reel-butter-34') },
  { id: 'samoussas', title: 'Les samoussas', media: img('reel-samoussas-48') },
  { id: 'biryani', title: 'Le biryani du jour', media: img('reel-biryani-52') },
  { id: 'chutneys', title: 'Les chutneys maison', media: img('reel-chutneys-66') },
  { id: 'street', title: 'Les street snacks', media: img('reel-street-73') },
  { id: 'chai', title: 'Le chaï et les douceurs', media: img('reel-chai-85') },
];

// Couleur de l'ombre dure de chaque carte (le cycle se répète)
const SHADOWS = ['#FFC93C', '#00E0C6', '#140A1C', '#FFFFFF'];

/* -------------------------------------------------------------------------- */
/*  Carte                                                                     */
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
  const tilt = index % 2 === 0 ? -2 : 2;
  const shadow = SHADOWS[index % SHADOWS.length];
  const isVideo = reel.media.type === 'video';

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setSoundOn(!video.muted);
  };

  return (
    <article
      className={[
        'reel-card relative aspect-[9/16] w-[220px] bg-neutral-900 sm:w-[260px]',
        index % 2 === 0 ? 'mt-0' : 'mt-10',
      ].join(' ')}
      style={
        {
          '--tilt': `${tilt}deg`,
          boxShadow: `9px 9px 0 0 ${shadow}`,
        } as CSSProperties
      }
    >
      {reel.media.type === 'image' ? (
        <Image
          src={reel.media.src}
          alt={decorative ? '' : reel.title}
          fill
          sizes="260px"
          className="object-cover"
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

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 p-4">
        <h3 className="text-lg font-black uppercase leading-tight tracking-tight text-white">
          {reel.title}
        </h3>

        {isVideo ? (
          <button
            type="button"
            onClick={toggleSound}
            tabIndex={decorative ? -1 : 0}
            aria-pressed={soundOn}
            className="mt-2 flex items-center gap-2 text-xs font-bold text-amber-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span aria-hidden="true">{soundOn ? '❚❚' : '▶'}</span>
            {soundOn ? 'Couper le son' : 'Regarder avec le son'}
          </button>
        ) : (
          <p className="mt-2 flex items-center gap-2 text-xs font-bold text-amber-300">
            <span aria-hidden="true">▶</span>
            Regarder avec le son
          </p>
        )}
      </div>
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section                                                                   */
/* -------------------------------------------------------------------------- */

export default function ImageCarousel() {
  return (
    <section
      className="relative overflow-hidden py-24 sm:py-32"
      style={{
        background:
          'linear-gradient(160deg, #FF2E88 0%, #B3126B 42%, #4A0F5C 100%)',
        clipPath: 'polygon(0 5vw, 100% 0, 100% calc(100% - 5vw), 0 100%)',
      }}
    >
      {/* Trame de points pour le côté urbain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.14) 1.5px, transparent 1.6px)',
          backgroundSize: '22px 22px',
        }}
      />

      {/* Palmes dorées */}
      <GoldPalm className="absolute -left-24 bottom-0 h-[26rem] w-[26rem] -rotate-6 opacity-90 sm:h-[34rem] sm:w-[34rem]" />
      <GoldPalm
        delay={2}
        className="absolute -right-28 top-4 h-[24rem] w-[24rem] -scale-x-100 rotate-6 opacity-90 sm:h-[32rem] sm:w-[32rem]"
      />

      <div className="relative z-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
          <h2 className="inline-block -rotate-2 border-4 border-black bg-white px-6 py-3 text-3xl font-black uppercase tracking-tight text-black shadow-[7px_7px_0_0_#000] sm:text-5xl">
            Ça sort du tandoor
          </h2>
        </div>

        {/* Bande défilante : la liste est dupliquée pour une boucle sans coupure */}
        <div className="mt-14 overflow-hidden pb-14 pt-4 motion-reduce:overflow-x-auto">
          <ul className="carousel-track flex w-max">
            {REELS.map((reel, i) => (
              <li key={reel.id} className="pr-8">
                <ReelCard reel={reel} index={i} />
              </li>
            ))}
            {REELS.map((reel, i) => (
              <li key={`${reel.id}-copy`} className="pr-8" aria-hidden="true">
                <ReelCard reel={reel} index={i} decorative />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style>{`
        @keyframes carousel-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .carousel-track {
          animation: carousel-scroll 50s linear infinite;
        }
        .carousel-track:hover {
          animation-play-state: paused;
        }
        .reel-card {
          rotate: var(--tilt);
          transition: rotate 300ms ease, transform 300ms ease;
        }
        .reel-card:hover {
          rotate: 0deg;
          transform: translateY(-12px);
          z-index: 10;
        }
        @media (prefers-reduced-motion: reduce) {
          .carousel-track { animation: none; }
        }
      `}</style>
    </section>
  );
}