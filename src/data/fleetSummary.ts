import { mockAssets } from './mockAssets';
import { mulberry32, range } from '@/lib/random';
import type { FleetSummary } from '@/types/equipment';

function sparkline(rng: () => number, end: number, spread: number, points = 12): number[] {
  const arr: number[] = [];
  for (let i = 0; i < points; i++) {
    const t = i / (points - 1);
    arr.push(Math.round((end - spread + spread * 2 * t + range(rng, -spread * 0.3, spread * 0.3)) * 10) / 10);
  }
  arr[arr.length - 1] = end;
  return arr;
}

function buildFleetSummary(): FleetSummary {
  const rng = mulberry32(4471);
  const avgHealth = mockAssets.reduce((s, a) => s + a.healthScore, 0) / mockAssets.length;
  const critical = mockAssets.filter((a) => a.condition === 'Critical').length;
  const observation = mockAssets.filter((a) => a.condition === 'Warning').length;
  const avgSafeHours =
    mockAssets.reduce((s, a) => s + a.remainingSafeOperatingHours, 0) / mockAssets.length;

  const fleetHealthPct = Math.round(avgHealth * 10) / 10;
  const avgPerformanceIndex = Math.round((avgHealth - 1.4) * 10) / 10;
  const maintenanceSavingsInr = 18_40_000 + critical * -120000 + observation * 60000;

  return {
    fleetHealthPct,
    fleetHealthTrendPct: 1.8,
    avgPerformanceIndex,
    avgPerformanceIndexTrendPct: 1.2,
    criticalAssets: critical,
    criticalAssetsTrend: 1,
    assetsUnderObservation: observation,
    assetsUnderObservationTrend: -1,
    maintenanceSavingsInr,
    maintenanceSavingsTrendPct: 6.4,
    remainingSafeOperatingHoursAvg: Math.round(avgSafeHours),
    remainingSafeOperatingHoursTrend: -3.1,
    sparkline: {
      fleetHealth: sparkline(rng, fleetHealthPct, 3.5),
      performanceIndex: sparkline(rng, avgPerformanceIndex, 3),
      criticalAssets: sparkline(rng, critical, 1.2),
      observation: sparkline(rng, observation, 1.5),
      savings: sparkline(rng, maintenanceSavingsInr / 100000, 2.2),
      safeHours: sparkline(rng, avgSafeHours / 100, 6),
    },
  };
}

export const fleetSummary: FleetSummary = buildFleetSummary();
