import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-brand-50 text-brand-700',
        success: 'border-transparent bg-success-50 text-success-600',
        warning: 'border-transparent bg-amber-50 text-amber-600',
        critical: 'border-transparent bg-critical-50 text-critical-600',
        neutral: 'border-border bg-surface-100 text-ink-muted',
        outline: 'border-border bg-transparent text-ink-muted',
        navy: 'border-transparent bg-navy-900 text-white',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
