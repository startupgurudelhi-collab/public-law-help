import React, { useState } from 'react';
import { MapPin, Building2, FileText, Copy, Check, Phone } from 'lucide-react';
import { CinematicHero } from '../components/CinematicHero';
import { InquiryForm } from '../components/InquiryForm';
import { BUSINESS_IDENTITY, PageRoute } from '../data/legalData';

interface ContactViewProps {
  onNavigate: (route: PageRoute) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ onNavigate }) => {
  const [copiedField, setCopiedField] = useState<'address' | 'gstin' | null>(null);

  const handleCopy = async (text: string, field: 'address' | 'gstin') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <div>
      <CinematicHero
        artworkVariant="chambers-seal"
        artworkTitle="The Art of Justice: New Delhi Chambers Compass"
        breadcrumbs={[
          { label: 'Home', route: { page: 'home' } },
          { label: 'Contact' },
        ]}
        titleLead="Contact"
        titleAccent="PUBLIC LAW HELP"
        points={[
          'Associated with Adv. Javed Akhtar — Proprietorship registered in New Delhi, India.',
          'Principal Place of Business located at Ground Floor Shop, R-102-A, Street No. 8, Joga Bai Extn, Okhla, Jamia Nagar, New Delhi – 110025.',
        ]}
        primaryCtaLabel="Explore Practice Areas"
        onPrimaryCta={() => onNavigate({ page: 'practice-areas' })}
        onNavigate={onNavigate}
      />

      <section className="bg-[#F5F2E9] border-b border-[#E8E9E6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Official Chambers Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_4px_20px_rgba(21,59,67,0.06)] p-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold text-[#B58A4A] mb-1">
                    Registered Chambers
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-[#153B43]">
                    {BUSINESS_IDENTITY.brandName}
                  </h2>
                  <p className="text-sm text-[#263238]/75 mt-1">
                    {BUSINESS_IDENTITY.advocateName} · {BUSINESS_IDENTITY.location}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#E8E9E6] space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-[#B58A4A] shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h3 className="text-xs font-semibold text-[#153B43] mb-1">
                        Principal Place of Business
                      </h3>
                      <p className="text-sm text-[#263238] leading-relaxed">
                        {BUSINESS_IDENTITY.fullAddress}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleCopy(BUSINESS_IDENTITY.fullAddress, 'address')}
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#153B43] hover:text-[#B58A4A] cursor-pointer"
                      >
                        {copiedField === 'address' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#B58A4A]" />
                            <span>Address Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#B58A4A]" />
                            <span>Copy Address</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-4 border-t border-[#E8E9E6]">
                    <Phone className="h-5 w-5 text-[#B58A4A] shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h3 className="text-xs font-semibold text-[#153B43] mb-1.5">
                        Chambers Telephone
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-mono tabular-nums font-semibold text-[#153B43]">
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
                    <Building2 className="h-5 w-5 text-[#B58A4A] shrink-0 mt-0.5" />
                    <div className="text-sm text-[#263238] space-y-1">
                      <h3 className="text-xs font-semibold text-[#153B43]">
                        Business Registration
                      </h3>
                      <p>Legal Name: {BUSINESS_IDENTITY.legalName}</p>
                      <p>
                        Constitution: {BUSINESS_IDENTITY.constitution} (
                        {BUSINESS_IDENTITY.registrationType})
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-4 border-t border-[#E8E9E6]">
                    <FileText className="h-5 w-5 text-[#B58A4A] shrink-0 mt-0.5" />
                    <div className="text-sm text-[#263238]">
                      <h3 className="text-xs font-semibold text-[#153B43] mb-1">
                        Taxpayer Identification
                      </h3>
                      <p className="font-mono tabular-nums text-xs sm:text-sm text-[#153B43] font-medium">
                        GSTIN: {BUSINESS_IDENTITY.gstin}
                      </p>
                      <p className="font-mono tabular-nums text-xs text-[#263238]/70 mt-0.5">
                        GST Registration Date: {BUSINESS_IDENTITY.gstRegistrationDate}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleCopy(BUSINESS_IDENTITY.gstin, 'gstin')}
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#153B43] hover:text-[#B58A4A] cursor-pointer"
                      >
                        {copiedField === 'gstin' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#B58A4A]" />
                            <span>GSTIN Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#B58A4A]" />
                            <span>Copy GSTIN</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Inquiry Form */}
            <div className="lg:col-span-7">
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
