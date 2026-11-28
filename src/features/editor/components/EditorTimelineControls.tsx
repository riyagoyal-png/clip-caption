import { formatEditorTimecode } from '@/features/editor/model/editorTypes';
import { cn } from '@/shared/lib/cn';

interface EditorTimelineControlsProps {
  currentSec: number;
  totalSec: number;
  isPlaying: boolean;
  isMuted: boolean;
  isMultiSelect: boolean;
  hasSelection: boolean;
  canUndo: boolean;
  canRedo: boolean;
  zoomLevel: number;
  isTimelineCollapsed: boolean;
  onTogglePlay: () => void;
  onRestart: () => void;
  onToggleMute: () => void;
  onToggleMultiSelect: () => void;
  onSplitAtPlayhead: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onDeleteSelected: () => void;
  onZoomChange: (zoom: number) => void;
  onFitZoom: () => void;
  onToggleCollapse: () => void;
}

export function EditorTimelineControls({
  currentSec,
  totalSec,
  isPlaying,
  isMuted,
  isMultiSelect,
  hasSelection,
  canUndo,
  canRedo,
  zoomLevel,
  isTimelineCollapsed,
  onTogglePlay,
  onRestart,
  onToggleMute,
  onToggleMultiSelect,
  onSplitAtPlayhead,
  onUndo,
  onRedo,
  onDeleteSelected,
  onZoomChange,
  onFitZoom,
  onToggleCollapse,
}: EditorTimelineControlsProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-[0.5rem] border-y border-[var(--color-editor-track-border)] bg-[var(--color-editor-bar)] px-[0.875rem] py-[0.4375rem] sm:px-[1.25rem]">
      {/* Left Playback Cluster */}
      <div className="flex items-center gap-[0.375rem]">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          className="inline-flex h-[1.75rem] w-[1.75rem] cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-text-primary)] hover:bg-[var(--color-surface-elevated)]"
        >
          {isPlaying ? (
            <svg viewBox="0 0 16 16" className="h-[0.875rem] w-[0.875rem]" aria-hidden="true">
              <rect x="4" y="3.5" width="2.5" height="9" rx="0.5" fill="currentColor" />
              <rect x="9.5" y="3.5" width="2.5" height="9" rx="0.5" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" className="h-[0.875rem] w-[0.875rem]" aria-hidden="true">
              <path d="M4.5 3.25L12.5 8L4.5 12.75V3.25Z" fill="currentColor" />
            </svg>
          )}
        </button>

        <button
          type="button"
          onClick={onRestart}
          aria-label="Restart playback"
          className="inline-flex h-[1.75rem] w-[1.75rem] cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-[0.875rem] w-[0.875rem]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4.25 5.25A5 5 0 1 1 3.5 9.75"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M4 2.75V5.5H6.75"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
          className="inline-flex h-[1.75rem] w-[1.75rem] cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-[0.875rem] w-[0.875rem]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3.25 6.5H5.75L9 3.75V12.25L5.75 9.5H3.25V6.5Z"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
            {isMuted ? (
              <path
                d="M11.25 6.25L13.75 9.75M13.75 6.25L11.25 9.75"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M11.25 6.25C12 7 12 9 11.25 9.75"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>

        <span className="ml-[0.25rem] font-mono text-2xs text-[var(--color-text-secondary)] tabular-nums">
          {formatEditorTimecode(currentSec)}/{formatEditorTimecode(totalSec)}
        </span>
      </div>

      {/* Center Editing Tools Cluster */}
      <div className="flex flex-wrap items-center gap-[0.375rem]">
        <button
          type="button"
          onClick={onSplitAtPlayhead}
          aria-label="Split clip at playhead"
          className="inline-flex h-[1.75rem] w-[1.75rem] cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-[0.875rem] w-[0.875rem]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 2.5V13.5M4.5 5H3.25C2.84 5 2.5 5.34 2.5 5.75V10.25C2.5 10.66 2.84 11 3.25 11H4.5M11.5 5H12.75C13.16 5 13.5 5.34 13.5 5.75V10.25C13.5 10.66 13.16 11 12.75 11H11.5"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <button
          type="button"
          onClick={onToggleMultiSelect}
          aria-pressed={isMultiSelect}
          className={cn(
            'inline-flex h-[1.75rem] cursor-pointer items-center gap-[0.375rem] rounded-[var(--radius-md)] border px-[0.625rem] text-2xs font-medium transition-colors',
            isMultiSelect
              ? 'border-[var(--color-primary)] bg-[var(--color-primary-muted)] text-[var(--color-primary)]'
              : 'border-[var(--color-border-subtle)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              'inline-block h-[0.6875rem] w-[0.6875rem] rounded-[0.1875rem] border',
              isMultiSelect
                ? 'border-[var(--color-primary)] bg-[var(--color-primary)]'
                : 'border-[var(--color-text-muted)]',
            )}
          />
          <span>Select multiple</span>
        </button>

        <button
          type="button"
          disabled={!canUndo}
          onClick={onUndo}
          aria-label="Undo timeline edit"
          className="inline-flex h-[1.75rem] w-[1.75rem] cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-[0.875rem] w-[0.875rem]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M5.5 4.25L2.75 7L5.5 9.75M3 7H9.5C11.43 7 13 8.57 13 10.5"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          type="button"
          disabled={!canRedo}
          onClick={onRedo}
          aria-label="Redo timeline edit"
          className="inline-flex h-[1.75rem] w-[1.75rem] cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-[0.875rem] w-[0.875rem]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M10.5 4.25L13.25 7L10.5 9.75M13 7H6.5C4.57 7 3 8.57 3 10.5"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          type="button"
          disabled={!hasSelection}
          onClick={onDeleteSelected}
          aria-label="Delete selected caption"
          className="inline-flex h-[1.75rem] w-[1.75rem] cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-danger)] hover:bg-[var(--color-danger-surface)]/40 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <svg
            viewBox="0 0 16 16"
            className="h-[0.875rem] w-[0.875rem]"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3.25 4.5H12.75M6 4.5V3.25H10V4.5M5 4.5L5.5 12.75H10.5L11 4.5"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Right Zoom & Collapse Cluster */}
      <div className="flex items-center gap-[0.375rem]">
        <div className="hidden items-center gap-[0.5rem] md:flex">
          <button
            type="button"
            aria-label="Zoom out timeline"
            onClick={() => {
              onZoomChange(Math.max(0.75, Number((zoomLevel - 0.25).toFixed(2))));
            }}
            className="inline-flex h-[1.5rem] w-[1.5rem] cursor-pointer items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
          >
            <svg
              viewBox="0 0 16 16"
              className="h-[0.8125rem] w-[0.8125rem]"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="7" cy="7" r="4.25" stroke="currentColor" strokeWidth="1.35" />
              <path
                d="M5.25 7H8.75M10.2 10.2L13 13"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <input
            type="range"
            min={0.75}
            max={2}
            step={0.25}
            value={zoomLevel}
            onChange={(event) => {
              onZoomChange(Number(event.target.value));
            }}
            aria-label="Timeline zoom"
            className="h-[0.25rem] w-[4.5rem] cursor-pointer accent-[var(--color-primary)]"
          />

          <button
            type="button"
            aria-label="Zoom in timeline"
            onClick={() => {
              onZoomChange(Math.min(2, Number((zoomLevel + 0.25).toFixed(2))));
            }}
            className="inline-flex h-[1.5rem] w-[1.5rem] cursor-pointer items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
          >
            <svg
              viewBox="0 0 16 16"
              className="h-[0.8125rem] w-[0.8125rem]"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="7" cy="7" r="4.25" stroke="currentColor" strokeWidth="1.35" />
              <path
                d="M5.25 7H8.75M7 5.25V8.75M10.2 10.2L13 13"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={onFitZoom}
            className="cursor-pointer rounded-[var(--radius-sm)] px-[0.375rem] py-[0.125rem] text-2xs font-medium text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)]"
          >
            Fit
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={isTimelineCollapsed ? 'Expand timeline' : 'Collapse timeline'}
          className="inline-flex h-[1.5rem] w-[1.5rem] cursor-pointer items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
        >
          <svg
            viewBox="0 0 14 14"
            className={cn(
              'h-[0.875rem] w-[0.875rem] transition-transform',
              isTimelineCollapsed ? 'rotate-180' : undefined,
            )}
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3.5 5.25L7 8.75L10.5 5.25"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
