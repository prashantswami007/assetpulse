import { FileText, FileSpreadsheet, FileDown, Download } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { timeAgo } from '@/lib/utils';
import type { ReportDefinition } from '@/data/reports';

const FORMAT_ICON = {
  PDF: FileText,
  XLSX: FileSpreadsheet,
  CSV: FileDown,
} as const;

const CATEGORY_VARIANT = {
  'Fleet Health': 'default',
  'Maintenance Savings': 'success',
  Compliance: 'warning',
} as const;

interface Props {
  report: ReportDefinition;
  onExport: () => void;
}

export function ReportCatalogCard({ report, onExport }: Props) {
  const Icon = FORMAT_ICON[report.format];

  return (
    <Card>
      <CardContent className="pt-5 pb-4 px-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-brand-50">
              <Icon className="h-[18px] w-[18px] text-brand-500" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink truncate">{report.name}</p>
              <p className="text-[11.5px] text-ink-soft mt-0.5 leading-snug">{report.description}</p>
            </div>
          </div>
          <Badge variant={CATEGORY_VARIANT[report.category]} className="shrink-0">
            {report.frequency}
          </Badge>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-[11px] text-ink-soft">
            Last generated {timeAgo(new Date(report.lastGeneratedIso))} &middot; {report.recipients} recipients
          </div>
          <Button size="sm" variant="secondary" onClick={onExport}>
            <Download className="h-3.5 w-3.5" /> {report.format}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
