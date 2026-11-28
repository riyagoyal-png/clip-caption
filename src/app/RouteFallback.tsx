import { Skeleton } from '@/shared/ui/Skeleton';

export function RouteFallback() {
  return (
    <div className="min-h-screen bg-[var(--color-canvas)] p-[1.5rem]">
      <Skeleton className="h-[11rem] w-full rounded-[var(--radius-2xl)]" />
      <Skeleton className="mt-[1.5rem] h-[12rem] w-full rounded-[var(--radius-xl)]" />
    </div>
  );
}
