import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface StatTileProps {
  label: string;
  value: ReactNode;
  accent?: string;
}

export function StatTile({ label, value, accent }: StatTileProps) {
  return (
    <div className="rounded-[10px] border border-border bg-white px-4 py-3">
      <p className="text-[10.5px] font-medium uppercase tracking-wide text-ink-soft">{label}</p>
      <p
        className={cn('mt-1 font-tabular text-lg font-semibold text-ink')}
        style={accent ? { color: accent } : undefined}
      >
        {value}
      </p>
    </div>
  );
}
