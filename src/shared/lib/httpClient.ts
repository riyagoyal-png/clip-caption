import { z } from 'zod';

import { getAppConfig } from '@/shared/config/appConfig';

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

const errorEnvelopeSchema = z.object({
  code: z.string().optional(),
  message: z.string().optional(),
});

interface RequestOptions<TOutput> {
  path: string;
  schema: z.ZodType<TOutput>;
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
  timeoutMs?: number;
}

const DEFAULT_TIMEOUT_MS = 10_000;

/**
 * Centralized HTTP client enforcing response schema validation, timeout handling,
 * abort propagation, and normalized ApiError failures.
 */
export async function apiRequest<TOutput>({
  path,
  schema,
  method = 'GET',
  body,
  signal,
  timeoutMs = DEFAULT_TIMEOUT_MS,
}: RequestOptions<TOutput>): Promise<TOutput> {
  const { apiBaseUrl } = getAppConfig();
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const rawUrl = `${apiBaseUrl}${normalizedPath}`;
  const origin =
    typeof window !== 'undefined' && window.location.origin && window.location.origin !== 'null'
      ? window.location.origin
      : '';
  const url = rawUrl.startsWith('/') && origin ? `${origin}${rawUrl}` : rawUrl;

  const requestController = new AbortController();
  const timeoutId = window.setTimeout(() => {
    requestController.abort();
  }, timeoutMs);

  const handleParentAbort = () => {
    requestController.abort();
  };

  if (signal) {
    if (signal.aborted) {
      requestController.abort();
    } else {
      signal.addEventListener('abort', handleParentAbort, { once: true });
    }
  }

  try {
    const response = await fetch(url, {
      method,
      signal: requestController.signal,
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      let code = 'REQUEST_FAILED';
      let message = 'Something went wrong while loading data. Please try again.';
      try {
        const rawErr: unknown = await response.json();
        const parsedErr = errorEnvelopeSchema.safeParse(rawErr);
        if (parsedErr.success) {
          code = parsedErr.data.code ?? code;
          message = parsedErr.data.message ?? message;
        }
      } catch {
        // Non-JSON error bodies fall back to normalized defaults.
      }
      throw new ApiError(response.status, code, message);
    }

    const rawData: unknown = await response.json();
    const parsed = schema.safeParse(rawData);
    if (!parsed.success) {
      throw new ApiError(500, 'INVALID_RESPONSE', 'Received an unexpected response format.');
    }
    return parsed.data;
  } catch (error: unknown) {
    if (error instanceof ApiError) {
      throw error;
    }
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiError(499, 'ABORTED', 'The request was cancelled or timed out.');
    }
    throw new ApiError(0, 'NETWORK_ERROR', 'Network connection failed. Please retry.');
  } finally {
    window.clearTimeout(timeoutId);
    signal?.removeEventListener('abort', handleParentAbort);
  }
}
