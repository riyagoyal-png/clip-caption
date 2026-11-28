import { useEffect } from 'react';

interface ShortcutOptions {
  key: string;
  metaOrCtrl?: boolean;
  onTrigger: () => void;
}

/**
 * Registers a window keydown listener with automatic cleanup.
 */
export function useKeyboardShortcut({ key, metaOrCtrl = false, onTrigger }: ShortcutOptions): void {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const hasModifier = event.metaKey || event.ctrlKey;
      if (metaOrCtrl && !hasModifier) {
        return;
      }
      if (event.key.toLowerCase() === key.toLowerCase()) {
        event.preventDefault();
        onTrigger();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [key, metaOrCtrl, onTrigger]);
}
