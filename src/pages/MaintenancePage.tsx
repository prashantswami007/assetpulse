import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MaintenanceAdvisor } from '@/components/asset/MaintenanceAdvisor';
import { MaintenanceTimeline } from '@/components/asset/MaintenanceTimeline';
import { useFleet } from '@/hooks/useAssets';
import { conditionBadgeVariant, priorityBadgeVariant, healthColor } from '@/lib/status';

const PRIORITY_ORDER = { Critical: 0, High: 1, Medium: 2, Low: 3 } as const;

export function MaintenancePage() {
  const { data: assets, isLoading } = useFleet();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const queue = assets
    ? [...assets].sort((a, b) => PRIORITY_ORDER[a.maintenancePriority] - PRIORITY_ORDER[b.maintenancePriority])
    : [];

  const selected = queue.find((a) => a.id === selectedId) ?? queue[0];

  return (
    <>
      <PageHeader
        title="Maintenance"
        description="Recommended interventions, priority queue and maintenance timelines."
      />

      {isLoading || !assets ? (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 animate-pulse">
          <div className="lg:col-span-2 h-[420px] rounded-[12px] border border-border bg-white" />
          <div className="lg:col-span-3 h-[420px] rounded-[12px] border border-border bg-white" />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Priority Queue</CardTitle>
              <CardDescription>Sorted by maintenance urgency</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-1.5">
              {queue.map((asset, i) => (
                <motion.button
                  key={asset.id}
                  onClick={() => setSelectedId(asset.id)}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: i * 0.03 }}
                  className={`flex items-center justify-between rounded-[8px] border px-3 py-2.5 text-left transition-colors ${
                    selected?.id === asset.id
                      ? 'border-brand-500 bg-brand-50'
                      : 'border-border hover:bg-surface-100'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink">{asset.tag}</p>
                    <p className="text-[11px] text-ink-soft">{asset.category}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-tabular text-sm font-semibold" style={{ color: healthColor(asset.healthScore) }}>
                      {asset.healthScore}
                    </span>
                    <Badge variant={priorityBadgeVariant[asset.maintenancePriority]}>{asset.maintenancePriority}</Badge>
                  </div>
                </motion.button>
              ))}
            </CardContent>
          </Card>

          {selected && (
            <div className="lg:col-span-3 flex flex-col gap-5">
              <Card>
                <CardHeader className="flex-row items-center justify-between">
                  <div>
                    <CardTitle>{selected.tag} &middot; Maintenance Recommendation</CardTitle>
                    <div className="flex items-center gap-2 mt-1 text-xs text-ink-soft">
                      <Badge variant={conditionBadgeVariant[selected.condition]}>{selected.condition}</Badge>
                      <span>{selected.category} &middot; {selected.unit}</span>
                    </div>
                  </div>
                  <Button asChild variant="secondary" size="sm">
                    <Link to={`/assets/${selected.id}`}>
                      View asset <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </CardHeader>
                <CardContent>
                  <MaintenanceAdvisor recommendation={selected.recommendation} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Maintenance Timeline</CardTitle>
                  <CardDescription>Degradation progression to date</CardDescription>
                </CardHeader>
                <CardContent>
                  <MaintenanceTimeline events={selected.timeline} />
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      )}
    </>
  );
}
