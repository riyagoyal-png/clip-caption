import { useState } from 'react';
import toast from 'react-hot-toast';

import { cn } from '@/shared/lib/cn';

type EditingToolOption = 'Captions' | 'Effects' | 'Audio & SFX';

const EDITING_TOOLS: EditingToolOption[] = ['Captions', 'Effects', 'Audio & SFX'];

export function HeroPreviewMockup() {
  const [selectedTool, setSelectedTool] = useState<EditingToolOption>('Captions');

  return (
    <div className="relative flex max-w-full items-center justify-center overflow-hidden py-[0.5rem] sm:overflow-visible sm:py-0">
      <div className="relative flex origin-center scale-[0.82] items-center sm:scale-100">
        {/* Decorative cyan motion burst lines matching top-left of tilted video card */}
        <svg
          viewBox="0 0 26 26"
          className="pointer-events-none absolute -top-[0.625rem] -left-[1.25rem] h-[1.5rem] w-[1.5rem] text-[var(--color-primary)]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M14 3L11.5 9M4.5 9.5L9.5 12M3 17.5L8.5 16.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        {/* Left tilted vertical video preview card */}
        <div className="relative z-10 flex aspect-[9/13] w-[8.75rem] -rotate-6 flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] border-[1.5px] border-[var(--color-text-secondary)]/55 bg-[var(--color-media-studio-dark)] p-[0.5rem] shadow-[var(--shadow-floating)] sm:w-[9.5rem]">
          <img
            src="/assets/hero-creator.jpg"
            alt="Content creator speaking into a studio microphone"
            width={152}
            height={220}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,14,18,0.35)_0%,transparent_40%,var(--color-scrim-bottom)_100%)]"
          />

          <div className="relative z-10 flex items-start justify-end">
            <button
              type="button"
              aria-label="Preview options"
              onClick={() => {
                toast('Sample preview: 0:32 vertical reel');
              }}
              className="flex h-[1.25rem] w-[1.25rem] cursor-pointer items-center justify-center rounded-[var(--radius-full)] bg-[var(--color-overlay-pill)] text-2xs text-[var(--color-text-primary)]"
            >
              ···
            </button>
          </div>

          {/* Bottom caption overlay + mini video bar */}
          <div className="relative z-10 mt-auto">
            <p className="text-center text-[0.75rem] leading-[1.15] font-extrabold drop-shadow">
              <span className="block text-[var(--color-accent-highlight-bright)]">
                Add Captions
              </span>
              <span className="block text-[var(--color-text-on-accent)]">
                that match your style
              </span>
            </p>

            <div className="mt-[0.375rem] flex items-center justify-between gap-[0.25rem] rounded-[var(--radius-sm)] bg-[var(--color-overlay-scrim)] px-[0.375rem] py-[0.25rem] text-[0.5625rem] text-[var(--color-text-on-accent)]">
              <span className="flex items-center gap-[0.25rem]">
                <span aria-hidden="true">▶</span>
                <span>0:00 / 0:32</span>
              </span>
              <span aria-hidden="true">[ ]</span>
            </div>
          </div>
        </div>

        {/* Right tilted Editing Tools UI card */}
        <div className="relative z-20 -ml-[1.125rem] w-[8.5rem] rotate-6 rounded-[var(--radius-xl)] border border-[var(--color-hero-card-border)] bg-[var(--color-hero-card-bg)]/95 p-[0.625rem] shadow-[var(--shadow-floating)] sm:w-[9.25rem]">
          <div className="mb-[0.5rem] flex items-center gap-[0.375rem]">
            <span className="inline-flex h-[1.125rem] w-[1.125rem] items-center justify-center rounded-[var(--radius-xs)] bg-[var(--color-primary-muted)] text-[0.5625rem] font-bold text-[var(--color-primary)]">
              Aa
            </span>
            <span className="text-2xs font-semibold text-[var(--color-text-primary)]">
              Editing Tools
            </span>
          </div>

          <div className="space-y-[0.3125rem]">
            {EDITING_TOOLS.map((tool) => {
              const isSelected = selectedTool === tool;
              return (
                <button
                  key={tool}
                  type="button"
                  onClick={() => {
                    setSelectedTool(tool);
                    toast(`${tool} preview selected`);
                  }}
                  className={cn(
                    'relative flex w-full cursor-pointer items-center justify-center rounded-[var(--radius-md)] border px-[0.5rem] py-[0.3125rem] text-2xs font-medium transition-colors',
                    isSelected
                      ? 'border-[var(--color-primary)] bg-[var(--color-primary-muted)]/60 text-[var(--color-text-primary)]'
                      : 'border-[var(--color-border-subtle)] bg-[var(--color-surface)]/80 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
                  )}
                >
                  <span>{tool}</span>
                  {isSelected ? (
                    <svg
                      viewBox="0 0 16 16"
                      className="pointer-events-none absolute -right-[0.3125rem] -bottom-[0.4375rem] h-[0.9375rem] w-[0.9375rem] text-[var(--color-surface-inverse)] drop-shadow"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M3 2l9.5 5.5-4.3 1.2-1.9 4.3L3 2z" />
                    </svg>
                  ) : null}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              toast.success(`Applying ${selectedTool} with AI Edit`);
            }}
            className="mt-[0.5rem] w-full cursor-pointer rounded-[var(--radius-md)] bg-[var(--color-accent-highlight)] py-[0.3125rem] text-2xs font-bold text-[var(--color-text-inverse)] transition-opacity hover:opacity-90"
          >
            AI Edit
          </button>
        </div>
      </div>
    </div>
  );
}
