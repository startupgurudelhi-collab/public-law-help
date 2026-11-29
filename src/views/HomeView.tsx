import React, { useState } from 'react';
import { ArrowRight, MapPin, FileCheck2, BookOpen, Phone } from 'lucide-react';
import { CinematicHero } from '../components/CinematicHero';
import { ResilientImage } from '../components/ResilientImage';
import { InquiryForm } from '../components/InquiryForm';
import {
  BUSINESS_IDENTITY,
  INSIGHTS,
  PageRoute,
  PRACTICE_AREAS,
  SECTORS,
  SITE_IMAGES,
} from '../data/legalData';

interface HomeViewProps {
  onNavigate: (route: PageRoute) => void;
}

const INSIGHT_FILTER_TABS = [
  'All Guides',
  'Citizen Rights',
  'Civil & Property',
  'Business Compliance',
  'Criminal Procedure',
] as const;

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const [activeInsightTab, setActiveInsightTab] =
    useState<(typeof INSIGHT_FILTER_TABS)[number]>('All Guides');

  const filteredInsights =
    activeInsightTab === 'All Guides'
      ? INSIGHTS
      : INSIGHTS.filter((item) => item.category === activeInsightTab);

  return (
    <div>
      {/* 1. Deep Teal & Muted Gold Editorial Hero */}
      <CinematicHero
        artworkVariant="justice-scales"
        artworkTitle="The Art of Justice: Abstract Scales of Justice and Classical Equilibrium"
        breadcrumbs={[
          { label: 'Home', route: { page: 'home' } },
          { label: 'New Delhi, India' },
        ]}
        titleLead="Public Legal Knowledge"
        titleAccent="& Citizen Awareness"
        points={[
          'PUBLIC LAW HELP is an informative legal knowledge and public legal awareness platform associated with Adv. Javed Akhtar in New Delhi, India.',
          'Explore structured statutory guides across constitutional rights, civil remedies, criminal safeguards, property registration, and commercial compliance—presented in clear, verifiable language.',
        ]}
        primaryCtaLabel="Explore Practice Areas"
        onPrimaryCta={() => onNavigate({ page: 'practice-areas' })}
        secondaryCtaLabel="About Chambers"
        onSecondaryCta={() => onNavigate({ page: 'about' })}
        onNavigate={onNavigate}
      />

      {/* 2. Advocate Profile & Verified Identity (Warm Ivory Section) */}
      <section className="bg-[#F5F2E9] border-b border-[#E8E9E6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Advocate Portrait Card */}
            <div className="lg:col-span-4 flex">
              <div className="w-full bg-white border border-[#E8E9E6] rounded-lg shadow-[0_4px_20px_rgba(21,59,67,0.06)] overflow-hidden flex flex-col">
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#E8E9E6]">
                  <ResilientImage
                    src={BUSINESS_IDENTITY.advocatePortrait}
                    alt="Portrait of Adv. Javed Akhtar"
                    className="h-full w-full object-cover object-top"
                    fallbackTitle="Adv. Javed Akhtar"
                  />
                </div>
                <div className="p-6 bg-white border-t border-[#E8E9E6]">
                  <div className="h-[2px] w-10 bg-[#B58A4A] mb-3" aria-hidden="true" />
                  <p className="font-serif text-xl font-semibold text-[#153B43]">
                    {BUSINESS_IDENTITY.advocateName}
                  </p>
                  <p className="text-xs text-[#263238]/75 mt-1">
                    Proprietor · {BUSINESS_IDENTITY.brandName} · {BUSINESS_IDENTITY.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Platform Mission & Official Registration */}
            <div className="lg:col-span-8 bg-white border border-[#E8E9E6] rounded-lg shadow-[0_4px_20px_rgba(21,59,67,0.06)] p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#B58A4A] mb-2">
                  Official Identity &amp; Public Mandate
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#153B43] tracking-tight leading-snug">
                  Structured Legal Knowledge Built on Clarity &amp; Public Accountability
                </h2>
                <div className="mt-4 h-[1px] w-24 bg-[#B58A4A]" aria-hidden="true" />

                <div className="mt-6 space-y-4 font-serif text-[16px] sm:text-[17px] leading-relaxed text-[#263238] max-w-3xl">
                  <p>
                    <strong className="font-sans font-semibold text-[#153B43]">
                      PUBLIC LAW HELP
                    </strong>{' '}
                    serves as an informative legal awareness resource associated with{' '}
                    <strong className="font-sans font-semibold text-[#153B43]">
                      Adv. Javed Akhtar
                    </strong>
                    , operating from Jamia Nagar, Okhla, New Delhi.
                  </p>
                  <p>
                    Understanding statutory rights, procedural timelines, and documentation standards
                    is essential before navigating administrative bodies, commercial agreements, or
                    judicial forums. Our platform organizes Indian legal subjects into clear,
                    verifiable reference guides without sensationalism or ambiguity.
                  </p>
                </div>
              </div>

              {/* Verified Business Registration Strip (4 columns, full width below narrative) */}
              <div className="mt-10 pt-8 border-t border-[#E8E9E6] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div>
                  <p className="text-xs text-[#263238]/65 mb-1">Legal Name</p>
                  <p className="text-sm font-semibold text-[#153B43]">
                    {BUSINESS_IDENTITY.legalName}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#263238]/65 mb-1">Constitution &amp; Type</p>
                  <p className="text-sm font-semibold text-[#153B43]">
                    {BUSINESS_IDENTITY.constitution} · {BUSINESS_IDENTITY.registrationType}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#263238]/65 mb-1">GSTIN</p>
                  <p className="text-sm font-semibold text-[#153B43] font-mono tabular-nums">
                    {BUSINESS_IDENTITY.gstin}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#263238]/65 mb-1">GST Registration Date</p>
                  <p className="text-sm font-semibold text-[#153B43] font-mono tabular-nums">
                    {BUSINESS_IDENTITY.gstRegistrationDate}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Central Practice Areas Directory (White Section) */}
      <section className="bg-white border-b border-[#E8E9E6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#B58A4A] mb-2">
                Central Legal Directory
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#153B43] tracking-tight">
                Practice Areas &amp; Statutory Subjects
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'practice-areas' })}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#153B43] hover:text-[#B58A4A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>View Complete Directory</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRACTICE_AREAS.map((area) => (
              <button
                key={area.slug}
                type="button"
                onClick={() => onNavigate({ page: 'practice-areas', slug: area.slug })}
                className="group text-left bg-[#F5F2E9]/45 border border-[#E8E9E6] rounded-lg shadow-[0_2px_10px_rgba(21,59,67,0.04)] p-6 flex flex-col justify-between hover:bg-white hover:border-[#B58A4A] hover:shadow-[0_8px_24px_rgba(21,59,67,0.08)] transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B58A4A]"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono tabular-nums text-[#B58A4A] font-medium">
                      {area.indexNumber}.
                    </span>
                    <span className="h-[1px] w-8 bg-[#B58A4A]/40 group-hover:w-12 group-hover:bg-[#B58A4A] transition-all" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#153B43] group-hover:text-[#0E292F] leading-snug">
                    {area.fullTitle}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#263238]/75 leading-relaxed line-clamp-3">
                    {area.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E8E9E6] flex items-center justify-between text-xs font-semibold text-[#153B43] group-hover:text-[#B58A4A]">
                  <span>Read Subject Guide</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Sectors Overview (Warm Ivory Section) */}
      <section className="bg-[#F5F2E9] border-b border-[#E8E9E6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#B58A4A] mb-2">
                  Industry &amp; Civic Coverage
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#153B43] tracking-tight">
                  Sectors &amp; Regulatory Awareness
                </h2>
                <div className="mt-3 h-[1px] w-20 bg-[#B58A4A]" aria-hidden="true" />
                <p className="mt-4 text-[15px] text-[#263238]/80 leading-relaxed">
                  Sector-specific legal guidance explaining statutory compliance, licensing
                  frameworks, and citizen remedies across key areas of economic and civic life.
                </p>
              </div>

              <div className="mt-8 aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#E8E9E6] shadow-[0_6px_20px_rgba(21,59,67,0.08)] bg-white p-2">
                <ResilientImage
                  src={SITE_IMAGES.legalLibrary}
                  alt="Hardcover Indian law statute books on walnut desk"
                  className="h-full w-full object-cover rounded-[5px]"
                  fallbackTitle="Statutory Reference Library"
                />
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#E8E9E6] rounded-lg shadow-[0_4px_20px_rgba(21,59,67,0.06)] p-6 sm:p-8 flex flex-col justify-between">
              <div className="divide-y divide-[#E8E9E6]">
                {SECTORS.map((sector) => (
                  <button
                    key={sector.slug}
                    type="button"
                    onClick={() => onNavigate({ page: 'sectors', slug: sector.slug })}
                    className="group w-full py-5 first:pt-2 last:pb-2 flex items-center justify-between gap-4 text-left hover:px-3 transition-all cursor-pointer"
                  >
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-[#153B43] group-hover:text-[#B58A4A] transition-colors">
                        {sector.title}
                      </h3>
                      <p className="text-sm text-[#263238]/75 mt-1">{sector.tagline}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#B58A4A] shrink-0 transition-transform group-hover:translate-x-1" />
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-[#E8E9E6] flex items-center justify-between">
                <span className="text-xs text-[#263238]/65">
                  Select any sector to review statutory frameworks
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'sectors' })}
                  className="text-sm font-semibold text-[#153B43] hover:text-[#B58A4A] transition-colors cursor-pointer"
                >
                  Explore All Sectors →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Public Legal Insights (White Section) */}
      <section className="bg-white border-b border-[#E8E9E6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#B58A4A] mb-2">
                Public Legal Education
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#153B43] tracking-tight">
                Insights &amp; Citizen Guides
              </h2>
            </div>

            {/* Interactive Category Filter Bar */}
            <div className="flex flex-wrap items-center gap-1.5 bg-[#F5F2E9] p-1.5 rounded-lg border border-[#E8E9E6]">
              {INSIGHT_FILTER_TABS.map((tab) => {
                const isActive = activeInsightTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveInsightTab(tab)}
                    className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#153B43] text-[#F5F2E9] shadow-sm'
                        : 'text-[#263238] hover:text-[#153B43]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredInsights.map((article) => (
              <article
                key={article.slug}
                className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_2px_12px_rgba(21,59,67,0.05)] p-7 flex flex-col justify-between hover:border-[#B58A4A] transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#263238]/70 mb-3">
                    <span className="font-semibold text-[#B58A4A]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#153B43] leading-snug">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#263238]/75 leading-relaxed">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E8E9E6] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'insights', slug: article.slug })}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#153B43] hover:text-[#B58A4A] transition-colors cursor-pointer"
                  >
                    <BookOpen className="h-4 w-4 text-[#B58A4A]" />
                    <span>Read Full Legal Guide</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Chambers Location & Inquiry Section (Warm Ivory Section) */}
      <section className="bg-[#F5F2E9]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#B58A4A] mb-2">
                  New Delhi Chambers
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#153B43] tracking-tight">
                  Contact &amp; Registered Office
                </h2>
                <div className="mt-3 h-[1px] w-20 bg-[#B58A4A]" aria-hidden="true" />
                <p className="mt-4 text-sm text-[#263238]/80 leading-relaxed">
                  Direct chamber correspondence and public legal awareness inquiries for{' '}
                  {BUSINESS_IDENTITY.brandName} ({BUSINESS_IDENTITY.advocateName}).
                </p>
              </div>

              <div className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_4px_20px_rgba(21,59,67,0.06)] p-6 space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#B58A4A] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-semibold text-[#153B43] mb-1">
                      Principal Place of Business
                    </h3>
                    <p className="text-sm text-[#263238] leading-relaxed">
                      {BUSINESS_IDENTITY.fullAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4 border-t border-[#E8E9E6]">
                  <Phone className="h-5 w-5 text-[#B58A4A] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-xs font-semibold text-[#153B43] mb-1">
                      Chambers Telephone
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-mono tabular-nums font-semibold text-[#153B43]">
                      {BUSINESS_IDENTITY.phones.map((phone, idx) => (
                        <React.Fragment key={phone.display}>
                          {idx > 0 && (
                            <span className="text-[#B58A4A] font-sans" aria-hidden="true">
                              |
                            </span>
                          )}
                          <a
                            href={phone.href}
                            className="hover:text-[#B58A4A] transition-colors"
                          >
                            {phone.display}
                          </a>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4 border-t border-[#E8E9E6]">
                  <FileCheck2 className="h-5 w-5 text-[#B58A4A] shrink-0 mt-0.5" />
                  <div className="space-y-1 text-sm text-[#263238]">
                    <p>
                      <span className="text-[#263238]/70">Legal Name:</span>{' '}
                      <span className="font-medium text-[#153B43]">
                        {BUSINESS_IDENTITY.legalName}
                      </span>
                    </p>
                    <p>
                      <span className="text-[#263238]/70">Constitution:</span>{' '}
                      <span>
                        {BUSINESS_IDENTITY.constitution} ({BUSINESS_IDENTITY.registrationType})
                      </span>
                    </p>
                    <p className="font-mono tabular-nums text-xs pt-1 text-[#153B43]">
                      <span className="text-[#263238]/70">GSTIN:</span> {BUSINESS_IDENTITY.gstin}{' '}
                      · <span className="text-[#263238]/70">Reg. Date:</span>{' '}
                      {BUSINESS_IDENTITY.gstRegistrationDate}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <InquiryForm compact />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
