import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { TelemetryReading } from '@/types/equipment';

interface TrendChartProps {
  data: TelemetryReading[];
  color: string;
  unit?: string;
  height?: number;
  domain?: [number | 'auto', number | 'auto'];
}

function CustomTooltip({
  active,
  payload,
  label,
  unit,
}: {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
  unit?: string;
}) {
  if (!active || !payload?.length) return null;
  const date = new Date(label ?? '');
  return (
    <div className="rounded-[8px] border border-border bg-white px-3 py-2 shadow-md">
      <p className="text-[10.5px] text-ink-soft">
        {date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
      </p>
      <p className="font-tabular text-sm font-semibold text-ink">
        {payload[0].value}
        {unit}
      </p>
    </div>
  );
}

export function TrendChart({ data, color, unit = '', height = 220, domain }: TrendChartProps) {
  const gradientId = `trend-${color.replace('#', '')}`;

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.28} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="#EEF2F6" vertical={false} />
        <XAxis
          dataKey="timestamp"
          tickFormatter={(v) => new Date(v).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
          tick={{ fontSize: 10.5, fill: '#94a3b8' }}
          axisLine={{ stroke: '#E5E7EB' }}
          tickLine={false}
          minTickGap={40}
        />
        <YAxis
          tick={{ fontSize: 10.5, fill: '#94a3b8' }}
          axisLine={false}
          tickLine={false}
          width={40}
          domain={domain ?? ['auto', 'auto']}
        />
        <Tooltip content={<CustomTooltip unit={unit} />} />
        <Area
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          fill={`url(#${gradientId})`}
          isAnimationActive
          animationDuration={800}
          activeDot={{ r: 4 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
