import { useEffect, useState } from 'react';

import { cn } from '@/shared/lib/cn';
import { ArrowRightIcon } from '@/shared/ui/ArrowIcons';
import { Badge } from '@/shared/ui/Badge';
import { Button } from '@/shared/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/shared/ui/Dialog';

import type { CaptionFontOption, CaptionStylePreset } from '@/features/editor/model/captionStyles';

export type StyleApplyScope = 'entire' | 'selected';

export type PendingCaptionTarget =
  { kind: 'style'; preset: CaptionStylePreset } | { kind: 'font'; font: CaptionFontOption };

interface ApplyStyleModalProps {
  pendingTarget: PendingCaptionTarget | null;
  activeCaptionText: string;
  onCancel: () => void;
  onApply: (scope: StyleApplyScope) => void;
}

export function ApplyStyleModal({
  pendingTarget,
  activeCaptionText,
  onCancel,
  onApply,
}: ApplyStyleModalProps) {
  const [scope, setScope] = useState<StyleApplyScope>('entire');

  useEffect(() => {
    if (pendingTarget) {
      setScope('entire');
    }
  }, [pendingTarget]);

  const isFontMode = pendingTarget?.kind === 'font';
  const previewFontFamily = isFontMode ? pendingTarget.font.cssFamily : 'Georgia, serif';

  return (
    <Dialog
      open={pendingTarget !== null}
      onOpenChange={(open) => {
        if (!open) {
          onCancel();
        }
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="max-w-[40rem] border-[var(--color-border-subtle)] bg-[var(--color-modal-surface)] p-[1.5rem]"
      >
        <div className="flex items-start gap-[0.75rem]">
          <span
            aria-hidden="true"
            className="inline-flex h-[2rem] w-[2rem] shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-stepper-icon-bg)] text-[var(--color-primary)]"
          >
            <svg viewBox="0 0 18 18" className="h-[1rem] w-[1rem]" fill="none">
              <path
                d="M9 3L15 6.25L9 9.5L3 6.25L9 3Z"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
              <path
                d="M3 9.25L9 12.5L15 9.25M3 12.25L9 15.5L15 12.25"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div>
            <DialogTitle className="text-md font-semibold text-[var(--color-text-primary)]">
              {isFontMode ? 'Apply this font?' : 'Apply this style?'}
            </DialogTitle>
            <DialogDescription className="mt-[0.125rem] text-xs text-[var(--color-text-muted)]">
              {isFontMode
                ? 'Choose where you want to use this font style'
                : 'Choose where you want to use this caption style'}
            </DialogDescription>
          </div>
        </div>

        <div className="mt-[1.25rem] flex flex-col gap-[1rem] sm:flex-row">
          {/* Left Vertical Preview Card */}
          <div className="relative flex aspect-[9/14] w-[8.5rem] shrink-0 flex-col justify-between self-center overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-canvas)] p-[0.5rem] sm:self-auto">
            <img
              src="/assets/editor-sample-car.svg"
              alt="Caption style preview"
              width={136}
              height={212}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,var(--color-scrim-bottom)_100%)]"
            />
            <div className="relative z-10">
              <Badge variant="overlay">Preview</Badge>
            </div>
            <div className="relative z-10 my-auto text-center">
              <p
                className="text-[1rem] font-semibold italic text-[var(--color-text-on-accent)] drop-shadow"
                style={{ fontFamily: previewFontFamily }}
              >
                {activeCaptionText || 'boys and'}
              </p>
            </div>
            <div />
          </div>

          {/* Right Scope Radio Options */}
          <div
            role="radiogroup"
            aria-label="Caption style target scope"
            className="flex flex-1 flex-col justify-center gap-[0.75rem]"
          >
            {(
              [
                {
                  id: 'entire',
                  title: 'Apply to the entire video',
                  description: isFontMode
                    ? 'Use this font for all captions in the video.'
                    : 'Use this style for all captions in the video.',
                },
                {
                  id: 'selected',
                  title: 'Apply only to the selected word/s.',
                  description: isFontMode
                    ? 'Use this font only for the word/s selected in the video.'
                    : 'Use this style only for the word/s selected in the video.',
                },
              ] as const
            ).map((option) => {
              const isSelected = scope === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => {
                    setScope(option.id);
                  }}
                  className={cn(
                    'flex w-full cursor-pointer items-start gap-[0.75rem] rounded-[var(--radius-xl)] border px-[1rem] py-[0.875rem] text-left transition-colors',
                    isSelected
                      ? 'border-[var(--color-primary)] bg-[var(--color-primary-muted)]/25'
                      : 'border-[var(--color-border-subtle)] bg-[var(--color-surface)] hover:bg-[var(--color-surface-elevated)]',
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      'mt-[0.125rem] inline-flex h-[1rem] w-[1rem] shrink-0 items-center justify-center rounded-[var(--radius-full)] border',
                      isSelected
                        ? 'border-[var(--color-primary)]'
                        : 'border-[var(--color-border-default)]',
                    )}
                  >
                    {isSelected ? (
                      <span className="h-[0.5rem] w-[0.5rem] rounded-[var(--radius-full)] bg-[var(--color-primary)]" />
                    ) : null}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[var(--color-text-primary)]">
                      {option.title}
                    </p>
                    <p
                      className={cn(
                        'mt-[0.1875rem] text-2xs',
                        isSelected
                          ? 'text-[var(--color-primary)]'
                          : 'text-[var(--color-text-muted)]',
                      )}
                    >
                      {option.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-[1.25rem] flex items-center justify-end gap-[0.625rem]">
          <Button variant="secondary" size="md" onClick={onCancel}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={() => {
              onApply(scope);
            }}
          >
            <span>{isFontMode ? 'Apply Font' : 'Apply Style'}</span>
            <ArrowRightIcon />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
