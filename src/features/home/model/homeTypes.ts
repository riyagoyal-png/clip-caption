export type AiToolTheme = 'teal' | 'purple' | 'amber' | 'blue';

export interface AiToolItem {
  id: 'auto-captions' | 'smart-edit' | 'audio-enhance' | 'broll-suggestions';
  title: string;
  description: string;
  theme: AiToolTheme;
}

export interface RecentProject {
  id: string;
  title: string;
  durationSeconds: number;
  updatedAgoLabel: string;
  updatedAtIso: string;
  isActive: boolean;
  visualTheme: 'sikkim-buddha' | 'gold-centre-valley' | 'uploaded-clip';
  assetNote: string;
}

export interface PreviewModalItem {
  title: string;
  subtitle: string;
  badgeText?: string;
  captionPreview?: string;
  previewImageUrl?: string;
  assetNote: string;
}

export const SUPPORTED_EXTENSIONS = ['mp4', 'mov', 'webm', 'mp3', 'wav', 'm4a'] as const;

export const SUPPORTED_FORMATS_LABEL = 'MP4, MOV, WebM, MP3, WAV, M4A';

export const MAGIC_BENEFITS = [
  'Auto captions',
  'Stylish text',
  'Visual effects',
  'Better audio',
] as const;

export const AI_TOOL_ITEMS: AiToolItem[] = [
  {
    id: 'auto-captions',
    title: 'Auto captions',
    description: 'Accurate, styled captions in seconds',
    theme: 'teal',
  },
  {
    id: 'smart-edit',
    title: 'Smart Edit',
    description: 'Let AI add emojis, enhance clips, auto zoom, add hooks and more.',
    theme: 'purple',
  },
  {
    id: 'audio-enhance',
    title: 'Audio Enhance',
    description: 'Improve voice quality, add sound effects, remove noise and more.',
    theme: 'amber',
  },
  {
    id: 'broll-suggestions',
    title: 'B-roll Suggestions',
    description: 'Find relevant clips to level up your story.',
    theme: 'blue',
  },
];
