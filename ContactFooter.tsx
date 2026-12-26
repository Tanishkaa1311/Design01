import { useState, type FormEvent } from 'react';
import { Check, Mail, MapPin, Phone } from 'lucide-react';
import { PROFESSOR_PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface ContactFooterProps {
  onNotify: (message: string) => void;
}

export function ContactFooter({ onNotify }: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Doctoral Supervision');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message before sending.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    onNotify('Your correspondence has been recorded.');
  };

  return (
    <>
      {/* Contact Section — warm linen backdrop with crisp white form */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="bg-[#F1ECE1] py-20 lg:py-28 dark:bg-[#151C18]"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
              {/* Left Coordinates */}
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2.5 text-[13px] font-medium text-[#3F5B48] dark:text-[#CBB286]">
                  <span className="h-px w-5 bg-[#9E7F4F] dark:bg-[#CBB286]" aria-hidden="true" />
                  <span>Correspondence</span>
                </div>
                <h2
                  id="contact-heading"
                  className="editorial-headline mt-4 text-[clamp(2.15rem,3.6vw,3rem)] font-normal leading-[1.09] text-[#181A17] dark:text-[#F2EFE8]"
                >
                  Open to scholarly dialogue &amp; advisory invitations.
                </h2>
                <p className="mt-5 max-w-sm text-[15px] leading-[1.75] text-[#4C5049] dark:text-[#B4B9B1]">
                  Please allow three to five working days for a response during active teaching
                  weeks. For urgent departmental matters, contact the Faculty Secretariat.
                </p>

                <dl className="mt-10 space-y-5 border-t border-[#D4CCB8] pt-8 text-[14px] dark:border-[#28332C]">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#E7ECE7] text-[#233329] dark:bg-[#1D2621] dark:text-[#98B59F]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-[12px] text-[#575B54] dark:text-[#A6ACA4]">Academic Email</dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${PROFESSOR_PROFILE.email}`}
                          className="font-medium text-[#181A17] transition-colors hover:text-[#3F5B48] dark:text-[#F2EFE8] dark:hover:text-[#98B59F]"
                        >
                          {PROFESSOR_PROFILE.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#E7ECE7] text-[#233329] dark:bg-[#1D2621] dark:text-[#98B59F]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-[12px] text-[#575B54] dark:text-[#A6ACA4]">Direct Office Line</dt>
                      <dd className="font-mono mt-0.5 text-[13px] tabular-nums text-[#181A17] dark:text-[#F2EFE8]">
                        {PROFESSOR_PROFILE.phone}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#E7ECE7] text-[#233329] dark:bg-[#1D2621] dark:text-[#98B59F]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-[12px] text-[#575B54] dark:text-[#A6ACA4]">Studio &amp; Office</dt>
                      <dd className="mt-0.5 leading-relaxed text-[#181A17] dark:text-[#F2EFE8]">
                        {PROFESSOR_PROFILE.university}, {PROFESSOR_PROFILE.office}
                        <br />
                        {PROFESSOR_PROFILE.city} · {PROFESSOR_PROFILE.officeHours}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Right Inquiry Form */}
              <div className="lg:col-span-7">
                {submitted ? (
                  <div className="nordic-shadow rounded-md border border-[#DDD5C7] bg-[#FCFBF8] p-8 sm:p-10 dark:border-[#28332C] dark:bg-[#1D2621]">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#233329] text-[#F7F4ED] dark:bg-[#98B59F] dark:text-[#0F1411]">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="editorial-headline mt-5 text-[30px] font-normal text-[#181A17] dark:text-[#F2EFE8]">
                      Thank you, {name}.
                    </h3>
                    <p className="mt-3 max-w-md text-[15px] leading-[1.75] text-[#4C5049] dark:text-[#B4B9B1]">
                      Your inquiry regarding{' '}
                      <span className="font-medium text-[#181A17] dark:text-[#F2EFE8]">{topic}</span> has
                      been prepared for review. Please note this is a portfolio demonstration site
                      with no live mail server connected; direct emails may be sent to{' '}
                      <a
                        href={`mailto:${PROFESSOR_PROFILE.email}`}
                        className="underline decoration-[#9E7F4F] underline-offset-4"
                      >
                        {PROFESSOR_PROFILE.email}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="mt-7 min-h-[42px] rounded-md border border-[#CFC7B7] bg-[#F1ECE1] px-5 py-2 text-[13px] font-medium text-[#181A17] transition-colors hover:border-[#233329] dark:border-[#2E3C34] dark:bg-[#151C18] dark:text-[#F2EFE8]"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="nordic-shadow rounded-md border border-[#DDD5C7] bg-[#FCFBF8] p-7 sm:p-10 dark:border-[#28332C] dark:bg-[#0F1411]"
                  >
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[13px] font-medium text-[#181A17] dark:text-[#F2EFE8]"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Dr. Henrik Lind"
                          className="mt-2 min-h-[44px] w-full rounded-md border border-[#D4CCB8] bg-[#FFFFFF] px-3.5 py-2.5 text-[14px] text-[#181A17] placeholder:text-[#767A73] focus:border-[#3F5B48] focus:outline-none dark:border-[#28332C] dark:bg-[#151C18] dark:text-[#F2EFE8] dark:placeholder:text-[#757C74] dark:focus:border-[#98B59F]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[13px] font-medium text-[#181A17] dark:text-[#F2EFE8]"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@university.edu"
                          className="mt-2 min-h-[44px] w-full rounded-md border border-[#D4CCB8] bg-[#FFFFFF] px-3.5 py-2.5 text-[14px] text-[#181A17] placeholder:text-[#767A73] focus:border-[#3F5B48] focus:outline-none dark:border-[#28332C] dark:bg-[#151C18] dark:text-[#F2EFE8] dark:placeholder:text-[#757C74] dark:focus:border-[#98B59F]"
                        />
                      </div>
                    </div>

                    <div className="mt-6">
                      <label
                        htmlFor="contact-topic"
                        className="block text-[13px] font-medium text-[#181A17] dark:text-[#F2EFE8]"
                      >
                        Subject of Inquiry
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-2 min-h-[44px] w-full rounded-md border border-[#D4CCB8] bg-[#FFFFFF] px-3.5 py-2.5 text-[14px] text-[#181A17] focus:border-[#3F5B48] focus:outline-none dark:border-[#28332C] dark:bg-[#151C18] dark:text-[#F2EFE8] dark:focus:border-[#98B59F]"
                      >
                        <option>Doctoral Supervision</option>
                        <option>Keynote Lecture or Jury</option>
                        <option>Research Collaboration</option>
                        <option>Student Office Hours</option>
                        <option>Press &amp; Editorial Request</option>
                      </select>
                    </div>

                    <div className="mt-6">
                      <label
                        htmlFor="contact-message"
                        className="block text-[13px] font-medium text-[#181A17] dark:text-[#F2EFE8]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share a brief overview of your proposal, course question, or invitation dates..."
                        className="mt-2 w-full rounded-md border border-[#D4CCB8] bg-[#FFFFFF] px-3.5 py-3 text-[14px] leading-relaxed text-[#181A17] placeholder:text-[#767A73] focus:border-[#3F5B48] focus:outline-none dark:border-[#28332C] dark:bg-[#151C18] dark:text-[#F2EFE8] dark:placeholder:text-[#757C74] dark:focus:border-[#98B59F]"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="mt-4 text-[13px] text-[#8F3B2E] dark:text-[#E5988B]">
                        {error}
                      </p>
                    )}

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                      <p className="text-[12px] text-[#575B54] dark:text-[#A6ACA4]">
                        ORCID <span className="font-mono tabular-nums">{PROFESSOR_PROFILE.orcid}</span>
                      </p>
                      <button
                        type="submit"
                        className="min-h-[46px] whitespace-nowrap rounded-md bg-[#233329] px-7 py-2.5 text-[14px] font-medium text-[#F7F4ED] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3F5B48] dark:bg-[#98B59F] dark:text-[#0F1411] dark:hover:bg-[#B2CAB8]"
                      >
                        Send Message
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer — Deep Grounded Nordic Pine */}
      <footer className="bg-[#1B2720] py-16 text-[#F2EFE8] dark:border-t dark:border-[#28332C] dark:bg-[#0B0F0D]">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 border-b border-[#F2EFE8]/12 pb-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-editorial text-[30px] font-bold tracking-[-0.01em] text-[#F7F4ED]">
                {PROFESSOR_PROFILE.fullName}
              </p>
              <p className="mt-2.5 max-w-sm text-[13.5px] leading-relaxed text-[#C2C8C0]">
                {PROFESSOR_PROFILE.role}
                <br />
                {PROFESSOR_PROFILE.university}, {PROFESSOR_PROFILE.city}
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-[12px] font-semibold tracking-[0.02em] text-[#CBB286]">
                Resume &amp; Profile
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#CFD5CE]">
                <li><a href="#resume" className="transition-colors hover:text-[#F7F4ED]">Curriculum Vitae</a></li>
                <li><a href="#education" className="transition-colors hover:text-[#F7F4ED]">Education</a></li>
                <li><a href="#posts" className="transition-colors hover:text-[#F7F4ED]">Official Posts Held</a></li>
                <li><a href="#experience" className="transition-colors hover:text-[#F7F4ED]">Experience Timeline</a></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <p className="text-[12px] font-semibold tracking-[0.02em] text-[#CBB286]">
                Scholarship
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#CFD5CE]">
                <li><a href="#courses" className="transition-colors hover:text-[#F7F4ED]">Courses</a></li>
                <li><a href="#research" className="transition-colors hover:text-[#F7F4ED]">Research</a></li>
                <li><a href="#publications" className="transition-colors hover:text-[#F7F4ED]">Publications</a></li>
                <li><a href="#honors" className="transition-colors hover:text-[#F7F4ED]">Awards</a></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <p className="text-[12px] font-semibold tracking-[0.02em] text-[#CBB286]">
                Connect
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#CFD5CE]">
                <li>
                  <a href={`mailto:${PROFESSOR_PROFILE.email}`} className="transition-colors hover:text-[#F7F4ED]">
                    Email Office
                  </a>
                </li>
                <li>
                  <a href="#contact" className="transition-colors hover:text-[#F7F4ED]">
                    Office Hours
                  </a>
                </li>
                <li>
                  <a href="#top" className="transition-colors hover:text-[#F7F4ED]">
                    Return to Top
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-3 text-[12px] text-[#A8B0A6] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {PROFESSOR_PROFILE.fullName}. Fictional academic profile.</p>
            <p className="font-mono tabular-nums text-[#CBB286]">ORCID {PROFESSOR_PROFILE.orcid}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
