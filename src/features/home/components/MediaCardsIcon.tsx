import { cn } from '@/shared/lib/cn';

interface MediaCardsIconProps {
  className?: string;
  backFillVar?: string;
}

export function MediaCardsIcon({
  className,
  backFillVar = 'var(--color-surface-elevated)',
}: MediaCardsIconProps) {
  return (
    <svg
      viewBox="0 0 64 46"
      className={cn('h-[2.625rem] w-[3.75rem]', className)}
      fill="none"
      aria-hidden="true"
    >
      <g transform="rotate(-10 22 24)">
        <rect
          x="7"
          y="8"
          width="28"
          height="28"
          rx="6"
          fill={backFillVar}
          stroke="var(--color-text-secondary)"
          strokeWidth="1.4"
        />
        <rect
          x="13"
          y="14"
          width="16"
          height="16"
          rx="3"
          stroke="var(--color-text-secondary)"
          strokeWidth="1.2"
        />
        <path d="M18.5 19.5L23.5 22L18.5 24.5V19.5Z" fill="var(--color-text-secondary)" />
      </g>
      <g transform="rotate(10 42 22)">
        <rect x="29" y="6" width="28" height="28" rx="6" fill="var(--color-primary)" />
        <rect
          x="35"
          y="12"
          width="16"
          height="16"
          rx="3"
          stroke="var(--color-text-inverse)"
          strokeWidth="1.4"
        />
        <path d="M40.5 17.5L45.5 20L40.5 22.5V17.5Z" fill="var(--color-text-inverse)" />
      </g>
    </svg>
  );
}
