import React, { useState } from 'react';
import { ArrowRight, ChevronDown, BookText } from 'lucide-react';
import { CinematicHero } from '../components/CinematicHero';
import { PageRoute, PRACTICE_AREAS } from '../data/legalData';

interface PracticeAreasViewProps {
  slug?: string;
  onNavigate: (route: PageRoute) => void;
}

export const PracticeAreasView: React.FC<PracticeAreasViewProps> = ({ slug, onNavigate }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const selectedArea = slug ? PRACTICE_AREAS.find((a) => a.slug === slug) : undefined;

  if (selectedArea) {
    return (
      <div>
        <CinematicHero
          artworkVariant="statute-codex"
          artworkTitle={`The Art of Justice: ${selectedArea.fullTitle}`}
          breadcrumbs={[
            { label: 'Home', route: { page: 'home' } },
            { label: 'Practice Areas', route: { page: 'practice-areas' } },
            { label: selectedArea.fullTitle },
          ]}
          titleLead={selectedArea.titleFirst}
          titleAccent={selectedArea.titleRest}
          points={selectedArea.heroPoints}
          primaryCtaLabel="Get in Touch with Chambers"
          onPrimaryCta={() => onNavigate({ page: 'contact' })}
          secondaryCtaLabel="All Practice Areas"
          onSecondaryCta={() => onNavigate({ page: 'practice-areas' })}
          onNavigate={onNavigate}
        />

        {/* Subject Body on Warm Ivory + White Cards */}
        <section className="bg-[#F5F2E9] border-b border-[#E8E9E6]">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-8 space-y-10">
                {/* Key Sub-Topics */}
                <div className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_2px_12px_rgba(21,59,67,0.05)] p-7 sm:p-8">
                  <p className="text-xs font-semibold text-[#B58A4A] mb-1">Subject Scope</p>
                  <h2 className="font-serif text-2xl font-semibold text-[#153B43] mb-5">
                    Key Subject Areas Covered
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedArea.subTopics.map((topic, idx) => (
                      <div
                        key={topic}
                        className="bg-[#F5F2E9]/60 border border-[#E8E9E6] rounded-md p-4 flex items-start gap-3"
                      >
                        <span className="font-mono tabular-nums text-xs font-semibold text-[#B58A4A] mt-0.5">
                          0{idx + 1}.
                        </span>
                        <span className="text-sm font-semibold text-[#153B43]">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Statutory Framework */}
                <div className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_2px_12px_rgba(21,59,67,0.05)] p-7 sm:p-8">
                  <p className="text-xs font-semibold text-[#B58A4A] mb-1">
                    Indian Legal Code
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-[#153B43] mb-5">
                    Primary Statutory Framework
                  </h2>
                  <div className="border border-[#E8E9E6] rounded-md divide-y divide-[#E8E9E6]">
                    {selectedArea.statutoryFramework.map((item) => (
                      <div key={item.statute} className="p-5 sm:p-6">
                        <div className="flex items-start gap-3">
                          <BookText className="h-5 w-5 text-[#B58A4A] shrink-0 mt-0.5" />
                          <div>
                            <h3 className="font-serif text-base font-semibold text-[#153B43]">
                              {item.statute}
                            </h3>
                            <p className="mt-1.5 text-sm text-[#263238]/75 leading-relaxed">
                              {item.scope}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Public Legal FAQs */}
                <div className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_2px_12px_rgba(21,59,67,0.05)] p-7 sm:p-8">
                  <p className="text-xs font-semibold text-[#B58A4A] mb-1">
                    Public Clarifications
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-[#153B43] mb-5">
                    Frequently Asked Public Questions
                  </h2>
                  <div className="border border-[#E8E9E6] rounded-md divide-y divide-[#E8E9E6]">
                    {selectedArea.publicQuestions.map((faq, idx) => {
                      const isOpen = openFaqIndex === idx;
                      return (
                        <div key={faq.question}>
                          <button
                            type="button"
                            onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                            aria-expanded={isOpen}
                            className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F5F2E9]/50 transition-colors cursor-pointer"
                          >
                            <span className="text-sm sm:text-base font-semibold text-[#153B43]">
                              {faq.question}
                            </span>
                            <ChevronDown
                              className={`h-4 w-4 text-[#B58A4A] shrink-0 transition-transform duration-150 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-5 pt-1 text-sm text-[#263238] leading-relaxed font-serif">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Sidebar Directory Switcher */}
              <aside className="lg:col-span-4 space-y-6">
                <div className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_2px_12px_rgba(21,59,67,0.05)] p-6">
                  <h3 className="font-serif text-lg font-semibold text-[#153B43] pb-3 mb-3 border-b border-[#E8E9E6]">
                    Practice Areas Directory
                  </h3>
                  <ul className="divide-y divide-[#E8E9E6]">
                    {PRACTICE_AREAS.map((area) => {
                      const isCurrent = area.slug === selectedArea.slug;
                      return (
                        <li key={area.slug}>
                          <button
                            type="button"
                            onClick={() => {
                              setOpenFaqIndex(0);
                              onNavigate({ page: 'practice-areas', slug: area.slug });
                            }}
                            className={`w-full py-3 text-left text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              isCurrent
                                ? 'text-[#153B43] font-semibold'
                                : 'text-[#263238]/80 hover:text-[#153B43]'
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span className="font-mono tabular-nums text-[11px] text-[#B58A4A]">
                                {area.indexNumber}
                              </span>
                              <span>{area.fullTitle}</span>
                            </span>
                            <ArrowRight
                              className={`h-3.5 w-3.5 shrink-0 ${
                                isCurrent ? 'text-[#B58A4A]' : 'text-neutral-400'
                              }`}
                            />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="bg-[#153B43] text-[#F5F2E9] rounded-lg border border-[#B58A4A]/40 p-6">
                  <h3 className="font-serif text-lg font-semibold mb-2">
                    Have a Specific Legal Query?
                  </h3>
                  <p className="text-xs text-[#F5F2E9]/80 leading-relaxed mb-5">
                    Reach out to PUBLIC LAW HELP chambers in Okhla, Jamia Nagar, New Delhi for
                    informational correspondence.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'contact' })}
                    className="w-full rounded-lg bg-[#F5F2E9] py-2.5 px-5 text-xs font-semibold text-[#153B43] hover:bg-[#B58A4A] hover:text-white transition-colors cursor-pointer"
                  >
                    Contact Chambers
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Central Practice Areas Index View
  return (
    <div>
      <CinematicHero
        artworkVariant="statute-codex"
        artworkTitle="The Art of Justice: Statutory Codex and Legal Directory"
        breadcrumbs={[
          { label: 'Home', route: { page: 'home' } },
          { label: 'Practice Areas' },
        ]}
        titleLead="Practice Areas"
        titleAccent="& Statutory Directory"
        points={[
          'A central directory of Indian legal subjects organized by PUBLIC LAW HELP to support informed public awareness.',
          'Each subject guide outlines primary statutes, procedural steps, and frequently asked legal questions.',
        ]}
        primaryCtaLabel="Contact Chambers"
        onPrimaryCta={() => onNavigate({ page: 'contact' })}
        onNavigate={onNavigate}
      />

      <section className="bg-[#F5F2E9] border-b border-[#E8E9E6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRACTICE_AREAS.map((area) => (
              <div
                key={area.slug}
                className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_2px_12px_rgba(21,59,67,0.05)] p-8 flex flex-col justify-between hover:border-[#B58A4A] transition-colors"
              >
                <div>
                  <span className="text-xs font-mono tabular-nums font-semibold text-[#B58A4A]">
                    {area.indexNumber}.
                  </span>
                  <h2 className="font-serif text-xl font-semibold text-[#153B43] mt-1">
                    {area.fullTitle}
                  </h2>
                  <p className="mt-3 text-sm text-[#263238]/75 leading-relaxed">
                    {area.summary}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#263238]">
                    {area.subTopics.map((topic) => (
                      <li key={topic} className="flex items-start gap-1.5">
                        <span className="text-[#B58A4A] font-semibold">·</span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E8E9E6]">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'practice-areas', slug: area.slug })}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#153B43] hover:text-[#B58A4A] transition-colors cursor-pointer"
                  >
                    <span>Open {area.fullTitle} Guide</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
