import { describe, expect, it } from 'vitest';

import {
  CAPTION_FONT_OPTIONS,
  CAPTION_STYLE_PRESETS,
  applyFontToCaptionWords,
  applyStyleToCaptionWords,
  filterCaptionFonts,
} from '@/features/editor/model/captionStyles';
import { INITIAL_CAPTION_WORDS } from '@/features/editor/model/editorTypes';

describe('captionStyles', () => {
  it('provides all 9 Figma style presets', () => {
    expect(CAPTION_STYLE_PRESETS).toHaveLength(9);
  });

  it('applies a style preset to all words or only selected word IDs', () => {
    const allStyled = applyStyleToCaptionWords(INITIAL_CAPTION_WORDS, 'highlight', 'all');
    expect(allStyled.every((word) => word.styleId === 'highlight')).toBe(true);

    const selectiveStyled = applyStyleToCaptionWords(INITIAL_CAPTION_WORDS, 'typewriter', [
      'w-10',
      'w-11',
    ]);
    expect(selectiveStyled.find((w) => w.id === 'w-10')?.styleId).toBe('typewriter');
    expect(selectiveStyled.find((w) => w.id === 'w-11')?.styleId).toBe('typewriter');
    expect(selectiveStyled.find((w) => w.id === 'w-1')?.styleId).toBeUndefined();
  });

  it('provides all 14 Figma font options and supports filtering and word font assignment', () => {
    expect(CAPTION_FONT_OPTIONS).toHaveLength(14);
    expect(filterCaptionFonts(CAPTION_FONT_OPTIONS, 'pac', 'All')).toHaveLength(1);
    expect(filterCaptionFonts(CAPTION_FONT_OPTIONS, '', 'Handwritten')).toHaveLength(3);

    const selectiveFonts = applyFontToCaptionWords(INITIAL_CAPTION_WORDS, 'archivo-black', [
      'w-10',
    ]);
    expect(selectiveFonts.find((w) => w.id === 'w-10')?.fontId).toBe('archivo-black');
    expect(selectiveFonts.find((w) => w.id === 'w-1')?.fontId).toBeUndefined();
  });
});
