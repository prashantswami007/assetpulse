import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { useAsset, useAlerts } from '@/hooks/useAssets';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { StatTile } from '@/components/asset/StatTile';
import { TrendChart } from '@/components/shared/TrendChart';
import { DigitalTwin } from '@/components/asset/DigitalTwin';
import { PerformanceGauge } from '@/components/asset/PerformanceGauge';
import { FailurePrediction } from '@/components/asset/FailurePrediction';
import { DegradationContributors } from '@/components/asset/DegradationContributors';
import { MaintenanceTimeline } from '@/components/asset/MaintenanceTimeline';
import { MaintenanceAdvisor } from '@/components/asset/MaintenanceAdvisor';
import { AlertCenter } from '@/components/dashboard/AlertCenter';
import { conditionBadgeVariant, healthColor, healthBand, isoZoneDescription, priorityBadgeVariant } from '@/lib/status';

const CHART_ROWS: { key: keyof import('@/types/equipment').AssetTelemetrySeries; label: string; color: string; unit: string }[] = [
  { key: 'health', label: 'Health Trend', color: '#0052CC', unit: ' pts' },
  { key: 'vibration', label: 'Vibration Trend', color: '#F59E0B', unit: ' mm/s' },
  { key: 'temperature', label: 'Temperature Trend', color: '#DC2626', unit: '°C' },
  { key: 'motorCurrent', label: 'Motor Current Trend', color: '#0A192F', unit: ' A' },
  { key: 'rpm', label: 'RPM Trend', color: '#16A34A', unit: ' rpm' },
  { key: 'operatingHours', label: 'Operating Hours Trend', color: '#7ea6f7', unit: ' hrs' },
];

export function AssetDetailPage() {
  const { assetId } = useParams();
  const { data: asset, isLoading } = useAsset(assetId);
  const { data: alerts } = useAlerts();

  if (isLoading || !asset) {
    return (
      <div className="flex items-center justify-center py-24 text-sm text-ink-soft">
        Loading asset telemetry...
      </div>
    );
  }

  const band = healthBand(asset.healthScore);
  const assetAlerts = (alerts ?? []).filter((a) => a.assetId === asset.id);

  return (
    <>
      <Link
        to="/fleet"
        className="mb-3 inline-flex items-center gap-1 text-xs font-medium text-ink-soft hover:text-ink"
      >
        <ChevronLeft className="h-3.5 w-3.5" /> Back to Fleet Overview
      </Link>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-[22px] font-semibold tracking-tight text-ink">{asset.tag}</h1>
            <Badge variant={conditionBadgeVariant[asset.condition]}>{asset.condition}</Badge>
            <Badge variant={priorityBadgeVariant[asset.maintenancePriority]}>
              {asset.maintenancePriority} priority
            </Badge>
          </div>
          <p className="mt-1 text-sm text-ink-soft">
            {asset.name} &middot; {asset.category} &middot; {asset.plant} ({asset.unit})
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="flex items-center gap-3 rounded-[10px] border border-border bg-white px-4 py-2.5"
        >
          <div>
            <p className="text-[10.5px] text-ink-soft">Asset Performance Index</p>
            <p className="font-tabular text-2xl font-bold" style={{ color: healthColor(asset.healthScore) }}>
              {asset.healthScore}
            </p>
          </div>
          <Badge style={{ backgroundColor: `${band.color}1a`, color: band.color }} className="border-transparent">
            {band.label}
          </Badge>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-3 mb-6">
        <StatTile label="ISO 10816 Zone" value={`Zone ${asset.isoZone}`} accent={healthColor(asset.healthScore)} />
        <StatTile label="Running Hours" value={asset.runningHours.toLocaleString('en-IN')} />
        <StatTile label="Motor Current" value={`${asset.motorCurrentA} A`} />
        <StatTile label="Bearing Temp" value={`${asset.temperatureC}°C`} />
        <StatTile label="RPM" value={asset.rpm} />
        <StatTile label="Vibration" value={`${asset.vibrationMmS} mm/s`} />
        <StatTile label="Lubrication Index" value={`${asset.lubricationIndex}%`} />
        <StatTile
          label="Safe Operating Hrs"
          value={asset.remainingSafeOperatingHours.toLocaleString('en-IN')}
          accent={asset.remainingSafeOperatingHours < 500 ? '#DC2626' : undefined}
        />
      </div>

      <Card className="mb-6">
        <CardContent className="py-3 px-5 flex items-center gap-2 text-xs text-ink-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
          {isoZoneDescription[asset.isoZone]}
        </CardContent>
      </Card>

      {/* Digital Twin */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mb-6">
        <DigitalTwin asset={asset} />
      </motion.div>

      {/* Gauge, prediction, contributors */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Asset Performance Index</CardTitle>
            <CardDescription>Composite condition score</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center pb-6">
            <PerformanceGauge score={asset.healthScore} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Failure Prediction</CardTitle>
            <CardDescription>Model-estimated risk window</CardDescription>
          </CardHeader>
          <CardContent>
            <FailurePrediction
              next7DaysRiskPct={asset.prediction.next7DaysRiskPct}
              next30DaysRiskPct={asset.prediction.next30DaysRiskPct}
              degradationClass={asset.prediction.degradationClass}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Asset Degradation Contributors</CardTitle>
            <CardDescription>Relative influence on predicted score</CardDescription>
          </CardHeader>
          <CardContent>
            <DegradationContributors contributors={asset.prediction.contributors} />
          </CardContent>
        </Card>
      </div>

      {/* Timeline + Advisor */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Maintenance Timeline</CardTitle>
            <CardDescription>Degradation progression to date</CardDescription>
          </CardHeader>
          <CardContent>
            <MaintenanceTimeline events={asset.timeline} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Maintenance Recommendation</CardTitle>
            <CardDescription>Advisor-generated next actions</CardDescription>
          </CardHeader>
          <CardContent>
            <MaintenanceAdvisor recommendation={asset.recommendation} />
          </CardContent>
        </Card>
      </div>

      {/* Trend charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
        {CHART_ROWS.map((row, i) => (
          <motion.div
            key={row.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.05 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>{row.label}</CardTitle>
                <CardDescription>Last 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <TrendChart data={asset.telemetry[row.key]} color={row.color} unit={row.unit} height={200} />
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Alert center for this asset */}
      <Card>
        <CardHeader>
          <CardTitle>Alert Center</CardTitle>
          <CardDescription>Recent alerts for {asset.tag}</CardDescription>
        </CardHeader>
        <CardContent>
          <AlertCenter alerts={assetAlerts} showAssetTag={false} />
        </CardContent>
      </Card>
    </>
  );
}
