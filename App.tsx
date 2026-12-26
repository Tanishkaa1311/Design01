import { useEffect, useState } from 'react';
import { AboutPhilosophy } from './components/AboutPhilosophy';
import { BackToTop } from './components/BackToTop';
import { ContactFooter } from './components/ContactFooter';
import { CoursesSection } from './components/CoursesSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HonorsSection } from './components/HonorsSection';
import { Modal } from './components/Modal';
import { PublicationsSection } from './components/PublicationsSection';
import { ResearchSection } from './components/ResearchSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import { TestimonialsFaq } from './components/TestimonialsFaq';
import type { CourseItem, ResearchProject } from './data/portfolioData';

interface LightboxState {
  src: string;
  alt: string;
  caption: string;
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false
  );
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);
  const [selectedResearch, setSelectedResearch] = useState<ResearchProject | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('solberg-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access errors in restricted frames
    }
  }, [isDark]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2600);
  };

  const handleInspectImage = (src: string, alt: string, caption: string) => {
    setLightbox({ src, alt, caption });
  };

  return (
    <div className="min-h-screen bg-[#FCFBF8] text-[#181A17] dark:bg-[#0F1411] dark:text-[#F2EFE8]">
      <Header isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main id="main-content">
        <Hero onInspectImage={handleInspectImage} />
        <AboutPhilosophy onInspectImage={handleInspectImage} />
        <ResumeSection onNotify={showToast} />
        <CoursesSection onSelectCourse={setSelectedCourse} />
        <SkillsSection />
        <ResearchSection
          onSelectResearch={setSelectedResearch}
          onInspectImage={handleInspectImage}
        />
        <PublicationsSection onNotify={showToast} />
        <HonorsSection />
        <TestimonialsFaq />
        <ContactFooter onNotify={showToast} />
      </main>

      <BackToTop />

      {/* Subtle accessible toast notification */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 transition-all duration-200 ${
          toast ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
        }`}
      >
        {toast && (
          <div className="whitespace-nowrap rounded-md border border-[#F2EFE8]/15 bg-[#233329] px-4.5 py-2.5 text-[13px] font-medium text-[#F7F4ED] shadow-lg dark:border-[#98B59F]/30 dark:bg-[#98B59F] dark:text-[#0F1411]">
            {toast}
          </div>
        )}
      </div>

      {/* Course Syllabus Modal */}
      <Modal
        open={Boolean(selectedCourse)}
        onClose={() => setSelectedCourse(null)}
        title={selectedCourse?.title ?? ''}
        subtitle={
          selectedCourse
            ? `${selectedCourse.code} · ${selectedCourse.level} · ${selectedCourse.term}`
            : undefined
        }
      >
        {selectedCourse && (
          <div className="space-y-6">
            <p className="text-[15px] leading-[1.78] text-[#3B3E38] dark:text-[#C8CDC5]">
              {selectedCourse.overview}
            </p>

            <dl className="grid grid-cols-3 gap-4 border-y border-[#DDD5C7] py-4 text-[13px] dark:border-[#28332C]">
              <div>
                <dt className="text-[#575B54] dark:text-[#A6ACA4]">Credits</dt>
                <dd className="mt-1 font-medium text-[#181A17] tabular-nums dark:text-[#F2EFE8]">
                  {selectedCourse.credits}
                </dd>
              </div>
              <div>
                <dt className="text-[#575B54] dark:text-[#A6ACA4]">Format</dt>
                <dd className="mt-1 font-medium text-[#181A17] dark:text-[#F2EFE8]">
                  {selectedCourse.format}
                </dd>
              </div>
              <div>
                <dt className="text-[#575B54] dark:text-[#A6ACA4]">Cohort</dt>
                <dd className="mt-1 font-medium text-[#181A17] tabular-nums dark:text-[#F2EFE8]">
                  {selectedCourse.enrollment}
                </dd>
              </div>
            </dl>

            <div>
              <h4 className="text-[13px] font-semibold text-[#181A17] dark:text-[#F2EFE8]">
                Key Studio Milestones
              </h4>
              <ul className="mt-3 space-y-2.5 text-[14px] leading-relaxed text-[#4C5049] dark:text-[#B4B9B1]">
                {selectedCourse.syllabusHighlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-px w-3.5 shrink-0 bg-[#9E7F4F] dark:bg-[#CBB286]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[13px] font-semibold text-[#181A17] dark:text-[#F2EFE8]">
                Primary Reading List
              </h4>
              <ul className="font-editorial mt-3 space-y-1.5 text-[17px] italic text-[#3B3E38] dark:text-[#C8CDC5]">
                {selectedCourse.readingList.map((book) => (
                  <li key={book}>{book}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>

      {/* Research Brief Modal */}
      <Modal
        open={Boolean(selectedResearch)}
        onClose={() => setSelectedResearch(null)}
        title={selectedResearch?.title ?? ''}
        subtitle={
          selectedResearch
            ? `${selectedResearch.period} · ${selectedResearch.funding}`
            : undefined
        }
      >
        {selectedResearch && (
          <div className="space-y-6">
            <img
              src={selectedResearch.image}
              alt={selectedResearch.imageAlt}
              referrerPolicy="no-referrer"
              className="aspect-[16/9] w-full rounded-sm object-cover"
            />
            <p className="text-[15px] leading-[1.78] text-[#3B3E38] dark:text-[#C8CDC5]">
              {selectedResearch.abstract}
            </p>

            <div className="grid grid-cols-1 gap-4 border-y border-[#DDD5C7] py-4 text-[13px] sm:grid-cols-2 dark:border-[#28332C]">
              <div>
                <p className="text-[#575B54] dark:text-[#A6ACA4]">Role</p>
                <p className="mt-1 font-medium text-[#181A17] dark:text-[#F2EFE8]">
                  {selectedResearch.role}
                </p>
              </div>
              <div>
                <p className="text-[#575B54] dark:text-[#A6ACA4]">Institutional Partners</p>
                <p className="mt-1 font-medium text-[#181A17] dark:text-[#F2EFE8]">
                  {selectedResearch.collaborators.join(' · ')}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-[13px] font-semibold text-[#181A17] dark:text-[#F2EFE8]">
                Documented Outcomes
              </h4>
              <ul className="mt-3 space-y-2.5 text-[14px] leading-relaxed text-[#4C5049] dark:text-[#B4B9B1]">
                {selectedResearch.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-px w-3.5 shrink-0 bg-[#9E7F4F] dark:bg-[#CBB286]"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>

      {/* Photography Lightbox Modal */}
      <Modal
        open={Boolean(lightbox)}
        onClose={() => setLightbox(null)}
        title="Studio Archive"
        maxWidthClass="max-w-4xl"
      >
        {lightbox && (
          <figure>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              referrerPolicy="no-referrer"
              className="max-h-[68vh] w-full rounded-sm bg-[#E6DFD0] object-contain dark:bg-[#0F1411]"
            />
            <figcaption className="font-editorial mt-4 text-[16px] italic leading-relaxed text-[#575B54] dark:text-[#A6ACA4]">
              {lightbox.caption}
            </figcaption>
          </figure>
        )}
      </Modal>
    </div>
  );
}
