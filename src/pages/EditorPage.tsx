import { useEffect } from 'react';

import { EditorWorkspace } from '@/features/editor';

export function EditorPage() {
  useEffect(() => {
    document.title = 'ClipCaption — Editor';
  }, []);

  return <EditorWorkspace />;
}
