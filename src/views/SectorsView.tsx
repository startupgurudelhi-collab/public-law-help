import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CinematicHero } from '../components/CinematicHero';
import { PageRoute, SECTORS } from '../data/legalData';

interface SectorsViewProps {
  slug?: string;
  onNavigate: (route: PageRoute) => void;
}

export const SectorsView: React.FC<SectorsViewProps> = ({ slug, onNavigate }) => {
  const selectedSector = slug ? SECTORS.find((s) => s.slug === slug) : undefined;

  if (selectedSector) {
    const words = selectedSector.title.split(' ');
    const titleLead = words[0];
    const titleAccent = words.slice(1).join(' ');

    return (
      <div>
        <CinematicHero
          artworkVariant="regulatory-pillars"
          artworkTitle={`The Art of Justice: ${selectedSector.title}`}
          breadcrumbs={[
            { label: 'Home', route: { page: 'home' } },
            { label: 'Sectors', route: { page: 'sectors' } },
            { label: selectedSector.title },
          ]}
          titleLead={titleLead}
          titleAccent={titleAccent}
          points={selectedSector.heroPoints}
          primaryCtaLabel="Get in Touch with Chambers"
          onPrimaryCta={() => onNavigate({ page: 'contact' })}
          secondaryCtaLabel="All Sectors"
          onSecondaryCta={() => onNavigate({ page: 'sectors' })}
          onNavigate={onNavigate}
        />

        <section className="bg-[#F5F2E9] border-b border-[#E8E9E6]">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-8 space-y-8">
                <div className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_2px_12px_rgba(21,59,67,0.05)] p-7 sm:p-8">
                  <p className="text-xs font-semibold text-[#B58A4A] mb-1">
                    Regulatory Overview
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-[#153B43] mb-2">
                    Regulatory &amp; Compliance Focus
                  </h2>
                  <p className="text-sm text-[#263238]/75 mb-6">{selectedSector.tagline}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedSector.regulatoryFocus.map((item) => (
                      <div
                        key={item}
                        className="bg-[#F5F2E9]/60 border border-[#E8E9E6] rounded-md p-5 flex items-start gap-3"
                      >
                        <Check className="h-4 w-4 text-[#B58A4A] shrink-0 mt-1" />
                        <span className="text-sm font-medium text-[#153B43] leading-snug">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_2px_12px_rgba(21,59,67,0.05)] p-7 sm:p-8">
                  <p className="text-xs font-semibold text-[#B58A4A] mb-1">
                    Statutory References
                  </p>
                  <h2 className="font-serif text-xl font-semibold text-[#153B43] mb-4">
                    Key Reference Statutes
                  </h2>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-b border-[#E8E9E6] py-4 text-sm text-[#263238]">
                    {selectedSector.keyStatutes.map((statute, idx) => (
                      <React.Fragment key={statute}>
                        {idx > 0 && (
                          <span className="text-[#B58A4A]" aria-hidden="true">
                            ·
                          </span>
                        )}
                        <span className="font-medium text-[#153B43]">{statute}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              <aside className="lg:col-span-4">
                <div className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_2px_12px_rgba(21,59,67,0.05)] p-6">
                  <h3 className="font-serif text-lg font-semibold text-[#153B43] pb-3 mb-3 border-b border-[#E8E9E6]">
                    All Sectors
                  </h3>
                  <ul className="divide-y divide-[#E8E9E6]">
                    {SECTORS.map((sector) => {
                      const isCurrent = sector.slug === selectedSector.slug;
                      return (
                        <li key={sector.slug}>
                          <button
                            type="button"
                            onClick={() => onNavigate({ page: 'sectors', slug: sector.slug })}
                            className={`w-full py-3 text-left text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              isCurrent
                                ? 'text-[#153B43] font-semibold'
                                : 'text-[#263238]/80 hover:text-[#153B43]'
                            }`}
                          >
                            <span>{sector.title}</span>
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
              </aside>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <CinematicHero
        artworkVariant="regulatory-pillars"
        artworkTitle="The Art of Justice: Civic and Regulatory Pillars"
        breadcrumbs={[
          { label: 'Home', route: { page: 'home' } },
          { label: 'Sectors' },
        ]}
        titleLead="Sectors"
        titleAccent="& Industry Awareness"
        points={[
          'Dedicated sector guidance connecting Indian statutory frameworks with practical real-world contexts.',
          'Covers emerging businesses, digital platforms, real estate housing, healthcare standards, IT governance, and civic welfare.',
        ]}
        primaryCtaLabel="Contact Chambers"
        onPrimaryCta={() => onNavigate({ page: 'contact' })}
        onNavigate={onNavigate}
      />

      <section className="bg-[#F5F2E9] border-b border-[#E8E9E6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SECTORS.map((sector) => (
              <div
                key={sector.slug}
                className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_2px_12px_rgba(21,59,67,0.05)] p-7 flex flex-col justify-between hover:border-[#B58A4A] transition-colors"
              >
                <div>
                  <h2 className="font-serif text-xl font-semibold text-[#153B43]">
                    {sector.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#263238]/75 leading-relaxed">
                    {sector.tagline}
                  </p>
                  <ul className="mt-5 space-y-2 text-xs text-[#263238]">
                    {sector.regulatoryFocus.slice(0, 3).map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="text-[#B58A4A] font-semibold">·</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E8E9E6]">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'sectors', slug: sector.slug })}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#153B43] hover:text-[#B58A4A] transition-colors cursor-pointer"
                  >
                    <span>Explore {sector.shortTitle}</span>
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
