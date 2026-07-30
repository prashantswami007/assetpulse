import type {
  ConditionState,
  ISO10816Zone,
  MaintenancePriority,
} from '@/types/equipment';
import type { BadgeProps } from '@/components/ui/badge';

export const conditionBadgeVariant: Record<ConditionState, NonNullable<BadgeProps['variant']>> = {
  Healthy: 'success',
  Warning: 'warning',
  Critical: 'critical',
};

export const priorityBadgeVariant: Record<MaintenancePriority, NonNullable<BadgeProps['variant']>> = {
  Low: 'success',
  Medium: 'warning',
  High: 'warning',
  Critical: 'critical',
};

export const conditionTextColor: Record<ConditionState, string> = {
  Healthy: 'text-success-500',
  Warning: 'text-amber-500',
  Critical: 'text-critical-500',
};

export const conditionDotColor: Record<ConditionState, string> = {
  Healthy: 'bg-success-500',
  Warning: 'bg-amber-500',
  Critical: 'bg-critical-500',
};

export function healthColor(score: number): string {
  if (score >= 85) return '#16A34A';
  if (score >= 60) return '#F59E0B';
  return '#DC2626';
}

export function healthBand(score: number): { label: string; color: string } {
  if (score >= 90) return { label: 'Excellent', color: '#16A34A' };
  if (score >= 75) return { label: 'Healthy', color: '#4ade80' };
  if (score >= 60) return { label: 'Monitor', color: '#F59E0B' };
  if (score >= 40) return { label: 'High Risk', color: '#f7772e' };
  return { label: 'Critical', color: '#DC2626' };
}

export const isoZoneDescription: Record<ISO10816Zone, string> = {
  A: 'Zone A — Newly commissioned condition',
  B: 'Zone B — Unrestricted long-term operation',
  C: 'Zone C — Limited long-term operation',
  D: 'Zone D — Vibration likely to cause damage',
};
