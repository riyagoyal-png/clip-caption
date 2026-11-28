import { MAGIC_BENEFITS } from '@/features/home/model/homeTypes';
import { Badge } from '@/shared/ui/Badge';

import type { PreviewModalItem } from '@/features/home/model/homeTypes';

interface MagicShowcaseSectionProps {
  onPreviewSelect: (item: PreviewModalItem) => void;
}

export function MagicShowcaseSection({ onPreviewSelect }: MagicShowcaseSectionProps) {
  return (
    <section aria-labelledby="magic-showcase-heading">
      <div className="flex items-start gap-[0.625rem]">
        <svg
          viewBox="0 0 24 24"
          className="mt-[0.125rem] h-[1.25rem] w-[1.25rem] shrink-0 text-[var(--color-primary)]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M11 3L12.7 7.8L17.5 9.5L12.7 11.2L11 16L9.3 11.2L4.5 9.5L9.3 7.8L11 3Z"
            fill="currentColor"
          />
          <path
            d="M18 14L18.9 16.4L21.3 17.3L18.9 18.2L18 20.6L17.1 18.2L14.7 17.3L17.1 16.4L18 14Z"
            fill="currentColor"
          />
        </svg>

        <div>
          <h2
            id="magic-showcase-heading"
            className="text-md font-semibold text-[var(--color-text-primary)]"
          >
            See the Magic in Action
          </h2>
          <p className="mt-[0.125rem] text-xs text-[var(--color-text-muted)]">
            From raw footage to a polished, engaging video with AI.
          </p>
        </div>
      </div>

      <div className="mt-[1rem] flex flex-col gap-[1.25rem] lg:flex-row lg:items-center">
        <div className="relative grid flex-1 grid-cols-1 gap-[0.875rem] sm:grid-cols-2">
          {/* Before card */}
          <button
            type="button"
            onClick={() => {
              onPreviewSelect({
                title: 'Before — Raw Footage',
                subtitle: 'Unedited studio recording prior to AI captions and enhancements.',
                badgeText: 'Before',
                previewImageUrl: '/assets/magic-before.svg',
                assetNote: 'Raw studio recording preview',
              });
            }}
            className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-media-raw)] text-left transition-transform hover:scale-[1.01]"
          >
            <img
              src="/assets/magic-before.svg"
              alt="Raw unedited studio camera footage"
              width={640}
              height={400}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[var(--color-overlay-scrim)]/35"
            />

            <span className="absolute top-[0.625rem] left-[0.625rem] z-10">
              <Badge variant="overlay">Before</Badge>
            </span>

            <div className="relative z-10 flex h-full w-full items-center justify-center">
              <span className="flex h-[2.5rem] w-[2.5rem] items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-overlay-pill)] text-[var(--color-text-on-accent)] transition-transform group-hover:scale-110">
                <svg
                  viewBox="0 0 16 16"
                  className="ml-[0.125rem] h-[1rem] w-[1rem]"
                  aria-hidden="true"
                >
                  <path d="M4.5 3.25L12.5 8L4.5 12.75V3.25Z" fill="currentColor" />
                </svg>
              </span>
            </div>
          </button>

          {/* Center arrow connector */}
          <div
            aria-hidden="true"
            className="pointer-events-none z-20 mx-auto -my-[0.5rem] flex h-[2.125rem] w-[2.125rem] rotate-90 items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-surface-inverse)] text-[var(--color-text-inverse)] shadow-[var(--shadow-floating)] sm:absolute sm:top-1/2 sm:left-1/2 sm:my-0 sm:h-[2.375rem] sm:w-[2.375rem] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rotate-0"
          >
            <svg viewBox="0 0 20 20" className="h-[1.125rem] w-[1.125rem]" fill="none">
              <path
                d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* After card */}
          <button
            type="button"
            onClick={() => {
              onPreviewSelect({
                title: 'After — AI Polished Video',
                subtitle: 'Includes styled captions, visual effects, and enhanced audio.',
                badgeText: 'After',
                captionPreview: 'MAKE YOUR VIDEOS STAND OUT',
                previewImageUrl: '/assets/magic-after.svg',
                assetNote: 'AI enhanced video preview',
              });
            }}
            className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-media-warm)] text-left transition-transform hover:scale-[1.01]"
          >
            <img
              src="/assets/magic-after.svg"
              alt="Enhanced warm-lit studio footage with captions"
              width={640}
              height={400}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,var(--color-scrim-bottom)_100%)]"
            />

            <span className="absolute top-[0.625rem] left-[0.625rem] z-10">
              <Badge variant="inverse">After</Badge>
            </span>

            <div className="relative z-10 flex h-full w-full items-center justify-center">
              <span className="flex h-[2.5rem] w-[2.5rem] items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-overlay-pill)] text-[var(--color-text-on-accent)] transition-transform group-hover:scale-110">
                <svg
                  viewBox="0 0 16 16"
                  className="ml-[0.125rem] h-[1rem] w-[1rem]"
                  aria-hidden="true"
                >
                  <path d="M4.5 3.25L12.5 8L4.5 12.75V3.25Z" fill="currentColor" />
                </svg>
              </span>
            </div>

            <p className="pointer-events-none absolute right-[0.75rem] bottom-[0.625rem] left-[0.75rem] z-10 text-center text-[0.875rem] leading-[1.15] font-black tracking-wide text-[var(--color-accent-highlight)] uppercase drop-shadow">
              MAKE YOUR
              <br />
              VIDEOS STAND OUT
            </p>
          </button>
        </div>

        {/* Right 4-item checklist */}
        <ul className="grid grid-cols-2 gap-x-[1.5rem] gap-y-[0.75rem] lg:w-[11.5rem] lg:shrink-0 lg:grid-cols-1">
          {MAGIC_BENEFITS.map((benefit) => (
            <li
              key={benefit}
              className="flex items-center gap-[0.625rem] text-xs font-medium text-[var(--color-text-primary)]"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-[1.125rem] w-[1.125rem] shrink-0 items-center justify-center rounded-[var(--radius-xs)] bg-[var(--color-primary)] text-[var(--color-text-inverse)]"
              >
                <svg viewBox="0 0 12 12" className="h-[0.75rem] w-[0.75rem]" fill="none">
                  <path
                    d="M2.5 6.25L4.75 8.5L9.5 3.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
