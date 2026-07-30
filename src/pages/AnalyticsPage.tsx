import { motion } from 'framer-motion';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { TrendChart } from '@/components/shared/TrendChart';
import { CategoryComparisonChart } from '@/components/analytics/CategoryComparisonChart';
import { HealthDistributionChart } from '@/components/analytics/HealthDistributionChart';
import { DegradationContributors } from '@/components/asset/DegradationContributors';
import { useAnalytics } from '@/hooks/useAssets';
import { PageSkeleton } from '@/components/shared/PageSkeleton';

const METRIC_TABS: { key: 'health' | 'vibration' | 'temperature' | 'motorCurrent' | 'rpm'; label: string; color: string; unit: string; domain?: [number, number] }[] = [
  { key: 'health', label: 'Health', color: '#0052CC', unit: ' pts', domain: [60, 100] },
  { key: 'vibration', label: 'Vibration', color: '#F59E0B', unit: ' mm/s' },
  { key: 'temperature', label: 'Temperature', color: '#DC2626', unit: '°C' },
  { key: 'motorCurrent', label: 'Motor Current', color: '#0A192F', unit: ' A' },
  { key: 'rpm', label: 'RPM', color: '#16A34A', unit: ' rpm' },
];

export function AnalyticsPage() {
  const { data, isLoading } = useAnalytics();

  if (isLoading || !data) return <PageSkeleton />;

  return (
    <>
      <PageHeader title="Analytics" description="Fleet-wide degradation trends and comparative telemetry." />

      <div className="flex flex-col gap-5">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <Card>
            <CardHeader>
              <CardTitle>Fleet-Wide Telemetry Trend</CardTitle>
              <CardDescription>30-day rolling average across all monitored assets</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="health">
                <TabsList>
                  {METRIC_TABS.map((m) => (
                    <TabsTrigger key={m.key} value={m.key}>{m.label}</TabsTrigger>
                  ))}
                </TabsList>
                {METRIC_TABS.map((m) => (
                  <TabsContent key={m.key} value={m.key}>
                    <TrendChart data={data.fleetTrends[m.key]} color={m.color} unit={m.unit} height={260} domain={m.domain} />
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.05 }}>
            <Card>
              <CardHeader>
                <CardTitle>Equipment Category Comparison</CardTitle>
                <CardDescription>Average health score by category</CardDescription>
              </CardHeader>
              <CardContent>
                <CategoryComparisonChart data={data.categoryStats} />
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }}>
            <Card>
              <CardHeader>
                <CardTitle>Fleet Health Distribution</CardTitle>
                <CardDescription>Asset count by performance index band</CardDescription>
              </CardHeader>
              <CardContent>
                <HealthDistributionChart data={data.healthDistribution} />
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.15 }}>
            <Card>
              <CardHeader>
                <CardTitle>Fleet Degradation Contributors</CardTitle>
                <CardDescription>Average relative influence across the fleet's predictive model</CardDescription>
              </CardHeader>
              <CardContent>
                <DegradationContributors contributors={data.fleetDegradationContributors} />
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.2 }}>
            <Card>
              <CardHeader>
                <CardTitle>Category Snapshot</CardTitle>
                <CardDescription>Assets, avg vibration &amp; temperature per category</CardDescription>
              </CardHeader>
              <CardContent className="px-0 pb-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">Category</th>
                        <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">Assets</th>
                        <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">Avg Vibration</th>
                        <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">Avg Temp</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.categoryStats.map((c) => (
                        <tr key={c.category} className="border-b border-border last:border-0">
                          <td className="px-5 py-2.5 text-sm font-medium text-ink">{c.category}</td>
                          <td className="px-4 py-2.5 font-tabular text-sm text-ink-muted">{c.assetCount}</td>
                          <td className="px-4 py-2.5 font-tabular text-sm text-ink-muted">{c.avgVibration} mm/s</td>
                          <td className="px-4 py-2.5 font-tabular text-sm text-ink-muted">{c.avgTemperature}°C</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </>
  );
}
