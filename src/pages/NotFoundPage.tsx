import { useEffect } from 'react';
import { Link } from 'react-router';

import { Button } from '@/shared/ui/Button';

export function NotFoundPage() {
  useEffect(() => {
    document.title = 'ClipCaption — Page Not Found';
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-canvas)] px-[1.5rem] text-center text-[var(--color-text-primary)]">
      <p className="text-xs font-bold tracking-widest text-[var(--color-primary)] uppercase">404</p>
      <h1 className="mt-[0.5rem] text-xl font-bold">Page not found</h1>
      <p className="mt-[0.375rem] max-w-[24rem] text-sm text-[var(--color-text-muted)]">
        Only the Home Page is included in this prototype. Return home to continue exploring.
      </p>
      <Link to="/" className="mt-[1.25rem]">
        <Button variant="primary">Back to Home</Button>
      </Link>
    </main>
  );
}
