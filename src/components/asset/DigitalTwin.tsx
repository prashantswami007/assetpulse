import { motion } from 'framer-motion';
import { Gauge, Thermometer, Zap, HeartPulse, Waves, ShieldCheck } from 'lucide-react';
import type { Asset } from '@/types/equipment';
import { healthColor } from '@/lib/status';

interface DigitalTwinProps {
  asset: Asset;
}

function bearingCondition(vibration: number): { label: string; color: string } {
  if (vibration <= 3.5) return { label: 'Nominal', color: '#16A34A' };
  if (vibration <= 6) return { label: 'Degrading', color: '#F59E0B' };
  return { label: 'Critical', color: '#DC2626' };
}

function TelemetryTag({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <div className="flex items-center gap-2.5 rounded-[8px] border border-white/10 bg-white/[0.04] px-3 py-2 backdrop-blur-sm">
      <Icon className="h-4 w-4 shrink-0" style={{ color: color ?? '#93a5c4' }} />
      <div className="min-w-0 leading-tight">
        <p className="text-[9.5px] uppercase tracking-wide text-slate-400">{label}</p>
        <p className="font-tabular text-[13px] font-semibold text-white truncate">{value}</p>
      </div>
    </div>
  );
}

export function DigitalTwin({ asset }: DigitalTwinProps) {
  const spinDuration = Math.max(0.5, 2600 / asset.rpm);
  const bearing = bearingCondition(asset.vibrationMmS);
  const health = healthColor(asset.healthScore);

  return (
    <div className="relative overflow-hidden rounded-[12px] bg-navy-950 bg-grid-navy px-5 py-6">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-300">Digital Twin &middot; {asset.tag}</p>
        <span className="flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 text-[10.5px] font-medium text-slate-300">
          <span className="h-1.5 w-1.5 rounded-full bg-success-400 animate-pulse" />
          Live telemetry
        </span>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* Rotating fan illustration */}
        <div className="relative flex h-[190px] w-[190px] shrink-0 items-center justify-center">
          <svg viewBox="0 0 200 200" className="h-full w-full">
            {/* Outer casing */}
            <circle cx="100" cy="100" r="92" fill="none" stroke="#1c3660" strokeWidth="2" />
            <circle cx="100" cy="100" r="80" fill="#0E2038" stroke="#2a4676" strokeWidth="1.5" />
            {/* Mounting bolts */}
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i / 8) * Math.PI * 2;
              const x = 100 + Math.cos(angle) * 86;
              const y = 100 + Math.sin(angle) * 86;
              return <circle key={i} cx={x} cy={y} r="2.4" fill="#3d5a86" />;
            })}
          </svg>

          {/* Rotating blade assembly */}
          <motion.svg
            viewBox="0 0 200 200"
            className="absolute inset-0 h-full w-full"
            animate={{ rotate: 360 }}
            transition={{ duration: spinDuration, ease: 'linear', repeat: Infinity }}
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <ellipse
                key={i}
                cx="100"
                cy="55"
                rx="12"
                ry="34"
                fill="#3d78e8"
                opacity={0.85}
                transform={`rotate(${i * 60} 100 100)`}
              />
            ))}
            <circle cx="100" cy="100" r="16" fill="#7ea6f7" />
            <circle cx="100" cy="100" r="16" fill="none" stroke="#0052CC" strokeWidth="2" />
          </motion.svg>

          {/* Health ring */}
          <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full -rotate-90">
            <circle
              cx="100"
              cy="100"
              r="96"
              fill="none"
              stroke={health}
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={`${(asset.healthScore / 100) * 2 * Math.PI * 96} ${2 * Math.PI * 96}`}
              opacity={0.9}
            />
          </svg>
        </div>

        {/* Telemetry grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 w-full">
          <TelemetryTag icon={Gauge} label="RPM" value={`${asset.rpm}`} />
          <TelemetryTag icon={Thermometer} label="Temperature" value={`${asset.temperatureC}°C`} color="#f59e0b" />
          <TelemetryTag icon={Zap} label="Motor Current" value={`${asset.motorCurrentA} A`} />
          <TelemetryTag icon={HeartPulse} label="Health" value={`${asset.healthScore}`} color={health} />
          <TelemetryTag icon={ShieldCheck} label="Bearing Condition" value={bearing.label} color={bearing.color} />
          <TelemetryTag icon={Waves} label="Vibration" value={`${asset.vibrationMmS} mm/s`} />
        </div>
      </div>
    </div>
  );
}
