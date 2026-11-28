import { describe, expect, it } from 'vitest';

import {
  INITIAL_CAPTION_WORDS,
  editorRouteStateSchema,
  formatEditorTimecode,
  getActiveCaptionPhrase,
} from '@/features/editor/model/editorTypes';

describe('editorTypes helpers', () => {
  it('formats seconds into MM:SS:FF timecode', () => {
    expect(formatEditorTimecode(0)).toBe('00:00:00');
    expect(formatEditorTimecode(65.5)).toBe('01:05:30');
  });

  it('returns the active two-word caption phrase for the current playhead time', () => {
    expect(getActiveCaptionPhrase(INITIAL_CAPTION_WORDS, 2)).toBe('go ahead');
    expect(getActiveCaptionPhrase(INITIAL_CAPTION_WORDS, 58)).toBe('300ZX GHO');
    expect(getActiveCaptionPhrase([], 10)).toBe('');
  });

  it('validates editor navigation state with Zod', () => {
    const parsed = editorRouteStateSchema.safeParse({
      fileName: 'demo.mp4',
      spokenLanguageId: 'en-auto',
      captionLanguageId: 'same',
      enabledFeatures: ['hook-boost'],
    });
    expect(parsed.success).toBe(true);
  });
});
