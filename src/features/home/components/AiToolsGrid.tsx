import { AI_TOOL_ITEMS } from '@/features/home/model/homeTypes';
import { cn } from '@/shared/lib/cn';

import type { AiToolItem, AiToolTheme } from '@/features/home/model/homeTypes';
import type { ReactNode } from 'react';

interface AiToolsGridProps {
  tools?: AiToolItem[];
  onToolSelect: (tool: AiToolItem) => void;
}

const THEME_CARD_CLASSES: Record<AiToolTheme, string> = {
  teal: 'border-[var(--color-card-teal-border)] bg-[linear-gradient(155deg,var(--color-card-teal-start)_0%,var(--color-card-teal-end)_100%)]',
  purple:
    'border-[var(--color-card-purple-border)] bg-[linear-gradient(155deg,var(--color-card-purple-start)_0%,var(--color-card-purple-end)_100%)]',
  amber:
    'border-[var(--color-card-amber-border)] bg-[linear-gradient(155deg,var(--color-card-amber-start)_0%,var(--color-card-amber-end)_100%)]',
  blue: 'border-[var(--color-card-blue-border)] bg-[linear-gradient(155deg,var(--color-card-blue-start)_0%,var(--color-card-blue-end)_100%)]',
};

const THEME_ICON_BG: Record<AiToolTheme, string> = {
  teal: 'bg-[var(--color-card-teal-icon-bg)] text-[var(--color-card-teal-icon)]',
  purple: 'bg-[var(--color-card-purple-icon-bg)] text-[var(--color-card-purple-icon)]',
  amber: 'bg-[var(--color-card-amber-icon-bg)] text-[var(--color-card-amber-icon)]',
  blue: 'bg-[var(--color-card-blue-icon-bg)] text-[var(--color-card-blue-icon)]',
};

function renderToolIcon(id: AiToolItem['id']): ReactNode {
  switch (id) {
    case 'auto-captions':
      return (
        <svg
          viewBox="0 0 20 20"
          className="h-[1.125rem] w-[1.125rem]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 5.5H11M7.5 4V5.5M5.5 5.5C5.8 7.8 7.1 9.7 9 10.9M9.5 5.5C9.1 7.8 7.7 9.8 5.5 11.2"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          <path
            d="M11 15.5L13.5 9.5L16 15.5M11.8 13.75H15.2"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'smart-edit':
      return (
        <svg
          viewBox="0 0 20 20"
          className="h-[1.125rem] w-[1.125rem]"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="6" cy="6.25" r="2" stroke="currentColor" strokeWidth="1.45" />
          <circle cx="6" cy="13.75" r="2" stroke="currentColor" strokeWidth="1.45" />
          <path
            d="M7.6 7.4L15.5 13.5M7.6 12.6L15.5 6.5"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'audio-enhance':
      return (
        <svg
          viewBox="0 0 20 20"
          className="h-[1.125rem] w-[1.125rem]"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 10V10.5M7 7V13M10 4.5V15.5M13 6.5V13.5M16 9V11"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'broll-suggestions':
      return (
        <svg
          viewBox="0 0 20 20"
          className="h-[1.125rem] w-[1.125rem]"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="3.5"
            y="4.5"
            width="13"
            height="11"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.45"
          />
          <path
            d="M6.75 4.5V15.5M13.25 4.5V15.5M3.5 8H6.75M3.5 12H6.75M13.25 8H16.5M13.25 12H16.5"
            stroke="currentColor"
            strokeWidth="1.35"
          />
        </svg>
      );
  }
}

function renderCardArtwork(theme: AiToolTheme): ReactNode {
  if (theme === 'teal') {
    return (
      <svg
        viewBox="0 0 120 72"
        className="pointer-events-none absolute top-0 right-0 h-[4.5rem] w-[7.5rem] opacity-40"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M15 48C38 48 45 20 72 22C92 24 102 38 120 26"
          stroke="var(--color-card-teal-icon)"
          strokeWidth="1.5"
        />
        <path
          d="M25 56C48 56 54 30 80 32C98 34 108 44 122 34"
          stroke="var(--color-card-teal-icon)"
          strokeWidth="1.2"
        />
      </svg>
    );
  }
  if (theme === 'purple') {
    return (
      <svg
        viewBox="0 0 120 72"
        className="pointer-events-none absolute top-0 right-0 h-[4.5rem] w-[7.5rem] opacity-45"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M18 46C40 46 48 16 74 20C94 23 102 42 122 22"
          stroke="var(--color-card-purple-icon)"
          strokeWidth="1.5"
        />
        <path
          d="M32 54C52 54 60 28 84 31C100 33 108 48 122 36"
          stroke="var(--color-card-purple-icon)"
          strokeWidth="1.2"
        />
      </svg>
    );
  }
  if (theme === 'amber') {
    return (
      <svg
        viewBox="0 0 120 72"
        className="pointer-events-none absolute top-0 right-0 h-[4.5rem] w-[7.5rem] opacity-35"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M15 44L34 40L52 24L72 34L94 14L120 28V52H15V44Z"
          fill="var(--color-card-amber-icon)"
          fillOpacity="0.24"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 120 72"
      className="pointer-events-none absolute top-0 right-0 h-[4.5rem] w-[7.5rem] opacity-35"
      fill="none"
      aria-hidden="true"
    >
      <g transform="rotate(-24 72 28)">
        <rect
          x="32"
          y="10"
          width="88"
          height="32"
          rx="4"
          stroke="var(--color-card-blue-icon)"
          strokeWidth="1.4"
        />
        <path
          d="M48 10V42M70 10V42M92 10V42"
          stroke="var(--color-card-blue-icon)"
          strokeWidth="1.2"
        />
      </g>
    </svg>
  );
}

export function AiToolsGrid({ tools = AI_TOOL_ITEMS, onToolSelect }: AiToolsGridProps) {
  return (
    <section aria-labelledby="ai-tools-heading">
      <div className="flex items-start gap-[0.625rem]">
        <svg
          viewBox="0 0 24 24"
          className="mt-[0.125rem] h-[1.25rem] w-[1.25rem] shrink-0 text-[var(--color-primary)]"
          fill="none"
          aria-hidden="true"
        >
          <path d="M13.2 2.5L5.5 13H11.5L10.8 21.5L18.5 11H12.5L13.2 2.5Z" fill="currentColor" />
        </svg>

        <div>
          <h2
            id="ai-tools-heading"
            className="text-md font-semibold text-[var(--color-text-primary)]"
          >
            Create More with AI
          </h2>
          <p className="mt-[0.125rem] text-xs text-[var(--color-text-muted)]">
            Powerful AI features that save time and make your videos stand out.
          </p>
        </div>
      </div>

      {tools.length === 0 ? (
        <p className="mt-[1rem] text-xs text-[var(--color-text-muted)]">
          No AI tools match your search query.
        </p>
      ) : (
        <div className="mt-[1rem] grid grid-cols-1 gap-[0.875rem] sm:grid-cols-2 xl:grid-cols-4">
          {tools.map((tool) => (
            <button
              key={tool.id}
              type="button"
              onClick={() => {
                onToolSelect(tool);
              }}
              className={cn(
                'relative flex min-h-[8.5rem] cursor-pointer flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] border p-[1rem] text-left transition-transform hover:-translate-y-[0.125rem]',
                THEME_CARD_CLASSES[tool.theme],
              )}
            >
              {renderCardArtwork(tool.theme)}

              <div
                className={cn(
                  'relative z-10 inline-flex h-[2.125rem] w-[2.125rem] items-center justify-center rounded-[var(--radius-md)]',
                  THEME_ICON_BG[tool.theme],
                )}
              >
                {renderToolIcon(tool.id)}
              </div>

              <div className="relative z-10 mt-[0.875rem]">
                <h3 className="text-base font-semibold text-[var(--color-text-primary)]">
                  {tool.title}
                </h3>
                <p className="mt-[0.25rem] text-xs leading-[1.4] text-[var(--color-text-secondary)]">
                  {tool.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
