import { useRef } from 'react';

import { AiFeatureBadge } from '@/features/editor/components/AiFeatureBadge';
import { cn } from '@/shared/lib/cn';
import { Button } from '@/shared/ui/Button';

import type { AudioSettingsState } from '@/features/editor/model/videoSettings';

interface AudioSettingsSidebarProps {
  settings: AudioSettingsState;
  onSettingsChange: (next: AudioSettingsState) => void;
  onAddAudioTrack: (fileName: string) => void;
  onResetAudio: () => void;
  onClose: () => void;
}

function AudioSwitch({
  checked,
  label,
  onToggle,
}: {
  checked: boolean;
  label: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onToggle}
      className={cn(
        'relative inline-flex h-[1.25rem] w-[2.25rem] shrink-0 cursor-pointer items-center rounded-[var(--radius-full)] p-[0.125rem] transition-colors',
        checked ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-surface-hover)]',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'h-[1rem] w-[1rem] rounded-[var(--radius-full)] bg-[var(--color-surface-inverse)] transition-transform',
          checked ? 'translate-x-[1rem]' : 'translate-x-0',
        )}
      />
    </button>
  );
}

export function AudioSettingsSidebar({
  settings,
  onSettingsChange,
  onAddAudioTrack,
  onResetAudio,
  onClose,
}: AudioSettingsSidebarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <aside
      aria-label="Audio Settings panel"
      className="flex h-full min-h-0 w-full flex-col overflow-hidden border-l border-[var(--color-border-subtle)] bg-[var(--color-shell)]"
    >
      {/* Header */}
      <div className="flex shrink-0 items-start justify-between gap-[0.5rem] border-b border-[var(--color-border-subtle)] px-[1rem] pt-[0.875rem] pb-[0.75rem]">
        <div className="flex items-start gap-[0.5rem]">
          <span
            aria-hidden="true"
            className="mt-[0.125rem] inline-flex h-[1.375rem] w-[1.375rem] shrink-0 items-center justify-center rounded-[var(--radius-xs)] bg-[var(--color-stepper-icon-bg)] text-[var(--color-primary)]"
          >
            <svg viewBox="0 0 16 16" className="h-[0.875rem] w-[0.875rem]" fill="none">
              <path
                d="M6.25 11.75V4.5L12.5 3.25V10.5"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="4.75" cy="11.75" r="1.5" stroke="currentColor" strokeWidth="1.3" />
              <circle cx="11" cy="10.5" r="1.5" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </span>
          <div>
            <h2 className="text-sm font-semibold text-[var(--color-text-primary)]">
              Audio Settings
            </h2>
            <p className="text-[0.6875rem] text-[var(--color-text-muted)]">
              Customize voice, music and effects
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close audio settings panel"
          className="inline-flex h-[1.5rem] w-[1.5rem] shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-full)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]"
        >
          <svg viewBox="0 0 14 14" className="h-[0.75rem] w-[0.75rem]" aria-hidden="true">
            <path
              d="M3.5 3.5l7 7m0-7l-7 7"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Scrollable Audio Options */}
      <div
        data-testid="audio-sidebar-scroll"
        className="min-h-0 flex-1 overflow-y-auto px-[1rem] py-[0.875rem]"
      >
        <div className="space-y-[0.875rem]">
          {/* Background music + Level */}
          <div className="space-y-[0.75rem] border-b border-[var(--color-border-subtle)] pb-[0.875rem]">
            <div className="flex items-start justify-between gap-[0.75rem]">
              <div>
                <div className="flex flex-wrap items-center gap-[0.375rem]">
                  <p className="text-xs font-semibold text-[var(--color-text-primary)]">
                    Background music
                  </p>
                  <AiFeatureBadge />
                </div>
                <p className="mt-[0.125rem] text-[0.6875rem] text-[var(--color-text-muted)]">
                  An instrumental bed scored to this clip
                </p>
              </div>
              <AudioSwitch
                checked={settings.backgroundMusic}
                label="Background music"
                onToggle={() => {
                  onSettingsChange({
                    ...settings,
                    backgroundMusic: !settings.backgroundMusic,
                  });
                }}
              />
            </div>

            <div className="flex items-center justify-between gap-[0.75rem]">
              <label
                htmlFor="audio-music-level"
                className="text-2xs text-[var(--color-text-muted)]"
              >
                Level
              </label>
              <div className="flex flex-1 items-center gap-[0.625rem]">
                <input
                  id="audio-music-level"
                  type="range"
                  min={0}
                  max={100}
                  value={settings.musicLevelPct}
                  onChange={(event) => {
                    onSettingsChange({
                      ...settings,
                      musicLevelPct: Number(event.target.value),
                    });
                  }}
                  className="w-full cursor-pointer accent-[var(--color-primary)]"
                />
                <span className="inline-flex h-[1.75rem] min-w-[2.75rem] items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-[0.375rem] text-[0.625rem] text-[var(--color-text-primary)] tabular-nums">
                  {settings.musicLevelPct}%
                </span>
              </div>
            </div>
          </div>

          {/* Enhance audio */}
          <div className="flex items-start justify-between gap-[0.75rem] border-b border-[var(--color-border-subtle)] pb-[0.875rem]">
            <div>
              <p className="text-xs font-semibold text-[var(--color-text-primary)]">
                Enhance audio
              </p>
              <p className="mt-[0.125rem] text-[0.6875rem] text-[var(--color-text-muted)]">
                Remove background noise and even out volume. Best for speech.
              </p>
            </div>
            <AudioSwitch
              checked={settings.enhanceAudio}
              label="Enhance audio"
              onToggle={() => {
                onSettingsChange({ ...settings, enhanceAudio: !settings.enhanceAudio });
              }}
            />
          </div>

          {/* Auto sound effects */}
          <div className="flex items-start justify-between gap-[0.75rem] border-b border-[var(--color-border-subtle)] pb-[0.875rem]">
            <div>
              <div className="flex flex-wrap items-center gap-[0.375rem]">
                <p className="text-xs font-semibold text-[var(--color-text-primary)]">
                  Auto sound effects
                </p>
                <AiFeatureBadge />
              </div>
              <p className="mt-[0.125rem] text-[0.6875rem] text-[var(--color-text-muted)]">
                Add AI-picked sound effects at key moments
              </p>
            </div>
            <AudioSwitch
              checked={settings.autoSoundEffects}
              label="Auto sound effects"
              onToggle={() => {
                onSettingsChange({
                  ...settings,
                  autoSoundEffects: !settings.autoSoundEffects,
                });
              }}
            />
          </div>

          {/* Trim silences */}
          <div className="flex items-start justify-between gap-[0.75rem] border-b border-[var(--color-border-subtle)] pb-[0.875rem]">
            <div>
              <p className="text-xs font-semibold text-[var(--color-text-primary)]">
                Trim silences
              </p>
              <p className="mt-[0.125rem] text-[0.6875rem] text-[var(--color-text-muted)]">
                Cut pauses and dead air
              </p>
            </div>
            <AudioSwitch
              checked={settings.trimSilences}
              label="Trim silences"
              onToggle={() => {
                onSettingsChange({ ...settings, trimSilences: !settings.trimSilences });
              }}
            />
          </div>

          {/* + Add audio CTA + Added tracks list */}
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              aria-label="Upload audio track"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) {
                  onAddAudioTrack(file.name);
                }
              }}
            />
            <Button
              variant="primary"
              size="md"
              className="w-full justify-center"
              onClick={() => {
                fileInputRef.current?.click();
              }}
            >
              <span>+ Add audio</span>
            </Button>

            {settings.addedTracks.length > 0 ? (
              <ul className="mt-[0.625rem] space-y-[0.375rem]">
                {settings.addedTracks.map((trackName, index) => (
                  <li
                    key={`${trackName}-${String(index)}`}
                    className="flex items-center justify-between rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-[0.625rem] py-[0.375rem] text-2xs text-[var(--color-text-primary)]"
                  >
                    <span className="truncate">{trackName}</span>
                    <span className="text-[var(--color-primary)]">Added</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {/* Reset audio */}
          <div className="border-t border-[var(--color-border-subtle)] pt-[0.75rem] text-center">
            <button
              type="button"
              onClick={onResetAudio}
              className="w-full cursor-pointer text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
            >
              Reset audio
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
