import { describe, expect, it } from 'vitest';

import { computeUploadProgressMetrics } from '@/features/home/model/uploadProgress';

describe('computeUploadProgressMetrics', () => {
  it('computes telemetry at 40% for a 20.1 MB video', () => {
    const bytes = Math.round(20.1 * 1024 * 1024);
    const metrics = computeUploadProgressMetrics(bytes, 40);

    expect(metrics.percent).toBe(40);
    expect(metrics.totalMbFormatted).toBe('20.1');
    expect(metrics.uploadedMbFormatted).toBe('8.0');
    expect(metrics.speedLabel).toBe('3.2 MB/s');
    expect(metrics.remainingLabel).toBe('~4 sec remaining');
  });

  it('clamps progress percentages and marks 100% as Complete', () => {
    const metrics = computeUploadProgressMetrics(undefined, 130);

    expect(metrics.percent).toBe(100);
    expect(metrics.totalMbFormatted).toBe('20.1');
    expect(metrics.uploadedMbFormatted).toBe('20.1');
    expect(metrics.remainingLabel).toBe('Complete');
  });
});
