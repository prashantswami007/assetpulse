import { motion } from 'framer-motion';
import { Progress } from '@/components/ui/progress';

interface FailurePredictionProps {
  next7DaysRiskPct: number;
  next30DaysRiskPct: number;
  degradationClass: string;
}

function riskColor(pct: number): string {
  if (pct < 25) return '#16A34A';
  if (pct < 55) return '#F59E0B';
  return '#DC2626';
}

function RiskRow({ label, pct }: { label: string; pct: number }) {
  const color = riskColor(pct);
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-medium text-ink-muted">{label}</span>
        <span className="font-tabular text-sm font-semibold" style={{ color }}>
          {pct}%
        </span>
      </div>
      <Progress value={pct} color={color} />
    </div>
  );
}

export function FailurePrediction({
  next7DaysRiskPct,
  next30DaysRiskPct,
  degradationClass,
}: FailurePredictionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="flex flex-col gap-4"
    >
      <div className="flex items-center justify-between rounded-[8px] bg-surface px-3 py-2">
        <span className="text-[11px] font-medium text-ink-soft">Predicted Degradation Class</span>
        <span className="text-xs font-semibold text-ink">{degradationClass}</span>
      </div>
      <RiskRow label="Next 7 Days Risk" pct={next7DaysRiskPct} />
      <RiskRow label="Next 30 Days Risk" pct={next30DaysRiskPct} />
    </motion.div>
  );
}
