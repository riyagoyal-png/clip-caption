import {
  CAPTION_LANGUAGE_OPTIONS,
  SPOKEN_LANGUAGE_OPTIONS,
  type LanguageOption,
} from '@/features/home/model/uploadSetupTypes';
import { ArrowRightIcon } from '@/shared/ui/ArrowIcons';
import { Button } from '@/shared/ui/Button';
import { DialogDescription, DialogTitle } from '@/shared/ui/Dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/ui/DropdownMenu';

interface LanguageSelectFieldProps {
  id: string;
  label: string;
  hint: string;
  valueId: string;
  options: LanguageOption[];
  onChange: (valueId: string) => void;
}

function LanguageSelectField({
  id,
  label,
  hint,
  valueId,
  options,
  onChange,
}: LanguageSelectFieldProps) {
  const activeOption = options.find((item) => item.id === valueId) ?? options[0];

  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-[var(--color-text-primary)]">
        {label} <span className="font-normal text-[var(--color-text-muted)]">{hint}</span>
      </label>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button
            id={id}
            type="button"
            className="mt-[0.5rem] flex h-[2.75rem] w-full cursor-pointer items-center justify-between gap-[0.75rem] rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-[0.875rem] text-left text-xs text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-border-default)]"
          >
            <span className="flex min-w-0 items-center gap-[0.625rem]">
              <svg
                viewBox="0 0 18 18"
                className="h-[1rem] w-[1rem] shrink-0 text-[var(--color-text-muted)]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3.5 5.25H9.25M6.38 4V5.25M4.75 5.25C5.05 7.2 6.1 8.85 7.75 9.9M8 5.25C7.65 7.25 6.5 8.95 4.75 10.1"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
                <path
                  d="M9.75 13.75L12 8.5L14.25 13.75M10.45 12.25H13.55"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="truncate font-medium text-[var(--color-text-secondary)]">
                {activeOption?.label ?? ''}
              </span>
            </span>

            <svg
              viewBox="0 0 16 16"
              className="h-[0.875rem] w-[0.875rem] shrink-0 text-[var(--color-text-muted)]"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 6L8 10L12 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="start" className="w-[var(--radix-dropdown-menu-trigger-width)]">
          {options.map((option) => (
            <DropdownMenuItem
              key={option.id}
              onSelect={() => {
                onChange(option.id);
              }}
              className={
                option.id === valueId
                  ? 'bg-[var(--color-surface-elevated)] font-semibold text-[var(--color-primary)]'
                  : undefined
              }
            >
              {option.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

interface LanguageStepContentProps {
  spokenLanguageId: string;
  captionLanguageId: string;
  onSpokenLanguageChange: (languageId: string) => void;
  onCaptionLanguageChange: (languageId: string) => void;
  onCancel: () => void;
  onNext: () => void;
}

export function LanguageStepContent({
  spokenLanguageId,
  captionLanguageId,
  onSpokenLanguageChange,
  onCaptionLanguageChange,
  onCancel,
  onNext,
}: LanguageStepContentProps) {
  return (
    <div>
      <DialogTitle className="text-[1.125rem] font-semibold tracking-[-0.01em] text-[var(--color-text-primary)] sm:text-[1.25rem]">
        Choose video{' '}
        <span className="inline-block -rotate-1 font-display font-extrabold tracking-[0.03em] text-[var(--color-accent-highlight)] uppercase">
          LANGUAGE...
        </span>
      </DialogTitle>
      <DialogDescription className="mt-[0.25rem] text-xs text-[var(--color-text-muted)]">
        Select/change the language spoken in your video and the caption language.
      </DialogDescription>

      <div className="mt-[1.5rem] space-y-[1.125rem]">
        <LanguageSelectField
          id="spoken-language-select"
          label="Spoken language"
          hint="(Audio in video)"
          valueId={spokenLanguageId}
          options={SPOKEN_LANGUAGE_OPTIONS}
          onChange={onSpokenLanguageChange}
        />

        <LanguageSelectField
          id="caption-language-select"
          label="Caption language"
          hint="(Audio in video)"
          valueId={captionLanguageId}
          options={CAPTION_LANGUAGE_OPTIONS}
          onChange={onCaptionLanguageChange}
        />
      </div>

      <div className="mt-[2.25rem] flex items-center justify-end gap-[0.625rem]">
        <Button variant="secondary" size="md" onClick={onCancel} className="px-[1.125rem]">
          Cancel
        </Button>
        <Button variant="primary" size="md" onClick={onNext} className="px-[1.125rem]">
          <span>Continue</span>
          <ArrowRightIcon />
        </Button>
      </div>
    </div>
  );
}
