import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import type { Language } from '../data/translations';
import { UI_COPY } from '../data/translations';

interface ScrollControlsProps {
  lang: Language;
}

export function ScrollControls({ lang }: ScrollControlsProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      setVisible(window.scrollY > 180);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  if (!visible) {
    return null;
  }

  const label = UI_COPY[lang].scrollTop;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={label}
      title={label}
      className="fixed right-4 bottom-5 z-30 inline-flex items-center justify-center w-11 h-11 rounded-full bg-orange-600 text-white shadow-md hover:bg-orange-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2"
    >
      <ArrowUp className="w-5 h-5" aria-hidden="true" />
    </button>
  );
}
