import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight, type LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkline } from './Sparkline';
import { useCountUp } from '@/hooks/useCountUp';
import { cn } from '@/lib/utils';

interface KpiCardProps {
  title: string;
  icon: LucideIcon;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  trendPct: number;
  /** When false, a positive trend is treated as bad news (e.g. Critical Assets rising) and shown in red. */
  positiveTrendIsGood?: boolean;
  sparklineData: number[];
  sparklineColor: string;
  iconBg: string;
  iconColor: string;
  index?: number;
}

export function KpiCard({
  title,
  icon: Icon,
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  trendPct,
  positiveTrendIsGood = true,
  sparklineData,
  sparklineColor,
  iconBg,
  iconColor,
  index = 0,
}: KpiCardProps) {
  const animated = useCountUp(value);
  const trendUp = trendPct >= 0;
  const isGood = trendUp === positiveTrendIsGood;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: 'easeOut' }}
    >
      <Card className="h-full">
        <CardContent className="pt-5 pb-4 px-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11.5px] font-medium text-ink-soft">{title}</p>
              <p className="mt-1.5 font-tabular text-[26px] font-semibold leading-none text-ink">
                {prefix}
                {animated.toFixed(decimals)}
                {suffix}
              </p>
            </div>
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px]"
              style={{ backgroundColor: iconBg }}
            >
              <Icon className="h-[18px] w-[18px]" style={{ color: iconColor }} />
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <div
              className={cn(
                'flex items-center gap-0.5 text-xs font-medium',
                isGood ? 'text-success-600' : 'text-critical-600'
              )}
            >
              {trendUp ? (
                <ArrowUpRight className="h-3.5 w-3.5" />
              ) : (
                <ArrowDownRight className="h-3.5 w-3.5" />
              )}
              <span>{Math.abs(trendPct).toFixed(1)}%</span>
            </div>
            <span className="text-[10.5px] text-ink-soft">vs last week</span>
          </div>

          <div className="mt-2 -mx-1">
            <Sparkline data={sparklineData} color={sparklineColor} />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
