import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { MaintenanceTimelineEvent } from '@/types/equipment';

interface Props {
  events: MaintenanceTimelineEvent[];
}

export function MaintenanceTimeline({ events }: Props) {
  return (
    <div className="flex flex-col">
      {events.map((event, i) => {
        const isLast = i === events.length - 1;
        return (
          <motion.div
            key={event.stage}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: i * 0.07 }}
            className="relative flex gap-3 pb-6 last:pb-0"
          >
            {!isLast && (
              <span
                className={cn(
                  'absolute left-[11px] top-6 w-px',
                  event.isComplete ? 'bg-brand-500' : 'bg-border'
                )}
                style={{ height: 'calc(100% - 0.5rem)' }}
              />
            )}
            <span
              className={cn(
                'relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 text-[10px] font-bold',
                event.isCurrent
                  ? 'border-brand-500 bg-brand-500 text-white'
                  : event.isComplete
                    ? 'border-brand-500 bg-white text-brand-500'
                    : 'border-border bg-white text-ink-soft'
              )}
            >
              {event.isComplete ? <Check className="h-3.5 w-3.5" /> : i + 1}
            </span>
            <div className="min-w-0 pt-0.5">
              <p
                className={cn(
                  'text-sm font-medium',
                  event.isCurrent ? 'text-ink' : event.isComplete ? 'text-ink-muted' : 'text-ink-soft'
                )}
              >
                {event.stage}
                {event.isCurrent && (
                  <span className="ml-2 rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-700">
                    Current
                  </span>
                )}
              </p>
              <p className="text-[11px] text-ink-soft mt-0.5">
                {new Date(event.timestamp).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
