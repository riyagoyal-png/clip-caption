/**
 * Small AI sparkle icon indicating AI-powered editor toggles that align with AI Extras.
 */
export function AiFeatureBadge() {
  return (
    <span
      role="img"
      aria-label="AI feature"
      title="AI feature"
      className="inline-flex shrink-0 items-center justify-center text-[var(--color-primary)]"
    >
      <svg viewBox="0 0 16 16" className="h-[0.875rem] w-[0.875rem]" fill="none" aria-hidden="true">
        <path
          d="M6.75 1.75L7.9 5.1L11.25 6.25L7.9 7.4L6.75 10.75L5.6 7.4L2.25 6.25L5.6 5.1L6.75 1.75Z"
          fill="currentColor"
        />
        <path
          d="M12.25 9.25L12.85 10.9L14.5 11.5L12.85 12.1L12.25 13.75L11.65 12.1L10 11.5L11.65 10.9L12.25 9.25Z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}
