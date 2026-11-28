import { cn } from '@/shared/lib/cn';

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <div className={cn('inline-flex items-center gap-[0.625rem]', className)}>
      <svg
        viewBox="0 0 28 20"
        className="h-[1.25rem] w-[1.75rem] shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="1"
          y="4.5"
          width="15"
          height="11"
          rx="3.5"
          fill="var(--color-primary-muted)"
          stroke="var(--color-primary)"
          strokeWidth="1.5"
        />
        <rect x="11" y="3.5" width="16" height="13" rx="4" fill="var(--color-primary)" />
        <circle cx="15.5" cy="10" r="1.4" fill="var(--color-text-inverse)" />
      </svg>
      <span className="text-lg font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]">
        ClipCaption
      </span>
    </div>
  );
}
