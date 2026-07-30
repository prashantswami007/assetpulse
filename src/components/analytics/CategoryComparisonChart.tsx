import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { CategoryStat } from '@/data/analyticsData';
import { healthColor } from '@/lib/status';

interface Props {
  data: CategoryStat[];
}

export function CategoryComparisonChart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: -18 }} barSize={34}>
        <CartesianGrid stroke="#EEF2F6" vertical={false} />
        <XAxis
          dataKey="category"
          tick={{ fontSize: 11, fill: '#4B5563' }}
          axisLine={{ stroke: '#E5E7EB' }}
          tickLine={false}
          interval={0}
          angle={-12}
          textAnchor="end"
          height={50}
        />
        <YAxis tick={{ fontSize: 10.5, fill: '#94a3b8' }} axisLine={false} tickLine={false} width={32} domain={[0, 100]} />
        <Tooltip
          cursor={{ fill: 'rgba(0,82,204,0.06)' }}
          content={({ active, payload }) => {
            if (!active || !payload?.length) return null;
            const d = payload[0].payload as CategoryStat;
            return (
              <div className="rounded-[8px] border border-border bg-white px-3 py-2 shadow-md text-xs">
                <p className="font-semibold text-ink mb-1">{d.category}</p>
                <p className="text-ink-muted">Avg Health: <span className="font-tabular font-semibold text-ink">{d.avgHealth}</span></p>
                <p className="text-ink-muted">Assets: {d.assetCount} &middot; Critical: {d.criticalCount}</p>
              </div>
            );
          }}
        />
        <Bar dataKey="avgHealth" radius={[6, 6, 0, 0]} isAnimationActive animationDuration={800}>
          {data.map((d) => (
            <Cell key={d.category} fill={healthColor(d.avgHealth)} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
