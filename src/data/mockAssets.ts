import { mulberry32, seededFromString, range } from '@/lib/random';
import { generateTelemetrySeries } from './telemetryGenerator';
import type {
  Asset,
  ConditionState,
  DegradationContributor,
  EquipmentCategory,
  ISO10816Zone,
  MaintenancePriority,
  MaintenanceStage,
  MaintenanceTimelineEvent,
  OperationalStatus,
} from '@/types/equipment';

interface AssetBlueprint {
  tag: string;
  name: string;
  category: EquipmentCategory;
  unit: string;
  healthScore: number;
  rpmBase: number;
  tempBase: number;
  vibrationBase: number;
  currentBase: number;
  runningHours: number;
}

const BLUEPRINTS: AssetBlueprint[] = [
  { tag: 'PA FAN-01', name: 'Primary Air Fan 01', category: 'PA Fan', unit: 'Unit 4', healthScore: 92, rpmBase: 1490, tempBase: 62, vibrationBase: 2.8, currentBase: 138, runningHours: 41230 },
  { tag: 'PA FAN-02', name: 'Primary Air Fan 02', category: 'PA Fan', unit: 'Unit 4', healthScore: 88, rpmBase: 1487, tempBase: 65, vibrationBase: 3.1, currentBase: 141, runningHours: 39680 },
  { tag: 'FD FAN-01', name: 'Forced Draft Fan 01', category: 'FD Fan', unit: 'Unit 3', healthScore: 95, rpmBase: 985, tempBase: 58, vibrationBase: 2.1, currentBase: 210, runningHours: 28410 },
  { tag: 'FD FAN-02', name: 'Forced Draft Fan 02', category: 'FD Fan', unit: 'Unit 3', healthScore: 79, rpmBase: 981, tempBase: 68, vibrationBase: 4.2, currentBase: 224, runningHours: 45510 },
  { tag: 'ID FAN-01', name: 'Induced Draft Fan 01', category: 'ID Fan', unit: 'Unit 4', healthScore: 84, rpmBase: 1478, tempBase: 70, vibrationBase: 3.9, currentBase: 268, runningHours: 51200 },
  { tag: 'ID FAN-02', name: 'Induced Draft Fan 02', category: 'ID Fan', unit: 'Unit 3', healthScore: 71, rpmBase: 1485, tempBase: 74, vibrationBase: 5.3, currentBase: 279, runningHours: 58340 },
  { tag: 'BFP-01', name: 'Boiler Feed Pump 01', category: 'Boiler Feed Pump', unit: 'Unit 4', healthScore: 43, rpmBase: 2975, tempBase: 91, vibrationBase: 8.7, currentBase: 412, runningHours: 63980 },
  { tag: 'BFP-02', name: 'Boiler Feed Pump 02', category: 'Boiler Feed Pump', unit: 'Unit 4', healthScore: 90, rpmBase: 2968, tempBase: 68, vibrationBase: 2.5, currentBase: 398, runningHours: 22140 },
  { tag: 'BFP-03', name: 'Boiler Feed Pump 03', category: 'Boiler Feed Pump', unit: 'Unit 3', healthScore: 66, rpmBase: 2960, tempBase: 82, vibrationBase: 5.9, currentBase: 405, runningHours: 49870 },
  { tag: 'CWP-01', name: 'Cooling Water Pump 01', category: 'Cooling Water Pump', unit: 'Unit 3', healthScore: 97, rpmBase: 1465, tempBase: 48, vibrationBase: 1.9, currentBase: 175, runningHours: 19850 },
  { tag: 'CWP-02', name: 'Cooling Water Pump 02', category: 'Cooling Water Pump', unit: 'Unit 4', healthScore: 81, rpmBase: 1470, tempBase: 57, vibrationBase: 4.0, currentBase: 182, runningHours: 47230 },
  { tag: 'CWP-03', name: 'Cooling Water Pump 03', category: 'Cooling Water Pump', unit: 'Unit 4', healthScore: 61, rpmBase: 1458, tempBase: 66, vibrationBase: 6.1, currentBase: 190, runningHours: 55600 },
];

function conditionFromHealth(health: number): ConditionState {
  if (health >= 85) return 'Healthy';
  if (health >= 60) return 'Warning';
  return 'Critical';
}

function statusFromHealth(health: number): OperationalStatus {
  if (health >= 85) return 'Normal';
  if (health >= 60) return 'Attention Required';
  return 'Immediate Shutdown Recommended';
}

function priorityFromHealth(health: number): MaintenancePriority {
  if (health >= 85) return 'Low';
  if (health >= 70) return 'Medium';
  if (health >= 60) return 'High';
  return 'Critical';
}

function isoZoneFromVibration(vibration: number): ISO10816Zone {
  if (vibration <= 2.8) return 'A';
  if (vibration <= 4.5) return 'B';
  if (vibration <= 7.1) return 'C';
  return 'D';
}

function buildContributors(rng: () => number, degrading: boolean): DegradationContributor[] {
  const base = degrading
    ? { Vibration: 34, 'Bearing Temperature': 27, 'Operating Hours': 19, 'Motor Current': 13, RPM: 7 }
    : { Vibration: 22, 'Bearing Temperature': 20, 'Operating Hours': 30, 'Motor Current': 16, RPM: 12 };
  return Object.entries(base)
    .map(([parameter, pct]) => ({ parameter, contributionPct: Math.round(pct + range(rng, -2, 2)) }))
    .sort((a, b) => b.contributionPct - a.contributionPct);
}

function buildTimeline(health: number): MaintenanceTimelineEvent[] {
  const stages: MaintenanceStage[] = [
    'Healthy',
    'Minor Vibration Increase',
    'Temperature Rise',
    'Health Score Decline',
    'Maintenance Recommended',
    'Asset Restored',
  ];
  // How far along the degradation path the asset currently sits.
  const stageIndex = health >= 85 ? 0 : health >= 75 ? 1 : health >= 60 ? 2 : health >= 45 ? 3 : 4;
  const now = Date.now();
  const DAY = 24 * 60 * 60 * 1000;
  return stages.map((stage, i) => ({
    stage,
    timestamp: new Date(now - (stageIndex - i) * 6 * DAY).toISOString(),
    isComplete: i < stageIndex,
    isCurrent: i === stageIndex,
  }));
}

function buildRecommendation(bp: AssetBlueprint, priority: MaintenancePriority) {
  if (priority === 'Critical') {
    return {
      summary: `${bp.tag} vibration exceeds baseline by ${Math.round(range(mulberry32(seededFromString(bp.tag)), 35, 55))}%, with sustained bearing temperature above the ISO 10816 Zone C threshold.`,
      actions: [
        'Schedule immediate shutdown for bearing and coupling inspection.',
        'Perform vibration spectrum analysis to confirm fault mode.',
        'Draw lubrication sample for contamination and viscosity check.',
      ],
      priority,
    };
  }
  if (priority === 'High' || priority === 'Medium') {
    return {
      summary: `Bearing vibration exceeds baseline by ${Math.round(range(mulberry32(seededFromString(bp.tag)), 12, 22))}%. Gradual thermal rise observed over the past 7 days.`,
      actions: [
        'Schedule bearing inspection within next planned outage.',
        'Lubrication analysis recommended.',
        'Alignment verification suggested.',
      ],
      priority,
    };
  }
  return {
    summary: `${bp.tag} is operating within normal baseline for vibration, temperature and load.`,
    actions: [
      'Continue standard condition monitoring interval.',
      'No corrective action required at this time.',
    ],
    priority,
  };
}

function buildAsset(bp: AssetBlueprint, plant: string): Asset {
  const seed = seededFromString(bp.tag);
  const rng = mulberry32(seed);
  const condition = conditionFromHealth(bp.healthScore);
  const status = statusFromHealth(bp.healthScore);
  const priority = priorityFromHealth(bp.healthScore);
  const degrading = bp.healthScore < 85;
  const vibration = Math.round(bp.vibrationBase * 10) / 10;

  const remainingSafeOperatingHours = Math.round(
    bp.healthScore >= 85
      ? range(rng, 4200, 6200)
      : bp.healthScore >= 60
        ? range(rng, 900, 2600)
        : range(rng, 80, 380)
  );

  const telemetry = generateTelemetrySeries(
    rng,
    {
      health: bp.healthScore,
      vibration,
      temperature: bp.tempBase,
      motorCurrent: bp.currentBase,
      rpm: bp.rpmBase,
      runningHours: bp.runningHours,
    },
    degrading
  );

  return {
    id: bp.tag.toLowerCase().replace(/\s+/g, '-'),
    tag: bp.tag,
    name: bp.name,
    category: bp.category,
    plant,
    unit: bp.unit,
    healthScore: bp.healthScore,
    condition,
    status,
    maintenancePriority: priority,
    rpm: bp.rpmBase,
    temperatureC: bp.tempBase,
    vibrationMmS: vibration,
    motorCurrentA: bp.currentBase,
    isoZone: isoZoneFromVibration(vibration),
    runningHours: bp.runningHours,
    lubricationIndex: Math.round(range(rng, bp.healthScore >= 85 ? 82 : 45, bp.healthScore >= 85 ? 98 : 75)),
    remainingSafeOperatingHours,
    installedDate: new Date(Date.now() - bp.runningHours * 3600 * 1000 * 0.62).toISOString(),
    lastInspection: new Date(Date.now() - range(rng, 4, 40) * 24 * 3600 * 1000).toISOString(),
    telemetry,
    prediction: {
      next7DaysRiskPct: Math.round(
        Math.max(1, Math.min(97, 100 - bp.healthScore + range(rng, -6, 6)))
      ),
      next30DaysRiskPct: Math.round(
        Math.max(2, Math.min(99, 118 - bp.healthScore + range(rng, -5, 8)))
      ),
      degradationClass:
        priority === 'Critical'
          ? 'Bearing Wear — Advanced'
          : priority === 'High'
            ? 'Bearing Wear — Progressive'
            : priority === 'Medium'
              ? 'Early Thermal Drift'
              : 'Nominal Wear',
      contributors: buildContributors(rng, degrading),
    },
    recommendation: buildRecommendation(bp, priority),
    timeline: buildTimeline(bp.healthScore),
  };
}

export const PLANT_NAME = 'L&T CarbonLite — Tiruchirappalli Thermal Station';

export const mockAssets: Asset[] = BLUEPRINTS.map((bp) => buildAsset(bp, PLANT_NAME));

export function getAssetById(id: string): Asset | undefined {
  return mockAssets.find((a) => a.id === id);
}
