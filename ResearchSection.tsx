import { ArrowUpRight } from 'lucide-react';
import { RESEARCH_PROJECTS, type ResearchProject } from '../data/portfolioData';
import { NordicImage } from './NordicImage';
import { Reveal } from './Reveal';

interface ResearchSectionProps {
  onSelectResearch: (project: ResearchProject) => void;
  onInspectImage: (src: string, alt: string, caption: string) => void;
}

export function ResearchSection({ onSelectResearch, onInspectImage }: ResearchSectionProps) {
  const [featured, ...secondary] = RESEARCH_PROJECTS;

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="border-b border-[#DDD5C7] bg-[#FCFBF8] py-20 lg:py-28 dark:border-[#28332C] dark:bg-[#0F1411]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5 text-[13px] font-medium text-[#3F5B48] dark:text-[#CBB286]">
              <span className="h-px w-5 bg-[#9E7F4F] dark:bg-[#CBB286]" aria-hidden="true" />
              <span>Research Programs</span>
            </div>
            <h2
              id="research-heading"
              className="editorial-headline mt-4 text-[clamp(2.15rem,3.6vw,3rem)] font-normal leading-[1.09] text-[#181A17] dark:text-[#F2EFE8]"
            >
              Active laboratories &amp; civic field studies.
            </h2>
          </div>

          {/* Lead featured spread enclosed in warm tactile linen panel */}
          <article className="nordic-shadow mt-14 grid grid-cols-1 items-stretch gap-8 rounded-md border border-[#DDD5C7] bg-[#F1ECE1] p-5 sm:p-7 lg:grid-cols-12 lg:gap-10 lg:p-8 dark:border-[#28332C] dark:bg-[#151C18]">
            <div className="lg:col-span-7">
              <NordicImage
                src={featured.image}
                alt={featured.imageAlt}
                aspectClass="aspect-[4/3] lg:h-full"
                className="rounded-sm"
                caption={featured.caption}
                onInspect={() => onInspectImage(featured.image, featured.imageAlt, featured.caption)}
              />
            </div>

            <div className="flex flex-col justify-between lg:col-span-5 lg:py-2">
              <div>
                <p className="text-[12.5px] font-medium text-[#3F5B48] tabular-nums dark:text-[#CBB286]">
                  <span>{featured.period}</span>
                  <span className="mx-2 text-[#9E7F4F]" aria-hidden="true">·</span>
                  <span>{featured.funding}</span>
                </p>
                <h3 className="editorial-headline mt-4 text-[clamp(1.95rem,2.9vw,2.5rem)] font-normal leading-[1.12] text-[#181A17] dark:text-[#F2EFE8]">
                  {featured.title}
                </h3>
                <p className="mt-5 text-[15px] leading-[1.78] text-[#4C5049] dark:text-[#B4B9B1]">
                  {featured.abstract}
                </p>
                <p className="mt-5 text-[13px] text-[#3B3E38] dark:text-[#C8CDC5]">
                  <span className="font-semibold">Partners:</span> {featured.collaborators.join(' · ')}
                </p>
              </div>

              <div className="mt-8 border-t border-[#D8CFC0] pt-5 dark:border-[#28332C]">
                <button
                  type="button"
                  onClick={() => onSelectResearch(featured)}
                  className="group inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#233329] px-5 py-2.5 text-[13px] font-medium text-[#F7F4ED] transition-all duration-200 hover:bg-[#3F5B48] dark:bg-[#98B59F] dark:text-[#0F1411] dark:hover:bg-[#B2CAB8]"
                >
                  <span>Read Research Brief</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </article>

          {/* Secondary research programs */}
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {secondary.map((project) => (
              <article
                key={project.id}
                className="nordic-shadow flex flex-col justify-between rounded-md border border-[#DDD5C7] bg-[#FFFFFF] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3F5B48]/45 sm:p-6 dark:border-[#28332C] dark:bg-[#151C18] dark:hover:border-[#98B59F]/45"
              >
                <div>
                  <NordicImage
                    src={project.image}
                    alt={project.imageAlt}
                    aspectClass="aspect-[16/10]"
                    className="rounded-sm"
                    caption={project.caption}
                    onInspect={() => onInspectImage(project.image, project.imageAlt, project.caption)}
                  />
                  <p className="mt-6 text-[12px] font-medium text-[#3F5B48] tabular-nums dark:text-[#CBB286]">
                    <span>{project.period}</span>
                    <span className="mx-2 text-[#9E7F4F]" aria-hidden="true">·</span>
                    <span>{project.funding}</span>
                  </p>
                  <h3 className="editorial-headline mt-2 text-[29px] font-normal leading-snug text-[#181A17] dark:text-[#F2EFE8]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.72] text-[#4C5049] dark:text-[#B4B9B1]">
                    {project.shortDesc}
                  </p>
                </div>

                <div className="mt-7 border-t border-[#E6DFD0] pt-4 dark:border-[#28332C]">
                  <button
                    type="button"
                    onClick={() => onSelectResearch(project)}
                    className="group inline-flex min-h-[38px] items-center gap-1.5 text-[13.5px] font-semibold text-[#233329] transition-colors hover:text-[#9E7F4F] dark:text-[#98B59F] dark:hover:text-[#CBB286]"
                  >
                    <span>Read Research Brief</span>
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
