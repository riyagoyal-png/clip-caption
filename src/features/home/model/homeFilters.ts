import { SUPPORTED_EXTENSIONS } from '@/features/home/model/homeTypes';

import type { AiToolItem, RecentProject } from '@/features/home/model/homeTypes';

/**
 * Validates whether a selected or dropped filename matches supported media formats.
 */
export function isSupportedMediaFile(fileName: string): boolean {
  const parts = fileName.trim().toLowerCase().split('.');
  if (parts.length < 2) {
    return false;
  }
  const ext = parts[parts.length - 1];
  return SUPPORTED_EXTENSIONS.some((supported) => supported === ext);
}

/**
 * Filters recent projects by title using a case-insensitive substring match.
 */
export function filterProjectsByQuery(projects: RecentProject[], query: string): RecentProject[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return projects;
  }
  return projects.filter((project) => project.title.toLowerCase().includes(normalized));
}

/**
 * Filters AI tools by title or description using a case-insensitive substring match.
 */
export function filterToolsByQuery(tools: AiToolItem[], query: string): AiToolItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return tools;
  }
  return tools.filter(
    (tool) =>
      tool.title.toLowerCase().includes(normalized) ||
      tool.description.toLowerCase().includes(normalized),
  );
}
