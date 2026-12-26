import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS, TESTIMONIALS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function TestimonialsFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* Testimonials — calm mist-sage sanctuary */}
      <section
        id="testimonials"
        aria-labelledby="testimonials-heading"
        className="border-b border-[#D2DDD3] bg-[#E7ECE7] py-20 lg:py-28 dark:border-[#28332C] dark:bg-[#151C18]"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <Reveal>
            <div className="max-w-xl">
              <div className="flex items-center gap-2.5 text-[13px] font-medium text-[#3F5B48] dark:text-[#CBB286]">
                <span className="h-px w-5 bg-[#9E7F4F] dark:bg-[#CBB286]" aria-hidden="true" />
                <span>Endorsements</span>
              </div>
              <h2
                id="testimonials-heading"
                className="editorial-headline mt-4 text-[clamp(2.15rem,3.6vw,3rem)] font-normal leading-[1.09] text-[#181A17] dark:text-[#F2EFE8]"
              >
                Reflections from students &amp; colleagues.
              </h2>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {TESTIMONIALS.map((item) => (
                <figure
                  key={item.author}
                  className="nordic-shadow flex flex-col justify-between rounded-md border border-[#D4DDD5] bg-[#FCFBF8] p-7 sm:p-8 dark:border-[#28332C] dark:bg-[#1D2621]/70"
                >
                  <div>
                    <span
                      aria-hidden="true"
                      className="font-editorial block text-[52px] leading-[0.65] text-[#9E7F4F]/60 dark:text-[#CBB286]/60"
                    >
                      “
                    </span>
                    <blockquote className="font-editorial mt-3 text-[20px] leading-[1.58] text-[#181A17] dark:text-[#F2EFE8]">
                      {item.quote}
                    </blockquote>
                  </div>
                  <figcaption className="mt-8 border-t border-[#E6DFD0] pt-5 dark:border-[#28332C]">
                    <p className="text-[14px] font-semibold text-[#181A17] dark:text-[#F2EFE8]">
                      {item.author}
                    </p>
                    <p className="mt-1 text-[13px] text-[#575B54] dark:text-[#A6ACA4]">
                      {item.role}
                    </p>
                    <p className="mt-1 text-[12px] font-medium text-[#3F5B48] dark:text-[#98B59F]">
                      {item.institution}
                      <span className="mx-1.5 text-[#9E7F4F]" aria-hidden="true">·</span>
                      <span className="font-normal text-[#575B54] dark:text-[#A6ACA4]">
                        {item.context}
                      </span>
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="border-b border-[#DDD5C7] bg-[#FCFBF8] py-20 lg:py-28 dark:border-[#28332C] dark:bg-[#0F1411]"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-2.5 text-[13px] font-medium text-[#3F5B48] dark:text-[#CBB286]">
                  <span className="h-px w-5 bg-[#9E7F4F] dark:bg-[#CBB286]" aria-hidden="true" />
                  <span>Frequently Asked</span>
                </div>
                <h2
                  id="faq-heading"
                  className="editorial-headline mt-4 text-[clamp(2.15rem,3.6vw,3rem)] font-normal leading-[1.09] text-[#181A17] dark:text-[#F2EFE8]"
                >
                  Supervision, lectures &amp; inquiries.
                </h2>
                <p className="mt-4 max-w-xs text-[14.5px] leading-[1.7] text-[#575B54] dark:text-[#A6ACA4]">
                  Practical notes for prospective PhD fellows, current students, and visiting
                  institutions.
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="divide-y divide-[#DDD5C7] border-y border-[#DDD5C7] dark:divide-[#28332C] dark:border-[#28332C]">
                  {FAQ_ITEMS.map((item, idx) => {
                    const isOpen = openIndex === idx;
                    const panelId = `faq-panel-${idx}`;
                    const buttonId = `faq-button-${idx}`;
                    return (
                      <div key={item.question}>
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenIndex(isOpen ? null : idx)}
                          className="flex min-h-[64px] w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-[#3F5B48] dark:hover:text-[#98B59F]"
                        >
                          <span className="editorial-headline text-[24px] font-normal leading-snug text-[#181A17] dark:text-[#F2EFE8]">
                            {item.question}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition-colors duration-200 ${
                              isOpen
                                ? 'border-[#233329] bg-[#233329] text-[#F7F4ED] dark:border-[#98B59F] dark:bg-[#98B59F] dark:text-[#0F1411]'
                                : 'border-[#DDD5C7] bg-[#F1ECE1] text-[#3F5B48] dark:border-[#28332C] dark:bg-[#151C18] dark:text-[#CBB286]'
                            }`}
                          >
                            {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                          </span>
                        </button>
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          data-open={isOpen ? 'true' : 'false'}
                          className="accordion-panel"
                        >
                          <div className="accordion-inner">
                            <p className="max-w-2xl pb-7 text-[15px] leading-[1.78] text-[#4C5049] dark:text-[#B4B9B1]">
                              {item.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
