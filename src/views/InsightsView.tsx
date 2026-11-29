import React, { useState, useEffect } from 'react';
import { ArrowLeft, Search, BookOpen, CheckCircle2 } from 'lucide-react';
import { CinematicHero } from '../components/CinematicHero';
import { ResilientImage } from '../components/ResilientImage';
import { BUSINESS_IDENTITY, INSIGHTS, PageRoute, SITE_IMAGES } from '../data/legalData';

interface InsightsViewProps {
  slug?: string;
  initialCategory?: string;
  onNavigate: (route: PageRoute) => void;
}

const CATEGORIES = [
  'All Guides',
  'Citizen Rights',
  'Civil & Property',
  'Business Compliance',
  'Criminal Procedure',
] as const;

export const InsightsView: React.FC<InsightsViewProps> = ({
  slug,
  initialCategory,
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCategory || 'All Guides'
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setSelectedCategory(initialCategory || 'All Guides');
  }, [initialCategory]);

  const activeArticle = slug ? INSIGHTS.find((a) => a.slug === slug) : undefined;

  if (activeArticle) {
    return (
      <div>
        <CinematicHero
          artworkVariant="constitutional-quill"
          artworkTitle={`The Art of Justice: ${activeArticle.title}`}
          breadcrumbs={[
            { label: 'Home', route: { page: 'home' } },
            { label: 'Insights', route: { page: 'insights' } },
            { label: activeArticle.category },
          ]}
          titleLead={activeArticle.category}
          titleAccent="Legal Guide"
          points={[activeArticle.title, activeArticle.summary]}
          primaryCtaLabel="Back to All Insights"
          onPrimaryCta={() => onNavigate({ page: 'insights' })}
          secondaryCtaLabel="Chambers Inquiry"
          onSecondaryCta={() => onNavigate({ page: 'contact' })}
          onNavigate={onNavigate}
        />

        <article className="bg-[#F5F2E9] border-b border-[#E8E9E6]">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              {/* Long-form Editorial Reader */}
              <div className="lg:col-span-8 bg-white border border-[#E8E9E6] rounded-lg shadow-[0_4px_20px_rgba(21,59,67,0.05)] p-7 sm:p-10">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'insights' })}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#263238]/70 hover:text-[#153B43] mb-6 cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Return to Insights Library</span>
                </button>

                <div className="flex items-center gap-2 text-xs text-[#263238]/70 mb-3">
                  <span className="font-semibold text-[#B58A4A]">{activeArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.publishedLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.readTime}</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#153B43] leading-snug mb-8">
                  {activeArticle.title}
                </h2>

                <div className="space-y-8 font-serif text-[17px] leading-[1.75] text-[#263238]">
                  {activeArticle.sections.map((section) => (
                    <section key={section.heading}>
                      <h3 className="font-serif text-xl font-semibold text-[#153B43] mb-3">
                        {section.heading}
                      </h3>
                      <div className="space-y-4">
                        {section.body.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>

                <div className="mt-12 bg-[#F5F2E9] border border-[#E8E9E6] rounded-md p-6 sm:p-8">
                  <h3 className="font-serif text-lg font-semibold text-[#153B43] mb-4">
                    Key Statutory Takeaways
                  </h3>
                  <ul className="space-y-3">
                    {activeArticle.keyTakeaways.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm text-[#263238]">
                        <CheckCircle2 className="h-4 w-4 text-[#B58A4A] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-8 text-xs text-[#263238]/70 leading-relaxed border-t border-[#E8E9E6] pt-5">
                  Informational Note: Published by {BUSINESS_IDENTITY.brandName} (
                  {BUSINESS_IDENTITY.advocateName}) strictly for general legal awareness. Readers
                  should consult qualified legal counsel regarding specific factual circumstances.
                </p>
              </div>

              {/* Sidebar */}
              <aside className="lg:col-span-4 space-y-6">
                <div className="border border-[#E8E9E6] rounded-lg shadow-[0_2px_12px_rgba(21,59,67,0.05)] overflow-hidden bg-white">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ResilientImage
                      src={SITE_IMAGES.awarenessForum}
                      alt="Legal consultation table with case files"
                      className="h-full w-full object-cover"
                      fallbackTitle="PUBLIC LAW HELP Insights"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-lg font-semibold text-[#153B43] mb-3">
                      More Legal Guides
                    </h3>
                    <ul className="divide-y divide-[#E8E9E6]">
                      {INSIGHTS.filter((i) => i.slug !== activeArticle.slug).map((other) => (
                        <li key={other.slug} className="py-3 first:pt-0 last:pb-0">
                          <button
                            type="button"
                            onClick={() => onNavigate({ page: 'insights', slug: other.slug })}
                            className="text-left group cursor-pointer"
                          >
                            <span className="block text-xs text-[#B58A4A] font-medium">
                              {other.category}
                            </span>
                            <span className="block text-sm font-semibold text-[#153B43] group-hover:text-[#B58A4A] transition-colors mt-0.5">
                              {other.title}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </article>
      </div>
    );
  }

  const filteredArticles = INSIGHTS.filter((article) => {
    const matchesCategory =
      selectedCategory === 'All Guides' || article.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.summary.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <CinematicHero
        artworkVariant="constitutional-quill"
        artworkTitle="The Art of Justice: Public Legal Illumination"
        breadcrumbs={[
          { label: 'Home', route: { page: 'home' } },
          { label: 'Insights' },
        ]}
        titleLead="Public Legal"
        titleAccent="Insights & Guides"
        points={[
          'Plain-language educational articles covering Indian statutory rights, procedural safeguards, and property and business compliance.',
          'Written to foster public legal awareness and help readers identify essential legal steps and documentation.',
        ]}
        primaryCtaLabel="Contact Chambers"
        onPrimaryCta={() => onNavigate({ page: 'contact' })}
        onNavigate={onNavigate}
      />

      <section className="bg-[#F5F2E9] border-b border-[#E8E9E6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
          {/* Controls Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
            <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-lg border border-[#E8E9E6]">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#153B43] text-[#F5F2E9]'
                      : 'text-[#263238] hover:text-[#153B43]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="h-4 w-4 text-[#153B43]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search legal guides..."
                aria-label="Search legal guides"
                className="w-full rounded-lg bg-white border border-[#E8E9E6] pl-10 pr-4 py-2.5 text-sm text-[#263238] placeholder:text-neutral-400 focus:border-[#153B43] focus:outline-none"
              />
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="bg-white border border-[#E8E9E6] rounded-lg p-10 text-center">
              <p className="text-base font-semibold text-[#153B43]">
                No guides matched your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All Guides');
                  setSearchQuery('');
                }}
                className="mt-4 inline-flex items-center justify-center rounded-lg bg-[#153B43] px-5 py-2 text-xs font-semibold text-[#F5F2E9] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_2px_12px_rgba(21,59,67,0.05)] p-7 flex flex-col justify-between hover:border-[#B58A4A] transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#263238]/70 mb-3">
                      <span className="font-mono tabular-nums font-semibold text-[#B58A4A]">
                        {article.indexNumber}.
                      </span>
                      <span className="font-semibold text-[#153B43]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h2 className="font-serif text-xl font-semibold text-[#153B43] leading-snug">
                      {article.title}
                    </h2>
                    <p className="mt-3 text-sm text-[#263238]/75 leading-relaxed">
                      {article.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E8E9E6]">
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
          )}
        </div>
      </section>
    </div>
  );
};
