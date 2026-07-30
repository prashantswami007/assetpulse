import { useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { DigitalTwin } from '@/components/asset/DigitalTwin';
import { useFleet } from '@/hooks/useAssets';
import { conditionDotColor } from '@/lib/status';
import { cn } from '@/lib/utils';

export function DigitalTwinPage() {
  const { data: assets, isLoading } = useFleet();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = assets?.find((a) => a.id === selectedId) ?? assets?.[0];

  return (
    <>
      <PageHeader
        title="Digital Twin"
        description="Live telemetry overlaid on a rotating-equipment digital twin."
      />

      {isLoading || !assets ? (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 animate-pulse">
          <div className="lg:col-span-1 h-[420px] rounded-[12px] border border-border bg-white" />
          <div className="lg:col-span-3 h-[420px] rounded-[12px] bg-navy-950" />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
          <Card className="lg:col-span-1">
            <CardContent className="pt-5 pb-4 px-3 flex flex-col gap-1 max-h-[560px] overflow-y-auto scrollbar-thin">
              {assets.map((asset) => (
                <button
                  key={asset.id}
                  onClick={() => setSelectedId(asset.id)}
                  className={cn(
                    'flex items-center gap-2.5 rounded-[8px] px-3 py-2.5 text-left transition-colors',
                    selected?.id === asset.id ? 'bg-brand-50' : 'hover:bg-surface-100'
                  )}
                >
                  <span className={cn('h-2 w-2 shrink-0 rounded-full', conditionDotColor[asset.condition])} />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink truncate">{asset.tag}</p>
                    <p className="text-[11px] text-ink-soft truncate">{asset.category}</p>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>

          <div className="lg:col-span-3">
            {selected && <DigitalTwin asset={selected} />}
          </div>
        </div>
      )}
    </>
  );
}
