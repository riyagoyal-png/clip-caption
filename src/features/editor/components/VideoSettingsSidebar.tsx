import { AiFeatureBadge } from '@/features/editor/components/AiFeatureBadge';
import { HooksTextPanel } from '@/features/editor/components/HooksTextPanel';
import {
  BROLL_LAYOUT_OPTIONS,
  HOOK_TEMPLATES,
  VIDEO_COLOR_PRESETS,
  VIDEO_EFFECT_CARDS,
  type HookIdea,
  type HookTemplate,
  type VideoSettingsState,
  type VideoSettingsTab,
} from '@/features/editor/model/videoSettings';
import { cn } from '@/shared/lib/cn';
import { Button } from '@/shared/ui/Button';

import type { ReactNode } from 'react';

interface VideoSettingsSidebarProps {
  activeTab: VideoSettingsTab;
  settings: VideoSettingsState;
  hookIdeas: HookIdea[];
  isHookTextOpen: boolean;
  onOpenHookText: () => void;
  onCloseHookText: () => void;
  onTabChange: (tab: VideoSettingsTab) => void;
  onSettingsChange: (next: VideoSettingsState) => void;
  onSelectEffect: (effectId: string, label: string) => void;
  onOpenAddBroll: () => void;
  onRemoveBroll: (index: number) => void;
  onUpdateIdeaText: (id: string, nextText: string) => void;
  onResetHook: () => void;
  onClose: () => void;
}

function ToggleSwitch({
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

function renderTemplateOverlay(template: HookTemplate): ReactNode {
  if (template.variant === 'bold-pop') {
    return (
      <div className="mt-auto text-center leading-none">
        <span className="block text-[0.8125rem] font-black tracking-tight text-[var(--color-text-on-accent)] italic drop-shadow">
          BOLD
        </span>
        <span className="block text-[0.8125rem] font-black tracking-tight text-[var(--color-accent-highlight)] italic drop-shadow">
          POP
        </span>
      </div>
    );
  }
  if (template.variant === 'subtitle-classic') {
    return (
      <div className="mt-auto flex items-center gap-[0.25rem] rounded-[var(--radius-sm)] bg-[var(--color-overlay-scrim)] px-[0.375rem] py-[0.25rem]">
        <span className="rounded-[2px] border border-[var(--color-text-secondary)]/50 px-[0.25rem] text-[0.5rem] font-bold text-[var(--color-text-primary)]">
          CC
        </span>
        <span className="h-[0.3125rem] flex-1 rounded-full bg-[var(--color-primary)]" />
      </div>
    );
  }
  return (
    <div className="mt-auto flex items-center justify-center gap-[0.25rem]">
      <span className="rounded-[var(--radius-xs)] bg-[var(--color-danger)] px-[0.3125rem] py-[0.125rem] text-[0.5rem] font-bold text-[var(--color-text-on-accent)]">
        ▶
      </span>
      <span className="rounded-[var(--radius-xs)] bg-[var(--color-primary)] px-[0.3125rem] py-[0.125rem] text-[0.5rem] font-bold text-[var(--color-text-inverse)]">
        ♪
      </span>
    </div>
  );
}

export function VideoSettingsSidebar({
  activeTab,
  settings,
  hookIdeas,
  isHookTextOpen,
  onOpenHookText,
  onCloseHookText,
  onTabChange,
  onSettingsChange,
  onSelectEffect,
  onOpenAddBroll,
  onRemoveBroll,
  onUpdateIdeaText,
  onResetHook,
  onClose,
}: VideoSettingsSidebarProps) {
  if (isHookTextOpen) {
    return (
      <HooksTextPanel
        ideas={hookIdeas}
        selectedHookText={settings.hookText}
        onSelectHookText={(text) => {
          onSettingsChange({ ...settings, hookText: text, addHook: true });
        }}
        onUpdateIdeaText={onUpdateIdeaText}
        onBack={onCloseHookText}
        onClose={onClose}
      />
    );
  }

  return (
    <aside
      aria-label="Video Settings panel"
      className="flex h-full min-h-0 w-full flex-col overflow-hidden border-l border-[var(--color-border-subtle)] bg-[var(--color-shell)]"
    >
      {/* Header */}
      <div className="flex shrink-0 items-start justify-between gap-[0.5rem] px-[1rem] pt-[0.875rem] pb-[0.625rem]">
        <div className="flex items-start gap-[0.5rem]">
          <span
            aria-hidden="true"
            className="mt-[0.125rem] inline-flex h-[1.375rem] w-[1.375rem] shrink-0 items-center justify-center rounded-[var(--radius-xs)] bg-[var(--color-stepper-icon-bg)] text-[var(--color-primary)]"
          >
            <svg viewBox="0 0 16 16" className="h-[0.875rem] w-[0.875rem]" fill="none">
              <rect
                x="2.25"
                y="3.25"
                width="11.5"
                height="9.5"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.3"
              />
              <path d="M5.5 3.25V12.75M10.5 3.25V12.75" stroke="currentColor" strokeWidth="1.1" />
            </svg>
          </span>
          <div>
            <h2 className="text-sm font-semibold text-[var(--color-text-primary)]">
              Video Settings
            </h2>
            <p className="text-[0.6875rem] text-[var(--color-text-muted)]">
              Add hook, effects, B-roll and color to your videos
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close video settings panel"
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

      {/* 4 Tabs: Hook | Effects | B-Roll | Color */}
      <div
        role="tablist"
        aria-label="Video settings tabs"
        className="grid shrink-0 grid-cols-4 border-b border-[var(--color-border-subtle)] px-[0.375rem]"
      >
        {(
          [
            { id: 'hook', label: 'Hook', icon: '⚡' },
            { id: 'effects', label: 'Effects', icon: '✦' },
            { id: 'b-roll', label: 'B-Roll', icon: '🎞' },
            { id: 'color', label: 'Color', icon: '🎛' },
          ] as const satisfies ReadonlyArray<{ id: VideoSettingsTab; label: string; icon: string }>
        ).map((tab) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => {
                onTabChange(tab.id);
              }}
              className={cn(
                'flex cursor-pointer items-center justify-center gap-[0.25rem] border-b-2 py-[0.625rem] text-2xs font-medium transition-colors',
                isSelected
                  ? 'border-[var(--color-accent-highlight)] text-[var(--color-accent-highlight)]'
                  : 'border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]',
              )}
            >
              <span aria-hidden="true">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Scrollable Body */}
      <div
        data-testid="video-sidebar-scroll"
        className="min-h-0 flex-1 overflow-y-auto px-[0.875rem] py-[0.75rem]"
      >
        {activeTab === 'hook' ? (
          <div className="space-y-[0.875rem]">
            {/* Add Hook Switch */}
            <div className="flex items-start justify-between gap-[0.75rem]">
              <div>
                <p className="text-xs font-semibold text-[var(--color-text-primary)]">Add Hook</p>
                <p className="mt-[0.125rem] text-[0.6875rem] text-[var(--color-text-muted)]">
                  A scroll-stopping opener for the first two seconds
                </p>
              </div>
              <ToggleSwitch
                checked={settings.addHook}
                label="Add Hook"
                onToggle={() => {
                  onSettingsChange({ ...settings, addHook: !settings.addHook });
                }}
              />
            </div>

            {/* Hook's text trigger -> opens Hook's Text sidebar */}
            <div>
              <p className="text-[0.6875rem] font-medium text-[var(--color-text-secondary)]">
                Hook&rsquo;s text
              </p>
              <button
                type="button"
                onClick={onOpenHookText}
                className="mt-[0.375rem] flex w-full cursor-pointer items-center justify-between gap-[0.5rem] rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-[0.75rem] py-[0.625rem] text-left transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-elevated)]"
              >
                <span
                  className={cn(
                    'truncate text-xs',
                    settings.hookText
                      ? 'font-medium text-[var(--color-text-primary)]'
                      : 'text-[var(--color-text-muted)]',
                  )}
                >
                  {settings.hookText || 'Choose phrases or enter your own'}
                </span>
                <svg
                  viewBox="0 0 12 12"
                  className="h-[0.75rem] w-[0.75rem] shrink-0 text-[var(--color-text-muted)]"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4.5 2.5L8 6L4.5 9.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            {/* Hook's Templates 3x3 grid */}
            <div>
              <p className="text-[0.6875rem] font-medium text-[var(--color-text-secondary)]">
                Hook&rsquo;s Templates
              </p>
              <div className="mt-[0.5rem] grid grid-cols-3 gap-[0.5rem]">
                {HOOK_TEMPLATES.map((template) => {
                  const isActive = settings.hookTemplateId === template.id;
                  return (
                    <div key={template.id}>
                      <button
                        type="button"
                        aria-label={`Select ${template.title} hook template`}
                        aria-pressed={isActive}
                        onClick={() => {
                          onSettingsChange({ ...settings, hookTemplateId: template.id });
                        }}
                        className={cn(
                          'relative flex aspect-[9/14] w-full cursor-pointer flex-col overflow-hidden rounded-[var(--radius-lg)] border bg-[var(--color-surface)] p-[0.375rem] text-left transition-transform hover:scale-[1.02]',
                          isActive
                            ? 'border-[1.5px] border-[var(--color-accent-highlight)]'
                            : 'border-[var(--color-border-subtle)]',
                        )}
                      >
                        <img
                          src={template.imageSrc}
                          alt=""
                          width={96}
                          height={150}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,14,18,0.4)_0%,transparent_40%,var(--color-scrim-bottom)_100%)]"
                        />
                        <div className="relative z-10 flex items-start justify-between gap-[0.1875rem]">
                          <span className="truncate rounded-[var(--radius-full)] bg-[var(--color-overlay-pill)] px-[0.375rem] py-[0.0625rem] text-[0.5rem] font-medium text-[var(--color-text-primary)]">
                            {template.badgeTitle}
                          </span>
                        </div>
                        <div className="relative z-10 mt-auto">
                          {renderTemplateOverlay(template)}
                        </div>
                      </button>
                      <p className="mt-[0.25rem] truncate text-[0.625rem] text-[var(--color-text-secondary)]">
                        {template.title}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Shutter sound Switch */}
            <div className="flex items-start justify-between gap-[0.75rem] pt-[0.25rem]">
              <div>
                <p className="text-xs font-semibold text-[var(--color-text-primary)]">
                  Shutter sound
                </p>
                <p className="mt-[0.125rem] text-[0.6875rem] text-[var(--color-text-muted)]">
                  Plays as the hook lands
                </p>
              </div>
              <ToggleSwitch
                checked={settings.shutterSound}
                label="Shutter sound"
                onToggle={() => {
                  onSettingsChange({ ...settings, shutterSound: !settings.shutterSound });
                }}
              />
            </div>
          </div>
        ) : null}

        {activeTab === 'effects' ? (
          <div className="space-y-[0.875rem]">
            <div>
              <p className="text-[0.6875rem] font-medium text-[var(--color-text-muted)]">
                List of Effects
              </p>
              <div className="mt-[0.5rem] grid grid-cols-3 gap-[0.5rem]">
                {VIDEO_EFFECT_CARDS.map((effect) => {
                  const isActive = settings.effectId === effect.id;
                  return (
                    <button
                      key={effect.id}
                      type="button"
                      aria-label={`Select ${effect.title} effect`}
                      aria-pressed={isActive}
                      onClick={() => {
                        onSelectEffect(effect.id, effect.title);
                      }}
                      className={cn(
                        'relative flex aspect-[9/14] w-full cursor-pointer flex-col overflow-hidden rounded-[var(--radius-lg)] border bg-[var(--color-surface)] p-[0.375rem] text-left transition-transform hover:scale-[1.02]',
                        isActive
                          ? 'border-[1.5px] border-[var(--color-accent-highlight)]'
                          : 'border-[var(--color-border-subtle)]',
                      )}
                    >
                      <img
                        src={effect.imageSrc}
                        alt=""
                        width={96}
                        height={150}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,14,18,0.4)_0%,transparent_40%,var(--color-scrim-bottom)_100%)]"
                      />
                      <div className="relative z-10 flex items-start justify-between gap-[0.1875rem]">
                        <span className="truncate rounded-[var(--radius-full)] bg-[var(--color-overlay-pill)] px-[0.375rem] py-[0.0625rem] text-[0.5rem] font-medium text-[var(--color-text-primary)]">
                          {effect.badgeTitle}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-[0.625rem] text-[var(--color-accent-highlight)]"
                        >
                          ✦
                        </span>
                      </div>
                      <div className="relative z-10 mt-auto">
                        {renderTemplateOverlay({
                          id: effect.id,
                          title: effect.title,
                          badgeTitle: effect.badgeTitle,
                          variant: effect.variant,
                          imageSrc: effect.imageSrc,
                        })}
                        <p className="mt-[0.25rem] truncate text-[0.5625rem] font-medium text-[var(--color-text-on-accent)]">
                          {effect.title}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-[0.6875rem] leading-relaxed text-[var(--color-text-muted)] italic">
              Tap an effect to drop it at the playhead. It plays over your video, under the
              captions.
            </p>

            {/* Auto zoom switch */}
            <div className="flex items-start justify-between gap-[0.75rem] pt-[0.25rem]">
              <div>
                <div className="flex flex-wrap items-center gap-[0.375rem]">
                  <p className="text-xs font-semibold text-[var(--color-text-primary)]">
                    Auto zoom
                  </p>
                  <AiFeatureBadge />
                </div>
                <p className="mt-[0.125rem] text-[0.6875rem] text-[var(--color-text-muted)]">
                  Punch in on the moments that land
                </p>
              </div>
              <ToggleSwitch
                checked={settings.autoZoom}
                label="Auto zoom"
                onToggle={() => {
                  onSettingsChange({ ...settings, autoZoom: !settings.autoZoom });
                }}
              />
            </div>
          </div>
        ) : null}

        {activeTab === 'b-roll' ? (
          <div className="space-y-[0.875rem]">
            <Button
              variant="primary"
              size="md"
              className="w-full justify-center"
              onClick={onOpenAddBroll}
            >
              <span>+ Add B-roll</span>
            </Button>

            <p className="text-[0.6875rem] leading-relaxed text-[var(--color-text-muted)]">
              Add cutaway footage from the stock library or your own uploads to keep viewers engaged
              and visually illustrate key moments. Choose Full Screen, Split Screen, or Behind You
              placement.
            </p>

            {settings.addedBrolls.length > 0 ? (
              <div className="space-y-[0.5rem] pt-[0.25rem]">
                <p className="text-[0.6875rem] font-medium text-[var(--color-text-secondary)]">
                  Added B-Roll Clips
                </p>
                {settings.addedBrolls.map((entry, index) => {
                  const layoutLabel =
                    BROLL_LAYOUT_OPTIONS.find((item) => item.id === entry.layout)?.label ??
                    entry.layout;
                  return (
                    <div
                      key={`${entry.clipId}-${String(index)}`}
                      className="flex items-center justify-between gap-[0.5rem] rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-[0.5rem]"
                    >
                      <div className="flex min-w-0 items-center gap-[0.5rem]">
                        <img
                          src={entry.thumbnailSrc}
                          alt={entry.title}
                          width={36}
                          height={48}
                          className="h-[2.75rem] w-[2rem] shrink-0 rounded-[var(--radius-sm)] object-cover"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-[var(--color-text-primary)]">
                            {entry.title}
                          </p>
                          <p className="text-2xs text-[var(--color-primary)]">{layoutLabel}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${entry.title}`}
                        onClick={() => {
                          onRemoveBroll(index);
                        }}
                        className="inline-flex h-[1.5rem] w-[1.5rem] shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-full)] text-xs text-[var(--color-text-muted)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]"
                      >
                        ×
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
        ) : null}

        {activeTab === 'color' ? (
          <div className="space-y-[1rem]">
            <div className="flex items-center justify-between gap-[0.5rem]">
              <span className="text-xs font-medium text-[var(--color-text-primary)]">
                Do you want to add colors in your video?
              </span>
              <ToggleSwitch
                checked={settings.colorEnabled}
                label="Do you want to add colors in your video?"
                onToggle={() => {
                  onSettingsChange({ ...settings, colorEnabled: !settings.colorEnabled });
                }}
              />
            </div>

            {/* 3 Preset Cards: Original | Auto | Pop */}
            <div className="grid grid-cols-3 gap-[0.5rem]">
              {VIDEO_COLOR_PRESETS.map((preset) => {
                const isSelected = settings.colorPresetId === preset.id;
                return (
                  <div key={preset.id}>
                    <button
                      type="button"
                      aria-label={`Select ${preset.label} color preset`}
                      aria-pressed={isSelected}
                      onClick={() => {
                        onSettingsChange({
                          ...settings,
                          colorPresetId: preset.id,
                          brightness: preset.brightness,
                          contrast: preset.contrast,
                          saturation: preset.saturation,
                          warmth: preset.warmth,
                          tint: preset.tint,
                        });
                      }}
                      className={cn(
                        'relative flex aspect-[9/14] w-full cursor-pointer flex-col overflow-hidden rounded-[var(--radius-lg)] border bg-[var(--color-surface)] p-[0.375rem] text-left transition-transform hover:scale-[1.02]',
                        isSelected
                          ? 'border-[1.5px] border-[var(--color-accent-highlight)]'
                          : 'border-[var(--color-border-subtle)]',
                      )}
                    >
                      <img
                        src={preset.imageSrc}
                        alt=""
                        width={96}
                        height={150}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,14,18,0.4)_0%,transparent_40%,var(--color-scrim-bottom)_100%)]"
                      />
                      <div className="relative z-10 flex items-start justify-between">
                        <span className="truncate rounded-[var(--radius-full)] bg-[var(--color-overlay-pill)] px-[0.375rem] py-[0.0625rem] text-[0.5rem] font-medium text-[var(--color-text-primary)]">
                          {preset.badgeTitle}
                        </span>
                      </div>
                      <div className="relative z-10 mt-auto">
                        {renderTemplateOverlay({
                          id: preset.id,
                          title: preset.label,
                          badgeTitle: preset.badgeTitle,
                          variant: preset.variant,
                          imageSrc: preset.imageSrc,
                        })}
                      </div>
                    </button>
                    <p className="mt-[0.25rem] text-[0.625rem] text-[var(--color-text-secondary)]">
                      {preset.label}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* 5 Color Adjustment Sliders */}
            <div className="space-y-[0.75rem]">
              {(
                [
                  { key: 'brightness', label: 'Brightness' },
                  { key: 'contrast', label: 'Contrast' },
                  { key: 'saturation', label: 'Saturation' },
                  { key: 'warmth', label: 'Warmth' },
                  { key: 'tint', label: 'Tint' },
                ] as const
              ).map((slider) => {
                const value = settings[slider.key];
                const inputId = `video-color-${slider.key}`;
                return (
                  <div
                    key={slider.key}
                    className="flex items-center justify-between gap-[0.625rem]"
                  >
                    <label
                      htmlFor={inputId}
                      className="w-[4.5rem] shrink-0 text-2xs text-[var(--color-text-secondary)]"
                    >
                      {slider.label}
                    </label>
                    <input
                      id={inputId}
                      type="range"
                      min={-50}
                      max={50}
                      disabled={!settings.colorEnabled}
                      value={value}
                      onChange={(event) => {
                        onSettingsChange({
                          ...settings,
                          [slider.key]: Number(event.target.value),
                        });
                      }}
                      className="w-full cursor-pointer accent-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-45"
                    />
                    <span className="inline-flex h-[1.75rem] min-w-[2.5rem] items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-[0.375rem] text-[0.625rem] text-[var(--color-text-primary)] tabular-nums">
                      {value}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>

      {/* Pinned bottom Reset hook CTA on Hook tab */}
      {activeTab === 'hook' ? (
        <div className="shrink-0 border-t border-[var(--color-border-subtle)] bg-[var(--color-shell)] px-[0.875rem] py-[0.6875rem] text-center">
          <button
            type="button"
            onClick={onResetHook}
            className="w-full cursor-pointer text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
          >
            Reset hook
          </button>
        </div>
      ) : null}
    </aside>
  );
}
