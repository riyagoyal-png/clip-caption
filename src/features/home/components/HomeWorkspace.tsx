import { useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { useSearchParams } from 'react-router';

import { useHomeOverview } from '@/features/home/api/homeApi';
import { AiToolsGrid } from '@/features/home/components/AiToolsGrid';
import { HeroBanner } from '@/features/home/components/HeroBanner';
import { MagicShowcaseSection } from '@/features/home/components/MagicShowcaseSection';
import { RecentProjectsSection } from '@/features/home/components/RecentProjectsSection';
import { VideoPreviewModal } from '@/features/home/components/VideoPreviewModal';
import { VideoUploadDropzone } from '@/features/home/components/VideoUploadDropzone';
import { filterProjectsByQuery, filterToolsByQuery } from '@/features/home/model/homeFilters';
import { AI_TOOL_ITEMS } from '@/features/home/model/homeTypes';
import { AppShell } from '@/features/workspace-shell';
import { getAppConfig } from '@/shared/config/appConfig';

import type { AiToolItem, PreviewModalItem } from '@/features/home/model/homeTypes';

export function HomeWorkspace() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') ?? '';
  const [isBannerVisible, setIsBannerVisible] = useState(getAppConfig().isPromoBannerEnabled);
  const [previewItem, setPreviewItem] = useState<PreviewModalItem | null>(null);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const uploadInputRef = useRef<HTMLInputElement>(null);

  const { data, isLoading, isError, error, refetch } = useHomeOverview();

  const handleSearchChange = (value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value.trim()) {
      next.set('q', value);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const handleToolSelect = (tool: AiToolItem) => {
    toast(`${tool.title} ready — choose or drop a video to apply it`);
    uploadInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const filteredTools = filterToolsByQuery(AI_TOOL_ITEMS, searchQuery);
  const filteredProjects = filterProjectsByQuery(data?.recentProjects ?? [], searchQuery);

  return (
    <AppShell
      searchQuery={searchQuery}
      onSearchChange={handleSearchChange}
      onNavigateProjects={() => {
        document.getElementById('recent-projects')?.scrollIntoView({ behavior: 'smooth' });
      }}
    >
      <div className="space-y-[var(--spacing-section-gap)]">
        {isBannerVisible ? (
          <HeroBanner
            onDismiss={() => {
              setIsBannerVisible(false);
              toast('Promo banner hidden for this session');
            }}
          />
        ) : null}

        <VideoUploadDropzone inputRef={uploadInputRef} />

        <MagicShowcaseSection onPreviewSelect={setPreviewItem} />

        <AiToolsGrid tools={filteredTools} onToolSelect={handleToolSelect} />

        <RecentProjectsSection
          projects={filteredProjects}
          isLoading={isLoading}
          isError={isError}
          errorMessage={error instanceof Error ? error.message : undefined}
          onRetry={() => {
            void refetch();
          }}
          onProjectSelect={setPreviewItem}
          activeProjectId={activeProjectId}
          onActiveChange={setActiveProjectId}
        />
      </div>

      <VideoPreviewModal
        item={previewItem}
        onOpenChange={(open) => {
          if (!open) {
            setPreviewItem(null);
          }
        }}
      />
    </AppShell>
  );
}
