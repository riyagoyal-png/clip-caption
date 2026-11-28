import { describe, expect, it } from 'vitest';

import {
  filterProjectsByQuery,
  filterToolsByQuery,
  isSupportedMediaFile,
} from '@/features/home/model/homeFilters';
import { AI_TOOL_ITEMS } from '@/features/home/model/homeTypes';

import type { RecentProject } from '@/features/home/model/homeTypes';

const SAMPLE_PROJECTS: RecentProject[] = [
  {
    id: '1',
    title: 'Travel Reel - Sikkim',
    durationSeconds: 36,
    updatedAgoLabel: '2h ago',
    updatedAtIso: '2026-11-28T08:30:00.000Z',
    isActive: true,
    visualTheme: 'sikkim-buddha',
    assetNote: 'Missing Figma photo',
  },
  {
    id: '2',
    title: 'Gold Centre',
    durationSeconds: 52,
    updatedAgoLabel: '',
    updatedAtIso: '2026-11-27T18:00:00.000Z',
    isActive: false,
    visualTheme: 'gold-centre-valley',
    assetNote: 'Missing Figma photo',
  },
];

describe('homeFilters', () => {
  it('validates supported media file extensions case-insensitively', () => {
    expect(isSupportedMediaFile('clip.mp4')).toBe(true);
    expect(isSupportedMediaFile('DEMO.MOV')).toBe(true);
    expect(isSupportedMediaFile('voice.m4a')).toBe(true);
    expect(isSupportedMediaFile('script.txt')).toBe(false);
    expect(isSupportedMediaFile('no-extension')).toBe(false);
  });

  it('filters recent projects by query string', () => {
    expect(filterProjectsByQuery(SAMPLE_PROJECTS, '')).toHaveLength(2);
    expect(filterProjectsByQuery(SAMPLE_PROJECTS, 'sikkim')).toHaveLength(1);
    expect(filterProjectsByQuery(SAMPLE_PROJECTS, 'unknown')).toHaveLength(0);
  });

  it('filters AI tools by title or description', () => {
    expect(filterToolsByQuery(AI_TOOL_ITEMS, '')).toHaveLength(4);
    expect(filterToolsByQuery(AI_TOOL_ITEMS, 'noise')).toHaveLength(1);
    expect(filterToolsByQuery(AI_TOOL_ITEMS, 'captions')).toHaveLength(1);
  });
});
