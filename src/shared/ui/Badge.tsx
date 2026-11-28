import { forwardRef } from 'react';

import { cn } from '@/shared/lib/cn';

import type { HTMLAttributes } from 'react';

type BadgeVariant = 'neutral' | 'teal' | 'inverse' | 'overlay';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  neutral:
    'bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)] border border-[var(--color-border-subtle)]',
  teal: 'bg-[var(--color-primary-muted)] text-[var(--color-primary)] border border-[var(--color-border-primary)]/30',
  inverse: 'bg-[var(--color-surface-inverse)] text-[var(--color-text-inverse)] font-semibold',
  overlay: 'bg-[var(--color-overlay-pill)] text-[var(--color-text-on-accent)] backdrop-blur-xs',
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'neutral', ...rest }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center gap-[0.3125rem] rounded-[var(--radius-full)] px-[0.5rem] py-[0.125rem] text-2xs leading-tight font-medium',
          BADGE_CLASSES[variant],
          className,
        )}
        {...rest}
      />
    );
  },
);

Badge.displayName = 'Badge';
