import toast from 'react-hot-toast';

import { cn } from '@/shared/lib/cn';
import { formatDuration } from '@/shared/lib/formatters';
import { ArrowRightIcon } from '@/shared/ui/ArrowIcons';
import { Badge } from '@/shared/ui/Badge';
import { EmptyState } from '@/shared/ui/EmptyState';
import { ErrorPanel } from '@/shared/ui/ErrorPanel';
import { Skeleton } from '@/shared/ui/Skeleton';

import type { PreviewModalItem, RecentProject } from '@/features/home/model/homeTypes';

interface RecentProjectsSectionProps {
  projects: RecentProject[];
  isLoading: boolean;
  isError: boolean;
  errorMessage?: string;
  onRetry: () => void;
  onProjectSelect: (item: PreviewModalItem) => void;
  activeProjectId: string | null;
  onActiveChange: (id: string) => void;
}

const THUMBNAIL_ASSET: Record<RecentProject['visualTheme'], string> = {
  'sikkim-buddha': '/assets/project-sikkim.svg',
  'gold-centre-valley': '/assets/project-gold-centre.svg',
  'uploaded-clip': '/assets/hero-creator.jpg',
};

export function RecentProjectsSection({
  projects,
  isLoading,
  isError,
  errorMessage,
  onRetry,
  onProjectSelect,
  activeProjectId,
  onActiveChange,
}: RecentProjectsSectionProps) {
  return (
    <section id="recent-projects" aria-labelledby="recent-projects-heading">
      <div className="flex flex-col gap-[0.625rem] sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-[0.625rem]">
          <span
            aria-hidden="true"
            className="mt-[0.125rem] inline-flex h-[1.375rem] w-[1.375rem] shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary)] text-[var(--color-text-inverse)]"
          >
            <svg viewBox="0 0 16 16" className="h-[0.875rem] w-[0.875rem]" fill="none">
              <path d="M5.5 4.25L12 8L5.5 11.75V4.25Z" fill="currentColor" />
            </svg>
          </span>

          <div>
            <h2
              id="recent-projects-heading"
              className="text-md font-semibold text-[var(--color-text-primary)]"
            >
              Recent Projects
            </h2>
            <p className="mt-[0.125rem] text-xs text-[var(--color-text-muted)]">
              Explore your recent works and continue where you left off.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            toast('Projects library screen will be added when its design is provided.');
          }}
          className="inline-flex shrink-0 cursor-pointer items-center gap-[0.3125rem] text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
        >
          <span>View All Projects</span>
          <ArrowRightIcon className="h-[0.8125rem] w-[0.8125rem]" />
        </button>
      </div>

      <div className="mt-[1rem]">
        {isLoading ? (
          <div className="flex flex-wrap gap-[1rem]">
            <Skeleton className="h-[15rem] w-[9.5rem] rounded-[var(--radius-xl)]" />
            <Skeleton className="h-[15rem] w-[9.5rem] rounded-[var(--radius-xl)]" />
          </div>
        ) : isError ? (
          <ErrorPanel
            title="Could not load recent projects"
            message={errorMessage ?? 'Unable to fetch projects.'}
            onRetry={onRetry}
          />
        ) : projects.length === 0 ? (
          <EmptyState
            title="No matching projects"
            description="Try a different search term or upload a new video above."
          />
        ) : (
          <div className="grid grid-cols-2 gap-[1rem] sm:flex sm:flex-wrap">
            {projects.map((project) => {
              const isSelected = activeProjectId
                ? activeProjectId === project.id
                : project.isActive;
              const thumbnailSrc = THUMBNAIL_ASSET[project.visualTheme];

              return (
                <div key={project.id} className="w-full sm:w-[9.5rem]">
                  <button
                    type="button"
                    onClick={() => {
                      onActiveChange(project.id);
                      onProjectSelect({
                        title: project.title,
                        subtitle: `Duration ${formatDuration(project.durationSeconds)}${project.updatedAgoLabel ? ` · Updated ${project.updatedAgoLabel}` : ''}`,
                        previewImageUrl: thumbnailSrc,
                        assetNote: project.assetNote,
                      });
                    }}
                    className={cn(
                      'group relative aspect-[9/14] w-full cursor-pointer overflow-hidden rounded-[var(--radius-xl)] border-[1.5px] bg-[var(--color-surface)] text-left transition-transform hover:scale-[1.015]',
                      isSelected
                        ? 'border-[var(--color-border-primary)]'
                        : 'border-[var(--color-border-subtle)]',
                    )}
                  >
                    <img
                      src={thumbnailSrc}
                      alt={project.title}
                      width={180}
                      height={280}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[var(--color-overlay-scrim)]/25"
                    />

                    <span className="absolute top-[0.5rem] right-[0.5rem] z-10">
                      <Badge variant="overlay">{formatDuration(project.durationSeconds)}</Badge>
                    </span>

                    <div className="relative z-10 flex h-full w-full items-center justify-center">
                      <span className="flex h-[2.5rem] w-[2.5rem] items-center justify-center rounded-[var(--radius-full)] border border-[var(--color-text-on-accent)]/35 bg-[var(--color-overlay-pill)] text-[var(--color-text-on-accent)] transition-transform group-hover:scale-110">
                        <svg
                          viewBox="0 0 16 16"
                          className="ml-[0.125rem] h-[0.9375rem] w-[0.9375rem]"
                          aria-hidden="true"
                        >
                          <path d="M4.5 3.25L12.5 8L4.5 12.75V3.25Z" fill="currentColor" />
                        </svg>
                      </span>
                    </div>
                  </button>

                  <p className="mt-[0.5rem] truncate text-xs font-semibold text-[var(--color-text-primary)]">
                    {project.title}
                  </p>
                  {project.updatedAgoLabel ? (
                    <p className="mt-[0.0625rem] text-2xs text-[var(--color-text-muted)]">
                      {project.updatedAgoLabel}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
