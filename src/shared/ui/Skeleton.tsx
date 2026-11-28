import { forwardRef } from 'react';

import { cn } from '@/shared/lib/cn';

import type { HTMLAttributes } from 'react';

export const Skeleton = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        'animate-pulse rounded-[var(--radius-lg)] bg-[var(--color-surface-elevated)]',
        className,
      )}
      {...props}
    />
  ),
);

Skeleton.displayName = 'Skeleton';
