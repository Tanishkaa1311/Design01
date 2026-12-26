import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className={`fixed right-5 bottom-5 z-30 flex h-11 w-11 items-center justify-center rounded-md border border-[#F2EFE8]/20 bg-[#233329]/95 text-[#F7F4ED] shadow-lg backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3F5B48] sm:right-7 sm:bottom-7 dark:border-[#98B59F]/30 dark:bg-[#98B59F] dark:text-[#0F1411] dark:hover:bg-[#B2CAB8] ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
