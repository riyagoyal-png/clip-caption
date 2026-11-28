import { z } from 'zod';

const appConfigSchema = z.object({
  apiBaseUrl: z.string().min(1),
  appName: z.string().min(1),
  isPromoBannerEnabled: z.boolean(),
});

export type AppConfig = z.infer<typeof appConfigSchema>;

const FALLBACK_CONFIG: AppConfig = {
  apiBaseUrl: '/api',
  appName: 'ClipCaption',
  isPromoBannerEnabled: true,
};

let cachedConfig: AppConfig = FALLBACK_CONFIG;

/**
 * Loads runtime configuration from /config.json and validates it at the boundary.
 * Never falls back to localhost so deployed bundles work on any origin.
 */
export async function loadAppConfig(): Promise<AppConfig> {
  try {
    const response = await fetch('/config.json', { cache: 'no-store' });
    if (!response.ok) {
      return cachedConfig;
    }
    const rawJson: unknown = await response.json();
    cachedConfig = appConfigSchema.parse(rawJson);
    return cachedConfig;
  } catch {
    return cachedConfig;
  }
}

export function getAppConfig(): AppConfig {
  return cachedConfig;
}

export function isMocksEnabled(): boolean {
  return import.meta.env.VITE_ENABLE_MOCKS !== 'false';
}
