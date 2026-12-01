'use client';

import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type Point = { x: number; y: number };

type GoldPalmProps = {
  /** Positionnement, taille, rotation, opacité… (ex: "absolute -left-24 top-10 w-80 rotate-12") */
  className?: string;
  /** Balancement lent de la palme */
  sway?: boolean;
  /** Décalage de l'animation en secondes (pour désynchroniser plusieurs palmes) */
  delay?: number;
};

/* Nervure centrale : courbe de Bézier quadratique */
const P0: Point = { x: 40, y: 590 };
const P1: Point = { x: 30, y: 230 };
const P2: Point = { x: 350, y: 30 };
const LEAFLETS = 24;

const fmt = (n: number) => n.toFixed(1);

function pointAt(t: number): Point {
  const u = 1 - t;
  return {
    x: u * u * P0.x + 2 * u * t * P1.x + t * t * P2.x,
    y: u * u * P0.y + 2 * u * t * P1.y + t * t * P2.y,
  };
}

function tangentAt(t: number): Point {
  const dx = 2 * (1 - t) * (P1.x - P0.x) + 2 * t * (P2.x - P1.x);
  const dy = 2 * (1 - t) * (P1.y - P0.y) + 2 * t * (P2.y - P1.y);
  const len = Math.hypot(dx, dy);
  return { x: dx / len, y: dy / len };
}

function rotate(v: Point, deg: number): Point {
  const a = (deg * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  return { x: v.x * c - v.y * s, y: v.x * s + v.y * c };
}

/** Génère les folioles (deux par point de la nervure) sous forme de chemins SVG. */
function buildLeaflets(): string[] {
  const paths: string[] = [];

  for (let i = 0; i < LEAFLETS; i++) {
    const t = 0.1 + 0.88 * (i / (LEAFLETS - 1));
    const base = pointAt(t);
    const tan = tangentAt(t);
    const angle = 50 - 24 * t;
    const length = 215 * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.08));

    for (const side of [-1, 1]) {
      const dir = rotate(tan, side * angle);
      const tip = {
        x: base.x + dir.x * length,
        y: base.y + dir.y * length + length * 0.1,
      };
      const mid = {
        x: base.x + dir.x * length * 0.55,
        y: base.y + dir.y * length * 0.55 + length * 0.12,
      };
      const n = { x: -dir.y, y: dir.x };
      const w = 2 + length * 0.02;

      paths.push(
        `M${fmt(base.x + n.x * w)} ${fmt(base.y + n.y * w)} ` +
          `Q${fmt(mid.x + n.x * w * 0.8)} ${fmt(mid.y + n.y * w * 0.8)} ${fmt(tip.x)} ${fmt(tip.y)} ` +
          `Q${fmt(mid.x - n.x * w * 0.8)} ${fmt(mid.y - n.y * w * 0.8)} ${fmt(base.x - n.x * w)} ${fmt(base.y - n.y * w)}Z`,
      );
    }
  }

  return paths;
}

// Calculé une seule fois : même résultat côté serveur et côté client.
const LEAFLET_PATHS = buildLeaflets();

export default function GoldPalm({ className = '', sway = true, delay = 0 }: GoldPalmProps) {
  const reduceMotion = useReducedMotion();
  const gradientId = `gold-${useId().replace(/:/g, '')}`;
  const shouldSway = sway && !reduceMotion;

  return (
    <div aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      <motion.svg
        viewBox="-200 -140 800 820"
        className="h-full w-full overflow-visible"
        style={{
          transformOrigin: '15% 95%',
          filter: 'drop-shadow(0 0 22px rgba(255, 176, 0, 0.35))',
        }}
        animate={shouldSway ? { rotate: [-2.5, 2.5, -2.5] } : undefined}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFE08A" />
            <stop offset="0.45" stopColor="#D79A2B" />
            <stop offset="1" stopColor="#6B3F0B" />
          </linearGradient>
        </defs>

        <path
          d={`M${P0.x} ${P0.y} Q${P1.x} ${P1.y} ${P2.x} ${P2.y}`}
          stroke="#C88A2A"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />

        {LEAFLET_PATHS.map((d, i) => (
          <path key={i} d={d} fill={`url(#${gradientId})`} opacity="0.92" />
        ))}
      </motion.svg>
    </div>
  );
}