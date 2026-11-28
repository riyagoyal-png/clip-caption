import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';

import { apiRequest } from '@/shared/lib/httpClient';

export const workspaceProfileSchema = z.object({
  userName: z.string(),
  initials: z.string(),
  planLabel: z.string(),
  minutesLeft: z.number().int().nonnegative(),
  notificationsCount: z.number().int().nonnegative(),
});

export type WorkspaceProfile = z.infer<typeof workspaceProfileSchema>;

export const workspaceKeys = {
  all: ['workspace'] as const,
  profile: () => [...workspaceKeys.all, 'profile'] as const,
};

async function fetchWorkspaceProfile(signal?: AbortSignal): Promise<WorkspaceProfile> {
  return apiRequest({
    path: '/workspace/profile',
    schema: workspaceProfileSchema,
    signal,
  });
}

export function useWorkspaceProfile() {
  return useQuery({
    queryKey: workspaceKeys.profile(),
    queryFn: ({ signal }) => fetchWorkspaceProfile(signal),
  });
}
