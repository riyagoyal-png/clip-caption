import { useEffect, useRef, useState } from 'react';

import { DialogDescription, DialogTitle } from '@/shared/ui/Dialog';

interface EditorStepContentProps {
  isSaving: boolean;
  onReadyToOpenEditor: () => void;
}

const INITIAL_PREPARE_PERCENT = 40;
const PREPARE_TICK_MS = 120;
const PREPARE_INCREMENT = 20;

export function EditorStepContent({ isSaving, onReadyToOpenEditor }: EditorStepContentProps) {
  const [preparePercent, setPreparePercent] = useState(INITIAL_PREPARE_PERCENT);
  const onReadyRef = useRef(onReadyToOpenEditor);
  onReadyRef.current = onReadyToOpenEditor;

  useEffect(() => {
    setPreparePercent(INITIAL_PREPARE_PERCENT);
    let completed = false;
    let finishTimeoutId: number | undefined;

    const intervalId = window.setInterval(() => {
      setPreparePercent((current) => {
        const next = Math.min(100, current + PREPARE_INCREMENT);
        if (next >= 100 && !completed) {
          completed = true;
          window.clearInterval(intervalId);
          finishTimeoutId = window.setTimeout(() => {
            onReadyRef.current();
          }, 120);
        }
        return next;
      });
    }, PREPARE_TICK_MS);

    return () => {
      window.clearInterval(intervalId);
      if (finishTimeoutId !== undefined) {
        window.clearTimeout(finishTimeoutId);
      }
    };
  }, []);

  const remainingSeconds = Math.max(0, Math.ceil(((100 - preparePercent) / 60) * 6));

  return (
    <div className="py-[1.5rem] text-center sm:py-[2rem]">
      <div className="mx-auto inline-flex h-[3rem] w-[3rem] items-center justify-center rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-stepper-icon-bg)] text-[var(--color-primary)]">
        <svg viewBox="0 0 24 24" className="h-[1.5rem] w-[1.5rem]" fill="none" aria-hidden="true">
          <rect
            x="3.5"
            y="6"
            width="17"
            height="13"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path d="M3.5 10H20.5M8 6L10 10M13.5 6L15.5 10" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="11.5" cy="14.5" r="2" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M13 16L14.5 17.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <DialogTitle className="mt-[1.125rem] text-[1.125rem] font-semibold tracking-[-0.01em] text-[var(--color-text-primary)] sm:text-[1.25rem]">
        Preparing your{' '}
        <span className="inline-block -rotate-1 font-display font-extrabold tracking-[0.03em] text-[var(--color-accent-highlight)] uppercase">
          VIDEO...
        </span>
      </DialogTitle>
      <DialogDescription className="mt-[0.25rem] text-xs text-[var(--color-text-muted)]">
        AI is editing your video using smart intelligence. This may take a few minutes.
      </DialogDescription>

      {/* Progress bar with inline percentage pill matching Figma Image 1 */}
      <div className="mx-auto mt-[1.5rem] max-w-[27.5rem]">
        <div
          role="progressbar"
          aria-label="Preparing video for editor"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={preparePercent}
          className="relative flex h-[0.6875rem] w-full items-center rounded-[var(--radius-full)] bg-[var(--color-progress-track)]"
        >
          <div
            className="h-full rounded-[var(--radius-full)] bg-[linear-gradient(90deg,var(--color-primary)_0%,var(--color-progress-mid)_58%,var(--color-accent-highlight)_100%)] transition-[width] duration-150 ease-out"
            style={{ width: `${String(preparePercent)}%` }}
          />
          <span className="relative -ml-[1.125rem] inline-flex h-[1.375rem] items-center justify-center rounded-[var(--radius-full)] border border-[var(--color-status-pill-border)] bg-[var(--color-status-pill-bg)] px-[0.625rem] text-2xs font-semibold text-[var(--color-text-primary)] tabular-nums shadow-xs">
            {preparePercent}%
          </span>
        </div>

        <div className="mt-[1.375rem] flex justify-center">
          <div className="inline-flex items-center rounded-[var(--radius-full)] border border-[var(--color-status-pill-border)] bg-[var(--color-status-pill-bg)] px-[1rem] py-[0.375rem] text-xs font-medium text-[var(--color-text-primary)]">
            {isSaving
              ? 'Opening video editor...'
              : "Keep this window open. We'll directly open the video editor automatically."}
          </div>
        </div>

        <p className="mt-[0.875rem] inline-flex items-center justify-center gap-[0.375rem] text-2xs text-[var(--color-text-secondary)]">
          <svg
            viewBox="0 0 16 16"
            className="h-[0.875rem] w-[0.875rem] text-[var(--color-primary)]"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.25" />
            <path
              d="M8 5V8.25L10.25 9.5"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          </svg>
          <span className="tabular-nums">
            {preparePercent >= 100 ? 'Ready' : `~${String(remainingSeconds)} sec remaining`}
          </span>
        </p>
      </div>
    </div>
  );
}
