import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { KpiGrid } from '@/components/kpi/KpiGrid';
import { FleetTable } from '@/components/fleet/FleetTable';
import { TrendChart } from '@/components/shared/TrendChart';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertCenter } from '@/components/dashboard/AlertCenter';
import { useFleet, useFleetHealthTrend, useAlerts } from '@/hooks/useAssets';

export function DashboardPage() {
  const { data: assets, isLoading } = useFleet();
  const { data: trend } = useFleetHealthTrend();
  const { data: alerts } = useAlerts();

  const sortedByPriority = assets
    ? [...assets].sort((a, b) => a.healthScore - b.healthScore)
    : [];

  return (
    <>
      <PageHeader
        title="Fleet Dashboard"
        description="Real-time health overview of critical rotating equipment across the plant fleet."
      />

      <div className="flex flex-col gap-5">
        <KpiGrid />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.15 }}
            className="xl:col-span-2"
          >
            <Card>
              <CardHeader>
                <CardTitle>Fleet Health Trend</CardTitle>
                <CardDescription>30-day rolling average across all monitored assets</CardDescription>
              </CardHeader>
              <CardContent>
                {trend && <TrendChart data={trend} color="#0052CC" unit=" pts" domain={[60, 100]} />}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.2 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle>Priority Watchlist</CardTitle>
                <CardDescription>Lowest health score assets right now</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 pt-1">
                {(isLoading ? Array.from({ length: 4 }) : sortedByPriority.slice(0, 4)).map(
                  (asset: any, i) => (
                    <Link
                      key={asset?.id ?? i}
                      to={asset ? `/assets/${asset.id}` : '#'}
                      className="flex items-center justify-between rounded-[8px] border border-border px-3 py-2.5 transition-colors hover:bg-surface-100"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-ink truncate">{asset?.tag ?? '\u2014'}</p>
                        <p className="text-[11px] text-ink-soft truncate">{asset?.category}</p>
                      </div>
                      <span
                        className="font-tabular text-sm font-semibold shrink-0 ml-3"
                        style={{
                          color:
                            asset && asset.healthScore < 60
                              ? '#DC2626'
                              : asset && asset.healthScore < 85
                                ? '#F59E0B'
                                : '#16A34A',
                        }}
                      >
                        {asset?.healthScore ?? '--'}
                      </span>
                    </Link>
                  )
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.25 }}>
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <div>
                <CardTitle>Fleet Overview</CardTitle>
                <CardDescription>Condition and telemetry snapshot across the plant fleet</CardDescription>
              </div>
              <Button asChild variant="secondary" size="sm">
                <Link to="/fleet">
                  View full fleet <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="px-0 pb-0">
              {assets && <FleetTable assets={assets} limit={6} />}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.3 }}>
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <div>
                <CardTitle>Alert Center</CardTitle>
                <CardDescription>Latest condition alerts across the fleet</CardDescription>
              </div>
              <Button asChild variant="secondary" size="sm">
                <Link to="/maintenance">
                  View maintenance queue <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <AlertCenter alerts={alerts ?? []} limit={6} />
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </>
  );
}
