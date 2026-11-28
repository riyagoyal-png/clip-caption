import { useState } from 'react';

import { useWorkspaceProfile } from '@/features/workspace-shell/api/workspaceApi';
import { Sidebar } from '@/features/workspace-shell/components/Sidebar';
import { TopHeader } from '@/features/workspace-shell/components/TopHeader';
import { UpgradeDialog } from '@/features/workspace-shell/components/UpgradeDialog';

import type { ReactNode } from 'react';

interface AppShellProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onNavigateProjects?: () => void;
  children: ReactNode;
}

export function AppShell({
  searchQuery,
  onSearchChange,
  onNavigateProjects,
  children,
}: AppShellProps) {
  const { data: profile, isLoading } = useWorkspaceProfile();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isUpgradeOpen, setIsUpgradeOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <Sidebar
        profile={profile}
        isLoadingProfile={isLoading}
        isMobileOpen={isMobileNavOpen}
        onCloseMobile={() => {
          setIsMobileNavOpen(false);
        }}
        onUpgradeClick={() => {
          setIsUpgradeOpen(true);
        }}
        onNavigateProjects={onNavigateProjects}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopHeader
          profile={profile}
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          onOpenMobileNav={() => {
            setIsMobileNavOpen(true);
          }}
          onUpgradeClick={() => {
            setIsUpgradeOpen(true);
          }}
        />

        <main className="flex-1 px-[1rem] py-[1.25rem] sm:px-[1.5rem] lg:px-[2rem] lg:py-[1.5rem]">
          <div className="mx-auto w-full max-w-[66rem]">{children}</div>
        </main>
      </div>

      <UpgradeDialog open={isUpgradeOpen} onOpenChange={setIsUpgradeOpen} />
    </div>
  );
}
