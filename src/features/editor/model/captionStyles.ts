import type { CaptionWord } from '@/features/editor/model/editorTypes';

export type CaptionPanelTab = 'styles' | 'fonts' | 'adjust';

export interface CaptionStylePreset {
  id: string;
  badgeTitle: string;
  subtitle: string;
  previewText: string;
  previewSecondary?: string;
  variant:
    | 'bold-pop'
    | 'subtitle-classic'
    | 'social-ready'
    | 'kinetic'
    | 'highlight'
    | 'typewriter'
    | 'clean-minimal';
}

export type CaptionFontCategory = 'All' | 'Modern' | 'Bold' | 'Playful' | 'Handwritten';

export const CAPTION_FONT_CATEGORIES: readonly CaptionFontCategory[] = [
  'All',
  'Modern',
  'Bold',
  'Playful',
  'Handwritten',
];

export interface CaptionFontOption {
  id: string;
  label: string;
  cssFamily: string;
  category: Exclude<CaptionFontCategory, 'All'>;
  sampleText: string;
}

export type CaptionTextAlign = 'left' | 'center' | 'right';
export type CaptionVerticalAlign = 'top' | 'middle' | 'bottom';
export type CaptionFontWeight = '400' | '500' | '600' | '700' | '800';
export type CaptionColorMode = 'solid' | 'gradient';

export interface CaptionAdjustments {
  textAlign: CaptionTextAlign;
  verticalAlign: CaptionVerticalAlign;
  fontWeight: CaptionFontWeight;
  fontSizePx: number;
  lineHeightPx: number;
  letterSpacingPx: number;
  outlinePct: number;
  textColorMode: CaptionColorMode;
  textColor: string;
  outlineColorMode: CaptionColorMode;
  outlineColor: string;
  shadowEnabled: boolean;
  shadowX: number;
  shadowY: number;
  shadowBlur: number;
  shadowSpread: number;
  shadowColor: string;
}

export const CAPTION_COLOR_SWATCHES = [
  '#FFFFFF',
  '#1F2429',
  '#F7CF2D',
  '#FBBF24',
  '#F97316',
  '#22C55E',
  '#EC4899',
  '#A855F7',
  '#6366F1',
  '#38BDF8',
  '#34D399',
  '#EF4444',
] as const;

export const CAPTION_FONT_WEIGHT_OPTIONS: ReadonlyArray<{
  value: CaptionFontWeight;
  label: string;
}> = [
  { value: '400', label: 'Regular' },
  { value: '500', label: 'Medium' },
  { value: '600', label: 'SemiBold' },
  { value: '700', label: 'Bold' },
  { value: '800', label: 'ExtraBold' },
];

export const CAPTION_FONT_SIZE_OPTIONS = [16, 20, 24, 32, 40, 48, 56, 64] as const;

export const CAPTION_STYLE_PRESETS: CaptionStylePreset[] = [
  {
    id: 'bold-pop-1',
    badgeTitle: 'Bold Pop',
    subtitle: 'Gold Centre',
    previewText: 'BOLD',
    previewSecondary: 'POP',
    variant: 'bold-pop',
  },
  {
    id: 'subtitle-classic',
    badgeTitle: 'Subtitle Classic',
    subtitle: 'Gold Centre',
    previewText: 'CC',
    variant: 'subtitle-classic',
  },
  {
    id: 'social-ready',
    badgeTitle: 'Social Ready',
    subtitle: 'Gold Centre',
    previewText: 'SOCIAL',
    variant: 'social-ready',
  },
  {
    id: 'kinetic-1',
    badgeTitle: 'Kinetic',
    subtitle: 'Gold Centre',
    previewText: 'KINETIC',
    variant: 'kinetic',
  },
  {
    id: 'highlight',
    badgeTitle: 'Highlight',
    subtitle: 'Gold Centre',
    previewText: 'Key points',
    previewSecondary: 'with Highlight',
    variant: 'highlight',
  },
  {
    id: 'typewriter',
    badgeTitle: 'Typewriter',
    subtitle: 'Gold Centre',
    previewText: 'A simple way to',
    previewSecondary: 'add captions',
    variant: 'typewriter',
  },
  {
    id: 'clean-minimal',
    badgeTitle: 'Clean & Minimal',
    subtitle: 'Gold Centre',
    previewText: 'Clean &',
    previewSecondary: 'Minimal',
    variant: 'clean-minimal',
  },
  {
    id: 'bold-pop-2',
    badgeTitle: 'Bold Pop',
    subtitle: 'Gold Centre',
    previewText: 'BOLD',
    previewSecondary: 'POP',
    variant: 'bold-pop',
  },
  {
    id: 'kinetic-2',
    badgeTitle: 'Kinetic',
    subtitle: 'Gold Centre',
    previewText: 'KINETIC',
    variant: 'kinetic',
  },
];

export const CAPTION_FONT_OPTIONS: CaptionFontOption[] = [
  {
    id: 'source-serif',
    label: 'Source Serif',
    cssFamily: "'Source Serif 4', Georgia, serif",
    category: 'Modern',
    sampleText: 'boys and girls',
  },
  {
    id: 'anton',
    label: 'Anton',
    cssFamily: "'Anton', Impact, sans-serif",
    category: 'Bold',
    sampleText: 'boys and girls',
  },
  {
    id: 'archivo-black',
    label: 'Archivo Black',
    cssFamily: "'Archivo Black', 'Arial Black', sans-serif",
    category: 'Bold',
    sampleText: 'boys and girls',
  },
  {
    id: 'bebas-neue',
    label: 'BEBAS NEUE',
    cssFamily: "'Bebas Neue', Impact, sans-serif",
    category: 'Bold',
    sampleText: 'BOYS AND GIRLS',
  },
  {
    id: 'bangers',
    label: 'BANGERS',
    cssFamily: "'Bangers', Impact, cursive",
    category: 'Playful',
    sampleText: 'BOYS AND GIRLS',
  },
  {
    id: 'montserrat',
    label: 'Montserrat',
    cssFamily: "'Montserrat', var(--font-sans), sans-serif",
    category: 'Modern',
    sampleText: 'boys and girls',
  },
  {
    id: 'pacifico',
    label: 'Pacifico',
    cssFamily: "'Pacifico', cursive",
    category: 'Handwritten',
    sampleText: 'boys and girls',
  },
  {
    id: 'caveat',
    label: 'Caveat',
    cssFamily: "'Caveat', cursive",
    category: 'Handwritten',
    sampleText: 'boys and girls',
  },
  {
    id: 'moon-dance',
    label: 'Moon Dance',
    cssFamily: "'Moon Dance', Georgia, cursive",
    category: 'Handwritten',
    sampleText: 'boys and girls',
  },
  {
    id: 'mynerve',
    label: 'Mynerve',
    cssFamily: "'Mynerve', cursive",
    category: 'Playful',
    sampleText: 'boys and girls',
  },
  {
    id: 'notable',
    label: 'NOTABLE',
    cssFamily: "'Notable', sans-serif",
    category: 'Bold',
    sampleText: 'BOYS AND GIRLS',
  },
  {
    id: 'krona-one',
    label: 'Krona One',
    cssFamily: "'Krona One', sans-serif",
    category: 'Modern',
    sampleText: 'boys and girls',
  },
  {
    id: 'kranky',
    label: 'Kranky',
    cssFamily: "'Kranky', cursive",
    category: 'Playful',
    sampleText: 'boys and girls',
  },
  {
    id: 'asul',
    label: 'Asul',
    cssFamily: "'Asul', serif",
    category: 'Modern',
    sampleText: 'boys and girls',
  },
];

export const DEFAULT_CAPTION_ADJUSTMENTS: CaptionAdjustments = {
  textAlign: 'center',
  verticalAlign: 'bottom',
  fontWeight: '400',
  fontSizePx: 48,
  lineHeightPx: 16,
  letterSpacingPx: 0,
  outlinePct: 104,
  textColorMode: 'solid',
  textColor: '#FFFFFF',
  outlineColorMode: 'solid',
  outlineColor: '#FFFFFF',
  shadowEnabled: true,
  shadowX: 0,
  shadowY: 0,
  shadowBlur: 16,
  shadowSpread: 0,
  shadowColor: '#FFFFFF',
};

function applyCaptionWordsPatch(
  words: CaptionWord[],
  patch: Partial<CaptionWord>,
  targetWordIds: string[] | 'all',
): CaptionWord[] {
  return words.map((word) => {
    if (targetWordIds === 'all' || targetWordIds.includes(word.id)) {
      return { ...word, ...patch };
    }
    return word;
  });
}

/**
 * Applies a caption style preset to either every word or only the selected word IDs.
 */
export function applyStyleToCaptionWords(
  words: CaptionWord[],
  styleId: string,
  targetWordIds: string[] | 'all',
): CaptionWord[] {
  return applyCaptionWordsPatch(words, { styleId, isHighlighted: true }, targetWordIds);
}

/**
 * Applies a caption font option to either every word or only the selected word IDs.
 */
export function applyFontToCaptionWords(
  words: CaptionWord[],
  fontId: string,
  targetWordIds: string[] | 'all',
): CaptionWord[] {
  return applyCaptionWordsPatch(words, { fontId }, targetWordIds);
}

/**
 * Filters caption fonts by search query and category pill.
 */
export function filterCaptionFonts(
  fonts: CaptionFontOption[],
  query: string,
  category: CaptionFontCategory,
): CaptionFontOption[] {
  const normalizedQuery = query.trim().toLowerCase();
  return fonts.filter((font) => {
    const matchesCategory = category === 'All' || font.category === category;
    const matchesQuery =
      normalizedQuery.length === 0 || font.label.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });
}
