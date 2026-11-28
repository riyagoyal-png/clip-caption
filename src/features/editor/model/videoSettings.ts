export type VideoSettingsTab = 'hook' | 'effects' | 'b-roll' | 'color';

export type BrollLayout = 'full-screen' | 'split-screen' | 'behind-you';

export interface HookTemplate {
  id: string;
  title: string;
  badgeTitle: string;
  variant: 'bold-pop' | 'subtitle-classic' | 'social-ready';
  imageSrc: string;
}

export interface EffectCardPreset {
  id: string;
  title: string;
  badgeTitle: string;
  variant: 'bold-pop' | 'subtitle-classic' | 'social-ready';
  imageSrc: string;
  overlayCss: string;
}

export interface BrollClipItem {
  id: string;
  title: string;
  thumbnailSrc: string;
  source: 'library' | 'upload';
}

export interface AddedBrollEntry {
  clipId: string;
  title: string;
  thumbnailSrc: string;
  layout: BrollLayout;
}

export interface HookIdea {
  id: string;
  text: string;
}

export interface VideoSettingsState {
  addHook: boolean;
  hookText: string;
  hookTemplateId: string;
  shutterSound: boolean;
  effectId: string;
  autoZoom: boolean;
  addedBrolls: AddedBrollEntry[];
  colorEnabled: boolean;
  colorPresetId: string;
  brightness: number;
  contrast: number;
  saturation: number;
  warmth: number;
  tint: number;
}

export interface AudioSettingsState {
  backgroundMusic: boolean;
  musicLevelPct: number;
  enhanceAudio: boolean;
  autoSoundEffects: boolean;
  trimSilences: boolean;
  addedTracks: string[];
}

export const DEFAULT_VIDEO_SETTINGS: VideoSettingsState = {
  addHook: true,
  hookText: '',
  hookTemplateId: 'knockout',
  shutterSound: true,
  effectId: '',
  autoZoom: true,
  addedBrolls: [],
  colorEnabled: true,
  colorPresetId: 'original',
  brightness: 0,
  contrast: 0,
  saturation: 0,
  warmth: 0,
  tint: 0,
};

export const DEFAULT_AUDIO_SETTINGS: AudioSettingsState = {
  backgroundMusic: true,
  musicLevelPct: 50,
  enhanceAudio: true,
  autoSoundEffects: true,
  trimSilences: false,
  addedTracks: [],
};

export const HOOK_TEMPLATES: readonly HookTemplate[] = [
  {
    id: 'knockout',
    title: 'Knockout',
    badgeTitle: 'Bold Pop',
    variant: 'bold-pop',
    imageSrc: '/assets/hero-creator.jpg',
  },
  {
    id: 'prompt',
    title: 'Prompt',
    badgeTitle: 'Subtitle Classic',
    variant: 'subtitle-classic',
    imageSrc: '/assets/project-sikkim.svg',
  },
  {
    id: 'flicker',
    title: 'Flicker',
    badgeTitle: 'Social Ready',
    variant: 'social-ready',
    imageSrc: '/assets/hero-creator.jpg',
  },
  {
    id: 'notification',
    title: 'Notification',
    badgeTitle: 'Bold Pop',
    variant: 'bold-pop',
    imageSrc: '/assets/hero-creator.jpg',
  },
  {
    id: 'comment',
    title: 'Comment',
    badgeTitle: 'Subtitle Classic',
    variant: 'subtitle-classic',
    imageSrc: '/assets/project-sikkim.svg',
  },
  {
    id: 'poll',
    title: 'Poll',
    badgeTitle: 'Social Ready',
    variant: 'social-ready',
    imageSrc: '/assets/hero-creator.jpg',
  },
  {
    id: 'stamp',
    title: 'Stamp',
    badgeTitle: 'Bold Pop',
    variant: 'bold-pop',
    imageSrc: '/assets/hero-creator.jpg',
  },
  {
    id: 'zoom-slam',
    title: 'Zoom Slam',
    badgeTitle: 'Subtitle Classic',
    variant: 'subtitle-classic',
    imageSrc: '/assets/project-sikkim.svg',
  },
  {
    id: 'press',
    title: 'Press',
    badgeTitle: 'Social Ready',
    variant: 'social-ready',
    imageSrc: '/assets/hero-creator.jpg',
  },
];

export const INITIAL_AI_HOOK_IDEAS: readonly HookIdea[] = [
  { id: 'idea-1', text: 'Two 300ZX face off' },
  { id: 'idea-2', text: 'Can the white car beat yellow?' },
  { id: 'idea-3', text: 'The villain might lose this race' },
];

export const VIDEO_EFFECT_CARDS: readonly EffectCardPreset[] = [
  {
    id: 'light-freak',
    title: 'Light Freak',
    badgeTitle: 'Bold Pop',
    variant: 'bold-pop',
    imageSrc: '/assets/hero-creator.jpg',
    overlayCss: 'radial-gradient(circle at 25% 25%, rgba(255, 220, 120, 0.25), transparent 60%)',
  },
  {
    id: 'film-burn',
    title: 'Film Burn',
    badgeTitle: 'Subtitle Classic',
    variant: 'subtitle-classic',
    imageSrc: '/assets/project-sikkim.svg',
    overlayCss: 'linear-gradient(125deg, rgba(255, 110, 40, 0.28) 0%, transparent 55%)',
  },
  {
    id: 'flash',
    title: 'Flash',
    badgeTitle: 'Social Ready',
    variant: 'social-ready',
    imageSrc: '/assets/hero-creator.jpg',
    overlayCss: 'radial-gradient(circle at center, rgba(255, 255, 255, 0.22), transparent 65%)',
  },
  {
    id: 'lens-flare',
    title: 'Lens Flare',
    badgeTitle: 'Bold Pop',
    variant: 'bold-pop',
    imageSrc: '/assets/hero-creator.jpg',
    overlayCss: 'linear-gradient(45deg, rgba(34, 229, 214, 0.22), transparent 60%)',
  },
  {
    id: 'fireworks',
    title: 'Fireworks',
    badgeTitle: 'Subtitle Classic',
    variant: 'subtitle-classic',
    imageSrc: '/assets/project-sikkim.svg',
    overlayCss: 'radial-gradient(circle at 75% 25%, rgba(247, 207, 45, 0.25), transparent 55%)',
  },
  {
    id: 'bokeh',
    title: 'Bokeh',
    badgeTitle: 'Social Ready',
    variant: 'social-ready',
    imageSrc: '/assets/hero-creator.jpg',
    overlayCss: 'radial-gradient(circle at 50% 40%, rgba(177, 117, 245, 0.2), transparent 65%)',
  },
  {
    id: 'film-dust',
    title: 'Film Dust',
    badgeTitle: 'Bold Pop',
    variant: 'bold-pop',
    imageSrc: '/assets/hero-creator.jpg',
    overlayCss: 'linear-gradient(180deg, rgba(20, 20, 20, 0.16), rgba(20, 20, 20, 0.28))',
  },
  {
    id: 'vhs',
    title: 'VHS',
    badgeTitle: 'Subtitle Classic',
    variant: 'subtitle-classic',
    imageSrc: '/assets/project-sikkim.svg',
    overlayCss:
      'repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0 2px, transparent 2px 4px)',
  },
];

export const BROLL_LIBRARY_CLIPS: readonly BrollClipItem[] = [
  {
    id: 'lib-1',
    title: 'Nissan 300ZX Closeup',
    thumbnailSrc: '/assets/editor-sample-car.svg',
    source: 'library',
  },
  {
    id: 'lib-2',
    title: 'Street Sprint Angle',
    thumbnailSrc: '/assets/editor-sample-car.svg',
    source: 'library',
  },
  {
    id: 'lib-3',
    title: 'Pit Stop Detail',
    thumbnailSrc: '/assets/editor-sample-car.svg',
    source: 'library',
  },
];

export const INITIAL_BROLL_UPLOADS: readonly BrollClipItem[] = [
  {
    id: 'up-1',
    title: 'Trackside Pan',
    thumbnailSrc: '/assets/editor-sample-car.svg',
    source: 'upload',
  },
  {
    id: 'up-2',
    title: 'Cockpit Interior Cut',
    thumbnailSrc: '/assets/editor-sample-car.svg',
    source: 'upload',
  },
];

export const BROLL_LAYOUT_OPTIONS: ReadonlyArray<{ id: BrollLayout; label: string }> = [
  { id: 'full-screen', label: 'Full Screen' },
  { id: 'split-screen', label: 'Split Screen' },
  { id: 'behind-you', label: 'Behind You' },
];

export interface ColorPresetCard {
  id: string;
  label: string;
  badgeTitle: string;
  variant: 'bold-pop' | 'subtitle-classic' | 'social-ready';
  imageSrc: string;
  brightness: number;
  contrast: number;
  saturation: number;
  warmth: number;
  tint: number;
}

export const VIDEO_COLOR_PRESETS: readonly ColorPresetCard[] = [
  {
    id: 'original',
    label: 'Original',
    badgeTitle: 'Bold Pop',
    variant: 'bold-pop',
    imageSrc: '/assets/hero-creator.jpg',
    brightness: 0,
    contrast: 0,
    saturation: 0,
    warmth: 0,
    tint: 0,
  },
  {
    id: 'auto',
    label: 'Auto',
    badgeTitle: 'Subtitle Classic',
    variant: 'subtitle-classic',
    imageSrc: '/assets/project-sikkim.svg',
    brightness: 6,
    contrast: 10,
    saturation: 12,
    warmth: 4,
    tint: 0,
  },
  {
    id: 'pop',
    label: 'Pop',
    badgeTitle: 'Social Ready',
    variant: 'social-ready',
    imageSrc: '/assets/hero-creator.jpg',
    brightness: 4,
    contrast: 14,
    saturation: 24,
    warmth: 6,
    tint: -4,
  },
];

/**
 * Computes CSS filter string from Video Settings Color controls.
 */
export function buildVideoFilterCss(settings: VideoSettingsState): string {
  if (!settings.colorEnabled) {
    return 'none';
  }
  const brightness = (100 + settings.brightness) / 100;
  const contrast = (100 + settings.contrast) / 100;
  const saturation = (100 + settings.saturation) / 100;
  const sepia = Math.max(0, settings.warmth) * 0.4;
  const hueRotate = settings.tint * 1.2;
  return `brightness(${String(brightness)}) contrast(${String(contrast)}) saturate(${String(saturation)}) sepia(${String(sepia)}%) hue-rotate(${String(hueRotate)}deg)`;
}
