import { SKILL_GROUPS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[#DDD5C7] bg-[#F1ECE1] py-20 lg:py-28 dark:border-[#28332C] dark:bg-[#151C18]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <div className="flex items-center gap-2.5 text-[13px] font-medium text-[#3F5B48] dark:text-[#CBB286]">
                <span className="h-px w-5 bg-[#9E7F4F] dark:bg-[#CBB286]" aria-hidden="true" />
                <span>Core Competencies</span>
              </div>
              <h2
                id="skills-heading"
                className="editorial-headline mt-4 text-[clamp(2.15rem,3.6vw,3rem)] font-normal leading-[1.09] text-[#181A17] dark:text-[#F2EFE8]"
              >
                Disciplines, methods &amp; languages.
              </h2>
            </div>
            <p className="max-w-sm text-[14.5px] leading-[1.7] text-[#575B54] dark:text-[#A6ACA4]">
              An interdisciplinary toolkit linking hands-on timber fabrication with empirical
              environmental evaluation and European policy advisory.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group, idx) => (
              <div
                key={group.category}
                className="nordic-shadow rounded-md border border-[#DDD5C7] bg-[#FCFBF8] p-6 transition-colors duration-200 hover:border-[#3F5B48]/40 sm:p-7 dark:border-[#28332C] dark:bg-[#1D2621]/75 dark:hover:border-[#98B59F]/40"
              >
                <span className="font-mono text-[12px] tabular-nums text-[#9E7F4F] dark:text-[#CBB286]">
                  0{idx + 1}
                </span>
                <h3 className="editorial-headline mt-2.5 text-[23px] font-normal text-[#181A17] dark:text-[#F2EFE8]">
                  {group.category}
                </h3>
                <ul className="mt-5 space-y-3 border-t border-[#E6DFD0] pt-5 text-[13.5px] leading-[1.6] text-[#3B3E38] dark:border-[#28332C] dark:text-[#C8CDC5]">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
