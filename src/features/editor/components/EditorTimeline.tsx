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
        <div className="sticky left-0 z-20 w-[6.5rem] shrink-0 border-r border-[var(--color-editor-track-border)] bg-[var(--color-editor-bar)] sm:w-[7.5rem]">
          <div className="h-[1.5rem] border-b border-[var(--color-editor-track-border)]" />

          <div className="flex h-[2.5rem] items-center gap-[0.5rem] border-b border-[var(--color-editor-track-border)] px-[0.75rem] text-2xs font-medium text-[var(--color-text-secondary)]">
            <span aria-hidden="true">🎞</span>
            <span>Video</span>
          </div>

          <div className="flex h-[2.375rem] items-center justify-between gap-[0.375rem] border-b border-[var(--color-editor-track-border)] px-[0.75rem] text-2xs font-medium text-[var(--color-text-secondary)]">
            <span className="flex items-center gap-[0.4375rem]">
              <span aria-hidden="true">💬</span>
              <span>Captions</span>
            </span>
            <button
              type="button"
              onClick={onToggleCaptionsVisible}
              aria-label={isCaptionsVisible ? 'Hide captions' : 'Show captions'}
              className="cursor-pointer text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
            >
              {isCaptionsVisible ? '👁' : '🚫'}
            </button>
          </div>

          {!isWordSelectionMode ? (
            <>
              <div className="flex h-[1.5rem] items-center gap-[0.5rem] border-b border-[var(--color-editor-track-border)] px-[0.75rem] text-2xs text-[var(--color-text-muted)]">
                <span aria-hidden="true">∿</span>
                <span>SFX</span>
              </div>

              <div className="flex h-[1.5rem] items-center gap-[0.5rem] border-b border-[var(--color-editor-track-border)] px-[0.75rem] text-2xs text-[var(--color-text-muted)]">
                <span aria-hidden="true">♪</span>
                <span>Music</span>
              </div>

              <div className="flex h-[1.5rem] items-center gap-[0.5rem] border-b border-[var(--color-editor-track-border)] px-[0.75rem] text-2xs text-[var(--color-text-muted)]">
                <span aria-hidden="true">✦</span>
                <span>Effects</span>
              </div>

              <div className="flex h-[1.5rem] items-center gap-[0.5rem] px-[0.75rem] text-2xs text-[var(--color-text-muted)]">
                <span aria-hidden="true">🎬</span>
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
