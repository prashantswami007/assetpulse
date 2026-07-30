import type { PlantContext } from '@/types/equipment';

export const plantContext: PlantContext = {
  plantName: 'L&T CarbonLite — Tiruchirappalli Thermal Station',
  location: 'Tiruchirappalli, Tamil Nadu',
  shift: 'B Shift',
  shiftWindow: '14:00 – 22:00 IST',
  engineerName: 'Arvind Krishnan',
  engineerRole: 'Reliability Engineer',
  lastSyncIso: new Date(Date.now() - 42 * 1000).toISOString(),
};
