import { z } from 'zod';

export const editorRouteStateSchema = z.object({
  projectId: z.string().optional(),
  fileName: z.string().min(1),
  spokenLanguageId: z.string(),
  captionLanguageId: z.string(),
  enabledFeatures: z.array(z.string()),
});

export type EditorSessionMetadata = z.infer<typeof editorRouteStateSchema>;

export interface EditorLocationState extends EditorSessionMetadata {
  videoFile?: File;
}

export interface VideoSegment {
  id: string;
  durationLabel: string;
  startSec: number;
  endSec: number;
}

export interface CaptionWord {
  id: string;
  text: string;
  startSec: number;
  endSec: number;
  isHighlighted?: boolean;
  styleId?: string;
  fontId?: string;
}

export const EDITOR_TOTAL_DURATION_SEC = 172.46; // 02:52:46 display matching Figma timeline

export const TIMELINE_TICKS = [
  '0:00',
  '0:10',
  '0:20',
  '0:30',
  '0:40',
  '0:50',
  '1:00',
  '1:10',
  '1:20',
  '1:30',
  '1:40',
] as const;

export const INITIAL_VIDEO_SEGMENTS: VideoSegment[] = [
  { id: 'seg-1', durationLabel: '0.40s', startSec: 0, endSec: 40 },
  { id: 'seg-2', durationLabel: '0.10s', startSec: 40, endSec: 50 },
  { id: 'seg-3', durationLabel: '0.50s', startSec: 50, endSec: 100 },
];

export const INITIAL_CAPTION_WORDS: CaptionWord[] = [
  { id: 'w-1', text: 'go', startSec: 1, endSec: 5 },
  { id: 'w-2', text: 'ahead', startSec: 5, endSec: 10 },
  { id: 'w-3', text: 'and', startSec: 10, endSec: 14 },
  { id: 'w-4', text: 'hop', startSec: 14, endSec: 19, isHighlighted: true },
  { id: 'w-5', text: 'in', startSec: 19, endSec: 23 },
  { id: 'w-6', text: 'the', startSec: 23, endSec: 27 },
  { id: 'w-7', text: "driver's", startSec: 27, endSec: 33 },
  { id: 'w-8', text: 'seat', startSec: 33, endSec: 38, isHighlighted: true },
  { id: 'w-9', text: 'of', startSec: 38, endSec: 42 },
  { id: 'w-10', text: 'this', startSec: 42, endSec: 48, isHighlighted: true },
  { id: 'w-11', text: 'Nissan', startSec: 48, endSec: 56 },
  { id: 'w-12', text: '300ZX', startSec: 56, endSec: 68, isHighlighted: true },
  { id: 'w-13', text: 'GHO', startSec: 68, endSec: 78 },
  { id: 'w-14', text: 'all', startSec: 78, endSec: 86 },
  { id: 'w-15', text: 'metal.', startSec: 86, endSec: 94 },
  { id: 'w-16', text: 'And', startSec: 94, endSec: 102 },
  { id: 'w-17', text: 'oh', startSec: 102, endSec: 110, isHighlighted: true },
  { id: 'w-18', text: 'yeah,', startSec: 110, endSec: 118 },
  { id: 'w-19', text: 'by', startSec: 118, endSec: 124 },
  { id: 'w-20', text: 'the', startSec: 124, endSec: 132 },
];

function padTwoDigits(value: number): string {
  return String(Math.floor(Math.max(0, value))).padStart(2, '0');
}

/**
 * Formats seconds as HH:MM:SS or MM:SS:FF-style timecode matching Figma (00:00:00).
 */
export function formatEditorTimecode(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = Math.floor(safe % 60);
  const frames = Math.floor((safe % 1) * 60);
  return `${padTwoDigits(mins)}:${padTwoDigits(secs)}:${padTwoDigits(frames)}`;
}

/**
 * Returns the 2-word active caption phrase near the playhead for live overlay preview.
 */
export function getActiveCaptionPhrase(words: CaptionWord[], currentSec: number): string {
  if (words.length === 0) {
    return '';
  }
  const activeIndex = words.findIndex(
    (word) => currentSec >= word.startSec && currentSec <= word.endSec,
  );
  const index = activeIndex >= 0 ? activeIndex : 0;
  const first = words[index];
  const second = words[index + 1];
  if (!first) {
    return '';
  }
  return second ? `${first.text} ${second.text}` : first.text;
}

/**
 * Returns the active font ID for the word under the playhead, falling back to the global font.
 */
export function getActiveCaptionFontId(
  words: CaptionWord[],
  currentSec: number,
  fallbackFontId: string,
): string {
  const activeWord = words.find((word) => currentSec >= word.startSec && currentSec <= word.endSec);
  return activeWord?.fontId ?? words[0]?.fontId ?? fallbackFontId;
}
