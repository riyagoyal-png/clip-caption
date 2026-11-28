import { Badge } from '@/shared/ui/Badge';
import { Button } from '@/shared/ui/Button';
import { Skeleton } from '@/shared/ui/Skeleton';

import type { WorkspaceProfile } from '@/features/workspace-shell/api/workspaceApi';

interface QuotaCardProps {
  profile?: WorkspaceProfile;
  isLoading: boolean;
  onUpgradeClick: () => void;
}

export function QuotaCard({ profile, isLoading, onUpgradeClick }: QuotaCardProps) {
  if (isLoading) {
    return (
      <div className="rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-[0.875rem]">
        <Skeleton className="h-[1.75rem] w-full" />
        <Skeleton className="mt-[0.75rem] h-[2rem] w-full" />
      </div>
    );
  }

  const userName = profile?.userName ?? 'Rishav';
  const initials = profile?.initials ?? 'RI';
  const planLabel = profile?.planLabel ?? 'FREE';
  const minutesLeft = profile?.minutesLeft ?? 2;

  return (
    <div className="rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-[0.875rem]">
      <div className="flex items-center gap-[0.5rem]">
        <div
          className="flex h-[1.75rem] w-[1.75rem] shrink-0 items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-surface-elevated)] text-2xs font-semibold text-[var(--color-text-secondary)]"
          aria-hidden="true"
        >
          {initials}
        </div>
        <span className="truncate text-sm font-medium text-[var(--color-text-primary)]">
          {userName}
        </span>
        <Badge variant="teal" className="px-[0.4375rem] py-[0.0625rem] uppercase tracking-wide">
          {planLabel}
        </Badge>
      </div>

      <div className="mt-[0.875rem] flex items-end justify-between gap-[0.5rem]">
        <div>
          <p className="text-2xs text-[var(--color-text-muted)]">Minutes left</p>
          <p className="mt-[0.125rem] flex items-baseline gap-[0.25rem] leading-none">
            <span className="text-xl font-bold text-[var(--color-text-primary)]">
              {minutesLeft}
            </span>
            <span className="text-xs text-[var(--color-text-secondary)]">min</span>
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={onUpgradeClick}
          className="h-[1.75rem] rounded-[var(--radius-full)] px-[0.75rem] text-2xs"
        >
          Upgrade
        </Button>
      </div>
    </div>
  );
}
