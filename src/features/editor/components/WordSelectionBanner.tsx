interface WordSelectionBannerProps {
  mode?: 'style' | 'font';
}

export function WordSelectionBanner({ mode = 'style' }: WordSelectionBannerProps) {
  const targetWord = mode === 'font' ? 'font' : 'style';

  return (
    <div
      role="status"
      className="mx-[0.75rem] mt-[0.5rem] flex flex-wrap items-center gap-[0.5rem] rounded-[var(--radius-lg)] border border-[var(--color-primary)] bg-[var(--color-stepper-active-bg)]/45 px-[0.875rem] py-[0.5rem] sm:mx-[1rem]"
    >
      <svg
        viewBox="0 0 18 18"
        className="h-[1rem] w-[1rem] shrink-0 text-[var(--color-primary)]"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2.5"
          y="2.5"
          width="10.5"
          height="9"
          rx="1.75"
          stroke="currentColor"
          strokeWidth="1.35"
        />
        <path d="M9.75 9.25L15 11.75L12.5 12.6L11.5 15L9.75 9.25Z" fill="currentColor" />
      </svg>
      <p className="text-xs font-semibold text-[var(--color-text-primary)]">
        Select the word/s you want to apply the {targetWord}?{' '}
        <span className="font-normal text-[var(--color-text-secondary)]">
          Click the word/s on the timeline to select.
        </span>
      </p>
    </div>
  );
}
