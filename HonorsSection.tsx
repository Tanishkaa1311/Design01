import { AWARDS, CERTIFICATIONS } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function HonorsSection() {
  return (
    <section
      id="honors"
      aria-labelledby="honors-heading"
      className="border-b border-[#DDD5C7] bg-[#FCFBF8] py-20 lg:py-28 dark:border-[#28332C] dark:bg-[#0F1411]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal>
          <div className="max-w-xl">
            <div className="flex items-center gap-2.5 text-[13px] font-medium text-[#3F5B48] dark:text-[#CBB286]">
              <span className="h-px w-5 bg-[#9E7F4F] dark:bg-[#CBB286]" aria-hidden="true" />
              <span>Recognition &amp; Credentials</span>
            </div>
            <h2
              id="honors-heading"
              className="editorial-headline mt-4 text-[clamp(2.15rem,3.6vw,3rem)] font-normal leading-[1.09] text-[#181A17] dark:text-[#F2EFE8]"
            >
              Awards &amp; certifications.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Awards — Deep Nordic Pine statement card */}
            <div className="nordic-shadow rounded-md bg-[#233329] p-7 text-[#F2EFE8] sm:p-9 lg:col-span-7 dark:border dark:border-[#28332C] dark:bg-[#18221C]">
              <h3 className="border-b border-[#F2EFE8]/15 pb-3.5 text-[13px] font-semibold tracking-[0.02em] text-[#CBB286]">
                Awards &amp; Fellowships
              </h3>
              <ul className="divide-y divide-[#F2EFE8]/12">
                {AWARDS.map((award) => (
                  <li key={award.title} className="py-6 last:pb-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="editorial-headline text-[24px] font-normal leading-snug text-[#F7F4ED]">
                        {award.title}
                      </h4>
                      <span className="font-mono shrink-0 text-[12px] tabular-nums text-[#CBB286]">
                        {award.year}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px] font-medium text-[#98B59F]">
                      {award.body}
                    </p>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#CFD5CE]">
                      {award.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Certifications — Warm Linen editorial panel */}
            <div
              id="certifications"
              className="nordic-shadow rounded-md border border-[#DDD5C7] bg-[#F1ECE1] p-7 sm:p-9 lg:col-span-5 dark:border-[#28332C] dark:bg-[#151C18]"
            >
              <h3 className="border-b border-[#D4CCB8] pb-3.5 text-[13px] font-semibold tracking-[0.02em] text-[#233329] dark:border-[#28332C] dark:text-[#CBB286]">
                Certifications &amp; Licensure
              </h3>
              <ul className="divide-y divide-[#D4CCB8] dark:divide-[#28332C]">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.name} className="py-6 last:pb-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="editorial-headline text-[22px] font-normal leading-snug text-[#181A17] dark:text-[#F2EFE8]">
                        {cert.name}
                      </h4>
                      <span className="font-mono shrink-0 text-[12px] tabular-nums text-[#9E7F4F] dark:text-[#CBB286]">
                        {cert.year}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px] font-medium text-[#3F5B48] dark:text-[#98B59F]">
                      {cert.issuer}
                    </p>
                    <p className="font-mono mt-2 text-[12px] tabular-nums text-[#575B54] dark:text-[#A6ACA4]">
                      {cert.credential}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
