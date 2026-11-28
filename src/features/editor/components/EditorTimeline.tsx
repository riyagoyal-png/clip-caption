import toast from 'react-hot-toast';

import {
  TIMELINE_TICKS,
  type CaptionWord,
  type VideoSegment,
} from '@/features/editor/model/editorTypes';
import { cn } from '@/shared/lib/cn';

interface EditorTimelineProps {
  segments: VideoSegment[];
  captionWords: CaptionWord[];
  selectedWordIds: string[];
  currentSec: number;
  totalSec: number;
  zoomLevel: number;
  isCaptionsVisible: boolean;
  isWordSelectionMode?: boolean;
  onToggleCaptionsVisible: () => void;
  onSelectWord: (word: CaptionWord) => void;
  onScrubPercent: (percent: number) => void;
}

export function EditorTimeline({
  segments,
  captionWords,
  selectedWordIds,
  currentSec,
  totalSec,
  zoomLevel,
  isCaptionsVisible,
  isWordSelectionMode = false,
  onToggleCaptionsVisible,
  onSelectWord,
  onScrubPercent,
}: EditorTimelineProps) {
  const playheadPercent =
    totalSec > 0 ? Math.min(100, Math.max(0, (currentSec / totalSec) * 100)) : 0;

  return (
    <div className="relative flex shrink-0 flex-col overflow-hidden bg-[var(--color-editor-timeline)]">
      <div className="flex overflow-x-auto">
        {/* Sticky Left Track Labels */}
        <div className="sticky left-0 z-20 w-[5.875rem] shrink-0 border-r border-[var(--color-editor-track-border)] bg-[var(--color-editor-bar)] sm:w-[7.5rem]">
          <div className="h-[1.5rem] border-b border-[var(--color-editor-track-border)]" />

          <div className="flex h-[2.5rem] items-center gap-[0.4375rem] border-b border-[var(--color-editor-track-border)] px-[0.625rem] text-2xs font-medium text-[var(--color-text-secondary)] sm:px-[0.75rem]">
            <svg
              viewBox="0 0 14 14"
              className="h-[0.75rem] w-[0.75rem] shrink-0"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="2"
                y="2.5"
                width="10"
                height="9"
                rx="1.5"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <path d="M4.5 2.5V11.5M9.5 2.5V11.5" stroke="currentColor" strokeWidth="1.1" />
            </svg>
            <span>Video</span>
          </div>

          <div className="flex h-[2.375rem] items-center justify-between gap-[0.25rem] border-b border-[var(--color-editor-track-border)] px-[0.625rem] text-2xs font-medium text-[var(--color-text-secondary)] sm:px-[0.75rem]">
            <span className="flex items-center gap-[0.375rem]">
              <svg
                viewBox="0 0 14 14"
                className="h-[0.75rem] w-[0.75rem] shrink-0"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="1.75"
                  y="2.75"
                  width="10.5"
                  height="8"
                  rx="1.5"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path
                  d="M4 5.75H10M4 7.75H7.5"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
              <span>Captions</span>
            </span>
            <button
              type="button"
              onClick={onToggleCaptionsVisible}
              aria-label={isCaptionsVisible ? 'Hide captions' : 'Show captions'}
              className="inline-flex h-[1.25rem] w-[1.25rem] shrink-0 cursor-pointer items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
            >
              <svg
                viewBox="0 0 14 14"
                className="h-[0.75rem] w-[0.75rem]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M1.75 7C2.9 4.85 4.8 3.75 7 3.75C9.2 3.75 11.1 4.85 12.25 7C11.1 9.15 9.2 10.25 7 10.25C4.8 10.25 2.9 9.15 1.75 7Z"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <circle cx="7" cy="7" r="1.5" stroke="currentColor" strokeWidth="1.2" />
                {!isCaptionsVisible ? (
                  <path
                    d="M2.5 11.5L11.5 2.5"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                ) : null}
              </svg>
            </button>
          </div>

          {!isWordSelectionMode ? (
            <>
              <div className="flex h-[1.5rem] items-center gap-[0.4375rem] border-b border-[var(--color-editor-track-border)] px-[0.625rem] text-2xs text-[var(--color-text-muted)] sm:px-[0.75rem]">
                <svg
                  viewBox="0 0 14 14"
                  className="h-[0.75rem] w-[0.75rem] shrink-0"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 7H4L5.5 4L7.5 10L9 5.5L10.5 7H12"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>SFX</span>
              </div>

              <div className="flex h-[1.5rem] items-center gap-[0.4375rem] border-b border-[var(--color-editor-track-border)] px-[0.625rem] text-2xs text-[var(--color-text-muted)] sm:px-[0.75rem]">
                <svg
                  viewBox="0 0 14 14"
                  className="h-[0.75rem] w-[0.75rem] shrink-0"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5.5 10.5V3.75L11 2.75V9.5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="4.25" cy="10.5" r="1.25" stroke="currentColor" strokeWidth="1.15" />
                  <circle cx="9.75" cy="9.5" r="1.25" stroke="currentColor" strokeWidth="1.15" />
                </svg>
                <span>Music</span>
              </div>

              <div className="flex h-[1.5rem] items-center gap-[0.4375rem] border-b border-[var(--color-editor-track-border)] px-[0.625rem] text-2xs text-[var(--color-text-muted)] sm:px-[0.75rem]">
                <svg
                  viewBox="0 0 14 14"
                  className="h-[0.75rem] w-[0.75rem] shrink-0"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M7 2L8 5L11 6L8 7L7 10L6 7L3 6L6 5L7 2Z"
                    stroke="currentColor"
                    strokeWidth="1.15"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Effects</span>
              </div>

              <div className="flex h-[1.5rem] items-center gap-[0.4375rem] px-[0.625rem] text-2xs text-[var(--color-text-muted)] sm:px-[0.75rem]">
                <svg
                  viewBox="0 0 14 14"
                  className="h-[0.75rem] w-[0.75rem] shrink-0"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="2"
                    y="3"
                    width="10"
                    height="8"
                    rx="1.5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path d="M5.5 5.25L8.75 7L5.5 8.75V5.25Z" fill="currentColor" />
                </svg>
                <span>B-roll</span>
              </div>
            </>
          ) : null}
        </div>

        {/* Scrollable Right Track Lanes */}
        <div
          className="relative min-w-[46rem] flex-1"
          style={{ width: `${String(Math.round(zoomLevel * 100))}%` }}
        >
          {/* Time Ruler */}
          <button
            type="button"
            aria-label="Timeline ruler scrubber"
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              const pct = ((event.clientX - rect.left) / rect.width) * 100;
              onScrubPercent(pct);
            }}
            className="flex h-[1.5rem] w-full cursor-pointer items-center justify-between border-b border-[var(--color-editor-track-border)] px-[0.75rem] text-2xs text-[var(--color-text-muted)] tabular-nums"
          >
            {TIMELINE_TICKS.map((tick) => (
              <span key={tick}>{tick}</span>
            ))}
          </button>

          {/* Vertical White Playhead Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[0.5rem] bottom-[1.5rem] z-10 w-[2px] bg-[var(--color-surface-inverse)] shadow-[0_0_8px_rgba(255,255,255,0.45)]"
            style={{ left: `${String(playheadPercent)}%` }}
          />

          {/* Video Segments Lane */}
          <div className="flex h-[2.5rem] items-center gap-[0.25rem] border-b border-[var(--color-editor-track-border)] px-[0.75rem]">
            {segments.map((segment) => (
              <div
                key={segment.id}
                style={{ flexGrow: Math.max(1, segment.endSec - segment.startSec) }}
                className="relative flex h-[2rem] items-start rounded-[var(--radius-md)] border border-[var(--color-border-default)] bg-[var(--color-editor-clip-bg)] px-[0.375rem] py-[0.25rem]"
              >
                <span className="rounded-[var(--radius-xs)] bg-[var(--color-overlay-pill)] px-[0.375rem] py-[0.0625rem] text-[0.625rem] font-medium text-[var(--color-text-secondary)]">
                  {segment.durationLabel}
                </span>
              </div>
            ))}
          </div>

          {/* Captions Word Chips Lane */}
          <div className="flex h-[2.375rem] items-center gap-[0.25rem] overflow-hidden border-b border-[var(--color-editor-track-border)] px-[0.75rem]">
            {captionWords.map((word) => {
              const isSelected = selectedWordIds.includes(word.id);
              const isUnderPlayhead = currentSec >= word.startSec && currentSec <= word.endSec;

              return (
                <button
                  key={word.id}
                  type="button"
                  onClick={() => {
                    onSelectWord(word);
                  }}
                  className={cn(
                    'relative inline-flex h-[1.625rem] shrink-0 cursor-pointer items-center rounded-[var(--radius-sm)] border px-[0.5rem] text-2xs font-medium transition-colors',
                    isWordSelectionMode && isSelected
                      ? 'border-[var(--color-primary)] bg-[var(--color-primary)] font-semibold text-[var(--color-text-inverse)]'
                      : isSelected || isUnderPlayhead
                        ? 'border-[var(--color-primary)] bg-[var(--color-primary-muted)] text-[var(--color-text-primary)]'
                        : 'border-[var(--color-border-subtle)] bg-[var(--color-editor-chip-bg)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-default)]',
                    word.isHighlighted && !isSelected && !isUnderPlayhead
                      ? 'text-[var(--color-primary)]'
                      : undefined,
                  )}
                >
                  <span>{word.text}</span>
                  {word.isHighlighted || isSelected ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-[0.25rem] -bottom-[0.1875rem] left-[0.25rem] h-[2px] rounded-full bg-[var(--color-primary)]"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          {!isWordSelectionMode ? (
            <>
              {/* SFX Lane */}
              <div className="h-[1.5rem] border-b border-[var(--color-editor-track-border)]" />

              {/* Music Lane */}
              <div className="flex h-[1.5rem] items-center border-b border-[var(--color-editor-track-border)] px-[0.75rem]">
                <button
                  type="button"
                  onClick={() => {
                    toast('Background music picker will open from Audio dock.');
                  }}
                  className="cursor-pointer text-2xs text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
                >
                  + Add audio
                </button>
              </div>

              {/* Effects Lane */}
              <div className="flex h-[1.5rem] items-center border-b border-[var(--color-editor-track-border)] px-[0.75rem]">
                <button
                  type="button"
                  onClick={() => {
                    toast('Visual effects presets ready in Video dock.');
                  }}
                  className="cursor-pointer text-2xs text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
                >
                  + Add effects
                </button>
              </div>

              {/* B-roll Lane */}
              <div className="h-[1.5rem]" />
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
