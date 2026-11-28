import { useRef } from 'react';
import toast from 'react-hot-toast';

import { useKeyboardShortcut } from '@/shared/hooks/useKeyboardShortcut';
import { Button } from '@/shared/ui/Button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/ui/DropdownMenu';

import type { WorkspaceProfile } from '@/features/workspace-shell/api/workspaceApi';

interface TopHeaderProps {
  profile?: WorkspaceProfile;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenMobileNav: () => void;
  onUpgradeClick: () => void;
}

export function TopHeader({
  profile,
  searchQuery,
  onSearchChange,
  onOpenMobileNav,
  onUpgradeClick,
}: TopHeaderProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);

  useKeyboardShortcut({
    key: 'k',
    metaOrCtrl: true,
    onTrigger: () => {
      searchInputRef.current?.focus();
    },
  });

  const minutesLeft = profile?.minutesLeft ?? 2;
  const userName = profile?.userName ?? 'Rishav';
  const initials = profile?.initials ?? 'RI';

  return (
    <header className="sticky top-0 z-[var(--z-sticky)] flex min-h-[var(--spacing-topbar)] flex-wrap items-center justify-between gap-x-[0.5rem] gap-y-[0.5rem] border-b border-[var(--color-border-subtle)] bg-[var(--color-shell)] px-[0.875rem] py-[0.5rem] sm:h-[var(--spacing-topbar)] sm:flex-nowrap sm:gap-[0.75rem] sm:py-0 md:px-[1.5rem]">
      <div className="flex items-center lg:hidden">
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation menu"
          className="inline-flex h-[2.125rem] w-[2.125rem] shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
        >
          <svg
            viewBox="0 0 20 20"
            className="h-[1.125rem] w-[1.125rem]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3.5 5.5H16.5M3.5 10H16.5M3.5 14.5H16.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <div className="order-3 relative flex w-full min-w-0 items-center sm:order-none sm:max-w-[34rem] sm:flex-1">
        <svg
          viewBox="0 0 20 20"
          className="pointer-events-none absolute left-[0.75rem] h-[0.9375rem] w-[0.9375rem] text-[var(--color-text-muted)]"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M13.2 13.2L16.5 16.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        <label htmlFor="workspace-search" className="sr-only">
          Search projects and templates
        </label>
        <input
          ref={searchInputRef}
          id="workspace-search"
          type="search"
          value={searchQuery}
          onChange={(event) => {
            onSearchChange(event.target.value);
          }}
          placeholder="Search projects, templates..."
          className="h-[2.25rem] w-full rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] pr-[0.75rem] pl-[2.25rem] text-xs text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-border-primary)] focus:outline-none sm:pr-[3.75rem]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[0.625rem] hidden text-2xs text-[var(--color-text-muted)] sm:inline"
        >
          Ctrl+K
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-[0.5rem] sm:gap-[0.625rem]">
        <div
          className="hidden items-center gap-[0.375rem] rounded-[var(--radius-full)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-[0.75rem] py-[0.375rem] text-xs text-[var(--color-text-secondary)] sm:inline-flex"
          aria-label={`${String(minutesLeft)} minutes left`}
        >
          <svg
            viewBox="0 0 16 16"
            className="h-[0.875rem] w-[0.875rem]"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.35" />
            <path
              d="M8 4.75V8.25L10.25 9.5"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
          </svg>
          <span>{minutesLeft} min left</span>
        </div>

        <Button
          variant="cta"
          size="md"
          onClick={onUpgradeClick}
          className="h-[2rem] rounded-[var(--radius-md)] px-[0.75rem] text-xs"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-[0.875rem] w-[0.875rem]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M9.2 1.8L3.8 8.9H8L6.8 14.2L12.2 7.1H8L9.2 1.8Z"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
          </svg>
          <span>Upgrade</span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Notifications"
              className="inline-flex h-[2rem] w-[2rem] cursor-pointer items-center justify-center rounded-[var(--radius-full)] text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]"
            >
              <svg
                viewBox="0 0 20 20"
                className="h-[1.0625rem] w-[1.0625rem]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M10 3.25C7.38 3.25 5.25 5.38 5.25 8V11.25L4 13.25H16L14.75 11.25V8C14.75 5.38 12.62 3.25 10 3.25Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M8.5 15.25C8.82 16.05 9.37 16.5 10 16.5C10.63 16.5 11.18 16.05 11.5 15.25"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onSelect={() => {
                toast('Auto captions finished for Travel Reel - Sikkim');
              }}
            >
              Travel Reel - Sikkim captions ready
            </DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => {
                toast('2 free AI editing minutes remaining');
              }}
            >
              Free plan: {minutesLeft} min left
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Account menu"
              className="inline-flex h-[2rem] cursor-pointer items-center gap-[0.375rem] rounded-[var(--radius-full)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] pr-[0.5rem] pl-[0.25rem] transition-colors hover:bg-[var(--color-surface-elevated)]"
            >
              <span className="flex h-[1.5rem] w-[1.5rem] items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-primary-muted)] text-2xs font-semibold text-[var(--color-primary)]">
                {initials}
              </span>
              <svg
                viewBox="0 0 12 12"
                className="h-[0.75rem] w-[0.75rem] text-[var(--color-text-muted)]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 4.5L6 7.5L9 4.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <div className="px-[0.625rem] py-[0.375rem]">
              <p className="text-xs font-semibold text-[var(--color-text-primary)]">{userName}</p>
              <p className="text-2xs text-[var(--color-text-muted)]">Free workspace</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={onUpgradeClick}>Upgrade Plan</DropdownMenuItem>
            <DropdownMenuItem
              onSelect={() => {
                toast('Settings screen coming next');
              }}
            >
              Workspace Settings
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
