import { motion } from 'framer-motion';
import { AlertTriangle, AlertOctagon, CheckCircle2, Info } from 'lucide-react';
import { timeAgo } from '@/lib/utils';
import type { AssetAlert } from '@/types/equipment';

interface AlertCenterProps {
  alerts: AssetAlert[];
  limit?: number;
  showAssetTag?: boolean;
}

const SEVERITY_META = {
  critical: { icon: AlertOctagon, color: '#DC2626', bg: '#fdedec' },
  warning: { icon: AlertTriangle, color: '#F59E0B', bg: '#fef6e6' },
  info: { icon: Info, color: '#0052CC', bg: '#eaf1ff' },
  resolved: { icon: CheckCircle2, color: '#16A34A', bg: '#eafaf0' },
} as const;

export function AlertCenter({ alerts, limit, showAssetTag = true }: AlertCenterProps) {
  const list = limit ? alerts.slice(0, limit) : alerts;

  if (list.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
        <CheckCircle2 className="h-6 w-6 text-success-500" />
        <p className="text-sm text-ink-soft">No active alerts. All monitored assets are nominal.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1">
      {list.map((alert, i) => {
        const meta = SEVERITY_META[alert.severity];
        const Icon = meta.icon;
        return (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25, delay: i * 0.04 }}
            className="flex items-start gap-3 rounded-[8px] px-2.5 py-2.5 transition-colors hover:bg-surface-100"
          >
            <div
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
              style={{ backgroundColor: meta.bg }}
            >
              <Icon className="h-[15px] w-[15px]" style={{ color: meta.color }} />
            </div>
            <div className="min-w-0">
              <p className="text-sm text-ink leading-snug">
                {showAssetTag && <span className="font-semibold">{alert.assetTag} &middot; </span>}
                {alert.message}
              </p>
              <p className="text-[11px] text-ink-soft mt-0.5">{timeAgo(new Date(alert.timestamp))}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
