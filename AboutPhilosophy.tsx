import { PORTFOLIO_IMAGES, TEACHING_PHILOSOPHY } from '../data/portfolioData';
import { NordicImage } from './NordicImage';
import { Reveal } from './Reveal';

interface AboutPhilosophyProps {
  onInspectImage: (src: string, alt: string, caption: string) => void;
}

export function AboutPhilosophy({ onInspectImage }: AboutPhilosophyProps) {
  return (
    <>
      {/* About Section — luminous warm gallery white */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="bg-[#FCFBF8] py-20 lg:py-28 dark:bg-[#0F1411]"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-2.5 text-[13px] font-medium text-[#3F5B48] dark:text-[#CBB286]">
                  <span className="h-px w-5 bg-[#9E7F4F] dark:bg-[#CBB286]" aria-hidden="true" />
                  <span>Biography &amp; Practice</span>
                </div>
                <h2
                  id="about-heading"
                  className="editorial-headline mt-4 text-[clamp(2.15rem,3.6vw,3rem)] font-normal leading-[1.09] text-[#181A17] dark:text-[#F2EFE8]"
                >
                  A scholar shaped by northern light and slow materials.
                </h2>
                <div className="mt-9 max-w-md lg:max-w-none">
                  <div className="rounded-md bg-[#F1ECE1] p-3 nordic-shadow dark:bg-[#1D2621]">
                    <NordicImage
                      src={PORTFOLIO_IMAGES.workspace}
                      alt="Minimalist pale ash professor study desk stacked with linen-bound architectural books and open sketchbook"
                      aspectClass="aspect-[4/3]"
                      className="rounded-sm"
                      caption="Study desk monographs and field sketchbooks, Copenhagen."
                      onInspect={() =>
                        onInspectImage(
                          PORTFOLIO_IMAGES.workspace,
                          'Minimalist pale ash professor study desk stacked with linen-bound architectural books and open sketchbook',
                          'Personal archive of linen-bound architectural monographs and observational site notebooks.'
                        )
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                <div className="max-w-2xl space-y-6 text-[16px] leading-[1.82] text-[#3B3E38] dark:text-[#C8CDC5]">
                  <p className="first-letter:font-editorial first-letter:float-left first-letter:mr-3.5 first-letter:mt-1 first-letter:text-[3.8rem] first-letter:font-medium first-letter:leading-[0.8] first-letter:text-[#233329] dark:first-letter:text-[#CBB286]">
                    Over nearly two decades spanning Oslo, Zürich, Stockholm, and Copenhagen, my
                    work has asked a quiet yet urgent question: how can public buildings endure for
                    a century without exhausting the forests, climates, and communities that sustain
                    them?
                  </p>
                  <p>
                    Trained as both a chartered architect and environmental historian, I spent five
                    years leading civic competitions in Norway before returning full-time to
                    academic teaching. Today, I chair the Department of Sustainable Civic Design at
                    Royal Nordic University, where our studio treats full-scale timber joinery,
                    acoustic calm, and municipal policy as inseparable facets of architecture.
                  </p>
                  <p>
                    Beyond the seminar table, I advise European library boards, harbor trusts, and
                    primary schools seeking low-carbon renovations that honor everyday dignity.
                    Whether mentoring a first-year undergraduate through a plaster daylight model or
                    chairing an international Horizon Europe consortium, my ambition remains
                    constant: clarity, restraint, and intellectual generosity.
                  </p>
                </div>

                <div className="mt-12 rounded-md bg-[#F1ECE1] p-3 nordic-shadow sm:p-4 dark:bg-[#1D2621]">
                  <NordicImage
                    src={PORTFOLIO_IMAGES.campus}
                    alt="Serene Scandinavian university campus courtyard with pale timber facades, limestone, silver birch trees, and sage green grasses"
                    aspectClass="aspect-[16/9]"
                    className="rounded-sm"
                    caption="Royal Nordic University Courtyard — timber and Gotland limestone pavilion where spring critiques convene."
                    onInspect={() =>
                      onInspectImage(
                        PORTFOLIO_IMAGES.campus,
                        'Serene Scandinavian university campus courtyard with pale timber facades, limestone, silver birch trees, and sage green grasses',
                        'Faculty courtyard at Royal Nordic University, designed for outdoor reading and seasonal daylight studies.'
                      )
                    }
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Teaching Philosophy Section — Dramatic Deep Nordic Pine Contrast Band */}
      <section
        id="philosophy"
        aria-labelledby="philosophy-heading"
        className="relative overflow-hidden bg-[#233329] py-20 text-[#F2EFE8] lg:py-28 dark:bg-[#161F1A] dark:border-y dark:border-[#28332C]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#3F5B48]/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-xl">
                <div className="flex items-center gap-2.5 text-[13px] font-medium text-[#CBB286]">
                  <span className="h-px w-5 bg-[#CBB286]" aria-hidden="true" />
                  <span>Teaching Philosophy</span>
                </div>
                <h2
                  id="philosophy-heading"
                  className="editorial-headline mt-4 text-[clamp(2.15rem,3.6vw,3rem)] font-normal leading-[1.09] text-[#F7F4ED]"
                >
                  Pedagogy rooted in patience, craft, and shared inquiry.
                </h2>
              </div>
              <p className="max-w-sm text-[14.5px] leading-[1.72] text-[#CFD5CE]">
                Architecture schools teach habits of attention long before they teach building
                codes. Three principles anchor every studio I lead.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
              {TEACHING_PHILOSOPHY.map((pillar) => (
                <article
                  key={pillar.index}
                  className="flex flex-col rounded-md border border-[#F2EFE8]/12 bg-[#F2EFE8]/[0.04] p-7 backdrop-blur-sm transition-colors duration-200 hover:border-[#CBB286]/40 hover:bg-[#F2EFE8]/[0.07] sm:p-8"
                >
                  <span className="font-mono text-[12px] tabular-nums text-[#CBB286]">
                    {pillar.index}
                  </span>
                  <h3 className="editorial-headline mt-5 text-[28px] font-normal leading-snug text-[#F7F4ED]">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.76] text-[#CFD5CE]">
                    {pillar.description}
                  </p>
                </article>
              ))}
            </div>

            <blockquote className="mx-auto mt-16 max-w-3xl border-t border-[#F2EFE8]/14 pt-12 text-center">
              <p className="editorial-headline text-[clamp(1.65rem,2.8vw,2.35rem)] font-normal italic leading-[1.35] text-[#F7F4ED]">
                “To teach architecture responsibly is to slow the room down until students can hear
                how a space feels before deciding how it should look.”
              </p>
              <footer className="mt-5 text-[13px] tracking-[0.02em] text-[#CBB286]">
                Inaugural Chair Lecture, Royal Nordic University · October 2019
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </section>
    </>
  );
}
