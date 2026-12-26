import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFESSOR_PROFILE } from '../data/portfolioData';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#resume', label: 'Resume' },
  { href: '#courses', label: 'Courses' },
  { href: '#research', label: 'Research' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ isDark, onToggleTheme }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 18);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);

      const sectionIds = ['about', 'resume', 'courses', 'research', 'contact'];
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = `#${id}`;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'nordic-glass border-b border-[#DDD5C7]/80 dark:border-[#28332C]/80'
          : 'border-b border-transparent bg-[#FCFBF8]/90 dark:bg-[#0F1411]/90'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[#233329] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FCFBF8]"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-editorial shrink-0 whitespace-nowrap text-[25px] font-bold tracking-[-0.015em] text-[#181A17] transition-opacity duration-200 hover:opacity-75 dark:text-[#F2EFE8]"
        >
          {PROFESSOR_PROFILE.wordmark}
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`group relative shrink-0 whitespace-nowrap py-1 text-[13px] font-medium tracking-[0.015em] transition-colors duration-200 ${
                  isActive
                    ? 'text-[#233329] dark:text-[#F2EFE8]'
                    : 'text-[#575B54] hover:text-[#233329] dark:text-[#A6ACA4] dark:hover:text-[#F2EFE8]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left bg-[#9E7F4F] transition-transform duration-200 dark:bg-[#CBB286] ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle + primary action */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#575B54] transition-colors duration-200 hover:bg-[#F1ECE1] hover:text-[#233329] dark:text-[#A6ACA4] dark:hover:bg-[#1D2621] dark:hover:text-[#CBB286]"
          >
            {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>

          <a
            href="#contact"
            className="hidden shrink-0 whitespace-nowrap rounded-md bg-[#233329] px-4.5 py-2 text-[13px] font-medium text-[#F7F4ED] transition-all duration-200 hover:bg-[#3F5B48] sm:inline-flex dark:bg-[#98B59F] dark:text-[#0F1411] dark:hover:bg-[#B0C9B6]"
          >
            Inquire
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#181A17] transition-colors duration-200 hover:bg-[#F1ECE1] md:hidden dark:text-[#F2EFE8] dark:hover:bg-[#1D2621]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Hairline reading progress indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full origin-left bg-gradient-to-r from-[#3F5B48] via-[#9E7F4F] to-[#3F5B48] transition-transform duration-150 dark:from-[#98B59F] dark:via-[#CBB286] dark:to-[#98B59F]"
        style={{ transform: `scaleX(${progress})` }}
      />

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-b border-[#DDD5C7] bg-[#FCFBF8] px-6 py-5 md:hidden dark:border-[#28332C] dark:bg-[#151C18]"
        >
          <div className="flex flex-col divide-y divide-[#DDD5C7]/70 dark:divide-[#28332C]/70">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-between py-2 text-[15px] font-medium text-[#181A17] transition-colors hover:text-[#3F5B48] dark:text-[#F2EFE8] dark:hover:text-[#98B59F]"
              >
                <span>{link.label}</span>
              </a>
            ))}
          </div>
          <div className="mt-5">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#233329] px-5 py-2.5 text-sm font-medium text-[#F7F4ED] transition-colors hover:bg-[#3F5B48] dark:bg-[#98B59F] dark:text-[#0F1411]"
            >
              Send an Inquiry
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
