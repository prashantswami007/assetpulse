import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  type ColumnDef,
  type SortingState,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { ArrowUpDown, ChevronRight } from 'lucide-react';
import type { Asset } from '@/types/equipment';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  conditionBadgeVariant,
  conditionDotColor,
  healthColor,
  priorityBadgeVariant,
} from '@/lib/status';

interface FleetTableProps {
  assets: Asset[];
  limit?: number;
}

export function FleetTable({ assets, limit }: FleetTableProps) {
  const navigate = useNavigate();
  const [sorting, setSorting] = useState<SortingState>([{ id: 'healthScore', desc: false }]);

  const data = useMemo(() => (limit ? assets.slice(0, limit) : assets), [assets, limit]);

  const columns = useMemo<ColumnDef<Asset>[]>(
    () => [
      {
        accessorKey: 'tag',
        header: 'Asset',
        cell: ({ row }) => (
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink">{row.original.tag}</p>
            <p className="text-[11.5px] text-ink-soft truncate">{row.original.category} &middot; {row.original.unit}</p>
          </div>
        ),
      },
      {
        accessorKey: 'healthScore',
        header: 'Health Score',
        cell: ({ getValue }) => {
          const score = getValue<number>();
          return (
            <div className="flex items-center gap-2">
              <span className="font-tabular text-sm font-semibold" style={{ color: healthColor(score) }}>
                {score}
              </span>
              <div className="h-1.5 w-16 rounded-full bg-surface-100 overflow-hidden hidden sm:block">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${score}%`, backgroundColor: healthColor(score) }}
                />
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: 'condition',
        header: 'Condition',
        cell: ({ getValue }) => {
          const condition = getValue<Asset['condition']>();
          return (
            <Badge variant={conditionBadgeVariant[condition]} className="relative">
              <span className={cn('relative flex h-1.5 w-1.5 rounded-full', conditionDotColor[condition])}>
                {condition !== 'Healthy' && (
                  <span
                    className={cn(
                      'absolute inline-flex h-full w-full animate-ping rounded-full opacity-60',
                      conditionDotColor[condition]
                    )}
                  />
                )}
              </span>
              {condition}
            </Badge>
          );
        },
      },
      {
        accessorKey: 'rpm',
        header: 'RPM',
        cell: ({ getValue }) => <span className="font-tabular text-sm text-ink">{getValue<number>()}</span>,
      },
      {
        accessorKey: 'temperatureC',
        header: 'Temperature',
        cell: ({ getValue }) => <span className="font-tabular text-sm text-ink">{getValue<number>()}°C</span>,
      },
      {
        accessorKey: 'vibrationMmS',
        header: 'Vibration',
        cell: ({ getValue }) => <span className="font-tabular text-sm text-ink">{getValue<number>()} mm/s</span>,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ getValue }) => <span className="text-sm text-ink-muted">{getValue<string>()}</span>,
      },
      {
        accessorKey: 'maintenancePriority',
        header: 'Maintenance Priority',
        cell: ({ getValue }) => {
          const priority = getValue<Asset['maintenancePriority']>();
          return <Badge variant={priorityBadgeVariant[priority]}>{priority}</Badge>;
        },
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="overflow-x-auto scrollbar-thin">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-border">
            {table.getFlatHeaders().map((header) => (
              <th
                key={header.id}
                onClick={header.column.getToggleSortingHandler()}
                className="cursor-pointer select-none whitespace-nowrap px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-ink-soft hover:text-ink"
              >
                <div className="flex items-center gap-1">
                  {flexRender(header.column.columnDef.header, header.getContext())}
                  {header.column.getIsSorted() ? (
                    <ArrowUpDown className="h-3 w-3 text-brand-500" />
                  ) : (
                    <ArrowUpDown className="h-3 w-3 opacity-0 group-hover:opacity-40" />
                  )}
                </div>
              </th>
            ))}
            <th className="w-8" />
          </tr>
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr
              key={row.id}
              onClick={() => navigate(`/assets/${row.original.id}`)}
              className="group cursor-pointer border-b border-border last:border-0 transition-colors hover:bg-surface-100/70"
            >
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="whitespace-nowrap px-4 py-3 align-middle">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
              <td className="px-2">
                <ChevronRight className="h-4 w-4 text-ink-soft opacity-0 transition-opacity group-hover:opacity-100" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
