import { ArrowDownRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import { PORTFOLIO_IMAGES, PROFESSOR_PROFILE } from '../data/portfolioData';

interface HeroProps {
  onInspectImage: (src: string, alt: string, caption: string) => void;
}

export function Hero({ onInspectImage }: HeroProps) {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative bg-[#17221B] text-[#F7F4ED]"
    >
      {/* Full-bleed hero canvas with portrait as background */}
      <div className="relative flex min-h-[640px] w-full items-end overflow-hidden sm:min-h-[680px] lg:min-h-[720px] lg:items-center">
        {/* Background portrait layer — full-bleed on mobile, gracefully framed on desktop so her face is never awkwardly cropped */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#17221B]"
        >
          <img
            src={PORTFOLIO_IMAGES.portrait}
            alt="Portrait of Prof. Ingrid Solberg in a sunlit Scandinavian architectural studio"
            loading="eager"
            decoding="sync"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[50%_18%] opacity-90 lg:ml-auto lg:w-[76%] lg:object-[55%_20%]"
          />
          {/* Left-to-right feathered Scandinavian pine gradient scrim for sharp legibility over the portrait */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#121B15]/95 via-[#121B15]/58 to-[#121B15]/20 lg:bg-gradient-to-r lg:from-[#17221B] lg:via-[#17221B]/72 lg:to-[#17221B]/18" />
          {/* Subtle top & bottom framing vignettes */}
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#121B15]/45 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#121B15]/75 to-transparent" />
        </div>

        {/* Foreground editorial typography sitting directly over the portrait background */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-14 pt-28 sm:pb-16 lg:px-10 lg:py-24">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-[13px] font-medium text-[#D9CEB8]">
              <span className="h-px w-8 bg-[#CBB286]" aria-hidden="true" />
              <span>
                {PROFESSOR_PROFILE.university}
                <span className="mx-2 opacity-60" aria-hidden="true">·</span>
                {PROFESSOR_PROFILE.city}
              </span>
            </div>

            <h1 className="editorial-headline mt-6 text-[clamp(3.1rem,6.5vw,5.4rem)] font-bold leading-[0.98] tracking-[-0.025em] text-[#FCFBF8]">
              {PROFESSOR_PROFILE.fullName}
            </h1>

            <p className="editorial-headline mt-4 text-[clamp(1.65rem,3vw,2.55rem)] font-normal italic leading-[1.18] text-[#B8CEBC]">
              Architecture for quiet civic life.
            </p>

            <p className="mt-6 max-w-xl text-[16px] leading-[1.75] text-[#E4E7E1] sm:text-[17px]">
              {PROFESSOR_PROFILE.role} within the {PROFESSOR_PROFILE.department}.{' '}
              {PROFESSOR_PROFILE.heroSummary}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#research"
                className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-md bg-[#CBB286] px-6.5 py-3 text-[14px] font-semibold text-[#17221B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#DAC5A0]"
              >
                <span>Explore Research</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#publications"
                className="group inline-flex min-h-[46px] items-center gap-1.5 whitespace-nowrap rounded-md border border-[#F7F4ED]/30 bg-[#17221B]/45 px-5.5 py-3 text-[14px] font-medium text-[#FCFBF8] backdrop-blur-md transition-all duration-200 hover:border-[#CBB286] hover:bg-[#17221B]/75"
              >
                <span>Selected Publications</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#CBB286] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#F7F4ED]/18 pt-6 text-[13px] text-[#D7DCD6]">
              <p>
                <span className="font-semibold text-[#FCFBF8]">Office Hours</span>
                <span className="mx-2.5 text-[#CBB286]" aria-hidden="true">·</span>
                {PROFESSOR_PROFILE.officeHours}
                <span className="mx-2.5 text-[#CBB286]" aria-hidden="true">·</span>
                {PROFESSOR_PROFILE.office}
              </p>
            </div>
          </div>

          {/* Discreet glass trigger to inspect uncropped studio portrait */}
          <button
            type="button"
            onClick={() =>
              onInspectImage(
                PORTFOLIO_IMAGES.portrait,
                'Portrait of Prof. Ingrid Solberg standing calmly in a sunlit Scandinavian architectural studio',
                'Prof. Ingrid Solberg, Chair of Urban Architecture & Sustainable Civic Design, photographed in Atelier Building B, Royal Nordic University.'
              )
            }
            aria-label="View full portrait photograph"
            className="hidden items-center gap-2 rounded-md border border-[#F7F4ED]/22 bg-[#17221B]/50 px-3.5 py-2 text-[12px] font-medium text-[#F2EFE8] backdrop-blur-md transition-colors duration-200 hover:border-[#CBB286] hover:bg-[#17221B]/80 lg:absolute lg:right-10 lg:bottom-8 lg:inline-flex"
          >
            <Maximize2 className="h-3.5 w-3.5 text-[#CBB286]" aria-hidden="true" />
            <span>View Portrait</span>
          </button>
        </div>
      </div>

      {/* Luxe Deep Nordic Pine Full-Width Credential Strip */}
      <div className="border-t border-[#F2EFE8]/10 bg-[#233329] text-[#F2EFE8] dark:border-[#28332C] dark:bg-[#18221C]">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-[#F2EFE8]/10 px-6 md:grid-cols-4 md:divide-x md:divide-y-0 lg:px-10">
          {PROFESSOR_PROFILE.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-8 sm:py-10 ${idx === 0 ? 'md:pr-8' : 'md:px-8'} ${
                idx === 1 ? 'pl-6 md:pl-8' : ''
              } ${idx === 3 ? 'pl-6 md:pl-8' : ''}`}
            >
              <p className="font-editorial tabular-nums text-[38px] font-normal leading-none tracking-[-0.02em] text-[#F7F4ED] sm:text-[46px]">
                {metric.value}
              </p>
              <p className="mt-2.5 text-[12.5px] tracking-[0.02em] text-[#CBB286]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
