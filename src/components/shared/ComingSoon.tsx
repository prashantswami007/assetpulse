import type { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface ComingSoonProps {
  icon: LucideIcon;
  title: string;
  note: string;
}

export function ComingSoon({ icon: Icon, title, note }: ComingSoonProps) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center justify-center gap-3 py-20 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-brand-50">
          <Icon className="h-6 w-6 text-brand-500" />
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">{title}</p>
          <p className="mt-1 text-sm text-ink-soft max-w-md">{note}</p>
        </div>
      </CardContent>
    </Card>
  );
}
