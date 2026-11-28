import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { setupServer } from 'msw/node';
import { afterAll, afterEach, beforeAll } from 'vitest';

import { handlers, resetMockProjectsStore } from '@/test/handlers';

export const server = setupServer(...handlers);

let mswFetch: typeof globalThis.fetch | undefined;

beforeAll(() => {
  if (typeof window.matchMedia !== 'function') {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => undefined,
        removeListener: () => undefined,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        dispatchEvent: () => false,
      }),
    });
  }

  if (typeof Element.prototype.scrollIntoView !== 'function') {
    Element.prototype.scrollIntoView = () => undefined;
  }

  if (typeof URL.createObjectURL !== 'function') {
    URL.createObjectURL = () => 'blob:mock-video-url';
  }

  if (typeof URL.revokeObjectURL !== 'function') {
    URL.revokeObjectURL = () => undefined;
  }

  server.listen({ onUnhandledRequest: 'error' });

  // Capture fetch AFTER server.listen() so MSW's fetch interceptor remains in the chain,
  // while bridging jsdom's AbortSignal for Node's undici fetch.
  mswFetch = globalThis.fetch;
  globalThis.fetch = (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const activeFetch = mswFetch ?? globalThis.fetch;
    if (!init?.signal) {
      return activeFetch(input, init);
    }
    const parentSignal = init.signal;
    if (parentSignal.aborted) {
      return Promise.reject(new DOMException('The operation was aborted.', 'AbortError'));
    }
    const restInit: RequestInit = { ...init };
    delete restInit.signal;

    return new Promise<Response>((resolve, reject) => {
      const onAbort = () => {
        reject(new DOMException('The operation was aborted.', 'AbortError'));
      };
      parentSignal.addEventListener('abort', onAbort, { once: true });
      activeFetch(input, restInit).then(
        (response) => {
          parentSignal.removeEventListener('abort', onAbort);
          resolve(response);
        },
        (error: unknown) => {
          parentSignal.removeEventListener('abort', onAbort);
          reject(error instanceof Error ? error : new Error(String(error)));
        },
      );
    });
  };
});

afterEach(() => {
  cleanup();
  server.resetHandlers();
  resetMockProjectsStore();
});

afterAll(() => {
  if (mswFetch) {
    globalThis.fetch = mswFetch;
  }
  server.close();
});
