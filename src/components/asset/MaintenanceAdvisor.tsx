import { Wrench } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { priorityBadgeVariant } from '@/lib/status';
import type { MaintenanceRecommendation } from '@/types/equipment';

interface Props {
  recommendation: MaintenanceRecommendation;
}

export function MaintenanceAdvisor({ recommendation }: Props) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-brand-50">
          <Wrench className="h-[18px] w-[18px] text-brand-500" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink leading-snug">{recommendation.summary}</p>
        </div>
      </div>

      <ul className="flex flex-col gap-2 pl-12">
        {recommendation.actions.map((action) => (
          <li key={action} className="flex items-start gap-2 text-sm text-ink-muted">
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ink-soft" />
            {action}
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between pl-12">
        <span className="text-[11px] font-medium text-ink-soft">Priority</span>
        <Badge variant={priorityBadgeVariant[recommendation.priority]}>{recommendation.priority}</Badge>
      </div>
    </div>
  );
}
