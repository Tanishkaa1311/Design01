import { useState } from 'react';
import { Briefcase, Download, GraduationCap, Landmark, Printer } from 'lucide-react';
import {
  ACADEMIC_BACKGROUND,
  CV_POSTS_HELD,
  EXPERIENCE_TIMELINE,
  PROFESSOR_PROFILE,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

type ResumeTab = 'all' | 'education' | 'posts' | 'experience';

interface ResumeSectionProps {
  onNotify: (message: string) => void;
}

const TABS: { id: ResumeTab; label: string }[] = [
  { id: 'all', label: 'Complete CV' },
  { id: 'education', label: 'Education' },
  { id: 'posts', label: 'Posts Held' },
  { id: 'experience', label: 'Experience' },
];

function buildPlainTextCV(): string {
  const lines: string[] = [
    `${PROFESSOR_PROFILE.fullName}, ${PROFESSOR_PROFILE.credentials}`,
    `${PROFESSOR_PROFILE.role}`,
    `${PROFESSOR_PROFILE.university}, ${PROFESSOR_PROFILE.city}`,
    `Email: ${PROFESSOR_PROFILE.email} | Phone: ${PROFESSOR_PROFILE.phone} | ORCID: ${PROFESSOR_PROFILE.orcid}`,
    '',
    '========================================',
    'EDUCATION',
    '========================================',
    ...ACADEMIC_BACKGROUND.map(
      (d) => `${d.year}  ${d.degree}\n      ${d.institution}, ${d.location}\n      Thesis: ${d.thesis}\n`
    ),
    '========================================',
    'OFFICIAL POSTS HELD',
    '========================================',
    ...CV_POSTS_HELD.map(
      (p) => `${p.period}  ${p.postTitle} (${p.category})\n      ${p.body}\n      ${p.mandate}\n`
    ),
    '========================================',
    'LEADERSHIP & PROFESSIONAL EXPERIENCE',
    '========================================',
    ...EXPERIENCE_TIMELINE.map(
      (e) =>
        `${e.period}  ${e.role}\n      ${e.institution}, ${e.location}\n      ${e.summary}\n${e.highlights
          .map((h) => `      - ${h}`)
          .join('\n')}\n`
    ),
  ];
  return lines.join('\n');
}

export function ResumeSection({ onNotify }: ResumeSectionProps) {
  const [activeTab, setActiveTab] = useState<ResumeTab>('all');

  const handleDownload = () => {
    const content = buildPlainTextCV();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Prof_Ingrid_Solberg_Principal_CV.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    onNotify('Curriculum Vitae downloaded.');
  };

  const handlePrint = () => {
    window.print();
  };

  const showEducation = activeTab === 'all' || activeTab === 'education';
  const showPosts = activeTab === 'all' || activeTab === 'posts';
  const showExperience = activeTab === 'all' || activeTab === 'experience';

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="border-b border-[#DDD5C7] bg-[#F1ECE1] py-20 lg:py-28 dark:border-[#28332C] dark:bg-[#0F1411]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal>
          {/* Header Row & CV Actions */}
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-[13px] font-medium text-[#3F5B48] dark:text-[#CBB286]">
                <span className="h-px w-5 bg-[#9E7F4F] dark:bg-[#CBB286]" aria-hidden="true" />
                <span>Curriculum Vitae &amp; Resume</span>
              </div>
              <h2
                id="resume-heading"
                className="editorial-headline mt-4 text-[clamp(2.25rem,3.8vw,3.15rem)] font-bold leading-[1.08] text-[#181A17] dark:text-[#F2EFE8]"
              >
                Education, posts held &amp; experience.
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-[1.72] text-[#4C5049] dark:text-[#B4B9B1]">
                A consolidated executive record of academic qualifications, institutional
                governance mandates, and leadership appointments.
              </p>
            </div>

            <div className="no-print flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md border border-[#CFC7B7] bg-[#FCFBF8] px-4 py-2 text-[13px] font-medium text-[#181A17] transition-colors hover:border-[#233329] hover:bg-[#FFFFFF] dark:border-[#2E3C34] dark:bg-[#151C18] dark:text-[#F2EFE8] dark:hover:border-[#98B59F]"
              >
                <Printer className="h-4 w-4 text-[#3F5B48] dark:text-[#CBB286]" aria-hidden="true" />
                <span>Print CV</span>
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-[#233329] px-4.5 py-2 text-[13px] font-medium text-[#F7F4ED] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3F5B48] dark:bg-[#98B59F] dark:text-[#0F1411] dark:hover:bg-[#B2CAB8]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </button>
            </div>
          </div>

          {/* Interactive Resume Category Selector */}
          <div className="mt-10 flex flex-col justify-between gap-4 border-b border-[#D4CCB8] pb-4 sm:flex-row sm:items-center dark:border-[#28332C]">
            <div
              role="tablist"
              aria-label="Filter resume sections"
              className="flex flex-wrap items-center gap-1 rounded-md border border-[#D4CCB8] bg-[#E6DFD0]/70 p-1 dark:border-[#28332C] dark:bg-[#151C18]"
            >
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-sm px-4 py-1.5 text-[13px] font-medium transition-all duration-200 ${
                      active
                        ? 'bg-[#233329] text-[#F7F4ED] shadow-xs dark:bg-[#98B59F] dark:text-[#0F1411]'
                        : 'text-[#3F5B48] hover:text-[#181A17] dark:text-[#A6ACA4] dark:hover:text-[#F2EFE8]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <p className="text-[12.5px] text-[#575B54] tabular-nums dark:text-[#A6ACA4]">
              {ACADEMIC_BACKGROUND.length} Degrees
              <span className="mx-2 text-[#9E7F4F]" aria-hidden="true">·</span>
              {CV_POSTS_HELD.length} Official Posts
              <span className="mx-2 text-[#9E7F4F]" aria-hidden="true">·</span>
              {EXPERIENCE_TIMELINE.length} Appointments
            </p>
          </div>

          <div className="mt-12 space-y-16">
            {/* 01. EDUCATION */}
            {showEducation && (
              <div id="education" className="scroll-mt-24">
                <div className="mb-7 flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#233329] text-[#CBB286] dark:bg-[#1D2621] dark:text-[#CBB286]">
                    <GraduationCap className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="editorial-headline text-[28px] font-bold leading-none text-[#181A17] dark:text-[#F2EFE8]">
                      Education
                    </h3>
                    <p className="mt-1 text-[12.5px] text-[#575B54] dark:text-[#A6ACA4]">
                      Academic degrees, habilitation &amp; doctoral research
                    </p>
                  </div>
                </div>

                <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {ACADEMIC_BACKGROUND.map((item) => (
                    <li
                      key={`${item.year}-${item.institution}`}
                      className="nordic-shadow flex flex-col justify-between rounded-md border border-[#DDD5C7] bg-[#FCFBF8] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3F5B48]/45 sm:p-7 dark:border-[#28332C] dark:bg-[#151C18] dark:hover:border-[#98B59F]/45"
                    >
                      <div>
                        <span className="font-mono text-[12px] font-medium tabular-nums text-[#9E7F4F] dark:text-[#CBB286]">
                          {item.year}
                        </span>
                        <h4 className="editorial-headline mt-2.5 text-[23px] font-bold leading-snug text-[#181A17] dark:text-[#F2EFE8]">
                          {item.degree}
                        </h4>
                        <p className="mt-1.5 text-[14px] font-medium text-[#233329] dark:text-[#98B59F]">
                          {item.institution}
                          <span className="mx-2 font-normal text-[#9E7F4F]" aria-hidden="true">·</span>
                          <span className="font-normal text-[#575B54] dark:text-[#A6ACA4]">
                            {item.location}
                          </span>
                        </p>
                      </div>
                      <p className="font-editorial mt-5 border-t border-[#E6DFD0] pt-4 text-[15px] italic leading-relaxed text-[#575B54] dark:border-[#28332C] dark:text-[#A6ACA4]">
                        Thesis: {item.thesis}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* 02. POSTS HELD */}
            {showPosts && (
              <div id="posts" className="scroll-mt-24">
                <div className="mb-7 flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#233329] text-[#CBB286] dark:bg-[#1D2621] dark:text-[#CBB286]">
                    <Landmark className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="editorial-headline text-[28px] font-bold leading-none text-[#181A17] dark:text-[#F2EFE8]">
                      Official Posts Held
                    </h3>
                    <p className="mt-1 text-[12.5px] text-[#575B54] dark:text-[#A6ACA4]">
                      Executive governance, national councils &amp; editorial appointments
                    </p>
                  </div>
                </div>

                <div className="nordic-shadow overflow-hidden rounded-md border border-[#DDD5C7] bg-[#233329] text-[#F2EFE8] dark:border-[#28332C] dark:bg-[#18221C]">
                  <ul className="divide-y divide-[#F2EFE8]/12">
                    {CV_POSTS_HELD.map((post) => (
                      <li
                        key={`${post.period}-${post.postTitle}`}
                        className="grid grid-cols-1 gap-4 p-6 transition-colors duration-200 hover:bg-[#F2EFE8]/[0.04] sm:p-8 md:grid-cols-12 md:gap-8"
                      >
                        <div className="md:col-span-3">
                          <p className="font-mono text-[13px] font-medium tabular-nums text-[#CBB286]">
                            {post.period}
                          </p>
                          <p className="mt-1 text-[12.5px] text-[#98B59F]">
                            {post.category}
                          </p>
                        </div>
                        <div className="md:col-span-9">
                          <h4 className="editorial-headline text-[25px] font-bold leading-snug text-[#F7F4ED]">
                            {post.postTitle}
                          </h4>
                          <p className="mt-1 text-[14px] font-medium text-[#D9CEB8]">
                            {post.body}
                          </p>
                          <p className="mt-3 max-w-2xl text-[14.5px] leading-[1.72] text-[#CFD5CE]">
                            {post.mandate}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* 03. EXPERIENCE */}
            {showExperience && (
              <div id="experience" className="scroll-mt-24">
                <div className="mb-7 flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#233329] text-[#CBB286] dark:bg-[#1D2621] dark:text-[#CBB286]">
                    <Briefcase className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="editorial-headline text-[28px] font-bold leading-none text-[#181A17] dark:text-[#F2EFE8]">
                      Experience Timeline
                    </h3>
                    <p className="mt-1 text-[12.5px] text-[#575B54] dark:text-[#A6ACA4]">
                      Institutional leadership, professorships &amp; architectural practice
                    </p>
                  </div>
                </div>

                <div className="relative space-y-5 md:pl-8">
                  <div
                    aria-hidden="true"
                    className="absolute top-3 bottom-3 left-2.5 hidden w-px bg-[#C7BFA9] md:block dark:bg-[#2E3C34]"
                  />

                  {EXPERIENCE_TIMELINE.map((exp, idx) => (
                    <article
                      key={exp.period}
                      className="nordic-shadow relative grid grid-cols-1 gap-5 rounded-md border border-[#DDD5C7] bg-[#FCFBF8] p-6 transition-all duration-200 hover:border-[#3F5B48]/45 sm:p-8 md:grid-cols-12 md:gap-8 dark:border-[#28332C] dark:bg-[#151C18] dark:hover:border-[#98B59F]/45"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute top-9 -left-[25px] hidden h-2.5 w-2.5 rotate-45 border md:block ${
                          idx === 0
                            ? 'border-[#233329] bg-[#9E7F4F] dark:border-[#0F1411] dark:bg-[#CBB286]'
                            : 'border-[#3F5B48] bg-[#F1ECE1] dark:border-[#98B59F] dark:bg-[#0F1411]'
                        }`}
                      />

                      <div className="md:col-span-3">
                        <p className="font-mono text-[13px] font-medium tabular-nums text-[#3F5B48] dark:text-[#CBB286]">
                          {exp.period}
                        </p>
                        <p className="mt-1.5 text-[13px] text-[#575B54] dark:text-[#A6ACA4]">
                          {exp.location}
                        </p>
                      </div>

                      <div className="md:col-span-9">
                        <h4 className="editorial-headline text-[26px] font-bold leading-snug text-[#181A17] dark:text-[#F2EFE8]">
                          {exp.role}
                        </h4>
                        <p className="mt-1 text-[14px] font-medium text-[#3F5B48] dark:text-[#98B59F]">
                          {exp.institution}
                        </p>
                        <p className="mt-4 max-w-2xl text-[15px] leading-[1.75] text-[#4C5049] dark:text-[#B4B9B1]">
                          {exp.summary}
                        </p>
                        <ul className="mt-5 max-w-2xl space-y-2 text-[14px] leading-relaxed text-[#3B3E38] dark:text-[#C8CDC5]">
                          {exp.highlights.map((highlight) => (
                            <li key={highlight} className="flex gap-3">
                              <span
                                aria-hidden="true"
                                className="mt-2.5 h-px w-3.5 shrink-0 bg-[#9E7F4F] dark:bg-[#CBB286]"
                              />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
