import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';
import type { HealthBucket } from '@/data/analyticsData';

interface Props {
  data: HealthBucket[];
}

export function HealthDistributionChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ top: 16, right: 12, bottom: 0, left: -18 }} barSize={44}>
        <CartesianGrid stroke="#EEF2F6" vertical={false} />
        <XAxis dataKey="range" tick={{ fontSize: 11, fill: '#4B5563' }} axisLine={{ stroke: '#E5E7EB' }} tickLine={false} />
        <YAxis allowDecimals={false} tick={{ fontSize: 10.5, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={28} />
        <Tooltip
          cursor={{ fill: 'rgba(0,82,204,0.06)' }}
          content={({ active, payload }) => {
            if (!active || !payload?.length) return null;
            const d = payload[0].payload as HealthBucket;
            return (
              <div className="rounded-[8px] border border-border bg-white px-3 py-2 shadow-md text-xs">
                <p className="font-semibold text-ink">{d.count} assets</p>
                <p className="text-ink-soft">Score range {d.range}</p>
              </div>
            );
          }}
        />
        <Bar dataKey="count" radius={[6, 6, 0, 0]} isAnimationActive animationDuration={800}>
          {data.map((d) => (
            <Cell key={d.range} fill={d.color} />
          ))}
          <LabelList dataKey="count" position="top" style={{ fontSize: 11, fontWeight: 600, fill: '#111827' }} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
