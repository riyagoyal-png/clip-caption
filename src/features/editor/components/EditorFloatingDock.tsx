import { cn } from '@/shared/lib/cn';

import type { CaptionPanelTab } from '@/features/editor/model/captionStyles';
import type { VideoSettingsTab } from '@/features/editor/model/videoSettings';
import type { ReactNode } from 'react';

interface EditorFloatingDockProps {
  activeTab: CaptionPanelTab;
  activeVideoTab: VideoSettingsTab;
  isCaptionsOptionsOpen: boolean;
  isVideoOptionsOpen: boolean;
  isAudioOpen: boolean;
  onCaptionsClick: () => void;
  onSelectCaptionsTab: (tab: CaptionPanelTab) => void;
  onVideoClick: () => void;
  onSelectVideoTab: (tab: VideoSettingsTab) => void;
  onAudioClick: () => void;
}

function ChevronDownIcon() {
  return (
    <svg
      viewBox="0 0 12 12"
      className="h-[0.75rem] w-[0.75rem] shrink-0 text-[var(--color-text-muted)]"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 4.5L6 7.5L9 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function renderCaptionOptionIcon(id: CaptionPanelTab): ReactNode {
  switch (id) {
    case 'styles':
      return (
        <svg viewBox="0 0 14 14" className="h-[0.75rem] w-[0.75rem]" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.25" />
          <rect x="8" y="2" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.25" />
          <rect x="2" y="8" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.25" />
          <rect x="8" y="8" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'fonts':
      return (
        <svg viewBox="0 0 14 14" className="h-[0.75rem] w-[0.75rem]" fill="none" aria-hidden="true">
          <path
            d="M2.5 3.5H8.5M5.5 3.5V10.75M8.25 6.5H12M10.125 6.5V10.75"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'adjust':
      return (
        <svg viewBox="0 0 14 14" className="h-[0.75rem] w-[0.75rem]" fill="none" aria-hidden="true">
          <path
            d="M2.25 4.75H11.75M2.25 9.25H11.75"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle
            cx="5"
            cy="4.75"
            r="1.25"
            fill="var(--color-surface)"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle
            cx="9"
            cy="9.25"
            r="1.25"
            fill="var(--color-surface)"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      );
  }
}

function renderVideoOptionIcon(id: VideoSettingsTab): ReactNode {
  switch (id) {
    case 'hook':
      return (
        <svg viewBox="0 0 14 14" className="h-[0.75rem] w-[0.75rem]" fill="none" aria-hidden="true">
          <path d="M7.75 1.75L3.25 7.75H7L6.25 12.25L10.75 6.25H7L7.75 1.75Z" fill="currentColor" />
        </svg>
      );
    case 'effects':
      return (
        <svg viewBox="0 0 14 14" className="h-[0.75rem] w-[0.75rem]" fill="none" aria-hidden="true">
          <path
            d="M7 1.75L8.15 4.9L11.25 6L8.15 7.1L7 10.25L5.85 7.1L2.75 6L5.85 4.9L7 1.75Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'b-roll':
      return (
        <svg viewBox="0 0 14 14" className="h-[0.75rem] w-[0.75rem]" fill="none" aria-hidden="true">
          <rect
            x="2"
            y="2.75"
            width="10"
            height="8.5"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path d="M4.5 2.75V11.25M9.5 2.75V11.25" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      );
    case 'color':
      return (
        <svg viewBox="0 0 14 14" className="h-[0.75rem] w-[0.75rem]" fill="none" aria-hidden="true">
          <path
            d="M2.25 4.5H11.75M2.25 9.5H11.75"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <circle
            cx="8.75"
            cy="4.5"
            r="1.25"
            fill="var(--color-surface)"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle
            cx="5.25"
            cy="9.5"
            r="1.25"
            fill="var(--color-surface)"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      );
  }
}

export function EditorFloatingDock({
  activeTab,
  activeVideoTab,
  isCaptionsOptionsOpen,
  isVideoOptionsOpen,
  isAudioOpen,
  onCaptionsClick,
  onSelectCaptionsTab,
  onVideoClick,
  onSelectVideoTab,
  onAudioClick,
}: EditorFloatingDockProps) {
  return (
    <div className="relative flex shrink-0 flex-col items-center justify-center bg-[var(--color-editor-timeline)] py-[0.5rem]">
      {/* Main Editor Dock: always visible at bottom without scrolling */}
      <div
        role="toolbar"
        aria-label="Editor tools"
        className="inline-flex items-center gap-[0.375rem] rounded-[var(--radius-xl)] border border-[var(--color-border-default)] bg-[var(--color-surface)] px-[0.75rem] py-[0.375rem] shadow-[var(--shadow-floating)]"
      >
        <div className="relative">
          {/* Vertical Styles / Fonts / Adjust popup appears above Captions when clicked */}
          {isCaptionsOptionsOpen ? (
            <div
              role="group"
              aria-label="Caption quick options"
              className="absolute bottom-full left-1/2 z-30 mb-[0.5rem] flex w-[7.25rem] -translate-x-1/2 flex-col gap-[0.25rem] rounded-[var(--radius-xl)] border border-[var(--color-border-default)] bg-[var(--color-surface)] p-[0.375rem] shadow-[var(--shadow-floating)]"
            >
              {(
                [
                  { id: 'styles', label: 'Styles' },
                  { id: 'fonts', label: 'Fonts' },
                  { id: 'adjust', label: 'Adjust' },
                ] as const
              ).map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      onSelectCaptionsTab(tab.id);
                    }}
                    className={cn(
                      'flex w-full cursor-pointer items-center gap-[0.5625rem] rounded-[var(--radius-md)] px-[0.4375rem] py-[0.3125rem] text-left text-xs font-medium transition-colors',
                      isActive
                        ? 'bg-[var(--color-primary-muted)]/55 text-[var(--color-text-primary)]'
                        : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-[1.5rem] w-[1.5rem] shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-surface-elevated)] text-[var(--color-primary)]"
                    >
                      {renderCaptionOptionIcon(tab.id)}
                    </span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          ) : null}

          <button
            type="button"
            aria-expanded={isCaptionsOptionsOpen}
            onClick={onCaptionsClick}
            className={cn(
              'flex cursor-pointer flex-col items-center justify-center gap-[0.25rem] rounded-[var(--radius-md)] px-[0.75rem] py-[0.25rem] text-xs font-medium transition-colors',
              isCaptionsOptionsOpen
                ? 'bg-[var(--color-surface-elevated)] text-[var(--color-primary)]'
                : 'text-[var(--color-text-primary)] hover:bg-[var(--color-surface-elevated)]',
            )}
          >
            <svg viewBox="0 0 18 18" className="h-[1rem] w-[1rem]" fill="none" aria-hidden="true">
              <rect
                x="2.75"
                y="3.75"
                width="12.5"
                height="9.5"
                rx="2.25"
                stroke="currentColor"
                strokeWidth="1.35"
              />
              <path
                d="M5.75 7.25H12.25M5.75 9.75H9.75"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
              />
            </svg>
            <span className="inline-flex items-center gap-[0.25rem] leading-none">
              <span>Captions</span>
              <ChevronDownIcon />
            </span>
          </button>
        </div>

        <div className="relative">
          {isVideoOptionsOpen ? (
            <div
              role="group"
              aria-label="Video quick options"
              className="absolute bottom-full left-1/2 z-30 mb-[0.5rem] flex w-[7.25rem] -translate-x-1/2 flex-col gap-[0.25rem] rounded-[var(--radius-xl)] border border-[var(--color-border-default)] bg-[var(--color-surface)] p-[0.375rem] shadow-[var(--shadow-floating)]"
            >
              {(
                [
                  { id: 'hook', label: 'Hook' },
                  { id: 'effects', label: 'Effects' },
                  { id: 'b-roll', label: 'B-roll' },
                  { id: 'color', label: 'Color' },
                ] as const satisfies ReadonlyArray<{
                  id: VideoSettingsTab;
                  label: string;
                }>
              ).map((option) => {
                const isSelected = activeVideoTab === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => {
                      onSelectVideoTab(option.id);
                    }}
                    className={cn(
                      'flex w-full cursor-pointer items-center gap-[0.5625rem] rounded-[var(--radius-md)] px-[0.4375rem] py-[0.3125rem] text-left text-xs font-medium transition-colors',
                      isSelected
                        ? 'bg-[var(--color-primary-muted)]/55 text-[var(--color-text-primary)]'
                        : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-[1.5rem] w-[1.5rem] shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-surface-elevated)] text-[var(--color-primary)]"
                    >
                      {renderVideoOptionIcon(option.id)}
                    </span>
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          ) : null}

          <button
            type="button"
            aria-expanded={isVideoOptionsOpen}
            onClick={onVideoClick}
            className={cn(
              'flex cursor-pointer flex-col items-center justify-center gap-[0.25rem] rounded-[var(--radius-md)] px-[0.75rem] py-[0.25rem] text-xs font-medium transition-colors',
              isVideoOptionsOpen
                ? 'bg-[var(--color-surface-elevated)] text-[var(--color-primary)]'
                : 'text-[var(--color-text-primary)] hover:bg-[var(--color-surface-elevated)]',
            )}
          >
            <svg viewBox="0 0 18 18" className="h-[1rem] w-[1rem]" fill="none" aria-hidden="true">
              <rect
                x="3"
                y="3.75"
                width="12"
                height="10.5"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.35"
              />
              <path d="M6.25 3.75V14.25M11.75 3.75V14.25" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <span className="inline-flex items-center gap-[0.25rem] leading-none">
              <span>Video</span>
              <ChevronDownIcon />
            </span>
          </button>
        </div>

        <button
          type="button"
          aria-expanded={isAudioOpen}
          onClick={onAudioClick}
          className={cn(
            'flex cursor-pointer flex-col items-center justify-center gap-[0.25rem] rounded-[var(--radius-md)] px-[0.75rem] py-[0.25rem] text-xs font-medium transition-colors',
            isAudioOpen
              ? 'bg-[var(--color-surface-elevated)] text-[var(--color-primary)]'
              : 'text-[var(--color-text-primary)] hover:bg-[var(--color-surface-elevated)]',
          )}
        >
          <svg viewBox="0 0 18 18" className="h-[1rem] w-[1rem]" fill="none" aria-hidden="true">
            <path
              d="M7 13.25V5.25L14 4V11.75"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="5.5" cy="13.25" r="1.5" stroke="currentColor" strokeWidth="1.35" />
            <circle cx="12.5" cy="11.75" r="1.5" stroke="currentColor" strokeWidth="1.35" />
          </svg>
          <span className="leading-none">Audio</span>
        </button>
      </div>
    </div>
  );
}
