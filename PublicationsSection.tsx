import { useState } from 'react';
import { Check, Copy, Search } from 'lucide-react';
import { PUBLICATIONS, type PublicationType } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface PublicationsSectionProps {
  onNotify: (message: string) => void;
}

const PUB_TYPES: PublicationType[] = ['All', 'Book', 'Journal Article', 'Essay'];

export function PublicationsSection({ onNotify }: PublicationsSectionProps) {
  const [selectedType, setSelectedType] = useState<PublicationType>('All');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const normalized = query.trim().toLowerCase();
  const filtered = PUBLICATIONS.filter((pub) => {
    const matchesType = selectedType === 'All' || pub.type === selectedType;
    const matchesQuery =
      !normalized ||
      pub.title.toLowerCase().includes(normalized) ||
      pub.venue.toLowerCase().includes(normalized) ||
      pub.year.includes(normalized) ||
      pub.coauthors.toLowerCase().includes(normalized);
    return matchesType && matchesQuery;
  });

  const handleCopy = async (id: string, citation: string) => {
    try {
      await navigator.clipboard.writeText(citation);
      setCopiedId(id);
      onNotify('APA citation copied to clipboard.');
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2200);
    } catch {
      onNotify('Select and copy the citation text manually.');
    }
  };

  return (
    <section
      id="publications"
      aria-labelledby="publications-heading"
      className="border-b border-[#DDD5C7] bg-[#F1ECE1]/70 py-20 lg:py-28 dark:border-[#28332C] dark:bg-[#151C18]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <div className="flex items-center gap-2.5 text-[13px] font-medium text-[#3F5B48] dark:text-[#CBB286]">
                <span className="h-px w-5 bg-[#9E7F4F] dark:bg-[#CBB286]" aria-hidden="true" />
                <span>Publications Archive</span>
              </div>
              <h2
                id="publications-heading"
                className="editorial-headline mt-4 text-[clamp(2.15rem,3.6vw,3rem)] font-normal leading-[1.09] text-[#181A17] dark:text-[#F2EFE8]"
              >
                Selected books, papers &amp; essays.
              </h2>
            </div>

            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#767A73] dark:text-[#8C9188]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, year, or venue"
                aria-label="Search publications"
                className="min-h-[42px] w-full rounded-md border border-[#D4CCB8] bg-[#FCFBF8] py-2 pr-3.5 pl-10 text-[13.5px] text-[#181A17] placeholder:text-[#767A73] focus:border-[#3F5B48] focus:outline-none sm:w-72 dark:border-[#2E3C34] dark:bg-[#0F1411] dark:text-[#F2EFE8] dark:placeholder:text-[#7E857D] dark:focus:border-[#98B59F]"
              />
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter publications by format"
            className="mt-9 flex flex-wrap items-center gap-7 border-b border-[#D4CCB8] dark:border-[#28332C]"
          >
            {PUB_TYPES.map((type) => {
              const active = selectedType === type;
              return (
                <button
                  key={type}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedType(type)}
                  className={`relative shrink-0 whitespace-nowrap pb-3.5 text-[13.5px] font-medium transition-colors duration-200 ${
                    active
                      ? 'text-[#233329] dark:text-[#F2EFE8]'
                      : 'text-[#575B54] hover:text-[#233329] dark:text-[#A6ACA4] dark:hover:text-[#F2EFE8]'
                  }`}
                >
                  {type === 'All' ? 'All Works' : `${type}s`}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-px h-[2px] bg-[#9E7F4F] transition-opacity duration-200 dark:bg-[#CBB286] ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {filtered.length === 0 ? (
            <div className="border-b border-[#D4CCB8] py-16 text-center dark:border-[#28332C]">
              <p className="text-[15px] text-[#575B54] dark:text-[#A6ACA4]">
                No publications match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedType('All');
                }}
                className="mt-4 min-h-[40px] rounded-md border border-[#CFC7B7] bg-[#FCFBF8] px-4 py-2 text-[13px] font-medium text-[#181A17] transition-colors hover:border-[#233329] dark:border-[#28332C] dark:bg-[#0F1411] dark:text-[#F2EFE8]"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#D4CCB8]/90 border-b border-[#D4CCB8] dark:divide-[#28332C] dark:border-[#28332C]">
              {filtered.map((pub) => {
                const isCopied = copiedId === pub.id;
                return (
                  <li
                    key={pub.id}
                    className="grid grid-cols-1 gap-4 rounded-sm py-7 transition-colors duration-200 hover:bg-[#FCFBF8]/80 md:grid-cols-12 md:items-start md:gap-6 md:px-4 dark:hover:bg-[#1D2621]/60"
                  >
                    <div className="flex items-center gap-3 md:col-span-2 md:flex-col md:items-start md:gap-1">
                      <span className="font-mono text-[13px] font-medium tabular-nums text-[#3F5B48] dark:text-[#98B59F]">
                        {pub.year}
                      </span>
                      <span className="text-[12px] font-medium text-[#9E7F4F] dark:text-[#CBB286]">
                        {pub.type}
                      </span>
                    </div>

                    <div className="md:col-span-8">
                      <h3 className="editorial-headline text-[24px] font-normal leading-snug text-[#181A17] dark:text-[#F2EFE8]">
                        {pub.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] text-[#3B3E38] dark:text-[#C8CDC5]">
                        {pub.coauthors}
                      </p>
                      <p className="mt-1 text-[13px] text-[#575B54] dark:text-[#A6ACA4]">
                        {pub.venue}
                        <span className="mx-2 text-[#9E7F4F]" aria-hidden="true">·</span>
                        <span className="font-mono text-[12px] tabular-nums">DOI {pub.doi}</span>
                      </p>
                    </div>

                    <div className="md:col-span-2 md:flex md:justify-end">
                      <button
                        type="button"
                        onClick={() => handleCopy(pub.id, pub.citation)}
                        aria-label={`Copy citation for ${pub.title}`}
                        className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-3.5 py-1.5 text-[12px] font-medium transition-all duration-200 ${
                          isCopied
                            ? 'border-[#233329] bg-[#233329] text-[#F7F4ED] dark:border-[#98B59F] dark:bg-[#98B59F] dark:text-[#0F1411]'
                            : 'border-[#CFC7B7] bg-[#FCFBF8] text-[#181A17] hover:border-[#3F5B48] hover:text-[#3F5B48] dark:border-[#2E3C34] dark:bg-[#0F1411] dark:text-[#F2EFE8] dark:hover:border-[#98B59F] dark:hover:text-[#98B59F]'
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Cite</span>
                          </>
                        )}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Reveal>
      </div>
    </section>
  );
}
