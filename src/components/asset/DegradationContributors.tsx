import { motion } from 'framer-motion';
import type { DegradationContributor } from '@/types/equipment';

interface Props {
  contributors: DegradationContributor[];
}

export function DegradationContributors({ contributors }: Props) {
  const max = Math.max(...contributors.map((c) => c.contributionPct), 1);

  return (
    <div className="flex flex-col gap-3">
      {contributors.map((c, i) => (
        <div key={c.parameter}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-medium text-ink-muted">{c.parameter}</span>
            <span className="font-tabular text-xs font-semibold text-ink">{c.contributionPct}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-surface-100 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(c.contributionPct / max) * 100}%` }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: 'easeOut' }}
              className="h-full rounded-full bg-brand-500"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
