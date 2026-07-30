export type EquipmentCategory =
  | 'PA Fan'
  | 'FD Fan'
  | 'ID Fan'
  | 'Boiler Feed Pump'
  | 'Cooling Water Pump';

export type ConditionState = 'Healthy' | 'Warning' | 'Critical';

export type OperationalStatus =
  | 'Normal'
  | 'Attention Required'
  | 'Immediate Shutdown Recommended';

export type MaintenancePriority = 'Low' | 'Medium' | 'High' | 'Critical';

export type ISO10816Zone = 'A' | 'B' | 'C' | 'D';

export interface TelemetryReading {
  timestamp: string; // ISO date string
  value: number;
}

export interface AssetTelemetrySeries {
  health: TelemetryReading[];
  vibration: TelemetryReading[];
  temperature: TelemetryReading[];
  motorCurrent: TelemetryReading[];
  rpm: TelemetryReading[];
  operatingHours: TelemetryReading[];
}

export interface DegradationContributor {
  parameter: string;
  contributionPct: number;
}

export interface FailurePrediction {
  next7DaysRiskPct: number;
  next30DaysRiskPct: number;
  degradationClass: string;
  contributors: DegradationContributor[];
}

export interface MaintenanceRecommendation {
  summary: string;
  actions: string[];
  priority: MaintenancePriority;
}

export type MaintenanceStage =
  | 'Healthy'
  | 'Minor Vibration Increase'
  | 'Temperature Rise'
  | 'Health Score Decline'
  | 'Maintenance Recommended'
  | 'Asset Restored';

export interface MaintenanceTimelineEvent {
  stage: MaintenanceStage;
  timestamp: string;
  isCurrent: boolean;
  isComplete: boolean;
  note?: string;
}

export type AlertSeverity = 'critical' | 'warning' | 'info' | 'resolved';

export interface AssetAlert {
  id: string;
  assetId: string;
  assetTag: string;
  severity: AlertSeverity;
  message: string;
  timestamp: string;
}

export interface Asset {
  id: string;
  tag: string; // e.g. "PA FAN-01"
  name: string;
  category: EquipmentCategory;
  plant: string;
  unit: string; // e.g. "Unit 4"
  healthScore: number; // 0-100
  condition: ConditionState;
  status: OperationalStatus;
  maintenancePriority: MaintenancePriority;
  rpm: number;
  temperatureC: number;
  vibrationMmS: number;
  motorCurrentA: number;
  isoZone: ISO10816Zone;
  runningHours: number;
  lubricationIndex: number; // 0-100
  remainingSafeOperatingHours: number;
  installedDate: string;
  lastInspection: string;
  telemetry: AssetTelemetrySeries;
  prediction: FailurePrediction;
  recommendation: MaintenanceRecommendation;
  timeline: MaintenanceTimelineEvent[];
}

export interface FleetSummary {
  fleetHealthPct: number;
  fleetHealthTrendPct: number;
  avgPerformanceIndex: number;
  avgPerformanceIndexTrendPct: number;
  criticalAssets: number;
  criticalAssetsTrend: number;
  assetsUnderObservation: number;
  assetsUnderObservationTrend: number;
  maintenanceSavingsInr: number;
  maintenanceSavingsTrendPct: number;
  remainingSafeOperatingHoursAvg: number;
  remainingSafeOperatingHoursTrend: number;
  sparkline: {
    fleetHealth: number[];
    performanceIndex: number[];
    criticalAssets: number[];
    observation: number[];
    savings: number[];
    safeHours: number[];
  };
}

export interface PlantContext {
  plantName: string;
  location: string;
  shift: 'A Shift' | 'B Shift' | 'C Shift';
  shiftWindow: string;
  engineerName: string;
  engineerRole: string;
  lastSyncIso: string;
}
