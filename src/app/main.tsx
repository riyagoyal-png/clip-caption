import '@/styles/theme.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router';

import { AppProviders } from '@/app/AppProviders';
import { router } from '@/app/router';
import { isMocksEnabled, loadAppConfig } from '@/shared/config/appConfig';

async function bootstrap() {
  await loadAppConfig();

  if (isMocksEnabled()) {
    const { worker } = await import('@/test/browser');
    await worker.start({ onUnhandledRequest: 'bypass' });
  }

  const rootElement = document.getElementById('root');
  if (!rootElement) {
    throw new Error('Root mount element #root was not found.');
  }

  createRoot(rootElement).render(
    <StrictMode>
      <AppProviders>
        <RouterProvider router={router} />
      </AppProviders>
    </StrictMode>,
  );
}

void bootstrap();
