import { forwardRef } from 'react';

import { cn } from '@/shared/lib/cn';
import { Button } from '@/shared/ui/Button';

import type { HTMLAttributes } from 'react';

export interface ErrorPanelProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorPanel = forwardRef<HTMLDivElement, ErrorPanelProps>(
  ({ className, title = 'Unable to load content', message, onRetry, ...props }, ref) => (
    <div
      ref={ref}
      role="alert"
      className={cn(
        'flex flex-col items-start justify-between gap-[0.75rem] rounded-[var(--radius-xl)] border border-[var(--color-danger)]/40 bg-[var(--color-danger-surface)]/40 px-[1.25rem] py-[1rem] sm:flex-row sm:items-center',
        className,
      )}
      {...props}
    >
      <div>
        <p className="text-sm font-semibold text-[var(--color-text-primary)]">{title}</p>
        <p className="mt-[0.125rem] text-xs text-[var(--color-text-secondary)]">{message}</p>
      </div>
      {onRetry ? (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          Retry
        </Button>
      ) : null}
    </div>
  ),
);

ErrorPanel.displayName = 'ErrorPanel';
