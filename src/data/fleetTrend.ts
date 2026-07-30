import { mockAssets } from './mockAssets';
import type { TelemetryReading } from '@/types/equipment';

export function buildFleetHealthTrend(): TelemetryReading[] {
  const pointCount = mockAssets[0]?.telemetry.health.length ?? 0;
  const points: TelemetryReading[] = [];

  for (let i = 0; i < pointCount; i++) {
    const timestamp = mockAssets[0].telemetry.health[i].timestamp;
    const avg =
      mockAssets.reduce((sum, asset) => sum + asset.telemetry.health[i].value, 0) / mockAssets.length;
    points.push({ timestamp, value: Math.round(avg * 10) / 10 });
  }

  return points;
}

export const fleetHealthTrend = buildFleetHealthTrend();
