import { useState, type ReactNode } from 'react';

import { AdjustPanel } from '@/features/editor/components/AdjustPanel';
import {
  CAPTION_FONT_CATEGORIES,
  CAPTION_FONT_OPTIONS,
  CAPTION_STYLE_PRESETS,
  filterCaptionFonts,
  type CaptionAdjustments,
  type CaptionFontCategory,
  type CaptionFontOption,
  type CaptionPanelTab,
  type CaptionStylePreset,
} from '@/features/editor/model/captionStyles';
import { cn } from '@/shared/lib/cn';
import { ArrowRightIcon } from '@/shared/ui/ArrowIcons';
import { Button } from '@/shared/ui/Button';

interface CaptionsSidebarProps {
  activeTab: CaptionPanelTab;
  activeStyleId: string;
  selectedFontId: string;
  adjustments: CaptionAdjustments;
  isWordSelectionMode?: boolean;
  onTabChange: (tab: CaptionPanelTab) => void;
  onStyleCardSelect: (preset: CaptionStylePreset) => void;
  onFontSelect: (fontId: string) => void;
  onApplyFontClick: (font: CaptionFontOption) => void;
  onAdjustmentsChange: (next: CaptionAdjustments) => void;
  onResetAdjustments: () => void;
  onClose: () => void;
}

const STYLE_BG_IMAGES: Record<string, string> = {
  'bold-pop-1': '/assets/hero-creator.jpg',
  'subtitle-classic': '/assets/project-sikkim.svg',
  'social-ready': '/assets/hero-creator.jpg',
  'kinetic-1': '/assets/style-kinetic.jpg',
  highlight: '/assets/style-highlight.jpg',
  typewriter: '/assets/hero-creator.jpg',
  'clean-minimal': '/assets/project-gold-centre.svg',
  'bold-pop-2': '/assets/hero-creator.jpg',
  'kinetic-2': '/assets/style-kinetic.jpg',
};

function renderCardPreview(preset: CaptionStylePreset): ReactNode {
  switch (preset.variant) {
    case 'bold-pop':
      return (
        <div className="mt-auto text-center leading-none">
          <span className="block text-[0.875rem] font-black tracking-tight text-[var(--color-text-on-accent)] italic drop-shadow">
            {preset.previewText}
          </span>
          <span className="block text-[0.875rem] font-black tracking-tight text-[var(--color-accent-highlight)] italic drop-shadow">
            {preset.previewSecondary}
          </span>
        </div>
      );
    case 'subtitle-classic':
      return (
        <div className="mt-auto flex items-center gap-[0.25rem] rounded-[var(--radius-sm)] bg-[var(--color-overlay-scrim)] px-[0.375rem] py-[0.25rem]">
          <span className="rounded-[2px] border border-[var(--color-text-secondary)]/50 px-[0.25rem] text-[0.5rem] font-bold text-[var(--color-text-primary)]">
            CC
          </span>
          <span className="h-[0.3125rem] flex-1 rounded-full bg-[var(--color-primary)]" />
        </div>
      );
    case 'social-ready':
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
    case 'kinetic':
      return (
        <p className="mt-auto text-center text-[0.6875rem] font-extrabold tracking-wide text-[var(--color-accent-highlight)] uppercase">
          {preset.previewText}
        </p>
      );
    case 'highlight':
      return (
        <div className="mt-auto text-center leading-tight">
          <span className="block text-[0.5625rem] font-bold text-[var(--color-text-on-accent)]">
            {preset.previewText}
          </span>
          <span className="mt-[0.125rem] inline-block rounded-[2px] bg-[var(--color-accent-highlight)] px-[0.25rem] text-[0.5rem] font-extrabold text-[var(--color-text-inverse)]">
            {preset.previewSecondary}
          </span>
        </div>
      );
    case 'typewriter':
      return (
        <div className="mt-auto text-center font-mono leading-tight">
          <span className="block text-[0.5rem] text-[var(--color-text-secondary)]">
            {preset.previewText}
          </span>
          <span className="mt-[0.125rem] inline-block rounded-[2px] bg-[var(--color-card-purple-border)] px-[0.25rem] text-[0.5rem] font-bold text-[var(--color-text-on-accent)]">
            {preset.previewSecondary}
          </span>
        </div>
      );
    case 'clean-minimal':
      return (
        <p className="mt-auto text-center text-[0.625rem] leading-tight font-bold text-[var(--color-text-on-accent)]">
          {preset.previewText}
          <br />
          {preset.previewSecondary}
        </p>
      );
  }
}

export function CaptionsSidebar({
  activeTab,
  activeStyleId,
  selectedFontId,
  adjustments,
  isWordSelectionMode = false,
  onTabChange,
  onStyleCardSelect,
  onFontSelect,
  onApplyFontClick,
  onAdjustmentsChange,
  onResetAdjustments,
  onClose,
}: CaptionsSidebarProps) {
  const [fontQuery, setFontQuery] = useState('');
  const [fontCategory, setFontCategory] = useState<CaptionFontCategory>('All');

  const filteredFonts = filterCaptionFonts(CAPTION_FONT_OPTIONS, fontQuery, fontCategory);
  const currentSelectedFont =
    CAPTION_FONT_OPTIONS.find((item) => item.id === selectedFontId) ?? CAPTION_FONT_OPTIONS[0];

  return (
    <aside
      aria-label="Captions customization panel"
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
                height="8.5"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.3"
              />
              <path
                d="M5 6.5H11M5 8.75H8.75"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <div>
            <h2 className="text-sm font-semibold text-[var(--color-text-primary)]">Captions</h2>
            <p className="text-[0.6875rem] text-[var(--color-text-muted)]">
              Add style, and customize your captions
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close captions panel"
          className="inline-flex h-[1.5rem] w-[1.5rem] cursor-pointer items-center justify-center rounded-[var(--radius-full)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]"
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

      {/* 3 Tabs: Styles | Fonts | Adjust */}
      <div
        role="tablist"
        aria-label="Caption customization tabs"
        className="grid shrink-0 grid-cols-3 border-b border-[var(--color-border-subtle)] px-[0.5rem]"
      >
        {(
          [
            { id: 'styles', label: 'Styles', icon: '⊞' },
            { id: 'fonts', label: 'Fonts', icon: 'Tt' },
            { id: 'adjust', label: 'Adjust', icon: '⇄' },
          ] as const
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
                'flex cursor-pointer items-center justify-center gap-[0.3125rem] border-b-2 py-[0.625rem] text-xs font-medium transition-colors',
                isSelected
                  ? 'border-[var(--color-accent-highlight)] text-[var(--color-accent-highlight)]'
                  : 'border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]',
              )}
            >
              <span aria-hidden="true" className="text-[0.6875rem]">
                {tab.icon}
              </span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels — scrolls independently inside the right sidebar */}
      <div
        data-testid="captions-sidebar-scroll"
        className="min-h-0 flex-1 overflow-y-auto px-[0.875rem] py-[0.75rem]"
      >
        {activeTab === 'styles' ? (
          <div>
            <p className="text-[0.6875rem] font-medium text-[var(--color-text-muted)]">
              List of Effects
            </p>
            <div className="mt-[0.625rem] grid grid-cols-3 gap-[0.5rem]">
              {CAPTION_STYLE_PRESETS.map((preset) => {
                const isActive = preset.id === activeStyleId;
                const bgImage = STYLE_BG_IMAGES[preset.id] ?? '/assets/hero-creator.jpg';
                return (
                  <div key={preset.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onStyleCardSelect(preset);
                      }}
                      aria-label={`Select ${preset.badgeTitle} style`}
                      className={cn(
                        'relative flex aspect-[9/14] w-full cursor-pointer flex-col overflow-hidden rounded-[var(--radius-lg)] border bg-[var(--color-surface)] p-[0.375rem] text-left transition-transform hover:scale-[1.02]',
                        isActive
                          ? 'border-[1.5px] border-[var(--color-accent-highlight)]'
                          : 'border-[var(--color-border-subtle)]',
                      )}
                    >
                      <img
                        src={bgImage}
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
                          {preset.badgeTitle}
                        </span>
                        {isActive ? (
                          <span
                            aria-hidden="true"
                            className="inline-flex h-[0.875rem] w-[0.875rem] shrink-0 items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-accent-highlight)] text-[0.5rem] font-bold text-[var(--color-text-inverse)]"
                          >
                            ✓
                          </span>
                        ) : null}
                      </div>

                      <div className="relative z-10 mt-auto">{renderCardPreview(preset)}</div>
                    </button>
                    <p className="mt-[0.25rem] truncate text-[0.625rem] text-[var(--color-text-secondary)]">
                      {preset.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}

        {activeTab === 'fonts' ? (
          <div className="flex flex-col gap-[0.625rem]">
            {/* Search fonts input */}
            <label className="relative block">
              <span className="sr-only">Search fonts</span>
              <svg
                viewBox="0 0 16 16"
                className="pointer-events-none absolute top-1/2 left-[0.6875rem] h-[0.875rem] w-[0.875rem] -translate-y-1/2 text-[var(--color-text-muted)]"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="7" cy="7" r="4.75" stroke="currentColor" strokeWidth="1.35" />
                <path
                  d="M10.75 10.75L13.75 13.75"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
              </svg>
              <input
                type="search"
                value={fontQuery}
                onChange={(event) => {
                  setFontQuery(event.target.value);
                }}
                placeholder="Search fonts"
                className="h-[2.125rem] w-full rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] pr-[0.75rem] pl-[2rem] text-xs text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
              />
            </label>

            {/* Category filter pills */}
            <div
              role="group"
              aria-label="Font categories"
              className="flex flex-wrap items-center gap-[0.3125rem]"
            >
              {CAPTION_FONT_CATEGORIES.map((category) => {
                const isSelected = fontCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setFontCategory(category);
                    }}
                    className={cn(
                      'cursor-pointer rounded-[var(--radius-full)] border px-[0.5625rem] py-[0.1875rem] text-2xs font-medium transition-colors',
                      isSelected
                        ? 'border-[var(--color-primary)] bg-[var(--color-primary-muted)]/55 text-[var(--color-text-primary)]'
                        : 'border-[var(--color-border-subtle)] bg-transparent text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]',
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Font list */}
            {filteredFonts.length > 0 ? (
              <div className="space-y-[0.375rem]">
                {filteredFonts.map((font) => {
                  const isSelected = selectedFontId === font.id;
                  return (
                    <button
                      key={font.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => {
                        onFontSelect(font.id);
                      }}
                      className={cn(
                        'flex w-full cursor-pointer items-center justify-between gap-[0.5rem] rounded-[var(--radius-md)] border px-[0.75rem] py-[0.5625rem] text-left transition-colors',
                        isSelected
                          ? 'border-[var(--color-primary)] bg-[var(--color-surface-elevated)] text-[var(--color-text-primary)]'
                          : 'border-[var(--color-border-subtle)] bg-[var(--color-surface)]/75 text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]',
                      )}
                      style={{ fontFamily: font.cssFamily }}
                    >
                      <span className="truncate text-xs leading-tight">{font.label}</span>
                      <span className="max-w-[52%] truncate text-right text-xs leading-tight text-[var(--color-text-primary)]">
                        {font.sampleText}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="py-[1.5rem] text-center text-xs text-[var(--color-text-muted)]">
                No fonts match &ldquo;{fontQuery}&rdquo;.
              </p>
            )}
          </div>
        ) : null}

        {activeTab === 'adjust' ? (
          <AdjustPanel adjustments={adjustments} onChange={onAdjustmentsChange} />
        ) : null}
      </div>

      {/* Pinned bottom Apply Font CTA for Fonts tab */}
      {activeTab === 'fonts' && !isWordSelectionMode && currentSelectedFont ? (
        <div className="shrink-0 border-t border-[var(--color-border-subtle)] bg-[var(--color-shell)] px-[0.875rem] py-[0.75rem]">
          <Button
            variant="primary"
            size="md"
            className="w-full justify-center"
            onClick={() => {
              onApplyFontClick(currentSelectedFont);
            }}
          >
            <span>Apply Font</span>
            <ArrowRightIcon />
          </Button>
        </div>
      ) : null}

      {/* Pinned bottom Reset adjustments CTA for Adjust tab */}
      {activeTab === 'adjust' ? (
        <div className="shrink-0 border-t border-[var(--color-border-subtle)] bg-[var(--color-shell)] px-[0.875rem] py-[0.6875rem] text-center">
          <button
            type="button"
            onClick={onResetAdjustments}
            className="w-full cursor-pointer text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
          >
            Reset adjustments
          </button>
        </div>
      ) : null}
    </aside>
  );
}
