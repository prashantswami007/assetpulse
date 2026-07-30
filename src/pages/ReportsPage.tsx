import { Printer } from 'lucide-react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ReportCatalogCard } from '@/components/reports/ReportCatalogCard';
import { useFleet, useFleetSummary, useReportCatalog } from '@/hooks/useAssets';
import { exportToCsv } from '@/lib/exportCsv';
import { conditionBadgeVariant, priorityBadgeVariant, healthColor, isoZoneDescription } from '@/lib/status';
import { PageSkeleton } from '@/components/shared/PageSkeleton';
import type { Asset } from '@/types/equipment';
import type { ReportDefinition } from '@/data/reports';

function exportFleetHealth(assets: Asset[]) {
  exportToCsv(
    'assetpulse-fleet-health-summary.csv',
    assets.map((a) => ({
      Tag: a.tag,
      Category: a.category,
      Unit: a.unit,
      HealthScore: a.healthScore,
      Condition: a.condition,
      MaintenancePriority: a.maintenancePriority,
      RemainingSafeOperatingHours: a.remainingSafeOperatingHours,
    }))
  );
}

function exportCritical(assets: Asset[]) {
  exportToCsv(
    'assetpulse-critical-assets-bulletin.csv',
    assets
      .filter((a) => a.condition === 'Critical')
      .map((a) => ({
        Tag: a.tag,
        Category: a.category,
        HealthScore: a.healthScore,
        Vibration_mm_s: a.vibrationMmS,
        Temperature_C: a.temperatureC,
        RemainingSafeOperatingHours: a.remainingSafeOperatingHours,
      }))
  );
}

function exportMaintenanceSavings(assets: Asset[]) {
  exportToCsv(
    'assetpulse-maintenance-savings.csv',
    assets.map((a) => ({
      Tag: a.tag,
      Category: a.category,
      MaintenancePriority: a.maintenancePriority,
      EstimatedSavingsINR:
        a.maintenancePriority === 'Critical'
          ? 0
          : a.maintenancePriority === 'High'
            ? 45000
            : a.maintenancePriority === 'Medium'
              ? 80000
              : 120000,
    }))
  );
}

function exportCompliance(assets: Asset[]) {
  exportToCsv(
    'assetpulse-iso10816-compliance.csv',
    assets.map((a) => ({
      Tag: a.tag,
      Category: a.category,
      Vibration_mm_s: a.vibrationMmS,
      ISO10816Zone: a.isoZone,
      Compliant: a.isoZone === 'A' || a.isoZone === 'B' ? 'Yes' : 'No',
    }))
  );
}

function handleExport(report: ReportDefinition, assets: Asset[]) {
  switch (report.id) {
    case 'fleet-health-weekly':
      return exportFleetHealth(assets);
    case 'critical-assets-ondemand':
      return exportCritical(assets);
    case 'maintenance-savings-monthly':
      return exportMaintenanceSavings(assets);
    case 'iso-compliance-quarterly':
      return exportCompliance(assets);
    default:
      return exportFleetHealth(assets);
  }
}

export function ReportsPage() {
  const { data: assets, isLoading: assetsLoading } = useFleet();
  const { data: summary } = useFleetSummary();
  const { data: reports, isLoading: reportsLoading } = useReportCatalog();

  if (assetsLoading || reportsLoading || !assets || !reports) return <PageSkeleton />;

  return (
    <>
      <PageHeader title="Reports" description="Scheduled and on-demand reliability reporting." />

      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {reports.map((report) => (
            <ReportCatalogCard key={report.id} report={report} onExport={() => handleExport(report, assets)} />
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <Card className="print-area">
            <CardHeader className="flex-row items-center justify-between">
              <div>
                <CardTitle>Fleet Health Summary — Preview</CardTitle>
                <CardDescription>
                  {summary && `Fleet health ${summary.fleetHealthPct}% \u00b7 ${summary.criticalAssets} critical \u00b7 ${summary.assetsUnderObservation} under observation`}
                </CardDescription>
              </div>
              <Button size="sm" variant="secondary" className="no-print" onClick={() => window.print()}>
                <Printer className="h-3.5 w-3.5" /> Print / Save as PDF
              </Button>
            </CardHeader>
            <CardContent className="px-0 pb-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">Asset</th>
                      <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">Health</th>
                      <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">Condition</th>
                      <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">Priority</th>
                      <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">Safe Hrs Left</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assets.map((a) => (
                      <tr key={a.id} className="border-b border-border last:border-0">
                        <td className="px-5 py-2.5 text-sm font-medium text-ink">{a.tag}</td>
                        <td
                          className="px-4 py-2.5 font-tabular text-sm font-semibold"
                          style={{ color: healthColor(a.healthScore) }}
                        >
                          {a.healthScore}
                        </td>
                        <td className="px-4 py-2.5">
                          <Badge variant={conditionBadgeVariant[a.condition]}>{a.condition}</Badge>
                        </td>
                        <td className="px-4 py-2.5">
                          <Badge variant={priorityBadgeVariant[a.maintenancePriority]}>{a.maintenancePriority}</Badge>
                        </td>
                        <td className="px-4 py-2.5 font-tabular text-sm text-ink-muted">
                          {a.remainingSafeOperatingHours.toLocaleString('en-IN')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.05 }}>
          <Card>
            <CardHeader>
              <CardTitle>ISO 10816 Compliance — Preview</CardTitle>
              <CardDescription>Vibration zone classification across the fleet</CardDescription>
            </CardHeader>
            <CardContent className="px-0 pb-0">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">Asset</th>
                      <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">Vibration</th>
                      <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">ISO Zone</th>
                      <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">Compliant</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assets.map((a) => {
                      const compliant = a.isoZone === 'A' || a.isoZone === 'B';
                      return (
                        <tr key={a.id} className="border-b border-border last:border-0">
                          <td className="px-5 py-2.5 text-sm font-medium text-ink">{a.tag}</td>
                          <td className="px-4 py-2.5 font-tabular text-sm text-ink-muted">{a.vibrationMmS} mm/s</td>
                          <td className="px-4 py-2.5 text-sm text-ink-muted" title={isoZoneDescription[a.isoZone]}>
                            Zone {a.isoZone}
                          </td>
                          <td className="px-4 py-2.5">
                            <Badge variant={compliant ? 'success' : 'critical'}>{compliant ? 'Compliant' : 'Review'}</Badge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </>
  );
}
