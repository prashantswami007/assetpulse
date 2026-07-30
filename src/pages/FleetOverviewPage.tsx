import { Layers, Search } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { FleetTable } from '@/components/fleet/FleetTable';
import { Card, CardContent } from '@/components/ui/card';
import { useFleet } from '@/hooks/useAssets';

export function FleetOverviewPage() {
  const { data: assets, isLoading } = useFleet();

  return (
    <>
      <PageHeader
        title="Fleet Overview"
        description="Condition, telemetry and maintenance priority for every monitored asset."
      />
      <Card>
        <CardContent className="px-0 pt-5 pb-0">
          <div className="flex items-center gap-2 px-5 pb-4">
            <div className="flex items-center gap-2 rounded-[8px] border border-border bg-surface px-3 py-1.5 text-sm text-ink-soft">
              <Search className="h-3.5 w-3.5" />
              <span>{assets?.length ?? 0} assets across the fleet</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-ink-soft ml-auto">
              <Layers className="h-3.5 w-3.5" /> 5 equipment categories
            </div>
          </div>
          {isLoading || !assets ? (
            <div className="flex flex-col gap-2 px-5 pb-5 animate-pulse">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-11 rounded-[8px] bg-surface-100" />
              ))}
            </div>
          ) : (
            <FleetTable assets={assets} />
          )}
        </CardContent>
      </Card>
    </>
  );
}
