import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';

import { apiRequest } from '@/shared/lib/httpClient';

import type { RecentProject } from '@/features/home/model/homeTypes';

export const recentProjectSchema = z.object({
  id: z.string(),
  title: z.string(),
  durationSeconds: z.number().int().nonnegative(),
  updatedAgoLabel: z.string(),
  updatedAtIso: z.string(),
  isActive: z.boolean(),
  visualTheme: z.enum(['sikkim-buddha', 'gold-centre-valley', 'uploaded-clip']),
  assetNote: z.string(),
});

export const homeOverviewSchema = z.object({
  recentProjects: z.array(recentProjectSchema),
});

export type HomeOverviewResponse = z.infer<typeof homeOverviewSchema>;

export const homeKeys = {
  all: ['home'] as const,
  overview: () => [...homeKeys.all, 'overview'] as const,
};

async function fetchHomeOverview(signal?: AbortSignal): Promise<HomeOverviewResponse> {
  return apiRequest({
    path: '/home/overview',
    schema: homeOverviewSchema,
    signal,
  });
}

export function useHomeOverview() {
  return useQuery({
    queryKey: homeKeys.overview(),
    queryFn: ({ signal }) => fetchHomeOverview(signal),
  });
}

interface UploadPayload {
  fileName: string;
  durationSeconds: number;
  languageId?: string;
  enabledFeatures?: string[];
}

async function createUploadedProject(payload: UploadPayload): Promise<RecentProject> {
  return apiRequest({
    path: '/home/uploads',
    method: 'POST',
    body: payload,
    schema: recentProjectSchema,
  });
}

export function useUploadVideoMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUploadedProject,
    onSuccess: (createdProject) => {
      queryClient.setQueryData<HomeOverviewResponse>(homeKeys.overview(), (previous) => {
        if (!previous) {
          return { recentProjects: [createdProject] };
        }
        const demoted = previous.recentProjects.map((item) => ({
          ...item,
          isActive: false,
        }));
        return {
          recentProjects: [createdProject, ...demoted],
        };
      });
    },
  });
}
