'use client';

import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';

export function TopicsMenu({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const menu = ref.current!;
    function closeOutside(event: Event) {
      if (menu.open && !menu.contains(event.target as Node)) menu.open = false;
    }
    function escape(event: KeyboardEvent) {
      if (menu.open && event.key === 'Escape') {
        menu.open = false;
        menu.querySelector('summary')?.focus();
      }
    }
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
      document.removeEventListener('keydown', escape);
    };
  }, []);

  return (
    <details className="topics-menu" ref={ref}>
      <summary>Topics <ChevronDown aria-hidden="true" /></summary>
      <div className="topics-panel" onClick={event => {
        if ((event.target as Element).closest('a')) ref.current!.open = false;
      }}>
        {children}
      </div>
    </details>
  );
}
