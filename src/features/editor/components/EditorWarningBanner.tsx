interface EditorWarningBannerProps {
  onGetMinutes: () => void;
}

export function EditorWarningBanner({ onGetMinutes }: EditorWarningBannerProps) {
  return (
    <div
      role="status"
      className="mx-[0.75rem] mt-[0.5rem] flex shrink-0 flex-wrap items-center justify-between gap-[0.625rem] rounded-[var(--radius-lg)] bg-[var(--color-editor-warning-bg)] px-[0.875rem] py-[0.375rem] text-[var(--color-editor-warning-text)] sm:mx-[1rem]"
    >
      <div className="flex items-center gap-[0.625rem]">
        <svg
          viewBox="0 0 20 20"
          className="h-[1.0625rem] w-[1.0625rem] shrink-0"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10 6.25V10.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="10" cy="13.5" r="0.9" fill="currentColor" />
        </svg>
        <div className="leading-tight">
          <p className="text-xs font-bold">You&apos;re out of minutes</p>
          <p className="text-2xs opacity-85">This video needs 1:33 · you have 0:27</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onGetMinutes}
        className="shrink-0 cursor-pointer rounded-[var(--radius-full)] bg-[var(--color-canvas)] px-[0.875rem] py-[0.3125rem] text-2xs font-semibold text-[var(--color-text-on-accent)] transition-opacity hover:opacity-90"
      >
        Get minutes
      </button>
    </div>
  );
}
