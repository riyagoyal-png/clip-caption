import toast from 'react-hot-toast';

import { BrandLogo } from '@/features/workspace-shell/components/BrandLogo';
import { QuotaCard } from '@/features/workspace-shell/components/QuotaCard';
import { cn } from '@/shared/lib/cn';

import type { WorkspaceProfile } from '@/features/workspace-shell/api/workspaceApi';
import type { ReactNode } from 'react';

interface NavItem {
  id: 'home' | 'projects' | 'billing' | 'settings';
  label: string;
  icon: ReactNode;
  isActive?: boolean;
}

const PRIMARY_NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    isActive: true,
    icon: (
      <svg
        viewBox="0 0 20 20"
        className="h-[1.0625rem] w-[1.0625rem]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3.5 8.5L10 3.25L16.5 8.5V16.25C16.5 16.66 16.16 17 15.75 17H12.25V12.25H7.75V17H4.25C3.84 17 3.5 16.66 3.5 16.25V8.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'projects',
    label: 'Projects',
    icon: (
      <svg
        viewBox="0 0 20 20"
        className="h-[1.0625rem] w-[1.0625rem]"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="4.25"
          width="14"
          height="11.5"
          rx="2.25"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M8.75 7.75L12.75 10L8.75 12.25V7.75Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const SECONDARY_NAV_ITEMS: NavItem[] = [
  {
    id: 'billing',
    label: 'Billing & Credits',
    icon: (
      <svg
        viewBox="0 0 20 20"
        className="h-[1.0625rem] w-[1.0625rem]"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2.75"
          y="4.75"
          width="14.5"
          height="10.5"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M2.75 8.5H17.25" stroke="currentColor" strokeWidth="1.5" />
        <path d="M5.75 12H8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: (
      <svg
        viewBox="0 0 20 20"
        className="h-[1.0625rem] w-[1.0625rem]"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M10 3.25V4.75M10 15.25V16.75M16.75 10H15.25M4.75 10H3.25M14.77 5.23L13.71 6.29M6.29 13.71L5.23 14.77M14.77 14.77L13.71 13.71M6.29 6.29L5.23 5.23"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

interface SidebarProps {
  profile?: WorkspaceProfile;
  isLoadingProfile: boolean;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  onUpgradeClick: () => void;
  onNavigateProjects?: () => void;
}

export function Sidebar({
  profile,
  isLoadingProfile,
  isMobileOpen,
  onCloseMobile,
  onUpgradeClick,
  onNavigateProjects,
}: SidebarProps) {
  const handleNavClick = (item: NavItem) => {
    onCloseMobile();
    if (item.id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (item.id === 'projects' && onNavigateProjects) {
      onNavigateProjects();
      toast('Showing Recent Projects on Home (dedicated Projects view coming next)');
      return;
    }
    toast(`${item.label} screen will be added when its design is provided.`);
  };

  const renderNavItem = (item: NavItem) => (
    <li key={item.id}>
      <button
        type="button"
        onClick={() => {
          handleNavClick(item);
        }}
        aria-current={item.isActive ? 'page' : undefined}
        className={cn(
          'flex w-full cursor-pointer items-center gap-[0.6875rem] rounded-[var(--radius-lg)] px-[0.875rem] py-[0.625rem] text-left text-sm transition-colors',
          item.isActive
            ? 'bg-[var(--color-primary)] font-semibold text-[var(--color-text-inverse)]'
            : 'font-medium text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]',
        )}
      >
        {item.icon}
        <span>{item.label}</span>
      </button>
    </li>
  );

  const sidebarBody = (
    <div className="flex h-full flex-col bg-[var(--color-shell)]">
      <div className="flex h-[var(--spacing-topbar)] items-center justify-between border-b border-[var(--color-border-subtle)] px-[1.125rem]">
        <BrandLogo />
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="inline-flex h-[1.75rem] w-[1.75rem] cursor-pointer items-center justify-center rounded-[var(--radius-md)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] lg:hidden"
        >
          <svg viewBox="0 0 16 16" className="h-[1rem] w-[1rem]" aria-hidden="true">
            <path
              d="M4 4l8 8m0-8l-8 8"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <nav aria-label="Main navigation" className="flex-1 overflow-y-auto px-[0.75rem] pt-[1rem]">
        <ul className="space-y-[0.25rem]">{PRIMARY_NAV_ITEMS.map(renderNavItem)}</ul>

        <div className="my-[1rem] border-t border-[var(--color-border-subtle)]" />

        <ul className="space-y-[0.25rem]">{SECONDARY_NAV_ITEMS.map(renderNavItem)}</ul>
      </nav>

      <div className="p-[0.75rem]">
        <QuotaCard
          profile={profile}
          isLoading={isLoadingProfile}
          onUpgradeClick={() => {
            onCloseMobile();
            onUpgradeClick();
          }}
        />
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-[var(--spacing-sidebar)] shrink-0 border-r border-[var(--color-border-subtle)] lg:sticky lg:top-0 lg:block lg:h-screen">
        {sidebarBody}
      </aside>

      {isMobileOpen ? (
        <div className="fixed inset-0 z-[var(--z-drawer)] flex lg:hidden">
          <button
            type="button"
            aria-label="Dismiss navigation overlay"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-[var(--color-overlay-scrim)] backdrop-blur-xs"
          />
          <aside className="relative z-10 h-full w-[var(--spacing-sidebar)] max-w-[85vw] border-r border-[var(--color-border-subtle)] shadow-[var(--shadow-floating)]">
            {sidebarBody}
          </aside>
        </div>
      ) : null}
    </>
  );
}
