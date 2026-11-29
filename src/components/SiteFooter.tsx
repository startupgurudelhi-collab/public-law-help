import React from 'react';
import { MapPin, Building2, FileText, Phone } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS_IDENTITY, PageRoute, PRACTICE_AREAS, SECTORS } from '../data/legalData';

interface SiteFooterProps {
  onNavigate: (route: PageRoute) => void;
}

export const SiteFooter: React.FC<SiteFooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#153B43] text-[#F5F2E9]/85 border-t border-[#B58A4A]/40">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Official Registration Summary */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="dark" onClick={() => onNavigate({ page: 'home' })} />
            <p className="text-sm leading-relaxed text-[#F5F2E9]/75 max-w-sm">
              An informative legal knowledge and public legal awareness platform associated with{' '}
              <span className="text-white font-medium">{BUSINESS_IDENTITY.advocateName}</span> in{' '}
              {BUSINESS_IDENTITY.location}.
            </p>
            <div className="pt-2 space-y-2 text-xs text-[#F5F2E9]/75 border-t border-[#F5F2E9]/15">
              <div className="flex items-start gap-2.5 pt-2">
                <Building2 className="h-4 w-4 text-[#B58A4A] shrink-0 mt-0.5" />
                <span>
                  Legal Name:{' '}
                  <strong className="text-white font-medium">
                    {BUSINESS_IDENTITY.legalName}
                  </strong>{' '}
                  ({BUSINESS_IDENTITY.constitution} · {BUSINESS_IDENTITY.registrationType})
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <FileText className="h-4 w-4 text-[#B58A4A] shrink-0 mt-0.5" />
                <span className="font-mono tabular-nums">
                  GSTIN:{' '}
                  <strong className="text-white font-medium">{BUSINESS_IDENTITY.gstin}</strong> ·
                  Reg. Date: {BUSINESS_IDENTITY.gstRegistrationDate}
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Practice Areas */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-white pb-3 mb-4 border-b border-[#F5F2E9]/15">
              Practice Areas
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PRACTICE_AREAS.slice(0, 6).map((area) => (
                <li key={area.slug}>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'practice-areas', slug: area.slug })}
                    className="text-left text-[#F5F2E9]/75 hover:text-[#B58A4A] transition-colors cursor-pointer"
                  >
                    {area.fullTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Sectors */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-semibold text-white pb-3 mb-4 border-b border-[#F5F2E9]/15">
              Sectors
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SECTORS.map((sector) => (
                <li key={sector.slug}>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'sectors', slug: sector.slug })}
                    className="text-left text-[#F5F2E9]/75 hover:text-[#B58A4A] transition-colors cursor-pointer"
                  >
                    {sector.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Principal Place of Business */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-white pb-3 mb-4 border-b border-[#F5F2E9]/15">
              Principal Place of Business
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-[#F5F2E9]/80 leading-relaxed">
              <MapPin className="h-4 w-4 text-[#B58A4A] shrink-0 mt-1" />
              <address className="not-italic">
                {BUSINESS_IDENTITY.addressLine1},
                <br />
                {BUSINESS_IDENTITY.addressLine2},
                <br />
                {BUSINESS_IDENTITY.addressLine3}
              </address>
            </div>
            <div className="mt-4 flex items-center gap-2.5 text-sm font-mono tabular-nums text-[#F5F2E9]">
              <Phone className="h-4 w-4 text-[#B58A4A] shrink-0" />
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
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
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'about' })}
                className="text-xs font-medium text-[#F5F2E9]/85 hover:text-[#B58A4A] transition-colors cursor-pointer"
              >
                Official Registration
              </button>
              <span className="text-[#F5F2E9]/25" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'insights' })}
                className="text-xs font-medium text-[#F5F2E9]/85 hover:text-[#B58A4A] transition-colors cursor-pointer"
              >
                Legal Insights
              </button>
              <span className="text-[#F5F2E9]/25" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'contact' })}
                className="text-xs font-medium text-[#F5F2E9]/85 hover:text-[#B58A4A] transition-colors cursor-pointer"
              >
                Contact
              </button>
            </div>
          </div>
        </div>

        {/* Public Information & Legal Awareness Disclaimer */}
        <div className="mt-12 pt-8 border-t border-[#F5F2E9]/15 space-y-3">
          <p className="text-xs leading-relaxed text-[#F5F2E9]/65">
            <strong className="text-[#F5F2E9] font-medium">Public Information Notice:</strong>{' '}
            PUBLIC LAW HELP is an informative legal knowledge and public legal awareness platform
            associated with {BUSINESS_IDENTITY.advocateName}. All materials published on this
            website are intended strictly for general public awareness and educational clarity
            regarding Indian statutory frameworks and judicial procedures. Nothing herein
            constitutes advertisement, solicitation, or formal legal advice.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#F5F2E9]/60">
            <span>
              © {new Date().getFullYear()} {BUSINESS_IDENTITY.brandName} · Legal Name:{' '}
              {BUSINESS_IDENTITY.legalName}
            </span>
            <span>{BUSINESS_IDENTITY.location}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
