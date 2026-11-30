import toast from 'react-hot-toast';

import {
  canNavigateToWizardStep,
  type UploadWizardStep,
} from '@/features/home/model/uploadSetupTypes';
import { cn } from '@/shared/lib/cn';

import type { ReactNode } from 'react';

interface StepMeta {
  id: UploadWizardStep;
  label: string;
  compactCompletedLabel?: string;
  icon: ReactNode;
}

const STEP_ITEMS: StepMeta[] = [
  {
    id: 'upload',
    label: 'Upload',
    icon: (
      <svg
        viewBox="0 0 18 18"
        className="h-[0.9375rem] w-[0.9375rem]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M5.25 13.25H13C14.38 13.25 15.5 12.13 15.5 10.75C15.5 9.48 14.55 8.43 13.32 8.27C12.92 6.26 11.15 4.75 9.03 4.75C6.62 4.75 4.66 6.71 4.66 9.12C4.66 9.31 4.67 9.49 4.7 9.67C3.48 9.93 2.5 10.99 2.5 12.25C2.5 12.8 2.95 13.25 3.5 13.25H5.25Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M9 12.5V8.25M9 8.25L7.25 10M9 8.25L10.75 10"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'language',
    label: 'Video Language',
    compactCompletedLabel: 'Language',
    icon: (
      <svg
        viewBox="0 0 18 18"
        className="h-[0.9375rem] w-[0.9375rem]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3.5 5.25H9.25M6.38 4V5.25M4.75 5.25C5.05 7.2 6.1 8.85 7.75 9.9M8 5.25C7.65 7.25 6.5 8.95 4.75 10.1"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M9.75 13.75L12 8.5L14.25 13.75M10.45 12.25H13.55"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'extras',
    label: 'AI Extras',
    icon: (
      <svg
        viewBox="0 0 18 18"
        className="h-[0.9375rem] w-[0.9375rem]"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4.25 13.75L11.75 6.25M10.5 5L13 7.5M5.25 4.25L5.7 5.45L6.9 5.9L5.7 6.35L5.25 7.55L4.8 6.35L3.6 5.9L4.8 5.45L5.25 4.25Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'editor',
    label: 'Editor',
    icon: (
      <svg
        viewBox="0 0 18 18"
        className="h-[0.9375rem] w-[0.9375rem]"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="4"
          width="12"
          height="9.25"
          rx="2.25"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M6.25 7.5H11.75M6.25 10H9.75"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

interface UploadStepperHeaderProps {
  currentStep: UploadWizardStep;
  isUploadReady: boolean;
  onStepSelect: (step: UploadWizardStep) => void;
}

export function UploadStepperHeader({
  currentStep,
  isUploadReady,
  onStepSelect,
}: UploadStepperHeaderProps) {
  const currentIndex = STEP_ITEMS.findIndex((item) => item.id === currentStep);

  return (
    <nav
      aria-label="Upload workflow steps"
      className="border-b border-[var(--color-border-subtle)] px-[1rem] py-[0.875rem] sm:px-[1.5rem]"
    >
      <ol className="grid grid-cols-2 gap-[0.625rem] sm:flex sm:items-center sm:justify-between sm:gap-[0.5rem]">
        {STEP_ITEMS.map((step, index) => {
          const isActive = step.id === currentStep;
          const isCompleted = index < currentIndex;
          const isAllowed = canNavigateToWizardStep(step.id, currentStep, isUploadReady);
          const displayLabel =
            currentStep === 'editor' && isCompleted && step.compactCompletedLabel
              ? step.compactCompletedLabel
              : step.label;

          return (
            <li
              key={step.id}
              className={cn(
                'flex items-center',
                index < STEP_ITEMS.length - 1 ? 'sm:flex-1' : 'sm:shrink-0',
              )}
            >
              <button
                type="button"
                aria-current={isActive ? 'step' : undefined}
                onClick={() => {
                  if (isAllowed) {
                    onStepSelect(step.id);
                  } else {
                    toast('Complete the current step first to proceed.');
                  }
                }}
                className={cn(
                  'flex w-full shrink-0 cursor-pointer items-center gap-[0.5rem] rounded-[var(--radius-lg)] px-[0.625rem] py-[0.375rem] text-left transition-colors sm:w-auto',
                  isActive
                    ? 'border border-[var(--color-stepper-active-border)] bg-[linear-gradient(90deg,var(--color-stepper-active-bg)_0%,transparent_100%)]'
                    : isAllowed
                      ? 'hover:bg-[var(--color-surface-elevated)]/60'
                      : 'opacity-70',
                )}
              >
                <span
                  className={cn(
                    'inline-flex h-[1.5rem] w-[1.5rem] shrink-0 items-center justify-center rounded-[var(--radius-sm)]',
                    isActive
                      ? 'bg-[var(--color-surface-inverse)] text-[var(--color-text-inverse)]'
                      : 'bg-[var(--color-stepper-icon-bg)] text-[var(--color-primary)]',
                  )}
                >
                  {isCompleted ? (
                    <svg
                      viewBox="0 0 14 14"
                      className="h-[0.75rem] w-[0.75rem]"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 7.25L5.75 10L11 4.25"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    step.icon
                  )}
                </span>
                <span
                  className={cn(
                    'truncate text-xs font-medium',
                    isActive
                      ? 'font-semibold text-[var(--color-text-primary)]'
                      : 'text-[var(--color-text-secondary)]',
                  )}
                >
                  {displayLabel}
                </span>
              </button>

              {index < STEP_ITEMS.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="mx-[0.5rem] hidden h-px min-w-[1.25rem] flex-1 border-t border-dashed border-[var(--color-stepper-connector)] sm:block"
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
