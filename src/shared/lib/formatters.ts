/**
 * Formats integer counts using the user's locale via Intl.
 */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }).format(value);
}

/**
 * Formats video duration in seconds as m:ss (e.g. 36 -> 0:36).
 */
export function formatDuration(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  const paddedSeconds = new Intl.NumberFormat(undefined, {
    minimumIntegerDigits: 2,
    useGrouping: false,
  }).format(seconds);
  return `${String(minutes)}:${paddedSeconds}`;
}

/**
 * Formats an ISO UTC timestamp into a concise relative string when recent.
 */
export function formatRelativeTimeFromIso(isoTimestamp: string, nowMs = Date.now()): string {
  const targetMs = Date.parse(isoTimestamp);
  if (Number.isNaN(targetMs)) {
    return '';
  }
  const diffHours = Math.round((targetMs - nowMs) / (1000 * 60 * 60));
  if (Math.abs(diffHours) >= 1 && Math.abs(diffHours) < 24) {
    return `${String(Math.abs(diffHours))}h ago`;
  }
  const diffDays = Math.round(diffHours / 24);
  if (Math.abs(diffDays) >= 1) {
    return new Intl.RelativeTimeFormat('en', { numeric: 'auto' }).format(diffDays, 'day');
  }
  return 'Just now';
}
