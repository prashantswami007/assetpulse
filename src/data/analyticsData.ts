import { mockAssets } from './mockAssets';
import type { AssetTelemetrySeries, EquipmentCategory, TelemetryReading } from '@/types/equipment';

type MetricKey = keyof AssetTelemetrySeries;

function buildAggregateTrend(metric: MetricKey): TelemetryReading[] {
  const pointCount = mockAssets[0]?.telemetry[metric].length ?? 0;
  const points: TelemetryReading[] = [];
  for (let i = 0; i < pointCount; i++) {
    const timestamp = mockAssets[0].telemetry[metric][i].timestamp;
    const avg = mockAssets.reduce((sum, a) => sum + a.telemetry[metric][i].value, 0) / mockAssets.length;
    points.push({ timestamp, value: Math.round(avg * 100) / 100 });
  }
  return points;
}

export const fleetTrends: Record<MetricKey, TelemetryReading[]> = {
  health: buildAggregateTrend('health'),
  vibration: buildAggregateTrend('vibration'),
  temperature: buildAggregateTrend('temperature'),
  motorCurrent: buildAggregateTrend('motorCurrent'),
  rpm: buildAggregateTrend('rpm'),
  operatingHours: buildAggregateTrend('operatingHours'),
};

export interface CategoryStat {
  category: EquipmentCategory;
  assetCount: number;
  avgHealth: number;
  avgVibration: number;
  avgTemperature: number;
  criticalCount: number;
}

export const categoryStats: CategoryStat[] = (() => {
  const categories = Array.from(new Set(mockAssets.map((a) => a.category)));
  return categories.map((category) => {
    const inCategory = mockAssets.filter((a) => a.category === category);
    return {
      category,
      assetCount: inCategory.length,
      avgHealth: Math.round((inCategory.reduce((s, a) => s + a.healthScore, 0) / inCategory.length) * 10) / 10,
      avgVibration:
        Math.round((inCategory.reduce((s, a) => s + a.vibrationMmS, 0) / inCategory.length) * 10) / 10,
      avgTemperature:
        Math.round((inCategory.reduce((s, a) => s + a.temperatureC, 0) / inCategory.length) * 10) / 10,
      criticalCount: inCategory.filter((a) => a.condition === 'Critical').length,
    };
  });
})();

export interface HealthBucket {
  range: string;
  count: number;
  color: string;
}

export const healthDistribution: HealthBucket[] = (() => {
  const buckets: HealthBucket[] = [
    { range: '90-100', count: 0, color: '#16A34A' },
    { range: '75-89', count: 0, color: '#4ade80' },
    { range: '60-74', count: 0, color: '#F59E0B' },
    { range: '40-59', count: 0, color: '#f7772e' },
    { range: '0-39', count: 0, color: '#DC2626' },
  ];
  mockAssets.forEach((a) => {
    if (a.healthScore >= 90) buckets[0].count++;
    else if (a.healthScore >= 75) buckets[1].count++;
    else if (a.healthScore >= 60) buckets[2].count++;
    else if (a.healthScore >= 40) buckets[3].count++;
    else buckets[4].count++;
  });
  return buckets;
})();

export const fleetDegradationContributors = (() => {
  const totals: Record<string, number> = {};
  mockAssets.forEach((a) => {
    a.prediction.contributors.forEach((c) => {
      totals[c.parameter] = (totals[c.parameter] ?? 0) + c.contributionPct;
    });
  });
  return Object.entries(totals)
    .map(([parameter, sum]) => ({ parameter, contributionPct: Math.round(sum / mockAssets.length) }))
    .sort((a, b) => b.contributionPct - a.contributionPct);
})();
