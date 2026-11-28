const BYTES_PER_MB = 1024 * 1024;
const DEFAULT_PROTOTYPE_SIZE_MB = 20.1;
const SIMULATED_SPEED_MB_PER_SEC = 3.2;

export interface UploadProgressMetrics {
  percent: number;
  uploadedMbFormatted: string;
  totalMbFormatted: string;
  speedLabel: string;
  remainingLabel: string;
}

function formatOneDecimal(value: number): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
}

/**
 * Computes simulated upload telemetry from a file's byte length and percentage.
 * Prototype simulation only — speeds and remaining seconds are synthetic estimates.
 */
export function computeUploadProgressMetrics(
  fileBytes: number | undefined,
  rawPercent: number,
): UploadProgressMetrics {
  const percent = Math.min(100, Math.max(0, Math.round(rawPercent)));
  const rawMb = fileBytes && fileBytes > 0 ? fileBytes / BYTES_PER_MB : DEFAULT_PROTOTYPE_SIZE_MB;
  const totalMb = Math.max(0.1, Number(rawMb.toFixed(1)));
  const uploadedMb = Number(((totalMb * percent) / 100).toFixed(1));
  const remainingMb = Math.max(0, totalMb - uploadedMb);
  const remainingSeconds = Math.ceil(remainingMb / SIMULATED_SPEED_MB_PER_SEC);

  return {
    percent,
    uploadedMbFormatted: formatOneDecimal(uploadedMb),
    totalMbFormatted: formatOneDecimal(totalMb),
    speedLabel: `${formatOneDecimal(SIMULATED_SPEED_MB_PER_SEC)} MB/s`,
    remainingLabel: percent >= 100 ? 'Complete' : `~${String(remainingSeconds)} sec remaining`,
  };
}
