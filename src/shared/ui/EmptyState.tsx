import { forwardRef } from 'react';

import { cn } from '@/shared/lib/cn';

import type { HTMLAttributes, ReactNode } from 'react';

export interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  action?: ReactNode;
}

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ className, title, description, action, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'flex flex-col items-center justify-center rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-[1.5rem] py-[2rem] text-center',
        className,
      )}
      {...props}
    >
      <p className="text-base font-semibold text-[var(--color-text-primary)]">{title}</p>
      <p className="mt-[0.25rem] max-w-[24rem] text-xs text-[var(--color-text-muted)]">
        {description}
      </p>
      {action ? <div className="mt-[1rem]">{action}</div> : null}
    </div>
  ),
);

EmptyState.displayName = 'EmptyState';
