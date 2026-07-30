import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useFleet } from '@/hooks/useAssets';
import { conditionBadgeVariant, healthColor } from '@/lib/status';

export function AssetsPage() {
  const { data: assets, isLoading } = useFleet();

  return (
    <>
      <PageHeader title="Assets" description="Browse and drill into every registered rotating asset." />
      {isLoading || !assets ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 animate-pulse">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-[132px] rounded-[12px] border border-border bg-white" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {assets.map((asset, i) => (
            <motion.div
              key={asset.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
            >
              <Link to={`/assets/${asset.id}`}>
                <Card className="h-full transition-shadow hover:shadow-md">
                  <CardContent className="pt-5 pb-4 px-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-semibold text-ink">{asset.tag}</p>
                        <p className="text-[11.5px] text-ink-soft">{asset.category}</p>
                      </div>
                      <Badge variant={conditionBadgeVariant[asset.condition]}>{asset.condition}</Badge>
                    </div>
                    <div className="mt-4 flex items-end justify-between">
                      <div>
                        <p className="text-[10.5px] text-ink-soft">Health Score</p>
                        <p
                          className="font-tabular text-2xl font-bold"
                          style={{ color: healthColor(asset.healthScore) }}
                        >
                          {asset.healthScore}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10.5px] text-ink-soft">Safe Hrs Left</p>
                        <p className="font-tabular text-sm font-medium text-ink">
                          {asset.remainingSafeOperatingHours.toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </>
  );
}
