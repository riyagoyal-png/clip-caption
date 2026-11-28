import { useEffect } from 'react';

import { HomeWorkspace } from '@/features/home';

export function HomePage() {
  useEffect(() => {
    document.title = 'ClipCaption — Home';
  }, []);

  return <HomeWorkspace />;
}
