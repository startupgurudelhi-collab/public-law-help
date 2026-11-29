import React from 'react';
import { ChevronRight, ArrowRight } from 'lucide-react';
import {
  ArtOfJusticeArtwork,
  ARTWORK_CAPTIONS,
  JusticeArtworkVariant,
} from './ArtOfJusticeArtwork';
import { BUSINESS_IDENTITY, PageRoute } from '../data/legalData';

export interface BreadcrumbSegment {
  label: string;
  route?: PageRoute;
}

interface CinematicHeroProps {
  artworkVariant: JusticeArtworkVariant;
  artworkTitle?: string;
  breadcrumbs: BreadcrumbSegment[];
  titleLead: string;
  titleAccent: string;
  points: string[];
  primaryCtaLabel: string;
  onPrimaryCta: () => void;
  secondaryCtaLabel?: string;
  onSecondaryCta?: () => void;
  onNavigate: (route: PageRoute) => void;
  imageCaption?: string;
}

export const CinematicHero: React.FC<CinematicHeroProps> = ({
  artworkVariant,
  artworkTitle,
  breadcrumbs,
  titleLead,
  titleAccent,
  points,
  primaryCtaLabel,
  onPrimaryCta,
  secondaryCtaLabel,
  onSecondaryCta,
  onNavigate,
  imageCaption,
}) => {
  const captionText = imageCaption || ARTWORK_CAPTIONS[artworkVariant];

  return (
    <section className="relative bg-[#153B43] text-[#F5F2E9] border-b border-[#B58A4A]/35 overflow-hidden">
      {/* Subtle Architectural Radial Lighting & Depth Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 85% at 82% 45%, rgba(181, 138, 74, 0.12) 0%, rgba(21, 59, 67, 0.15) 50%, rgba(14, 41, 47, 0.85) 100%)',
        }}
        aria-hidden="true"
      />
      {/* Whisper-quiet geometric architectural horizon line */}
      <div
        className="hidden lg:block absolute inset-x-0 bottom-8 h-[1px] bg-[#B58A4A]/10 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Left Column */}
          <div className="lg:col-span-7">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                {breadcrumbs.map((crumb, idx) => {
                  const isLast = idx === breadcrumbs.length - 1;
                  return (
                    <li key={crumb.label} className="flex items-center gap-2">
                      {idx > 0 && (
                        <ChevronRight className="h-3.5 w-3.5 text-[#B58A4A]/70 shrink-0" />
                      )}
                      {isLast || !crumb.route ? (
                        <span
                          className={
                            isLast ? 'text-[#B58A4A] font-medium' : 'text-[#F5F2E9]/75'
                          }
                        >
                          {crumb.label}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onNavigate(crumb.route!)}
                          className="text-[#F5F2E9]/80 hover:text-white transition-colors cursor-pointer"
                        >
                          {crumb.label}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>

            <h1
              className="font-serif font-semibold tracking-tight leading-[1.12] text-[#F5F2E9]"
              style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.4rem)' }}
            >
              <span>{titleLead}</span>{' '}
              <span className="text-[#B58A4A]">{titleAccent}</span>
            </h1>

            {/* Subtle Muted Gold Editorial Divider */}
            <div className="mt-5 mb-7 flex items-center gap-3" aria-hidden="true">
              <span className="h-[2px] w-14 bg-[#B58A4A]" />
              <span className="h-[1px] w-24 bg-[#F5F2E9]/25" />
            </div>

            {/* Restrained Editorial Summary */}
            <div className="space-y-3.5 max-w-2xl mb-9">
              {points.map((point, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? 'text-base sm:text-[17px] leading-relaxed text-[#F5F2E9]'
                      : 'text-sm sm:text-[15px] leading-relaxed text-[#F5F2E9]/80'
                  }
                >
                  {point}
                </p>
              ))}
            </div>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onPrimaryCta}
                className="inline-flex items-center gap-2 rounded-lg bg-[#F5F2E9] px-6 py-3.5 text-sm font-semibold text-[#153B43] hover:bg-[#B58A4A] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#153B43] focus-visible:ring-[#B58A4A]"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              {secondaryCtaLabel && onSecondaryCta && (
                <button
                  type="button"
                  onClick={onSecondaryCta}
                  className="inline-flex items-center justify-center rounded-lg border border-[#F5F2E9]/35 px-6 py-3.5 text-sm font-medium text-[#F5F2E9] hover:border-[#B58A4A] hover:text-[#B58A4A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {secondaryCtaLabel}
                </button>
              )}
            </div>
          </div>

          {/* Framed 'The Art of Justice' Vector Artwork Column */}
          <div className="lg:col-span-5">
            <figure className="bg-[#0E292F] border border-[#B58A4A]/40 rounded-lg overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
              <ArtOfJusticeArtwork variant={artworkVariant} title={artworkTitle} />
              <figcaption className="px-5 py-3.5 border-t border-[#B58A4A]/25 flex items-center justify-between gap-3 text-xs text-[#F5F2E9]/80">
                <span className="truncate">{captionText}</span>
                <span className="text-[#B58A4A] font-medium whitespace-nowrap shrink-0">
                  {BUSINESS_IDENTITY.advocateName}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
