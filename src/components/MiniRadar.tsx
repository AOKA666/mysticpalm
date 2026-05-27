'use client';

import { motion } from 'framer-motion';
import { Dimension } from '@/stores/palmStore';

export default function MiniRadar({ data, size = 120 }: { data: Dimension[]; size?: number }) {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.35;
  const count = data.length;

  const getPoint = (i: number, value: number) => {
    const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
    const r = (value / 100) * radius;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  };

  const points = data.map((d, i) => getPoint(i, d.score));
  const pointsStr = points.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {[0.25, 0.5, 0.75, 1].map((scale) => {
        const r = radius * scale;
        const poly = Array.from({ length: count }, (_, i) => {
          const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
          return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
        }).join(' ');
        return (
          <polygon
            key={scale}
            points={poly}
            fill="none"
            stroke="rgba(139,92,246,0.2)"
            strokeWidth={0.5}
          />
        );
      })}
      <motion.polygon
        points={pointsStr}
        fill="rgba(245,158,11,0.25)"
        stroke="#F59E0B"
        strokeWidth={1.5}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />
      {points.map((p, i) => (
        <motion.circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={2.5}
          fill="#F59E0B"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5 + i * 0.1, type: 'spring' }}
        />
      ))}
    </svg>
  );
}
