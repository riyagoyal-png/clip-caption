import { Suspense, lazy } from 'react';
import { createBrowserRouter } from 'react-router';

import { RouteFallback } from '@/app/RouteFallback';
import { RouteErrorBoundary } from '@/shared/ui/RouteErrorBoundary';

const HomePage = lazy(async () => {
  const mod = await import('@/pages/HomePage');
  return { default: mod.HomePage };
});

const EditorPage = lazy(async () => {
  const mod = await import('@/pages/EditorPage');
  return { default: mod.EditorPage };
});

const NotFoundPage = lazy(async () => {
  const mod = await import('@/pages/NotFoundPage');
  return { default: mod.NotFoundPage };
});

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <RouteErrorBoundary>
        <Suspense fallback={<RouteFallback />}>
          <HomePage />
        </Suspense>
      </RouteErrorBoundary>
    ),
  },
  {
    path: '/editor',
    element: (
      <RouteErrorBoundary>
        <Suspense fallback={<RouteFallback />}>
          <EditorPage />
        </Suspense>
      </RouteErrorBoundary>
    ),
  },
  {
    path: '*',
    element: (
      <RouteErrorBoundary>
        <Suspense fallback={<RouteFallback />}>
          <NotFoundPage />
        </Suspense>
      </RouteErrorBoundary>
    ),
  },
]);
