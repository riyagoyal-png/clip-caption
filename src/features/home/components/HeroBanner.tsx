import { HeroPreviewMockup } from '@/features/home/components/HeroPreviewMockup';

interface HeroBannerProps {
  onDismiss: () => void;
}

export function HeroBanner({ onDismiss }: HeroBannerProps) {
  return (
    <section
      aria-label="AI video editing overview"
      className="relative rounded-[var(--radius-2xl)] border-[1.5px] border-[var(--color-border-primary)]/80 bg-[linear-gradient(105deg,var(--color-hero-start)_0%,var(--color-hero-mid)_55%,var(--color-hero-end)_100%)] px-[1.25rem] py-[1.375rem] shadow-[var(--shadow-hero-glow)] sm:px-[2rem] sm:py-[1.5rem]"
    >
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss promo banner"
        className="absolute top-[0.625rem] right-[0.625rem] z-30 inline-flex h-[1.5rem] w-[1.5rem] cursor-pointer items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-surface-inverse)] text-[var(--color-text-inverse)] shadow-[var(--shadow-card)] transition-transform hover:scale-105 sm:-top-[0.5rem] sm:-right-[0.5rem]"
      >
        <svg viewBox="0 0 14 14" className="h-[0.75rem] w-[0.75rem]" aria-hidden="true">
          <path
            d="M3.75 3.75l6.5 6.5m0-6.5l-6.5 6.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <div className="flex flex-col items-center justify-between gap-[1.5rem] md:flex-row">
        <div className="max-w-[30rem] text-center md:text-left">
          <p className="text-2xs font-bold italic tracking-[0.06em] text-[var(--color-primary)] uppercase">
            AI VIDEO EDITING, MADE SIMPLE
          </p>
          <h1 className="mt-[0.5rem] text-[1.625rem] leading-[1.15] font-bold tracking-[-0.02em] text-[var(--color-text-on-accent)] sm:text-hero">
            Turn raw{' '}
            <span className="inline-block -rotate-2 font-display font-extrabold tracking-[0.02em] text-[var(--color-accent-highlight)] uppercase">
              VIDEOS
            </span>{' '}
            into content worth watching.
          </h1>
          <p className="mt-[0.625rem] text-sm leading-[1.5] text-[var(--color-text-secondary)]">
            Edit, style and enhance your videos with AI — from captions and effects to audio and
            B-roll, all in one place.
          </p>
        </div>

        <HeroPreviewMockup />
      </div>
    </section>
  );
}
