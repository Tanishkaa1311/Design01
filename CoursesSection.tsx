import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COURSES, type CourseItem, type CourseLevel } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface CoursesSectionProps {
  onSelectCourse: (course: CourseItem) => void;
}

const LEVELS: CourseLevel[] = ['All', 'Undergraduate', 'Graduate', 'Doctoral'];

export function CoursesSection({ onSelectCourse }: CoursesSectionProps) {
  const [activeLevel, setActiveLevel] = useState<CourseLevel>('All');

  const filtered =
    activeLevel === 'All' ? COURSES : COURSES.filter((course) => course.level === activeLevel);

  return (
    <section
      id="courses"
      aria-labelledby="courses-heading"
      className="border-b border-[#D2DDD3] bg-[#E7ECE7] py-20 lg:py-28 dark:border-[#28332C] dark:bg-[#0F1411]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <div className="flex items-center gap-2.5 text-[13px] font-medium text-[#3F5B48] dark:text-[#CBB286]">
                <span className="h-px w-5 bg-[#9E7F4F] dark:bg-[#CBB286]" aria-hidden="true" />
                <span>Courses &amp; Studios</span>
              </div>
              <h2
                id="courses-heading"
                className="editorial-headline mt-4 text-[clamp(2.15rem,3.6vw,3rem)] font-normal leading-[1.09] text-[#181A17] dark:text-[#F2EFE8]"
              >
                Current teaching roster.
              </h2>
            </div>

            {/* Functional segmented filter control */}
            <div
              role="tablist"
              aria-label="Filter courses by level"
              className="flex flex-wrap items-center gap-1 rounded-md border border-[#CBD6CC] bg-[#DCE4DC]/70 p-1 dark:border-[#28332C] dark:bg-[#151C18]"
            >
              {LEVELS.map((level) => {
                const active = activeLevel === level;
                return (
                  <button
                    key={level}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveLevel(level)}
                    className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-sm px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200 ${
                      active
                        ? 'bg-[#233329] text-[#F7F4ED] shadow-xs dark:bg-[#98B59F] dark:text-[#0F1411]'
                        : 'text-[#3F5B48] hover:text-[#181A17] dark:text-[#A6ACA4] dark:hover:text-[#F2EFE8]'
                    }`}
                  >
                    {level}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filtered.map((course) => (
              <article
                key={course.id}
                className="nordic-shadow group relative flex flex-col justify-between overflow-hidden rounded-md border border-[#D4DDD5] bg-[#FCFBF8] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3F5B48]/50 sm:p-8 dark:border-[#28332C] dark:bg-[#151C18] dark:hover:border-[#98B59F]/50"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#3F5B48] to-[#9E7F4F] transition-transform duration-300 group-hover:scale-x-100 dark:from-[#98B59F] dark:to-[#CBB286]"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#575B54] dark:text-[#A6ACA4]">
                    <span className="font-mono font-medium tabular-nums text-[#3F5B48] dark:text-[#CBB286]">
                      {course.code}
                    </span>
                    <span className="text-[#9E7F4F]" aria-hidden="true">·</span>
                    <span>{course.level}</span>
                    <span className="text-[#9E7F4F]" aria-hidden="true">·</span>
                    <span>{course.term}</span>
                  </div>

                  <h3 className="editorial-headline mt-4 text-[29px] font-normal leading-[1.16] text-[#181A17] dark:text-[#F2EFE8]">
                    {course.title}
                  </h3>

                  <p className="mt-4 text-[15px] leading-[1.74] text-[#4C5049] dark:text-[#B4B9B1]">
                    {course.overview}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#E6DFD0] pt-5 dark:border-[#28332C]">
                  <p className="text-[12.5px] text-[#575B54] tabular-nums dark:text-[#A6ACA4]">
                    {course.credits}
                    <span className="mx-1.5 text-[#9E7F4F]" aria-hidden="true">·</span>
                    {course.format}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectCourse(course)}
                    className="inline-flex min-h-[36px] shrink-0 items-center gap-1 whitespace-nowrap text-[13px] font-semibold text-[#233329] transition-colors hover:text-[#9E7F4F] dark:text-[#98B59F] dark:hover:text-[#CBB286]"
                  >
                    <span>View Syllabus</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
