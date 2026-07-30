import { mockAssets } from './mockAssets';
import type { AssetAlert } from '@/types/equipment';

const HOUR = 3600 * 1000;

function alertsForAsset(assetId: string, tag: string): AssetAlert[] {
  const asset = mockAssets.find((a) => a.id === assetId)!;
  const alerts: AssetAlert[] = [];
  const now = Date.now();

  if (asset.condition === 'Critical') {
    alerts.push(
      {
        id: `${assetId}-a1`,
        assetId,
        assetTag: tag,
        severity: 'critical',
        message: 'Bearing temperature exceeded critical threshold (ISO 10816 Zone D).',
        timestamp: new Date(now - 2 * HOUR).toISOString(),
      },
      {
        id: `${assetId}-a2`,
        assetId,
        assetTag: tag,
        severity: 'critical',
        message: 'Vibration trend increasing sharply over previous 48 hours.',
        timestamp: new Date(now - 9 * HOUR).toISOString(),
      }
    );
  } else if (asset.condition === 'Warning') {
    alerts.push({
      id: `${assetId}-a1`,
      assetId,
      assetTag: tag,
      severity: 'warning' as const,
      message: 'Bearing temperature exceeded warning threshold.',
      timestamp: new Date(now - 6 * HOUR).toISOString(),
    });
  }
  return alerts;
}

const rawAlerts: AssetAlert[] = [
  ...alertsForAsset('bfp-01', 'BFP-01'),
  ...alertsForAsset('id-fan-02', 'ID FAN-02'),
  {
    id: 'cwp-03-a1',
    assetId: 'cwp-03',
    assetTag: 'CWP-03',
    severity: 'warning' as const,
    message: 'Lubrication interval approaching — schedule top-up within 5 days.',
    timestamp: new Date(Date.now() - 14 * HOUR).toISOString(),
  },
  {
    id: 'fd-fan-02-a1',
    assetId: 'fd-fan-02',
    assetTag: 'FD FAN-02',
    severity: 'warning' as const,
    message: 'Vibration trend increasing over previous 48 hours.',
    timestamp: new Date(Date.now() - 18 * HOUR).toISOString(),
  },
  {
    id: 'pa-fan-01-a1',
    assetId: 'pa-fan-01',
    assetTag: 'PA FAN-01',
    severity: 'resolved' as const,
    message: 'Asset inspection completed. All parameters nominal.',
    timestamp: new Date(Date.now() - 26 * HOUR).toISOString(),
  },
  {
    id: 'cwp-01-a1',
    assetId: 'cwp-01',
    assetTag: 'CWP-01',
    severity: 'resolved' as const,
    message: 'Scheduled lubrication service completed ahead of interval.',
    timestamp: new Date(Date.now() - 40 * HOUR).toISOString(),
  },
];

export const mockAlerts: AssetAlert[] = [...rawAlerts].sort(
  (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
);
