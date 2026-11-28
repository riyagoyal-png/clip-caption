import { BrandLogo } from '@/features/workspace-shell';
import { ArrowLeftIcon } from '@/shared/ui/ArrowIcons';
import { Button } from '@/shared/ui/Button';

interface EditorTopBarProps {
  videoTitle: string;
  canUndo: boolean;
  canRedo: boolean;
  onBackHome: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onExport: () => void;
}

export function EditorTopBar({
  videoTitle,
  canUndo,
  canRedo,
  onBackHome,
  onUndo,
  onRedo,
  onExport,
}: EditorTopBarProps) {
  return (
    <header className="flex h-[3.25rem] shrink-0 items-center justify-between gap-[0.5rem] border-b border-[var(--color-border-subtle)] bg-[var(--color-editor-bar)] px-[0.75rem] sm:gap-[0.75rem] sm:px-[1.25rem]">
      <div className="flex min-w-0 flex-1 items-center gap-[0.5rem] sm:gap-[0.75rem]">
        <Button
          variant="secondary"
          size="sm"
          onClick={onBackHome}
          className="h-[2rem] gap-[0.375rem] rounded-[var(--radius-md)] px-[0.75rem] text-xs"
        >
          <ArrowLeftIcon className="h-[0.8125rem] w-[0.8125rem]" />
          <span>Home</span>
        </Button>

        <BrandLogo className="hidden sm:inline-flex" />

        <span
          aria-hidden="true"
          className="hidden h-[1.25rem] w-px bg-[var(--color-border-subtle)] md:block"
        />

        <p
          title={videoTitle}
          className="truncate text-xs font-medium text-[var(--color-text-secondary)]"
        >
          {videoTitle}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-[0.5rem]">
        <div className="inline-flex h-[2rem] items-center rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-[0.125rem]">
          <button
            type="button"
            disabled={!canUndo}
            onClick={onUndo}
            aria-label="Undo"
            className="inline-flex h-[1.625rem] w-[1.75rem] cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <svg
              viewBox="0 0 16 16"
              className="h-[0.875rem] w-[0.875rem]"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5.5 4.25L2.75 7L5.5 9.75"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M3 7H9.5C11.43 7 13 8.57 13 10.5C13 11.46 12.61 12.33 11.98 12.96"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <button
            type="button"
            disabled={!canRedo}
            onClick={onRedo}
            aria-label="Redo"
            className="inline-flex h-[1.625rem] w-[1.75rem] cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <svg
              viewBox="0 0 16 16"
              className="h-[0.875rem] w-[0.875rem]"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10.5 4.25L13.25 7L10.5 9.75"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M13 7H6.5C4.57 7 3 8.57 3 10.5C3 11.46 3.39 12.33 4.02 12.96"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={onExport}
          className="h-[2rem] rounded-[var(--radius-md)] px-[0.875rem] text-xs"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-[0.875rem] w-[0.875rem]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M9.5 2.75H13.25V6.5M13 3L7.5 8.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6.75 3.5H4.25C3.42 3.5 2.75 4.17 2.75 5V11.75C2.75 12.58 3.42 13.25 4.25 13.25H11C11.83 13.25 12.5 12.58 12.5 11.75V9.25"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span>Export</span>
        </Button>
      </div>
    </header>
  );
}
