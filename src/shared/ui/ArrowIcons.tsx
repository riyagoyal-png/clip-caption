import { cn } from '@/shared/lib/cn';

interface ArrowIconProps {
  className?: string;
}

export function ArrowRightIcon({ className }: ArrowIconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={cn('h-[0.875rem] w-[0.875rem] shrink-0', className)}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.25 8H12.75M12.75 8L9 4.25M12.75 8L9 11.75"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowLeftIcon({ className }: ArrowIconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={cn('h-[0.875rem] w-[0.875rem] shrink-0', className)}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12.75 8H3.25M3.25 8L7 4.25M3.25 8L7 11.75"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
