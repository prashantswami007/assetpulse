export type ReportFormat = 'PDF' | 'XLSX' | 'CSV';
export type ReportFrequency = 'Weekly' | 'Monthly' | 'Quarterly' | 'On-Demand';
export type ReportCategory = 'Fleet Health' | 'Maintenance Savings' | 'Compliance';

export interface ReportDefinition {
  id: string;
  name: string;
  description: string;
  category: ReportCategory;
  frequency: ReportFrequency;
  format: ReportFormat;
  lastGeneratedIso: string;
  recipients: number;
}

const now = Date.now();
const DAY = 24 * 3600 * 1000;

export const reportCatalog: ReportDefinition[] = [
  {
    id: 'fleet-health-weekly',
    name: 'Fleet Health Summary',
    description: 'Health score, condition and maintenance priority for every monitored asset.',
    category: 'Fleet Health',
    frequency: 'Weekly',
    format: 'PDF',
    lastGeneratedIso: new Date(now - 2 * DAY).toISOString(),
    recipients: 6,
  },
  {
    id: 'maintenance-savings-monthly',
    name: 'Maintenance Savings Report',
    description: 'Estimated cost avoidance from predictive maintenance interventions.',
    category: 'Maintenance Savings',
    frequency: 'Monthly',
    format: 'XLSX',
    lastGeneratedIso: new Date(now - 9 * DAY).toISOString(),
    recipients: 4,
  },
  {
    id: 'iso-compliance-quarterly',
    name: 'ISO 10816 Compliance Report',
    description: 'Vibration zone classification and compliance status across the fleet.',
    category: 'Compliance',
    frequency: 'Quarterly',
    format: 'PDF',
    lastGeneratedIso: new Date(now - 26 * DAY).toISOString(),
    recipients: 3,
  },
  {
    id: 'critical-assets-ondemand',
    name: 'Critical Assets Bulletin',
    description: 'On-demand snapshot of all assets currently in Critical condition.',
    category: 'Fleet Health',
    frequency: 'On-Demand',
    format: 'CSV',
    lastGeneratedIso: new Date(now - 5 * 3600 * 1000).toISOString(),
    recipients: 8,
  },
];
