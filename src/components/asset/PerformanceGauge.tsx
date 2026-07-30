import { motion } from 'framer-motion';
import { healthBand } from '@/lib/status';

interface PerformanceGaugeProps {
  score: number;
  size?: number;
}

const RADIUS = 70;
const CIRC = 2 * Math.PI * RADIUS;
const SWEEP = 270;

export function PerformanceGauge({ score, size = 200 }: PerformanceGaugeProps) {
  const band = healthBand(score);
  const pct = Math.max(0, Math.min(100, score)) / 100;
  const dash = pct * CIRC * (SWEEP / 360);
  const trackDash = CIRC * (SWEEP / 360);

  return (
    <div className="relative flex flex-col items-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 180 180" className="h-full w-full -rotate-[135deg]">
        <circle
          cx="90"
          cy="90"
          r={RADIUS}
          fill="none"
          stroke="#F1F5F9"
          strokeWidth={14}
          strokeLinecap="round"
          strokeDasharray={`${trackDash} ${CIRC}`}
        />
        <motion.circle
          cx="90"
          cy="90"
          r={RADIUS}
          fill="none"
          stroke={band.color}
          strokeWidth={14}
          strokeLinecap="round"
          strokeDasharray={`${CIRC} ${CIRC}`}
          initial={{ strokeDashoffset: CIRC }}
          animate={{ strokeDashoffset: CIRC - dash }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.p
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="font-tabular text-[40px] font-bold leading-none"
          style={{ color: band.color }}
        >
          {score}
        </motion.p>
        <p className="mt-1 text-[11px] font-medium text-ink-soft">Performance Index</p>
        <span
          className="mt-2 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
          style={{ backgroundColor: `${band.color}1a`, color: band.color }}
        >
          {band.label}
        </span>
      </div>
    </div>
  );
}
