import { http, HttpResponse } from 'msw';

export const mockWorkspaceProfile = {
  userName: 'Rishav',
  initials: 'RI',
  planLabel: 'FREE',
  minutesLeft: 2,
  notificationsCount: 2,
};

interface MockProject {
  id: string;
  title: string;
  durationSeconds: number;
  updatedAgoLabel: string;
  updatedAtIso: string;
  isActive: boolean;
  visualTheme: 'sikkim-buddha' | 'gold-centre-valley' | 'uploaded-clip';
  assetNote: string;
}

const INITIAL_PROJECTS: MockProject[] = [
  {
    id: 'proj-sikkim-reel',
    title: 'Travel Reel - Sikkim',
    durationSeconds: 36,
    updatedAgoLabel: '2h ago',
    updatedAtIso: '2026-11-28T08:30:00.000Z',
    isActive: true,
    visualTheme: 'sikkim-buddha',
    assetNote: 'Missing Figma photo: golden Buddha statue in Sikkim',
  },
  {
    id: 'proj-gold-centre',
    title: 'Gold Centre',
    durationSeconds: 52,
    updatedAgoLabel: '',
    updatedAtIso: '2026-11-27T18:00:00.000Z',
    isActive: false,
    visualTheme: 'gold-centre-valley',
    assetNote: 'Missing Figma photo: lush green valley hills',
  },
];

let recentProjectsStore: MockProject[] = [...INITIAL_PROJECTS];

export function resetMockProjectsStore(): void {
  recentProjectsStore = [...INITIAL_PROJECTS];
}

export const handlers = [
  http.get('/api/workspace/profile', () => {
    return HttpResponse.json(mockWorkspaceProfile);
  }),

  http.get('/api/home/overview', () => {
    return HttpResponse.json({ recentProjects: recentProjectsStore });
  }),

  http.post('/api/home/uploads', async ({ request }) => {
    const body = (await request.json()) as {
      fileName?: string;
      durationSeconds?: number;
      languageId?: string;
      enabledFeatures?: string[];
    };
    const createdProject = {
      id: `proj-${String(Date.now())}`,
      title: body.fileName ? body.fileName.replace(/\.[^/.]+$/, '') : 'Uploaded Clip',
      durationSeconds: body.durationSeconds ?? 28,
      updatedAgoLabel: 'Just now',
      updatedAtIso: new Date().toISOString(),
      isActive: true,
      visualTheme: 'uploaded-clip' as const,
      assetNote: `Language: ${body.languageId ?? 'en-US'} · Features: ${(body.enabledFeatures ?? []).join(', ') || 'None'}`,
    };
    recentProjectsStore = [
      createdProject,
      ...recentProjectsStore.map((item) => ({ ...item, isActive: false })),
    ];
    return HttpResponse.json(createdProject, { status: 201 });
  }),
];
