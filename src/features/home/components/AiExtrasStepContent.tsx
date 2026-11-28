import { AI_EXTRA_OPTIONS, type AiExtraId } from '@/features/home/model/uploadSetupTypes';
import { cn } from '@/shared/lib/cn';
import { ArrowLeftIcon, ArrowRightIcon } from '@/shared/ui/ArrowIcons';
import { Badge } from '@/shared/ui/Badge';
import { Button } from '@/shared/ui/Button';
import { DialogDescription, DialogTitle } from '@/shared/ui/Dialog';

import type { ReactNode } from 'react';

interface AiExtrasStepContentProps {
  selectedExtras: AiExtraId[];
  onToggleExtra: (id: AiExtraId) => void;
  onCancel: () => void;
  onNext: () => void;
}

function renderExtraIcon(id: AiExtraId): ReactNode {
  switch (id) {
    case 'auto-sound-effects':
      return (
        <svg viewBox="0 0 18 18" className="h-[1rem] w-[1rem]" fill="none" aria-hidden="true">
          <path
            d="M3.75 7.25H6.5L10.25 4.25V13.75L6.5 10.75H3.75V7.25Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 6.75C13.25 7.5 13.25 10.5 12.5 11.25M14.25 5.25C15.5 6.75 15.5 11.25 14.25 12.75"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'auto-zoom':
      return (
        <svg viewBox="0 0 18 18" className="h-[1rem] w-[1rem]" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="4.5" stroke="currentColor" strokeWidth="1.35" />
          <path
            d="M11.3 11.3L14.5 14.5M8 6.25V9.75M6.25 8H9.75"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'background-music':
      return (
        <svg viewBox="0 0 18 18" className="h-[1rem] w-[1rem]" fill="none" aria-hidden="true">
          <path
            d="M7 13V5.25L14 4V11.75"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="5.5" cy="13" r="1.5" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="12.5" cy="11.75" r="1.5" stroke="currentColor" strokeWidth="1.35" />
        </svg>
      );
    case 'auto-emojis':
      return (
        <svg viewBox="0 0 18 18" className="h-[1rem] w-[1rem]" fill="none" aria-hidden="true">
          <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.35" />
          <path
            d="M6.75 10.25C7.25 11.25 8.1 11.75 9 11.75C9.9 11.75 10.75 11.25 11.25 10.25"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <circle cx="7.25" cy="7.5" r="0.7" fill="currentColor" />
          <circle cx="10.75" cy="7.5" r="0.7" fill="currentColor" />
        </svg>
      );
    case 'auto-colour':
      return (
        <svg viewBox="0 0 18 18" className="h-[1rem] w-[1rem]" fill="none" aria-hidden="true">
          <path
            d="M9 3.5C5.96 3.5 3.5 5.96 3.5 9C3.5 12.04 5.96 14.5 9 14.5C9.75 14.5 10.25 13.95 10.25 13.3C10.25 12.95 10.1 12.65 9.9 12.4C9.7 12.15 9.6 11.85 9.6 11.5C9.6 10.8 10.15 10.25 10.85 10.25H12.25C13.5 10.25 14.5 9.25 14.5 8C14.5 5.5 12.04 3.5 9 3.5Z"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <circle cx="6.5" cy="8.25" r="0.7" fill="currentColor" />
          <circle cx="8.75" cy="6.25" r="0.7" fill="currentColor" />
          <circle cx="11.25" cy="7.25" r="0.7" fill="currentColor" />
        </svg>
      );
    case 'hook-boost':
      return (
        <svg viewBox="0 0 18 18" className="h-[1rem] w-[1rem]" fill="none" aria-hidden="true">
          <path
            d="M10.5 3.75C12.5 3.75 14.25 5.5 14.25 7.5C14.25 10.25 11.25 12.75 8.5 13.75L5.25 10.5C6.25 7.75 8.75 3.75 10.5 3.75Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path
            d="M4.25 13.75L6 12"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function AiExtrasStepContent({
  selectedExtras,
  onToggleExtra,
  onCancel,
  onNext,
}: AiExtrasStepContentProps) {
  return (
    <div>
      <DialogTitle className="text-[1.125rem] font-semibold tracking-[-0.01em] text-[var(--color-text-primary)] sm:text-[1.25rem]">
        Add{' '}
        <span className="inline-block -rotate-1 font-display font-extrabold tracking-[0.03em] text-[var(--color-accent-highlight)] uppercase">
          AI EXTRAS
        </span>{' '}
        <span className="text-base font-normal text-[var(--color-text-muted)]">(optional)</span>
      </DialogTitle>
      <DialogDescription className="mt-[0.25rem] text-xs text-[var(--color-text-muted)]">
        Enhance your captions with a few powerful tools. Can be changed later.
      </DialogDescription>

      <div className="mt-[1.25rem] space-y-[0.5rem]">
        {AI_EXTRA_OPTIONS.map((option) => {
          const isEnabled = selectedExtras.includes(option.id);
          return (
            <div
              key={option.id}
              className={cn(
                'flex items-center justify-between gap-[0.875rem] rounded-[var(--radius-lg)] border px-[0.875rem] py-[0.6875rem] transition-colors',
                isEnabled
                  ? 'border-[var(--color-border-primary)]/50 bg-[var(--color-surface)]'
                  : 'border-[var(--color-border-subtle)] bg-[var(--color-surface)]/80',
              )}
            >
              <div className="flex min-w-0 items-center gap-[0.75rem]">
                <span
                  aria-hidden="true"
                  className="inline-flex h-[2rem] w-[2rem] shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-stepper-icon-bg)] text-[var(--color-primary)]"
                >
                  {renderExtraIcon(option.id)}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-[0.5rem]">
                    <p className="text-xs font-semibold text-[var(--color-text-primary)]">
                      {option.title}
                    </p>
                    {option.isNew ? (
                      <Badge
                        variant="inverse"
                        className="bg-[var(--color-primary)] px-[0.4375rem] py-[0.0625rem] text-[0.625rem] font-bold text-[var(--color-text-inverse)]"
                      >
                        New
                      </Badge>
                    ) : null}
                  </div>
                  <p className="mt-[0.0625rem] truncate text-2xs text-[var(--color-text-muted)]">
                    {option.description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={isEnabled}
                aria-label={option.title}
                onClick={() => {
                  onToggleExtra(option.id);
                }}
                className={cn(
                  'relative inline-flex h-[1.375rem] w-[2.375rem] shrink-0 cursor-pointer items-center rounded-[var(--radius-full)] p-[0.1875rem] transition-colors',
                  isEnabled ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-surface-hover)]',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'h-[1rem] w-[1rem] rounded-[var(--radius-full)] bg-[var(--color-surface-inverse)] shadow-xs transition-transform',
                    isEnabled ? 'translate-x-[1rem]' : 'translate-x-0',
                  )}
                />
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-[1.5rem] flex items-center justify-end gap-[0.625rem]">
        <Button variant="secondary" size="md" onClick={onCancel} className="px-[1rem]">
          <ArrowLeftIcon />
          <span>Cancel</span>
        </Button>
        <Button variant="primary" size="md" onClick={onNext} className="px-[1.125rem]">
          <span>Continue</span>
          <ArrowRightIcon />
        </Button>
      </div>
    </div>
  );
}
