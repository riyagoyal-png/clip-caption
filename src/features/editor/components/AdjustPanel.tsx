import { useEffect, useState, type ReactNode } from 'react';

import { CustomColorPicker } from '@/features/editor/components/CustomColorPicker';
import {
  CAPTION_COLOR_SWATCHES,
  CAPTION_FONT_SIZE_OPTIONS,
  CAPTION_FONT_WEIGHT_OPTIONS,
  type CaptionAdjustments,
  type CaptionColorMode,
  type CaptionFontWeight,
  type CaptionTextAlign,
  type CaptionVerticalAlign,
} from '@/features/editor/model/captionStyles';
import { cn } from '@/shared/lib/cn';

interface AdjustPanelProps {
  adjustments: CaptionAdjustments;
  onChange: (next: CaptionAdjustments) => void;
}

function SectionAccordion({
  title,
  isOpen,
  onToggle,
  children,
}: {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <section className="border-b border-[var(--color-border-subtle)] pb-[0.875rem] last:border-b-0 last:pb-0">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
        className="flex w-full cursor-pointer items-center justify-between py-[0.25rem] text-xs font-semibold text-[var(--color-text-primary)]"
      >
        <span>{title}</span>
        <svg
          viewBox="0 0 12 12"
          className={cn(
            'h-[0.75rem] w-[0.75rem] text-[var(--color-text-muted)] transition-transform',
            isOpen ? 'rotate-180' : undefined,
          )}
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 4.5L6 7.5L9 4.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {isOpen ? <div className="mt-[0.625rem] space-y-[0.625rem]">{children}</div> : null}
    </section>
  );
}

function ModePillDropdown({
  label,
  swatchColor,
  mode,
  onToggleMode,
}: {
  label: string;
  swatchColor: string;
  mode: CaptionColorMode;
  onToggleMode: (nextMode: CaptionColorMode) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-[0.5rem]">
      <span className="text-2xs text-[var(--color-text-secondary)]">{label}</span>
      <button
        type="button"
        aria-label={`${label} mode: ${mode}`}
        onClick={() => {
          onToggleMode(mode === 'solid' ? 'gradient' : 'solid');
        }}
        className="flex h-[2rem] min-w-[9.75rem] cursor-pointer items-center justify-between gap-[0.5rem] rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-[0.625rem] text-2xs text-[var(--color-text-primary)] hover:bg-[var(--color-surface-elevated)]"
      >
        <span className="flex items-center gap-[0.4375rem]">
          <span
            aria-hidden="true"
            className="h-[0.875rem] w-[0.875rem] rounded-[3px] border border-[var(--color-border-default)]"
            style={{
              background:
                mode === 'gradient'
                  ? `linear-gradient(135deg, ${swatchColor}, var(--color-primary))`
                  : swatchColor,
            }}
          />
          <span className="capitalize">{mode}</span>
        </span>
        <svg
          viewBox="0 0 12 12"
          className="h-[0.75rem] w-[0.75rem] text-[var(--color-text-muted)]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 4.5L6 7.5L9 4.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}

export function AdjustPanel({ adjustments, onChange }: AdjustPanelProps) {
  const [openSections, setOpenSections] = useState({
    typography: true,
    color: true,
    effects: true,
  });
  const [hexDraft, setHexDraft] = useState(adjustments.textColor);
  const [isShadowColorOpen, setIsShadowColorOpen] = useState(true);

  useEffect(() => {
    setHexDraft(adjustments.textColor);
  }, [adjustments.textColor]);

  const toggleSection = (key: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const updateField = <K extends keyof CaptionAdjustments>(
    key: K,
    value: CaptionAdjustments[K],
  ) => {
    onChange({ ...adjustments, [key]: value });
  };

  return (
    <div className="space-y-[0.875rem]">
      {/* Typography Accordion */}
      <SectionAccordion
        title="Typography"
        isOpen={openSections.typography}
        onToggle={() => {
          toggleSection('typography');
        }}
      >
        {/* Align */}
        <div className="flex items-center justify-between gap-[0.5rem]">
          <span className="text-2xs text-[var(--color-text-secondary)]">Align</span>
          <div className="flex items-center gap-[0.375rem]">
            <div
              role="group"
              aria-label="Horizontal alignment"
              className="flex items-center rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-[0.125rem]"
            >
              {(['left', 'center', 'right'] as const satisfies readonly CaptionTextAlign[]).map(
                (align) => {
                  const isActive = adjustments.textAlign === align;
                  return (
                    <button
                      key={align}
                      type="button"
                      aria-label={`Align ${align}`}
                      aria-pressed={isActive}
                      onClick={() => {
                        updateField('textAlign', align);
                      }}
                      className={cn(
                        'inline-flex h-[1.5rem] w-[1.625rem] cursor-pointer items-center justify-center rounded-[var(--radius-xs)] transition-colors',
                        isActive
                          ? 'bg-[var(--color-surface-hover)] text-[var(--color-text-primary)]'
                          : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]',
                      )}
                    >
                      <svg viewBox="0 0 14 14" className="h-[0.75rem] w-[0.75rem]" fill="none">
                        {align === 'left' ? (
                          <path
                            d="M2.5 3.5H11.5M2.5 7H8.5M2.5 10.5H10"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                        ) : align === 'center' ? (
                          <path
                            d="M2.5 3.5H11.5M4 7H10M3.25 10.5H10.75"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                        ) : (
                          <path
                            d="M2.5 3.5H11.5M5.5 7H11.5M4 10.5H11.5"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                        )}
                      </svg>
                    </button>
                  );
                },
              )}
            </div>

            <div
              role="group"
              aria-label="Vertical alignment"
              className="flex items-center rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-[0.125rem]"
            >
              {(['top', 'middle', 'bottom'] as const satisfies readonly CaptionVerticalAlign[]).map(
                (valign) => {
                  const isActive = adjustments.verticalAlign === valign;
                  return (
                    <button
                      key={valign}
                      type="button"
                      aria-label={`Vertical ${valign}`}
                      aria-pressed={isActive}
                      onClick={() => {
                        updateField('verticalAlign', valign);
                      }}
                      className={cn(
                        'inline-flex h-[1.5rem] w-[1.625rem] cursor-pointer items-center justify-center rounded-[var(--radius-xs)] transition-colors',
                        isActive
                          ? 'bg-[var(--color-surface-hover)] text-[var(--color-text-primary)]'
                          : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]',
                      )}
                    >
                      <svg viewBox="0 0 14 14" className="h-[0.75rem] w-[0.75rem]" fill="none">
                        {valign === 'top' ? (
                          <path
                            d="M2.5 2.75H11.5M5 5.25V11.25M9 5.25V9.25"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                        ) : valign === 'middle' ? (
                          <path
                            d="M2.5 7H11.5M5 3.25V10.75M9 4.5V9.5"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                        ) : (
                          <path
                            d="M2.5 11.25H11.5M5 2.75V8.75M9 4.75V8.75"
                            stroke="currentColor"
                            strokeWidth="1.35"
                            strokeLinecap="round"
                          />
                        )}
                      </svg>
                    </button>
                  );
                },
              )}
            </div>
          </div>
        </div>

        {/* Weight */}
        <div className="flex items-center justify-between gap-[0.5rem]">
          <label htmlFor="adjust-weight" className="text-2xs text-[var(--color-text-secondary)]">
            Weight
          </label>
          <select
            id="adjust-weight"
            value={adjustments.fontWeight}
            onChange={(event) => {
              updateField('fontWeight', event.target.value as CaptionFontWeight);
            }}
            className="h-[2rem] w-[10.5rem] cursor-pointer rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-[0.625rem] text-2xs text-[var(--color-text-primary)] focus:border-[var(--color-primary)] focus:outline-none"
          >
            {CAPTION_FONT_WEIGHT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Font Size */}
        <div className="flex items-center justify-between gap-[0.5rem]">
          <label htmlFor="adjust-font-size" className="text-2xs text-[var(--color-text-secondary)]">
            Font Size
          </label>
          <select
            id="adjust-font-size"
            value={adjustments.fontSizePx}
            onChange={(event) => {
              updateField('fontSizePx', Number(event.target.value));
            }}
            className="h-[2rem] w-[10.5rem] cursor-pointer rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-[0.625rem] text-2xs text-[var(--color-text-primary)] tabular-nums focus:border-[var(--color-primary)] focus:outline-none"
          >
            {CAPTION_FONT_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {size} px
              </option>
            ))}
          </select>
        </div>

        {/* Line Height */}
        <div className="flex items-center justify-between gap-[0.5rem]">
          <label
            htmlFor="adjust-line-height"
            className="text-2xs text-[var(--color-text-secondary)]"
          >
            Line Height
          </label>
          <div className="flex h-[2rem] w-[10.5rem] items-center justify-between rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-[0.625rem] text-2xs">
            <span aria-hidden="true" className="mr-[0.375rem] text-[var(--color-text-muted)]">
              ↕
            </span>
            <input
              id="adjust-line-height"
              type="number"
              min={8}
              max={64}
              value={adjustments.lineHeightPx}
              onChange={(event) => {
                updateField('lineHeightPx', Number(event.target.value) || 0);
              }}
              className="w-full bg-transparent text-[var(--color-text-primary)] tabular-nums focus:outline-none"
            />
            <span className="text-[var(--color-text-muted)]">px</span>
          </div>
        </div>

        {/* Letter Spacing */}
        <div className="flex items-center justify-between gap-[0.5rem]">
          <label
            htmlFor="adjust-letter-spacing"
            className="text-2xs text-[var(--color-text-secondary)]"
          >
            Letter Spacing
          </label>
          <div className="flex h-[2rem] w-[10.5rem] items-center justify-between rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-[0.625rem] text-2xs">
            <span aria-hidden="true" className="mr-[0.375rem] text-[var(--color-text-muted)]">
              ↔
            </span>
            <input
              id="adjust-letter-spacing"
              type="number"
              min={-4}
              max={20}
              value={adjustments.letterSpacingPx}
              onChange={(event) => {
                updateField('letterSpacingPx', Number(event.target.value) || 0);
              }}
              className="w-full bg-transparent text-[var(--color-text-primary)] tabular-nums focus:outline-none"
            />
            <span className="text-[var(--color-text-muted)]">px</span>
          </div>
        </div>

        {/* Outline */}
        <div className="flex items-center justify-between gap-[0.5rem]">
          <label htmlFor="adjust-outline" className="text-2xs text-[var(--color-text-secondary)]">
            Outline
          </label>
          <div className="flex w-[10.5rem] items-center gap-[0.5rem]">
            <input
              id="adjust-outline"
              type="range"
              min={0}
              max={200}
              value={adjustments.outlinePct}
              onChange={(event) => {
                updateField('outlinePct', Number(event.target.value));
              }}
              className="w-full cursor-pointer accent-[var(--color-primary)]"
            />
            <span className="inline-flex h-[1.75rem] min-w-[2.75rem] items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-[0.375rem] text-[0.625rem] text-[var(--color-text-primary)] tabular-nums">
              {adjustments.outlinePct}%
            </span>
          </div>
        </div>
      </SectionAccordion>

      {/* Color Accordion */}
      <SectionAccordion
        title="Color"
        isOpen={openSections.color}
        onToggle={() => {
          toggleSection('color');
        }}
      >
        <ModePillDropdown
          label="Text Color"
          swatchColor={adjustments.textColor}
          mode={adjustments.textColorMode}
          onToggleMode={(nextMode) => {
            updateField('textColorMode', nextMode);
          }}
        />

        {/* Solid / Gradient Tabs */}
        <div role="tablist" aria-label="Text color mode" className="grid grid-cols-2 gap-[0.5rem]">
          {(['solid', 'gradient'] as const).map((mode) => {
            const isSelected = adjustments.textColorMode === mode;
            return (
              <button
                key={mode}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  updateField('textColorMode', mode);
                }}
                className={cn(
                  'cursor-pointer border-b-2 py-[0.375rem] text-2xs font-medium capitalize transition-colors',
                  isSelected
                    ? 'border-[var(--color-accent-highlight)] text-[var(--color-text-primary)]'
                    : 'border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]',
                )}
              >
                {mode}
              </button>
            );
          })}
        </div>

        {/* 12 Circular Swatches Grid */}
        <div
          role="group"
          aria-label="Color preset swatches"
          className="grid grid-cols-6 justify-items-center gap-y-[0.5rem] py-[0.25rem]"
        >
          {CAPTION_COLOR_SWATCHES.map((hex) => {
            const isSelected = adjustments.textColor.toUpperCase() === hex;
            return (
              <button
                key={hex}
                type="button"
                aria-label={`Select color ${hex}`}
                aria-pressed={isSelected}
                onClick={() => {
                  updateField('textColor', hex);
                  setHexDraft(hex);
                }}
                className={cn(
                  'h-[1.375rem] w-[1.375rem] cursor-pointer rounded-[var(--radius-full)] border transition-transform hover:scale-110',
                  isSelected
                    ? 'ring-2 ring-[var(--color-text-on-accent)] ring-offset-2 ring-offset-[var(--color-shell)]'
                    : 'border-[var(--color-border-default)]',
                )}
                style={{ backgroundColor: hex }}
              />
            );
          })}
        </div>

        {/* HEX Input */}
        <div className="flex items-center justify-between gap-[0.5rem]">
          <label htmlFor="adjust-hex-input" className="text-2xs text-[var(--color-text-muted)]">
            HEX
          </label>
          <input
            id="adjust-hex-input"
            type="text"
            value={hexDraft}
            onChange={(event) => {
              const nextVal = event.target.value;
              setHexDraft(nextVal);
              if (/^#[0-9a-fA-F]{6}$/.test(nextVal.trim())) {
                updateField('textColor', nextVal.trim().toUpperCase());
              }
            }}
            className="h-[2rem] w-[10.5rem] rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] px-[0.625rem] text-right font-mono text-2xs text-[var(--color-text-primary)] uppercase focus:border-[var(--color-primary)] focus:outline-none"
          />
        </div>

        <CustomColorPicker
          labelPrefix="Text color"
          color={adjustments.textColor}
          onChange={(hex) => {
            updateField('textColor', hex);
            setHexDraft(hex);
          }}
        />

        <ModePillDropdown
          label="Outline Color"
          swatchColor={adjustments.outlineColor}
          mode={adjustments.outlineColorMode}
          onToggleMode={(nextMode) => {
            updateField('outlineColorMode', nextMode);
          }}
        />
      </SectionAccordion>

      {/* Effects Accordion */}
      <SectionAccordion
        title="Effects"
        isOpen={openSections.effects}
        onToggle={() => {
          toggleSection('effects');
        }}
      >
        <div className="flex items-center justify-between">
          <span className="text-2xs text-[var(--color-text-secondary)]">Shadow</span>
          <button
            type="button"
            role="switch"
            aria-checked={adjustments.shadowEnabled}
            aria-label="Shadow"
            onClick={() => {
              updateField('shadowEnabled', !adjustments.shadowEnabled);
            }}
            className={cn(
              'relative inline-flex h-[1.25rem] w-[2.25rem] cursor-pointer items-center rounded-[var(--radius-full)] p-[0.125rem] transition-colors',
              adjustments.shadowEnabled
                ? 'bg-[var(--color-primary)]'
                : 'bg-[var(--color-surface-hover)]',
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                'h-[1rem] w-[1rem] rounded-[var(--radius-full)] bg-[var(--color-surface-inverse)] transition-transform',
                adjustments.shadowEnabled ? 'translate-x-[1rem]' : 'translate-x-0',
              )}
            />
          </button>
        </div>

        {/* Position X / Y */}
        <div className="flex items-center justify-between gap-[0.5rem]">
          <span className="text-2xs text-[var(--color-text-secondary)]">Position</span>
          <div className="flex w-[10.5rem] items-center gap-[0.375rem]">
            <label className="flex h-[2rem] flex-1 items-center justify-between rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-[0.5rem] text-2xs">
              <span className="mr-[0.25rem] text-[var(--color-text-muted)]">X</span>
              <input
                type="number"
                aria-label="Shadow X offset"
                value={adjustments.shadowX}
                onChange={(event) => {
                  updateField('shadowX', Number(event.target.value) || 0);
                }}
                className="w-full bg-transparent text-[var(--color-text-primary)] tabular-nums focus:outline-none"
              />
              <span className="text-[var(--color-text-muted)]">px</span>
            </label>
            <label className="flex h-[2rem] flex-1 items-center justify-between rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-[0.5rem] text-2xs">
              <span className="mr-[0.25rem] text-[var(--color-text-muted)]">Y</span>
              <input
                type="number"
                aria-label="Shadow Y offset"
                value={adjustments.shadowY}
                onChange={(event) => {
                  updateField('shadowY', Number(event.target.value) || 0);
                }}
                className="w-full bg-transparent text-[var(--color-text-primary)] tabular-nums focus:outline-none"
              />
              <span className="text-[var(--color-text-muted)]">px</span>
            </label>
          </div>
        </div>

        {/* Blur */}
        <div className="flex items-center justify-between gap-[0.5rem]">
          <label
            htmlFor="adjust-shadow-blur"
            className="text-2xs text-[var(--color-text-secondary)]"
          >
            Blur
          </label>
          <div className="flex h-[2rem] w-[10.5rem] items-center justify-between rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-[0.625rem] text-2xs">
            <span aria-hidden="true" className="mr-[0.375rem] text-[var(--color-text-muted)]">
              ◐
            </span>
            <input
              id="adjust-shadow-blur"
              type="number"
              min={0}
              max={64}
              value={adjustments.shadowBlur}
              onChange={(event) => {
                updateField('shadowBlur', Number(event.target.value) || 0);
              }}
              className="w-full bg-transparent text-[var(--color-text-primary)] tabular-nums focus:outline-none"
            />
            <span className="text-[var(--color-text-muted)]">px</span>
          </div>
        </div>

        {/* Spread */}
        <div className="flex items-center justify-between gap-[0.5rem]">
          <label
            htmlFor="adjust-shadow-spread"
            className="text-2xs text-[var(--color-text-secondary)]"
          >
            Spread
          </label>
          <div className="flex h-[2rem] w-[10.5rem] items-center justify-between rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-[0.625rem] text-2xs">
            <span aria-hidden="true" className="mr-[0.375rem] text-[var(--color-text-muted)]">
              ◎
            </span>
            <input
              id="adjust-shadow-spread"
              type="number"
              min={-10}
              max={40}
              value={adjustments.shadowSpread}
              onChange={(event) => {
                updateField('shadowSpread', Number(event.target.value) || 0);
              }}
              className="w-full bg-transparent text-[var(--color-text-primary)] tabular-nums focus:outline-none"
            />
            <span className="text-[var(--color-text-muted)]">px</span>
          </div>
        </div>

        {/* Effects Nested Shadow Color Card */}
        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)]/45 p-[0.625rem]">
          <button
            type="button"
            aria-expanded={isShadowColorOpen}
            onClick={() => {
              setIsShadowColorOpen((prev) => !prev);
            }}
            className="flex w-full cursor-pointer items-center justify-between gap-[0.5rem]"
          >
            <span className="text-2xs text-[var(--color-text-secondary)]">Color</span>
            <span className="inline-flex h-[1.875rem] min-w-[8.25rem] items-center justify-between gap-[0.5rem] rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-[0.5rem] font-mono text-2xs text-[var(--color-text-primary)] uppercase">
              <span className="flex items-center gap-[0.375rem]">
                <span
                  aria-hidden="true"
                  className="h-[0.875rem] w-[0.875rem] rounded-[3px] border border-[var(--color-border-default)]"
                  style={{ backgroundColor: adjustments.shadowColor }}
                />
                <span>{adjustments.shadowColor}</span>
              </span>
              <svg
                viewBox="0 0 12 12"
                className={cn(
                  'h-[0.75rem] w-[0.75rem] text-[var(--color-text-muted)] transition-transform',
                  isShadowColorOpen ? 'rotate-180' : undefined,
                )}
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 4.5L6 7.5L9 4.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>

          {isShadowColorOpen ? (
            <div className="mt-[0.5rem]">
              <CustomColorPicker
                labelPrefix="Shadow color"
                color={adjustments.shadowColor}
                onChange={(hex) => {
                  updateField('shadowColor', hex);
                }}
              />
            </div>
          ) : null}
        </div>
      </SectionAccordion>
    </div>
  );
}
