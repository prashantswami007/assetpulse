import { range } from '@/lib/random';
import type { AssetTelemetrySeries, TelemetryReading } from '@/types/equipment';

const POINTS = 30; // 30-day trend window
const DAY_MS = 24 * 60 * 60 * 1000;

function series(
  rng: () => number,
  end: number,
  amplitude: number,
  noise: number,
  trendUp: boolean
): TelemetryReading[] {
  const out: TelemetryReading[] = [];
  const start = trendUp ? end - amplitude : end + amplitude;
  const now = Date.now();
  for (let i = 0; i < POINTS; i++) {
    const t = i / (POINTS - 1);
    // ease-in curve so degradation accelerates toward the present, like real bearing wear
    const eased = Math.pow(t, 1.6);
    const base = start + (end - start) * eased;
    const value = base + range(rng, -noise, noise);
    out.push({
      timestamp: new Date(now - (POINTS - 1 - i) * DAY_MS).toISOString(),
      value: Math.round(value * 100) / 100,
    });
  }
  return out;
}

export function generateTelemetrySeries(
  seedRng: () => number,
  current: {
    health: number;
    vibration: number;
    temperature: number;
    motorCurrent: number;
    rpm: number;
    runningHours: number;
  },
  degrading: boolean
): AssetTelemetrySeries {
  return {
    health: series(seedRng, current.health, degrading ? 14 : 3, 1.5, false),
    vibration: series(seedRng, current.vibration, degrading ? 3.2 : 0.6, 0.25, true),
    temperature: series(seedRng, current.temperature, degrading ? 14 : 4, 1.2, true),
    motorCurrent: series(seedRng, current.motorCurrent, degrading ? 6 : 1.5, 0.4, true),
    rpm: series(seedRng, current.rpm, degrading ? 20 : 6, 3, false),
    operatingHours: Array.from({ length: POINTS }, (_, i) => ({
      timestamp: new Date(Date.now() - (POINTS - 1 - i) * DAY_MS).toISOString(),
      value: Math.round(current.runningHours - (POINTS - 1 - i) * 22.5),
    })),
  };
}
