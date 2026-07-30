import { HeartPulse, Gauge, AlertTriangle, Eye, PiggyBank, Timer } from 'lucide-react';
import { KpiCard } from './KpiCard';
import { useFleetSummary } from '@/hooks/useAssets';
import { Card, CardContent } from '@/components/ui/card';

function KpiSkeleton() {
  return (
    <Card className="h-[168px] animate-pulse">
      <CardContent className="pt-5 pb-4 px-5">
        <div className="h-3 w-24 rounded bg-surface-100" />
        <div className="mt-2 h-6 w-16 rounded bg-surface-100" />
        <div className="mt-6 h-8 w-full rounded bg-surface-100" />
      </CardContent>
    </Card>
  );
}

export function KpiGrid() {
  const { data, isLoading } = useFleetSummary();

  if (isLoading || !data) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <KpiSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      <KpiCard
        index={0}
        title="Fleet Health"
        icon={HeartPulse}
        value={data.fleetHealthPct}
        decimals={1}
        suffix="%"
        trendPct={data.fleetHealthTrendPct}
        positiveTrendIsGood
        sparklineData={data.sparkline.fleetHealth}
        sparklineColor="#16A34A"
        iconBg="#eafaf0"
        iconColor="#16A34A"
      />
      <KpiCard
        index={1}
        title="Avg Performance Index"
        icon={Gauge}
        value={data.avgPerformanceIndex}
        decimals={1}
        trendPct={data.avgPerformanceIndexTrendPct}
        positiveTrendIsGood
        sparklineData={data.sparkline.performanceIndex}
        sparklineColor="#0052CC"
        iconBg="#eaf1ff"
        iconColor="#0052CC"
      />
      <KpiCard
        index={2}
        title="Critical Assets"
        icon={AlertTriangle}
        value={data.criticalAssets}
        trendPct={data.criticalAssetsTrend}
        positiveTrendIsGood={false}
        sparklineData={data.sparkline.criticalAssets}
        sparklineColor="#DC2626"
        iconBg="#fdedec"
        iconColor="#DC2626"
      />
      <KpiCard
        index={3}
        title="Under Observation"
        icon={Eye}
        value={data.assetsUnderObservation}
        trendPct={data.assetsUnderObservationTrend}
        positiveTrendIsGood={false}
        sparklineData={data.sparkline.observation}
        sparklineColor="#F59E0B"
        iconBg="#fef6e6"
        iconColor="#c97f08"
      />
      <KpiCard
        index={4}
        title="Maintenance Savings"
        icon={PiggyBank}
        value={data.maintenanceSavingsInr / 100000}
        decimals={1}
        prefix="₹"
        suffix="L"
        trendPct={data.maintenanceSavingsTrendPct}
        positiveTrendIsGood
        sparklineData={data.sparkline.savings}
        sparklineColor="#16A34A"
        iconBg="#eafaf0"
        iconColor="#16A34A"
      />
      <KpiCard
        index={5}
        title="Avg Safe Operating Hrs"
        icon={Timer}
        value={data.remainingSafeOperatingHoursAvg}
        suffix=" hrs"
        trendPct={data.remainingSafeOperatingHoursTrend}
        positiveTrendIsGood
        sparklineData={data.sparkline.safeHours}
        sparklineColor="#0052CC"
        iconBg="#eaf1ff"
        iconColor="#0052CC"
      />
    </div>
  );
}
