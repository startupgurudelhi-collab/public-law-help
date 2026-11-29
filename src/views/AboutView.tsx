import React from 'react';
import { Scale, BookOpenCheck, ShieldCheck } from 'lucide-react';
import { CinematicHero } from '../components/CinematicHero';
import { ResilientImage } from '../components/ResilientImage';
import { BUSINESS_IDENTITY, PageRoute } from '../data/legalData';

interface AboutViewProps {
  onNavigate: (route: PageRoute) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  return (
    <div>
      <CinematicHero
        artworkVariant="courthouse-portico"
        artworkTitle="The Art of Justice: Geometric Courthouse Portico and Colonnade"
        breadcrumbs={[
          { label: 'Home', route: { page: 'home' } },
          { label: 'About' },
        ]}
        titleLead="About"
        titleAccent="PUBLIC LAW HELP"
        points={[
          'An informative legal knowledge and public legal awareness platform associated with Adv. Javed Akhtar in New Delhi, India.',
          'Committed to presenting accurate statutory frameworks, procedural clarity, and transparent public registration records from Okhla, Jamia Nagar, South East Delhi.',
        ]}
        primaryCtaLabel="Explore Practice Areas"
        onPrimaryCta={() => onNavigate({ page: 'practice-areas' })}
        secondaryCtaLabel="Contact Chambers"
        onSecondaryCta={() => onNavigate({ page: 'contact' })}
        onNavigate={onNavigate}
      />

      {/* Advocate Profile & Purpose (Warm Ivory Section) */}
      <section className="bg-[#F5F2E9] border-b border-[#E8E9E6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_4px_20px_rgba(21,59,67,0.06)] overflow-hidden">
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
                  <h2 className="font-serif text-xl font-semibold text-[#153B43]">
                    {BUSINESS_IDENTITY.advocateName}
                  </h2>
                  <p className="text-sm text-[#263238]/75 mt-1">
                    Legal Name: {BUSINESS_IDENTITY.legalName}
                  </p>
                  <p className="text-xs text-[#B58A4A] font-semibold mt-2">
                    {BUSINESS_IDENTITY.brandName} · {BUSINESS_IDENTITY.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-8">
              <div className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_4px_20px_rgba(21,59,67,0.06)] p-8 sm:p-10">
                <p className="text-xs font-semibold text-[#B58A4A] mb-2">
                  Platform Overview
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#153B43] tracking-tight">
                  Public Legal Awareness &amp; Institutional Clarity
                </h2>
                <div className="mt-4 h-[1px] w-24 bg-[#B58A4A]" aria-hidden="true" />
                <div className="mt-6 space-y-4 font-serif text-[17px] leading-relaxed text-[#263238]">
                  <p>
                    <strong className="font-sans font-semibold text-[#153B43]">
                      PUBLIC LAW HELP
                    </strong>{' '}
                    is established as an informational legal knowledge and public legal awareness
                    platform associated with{' '}
                    <strong className="font-sans font-semibold text-[#153B43]">
                      Adv. Javed Akhtar
                    </strong>{' '}
                    in New Delhi, India.
                  </p>
                  <p>
                    Legal terminology and statutory rules can often feel distant to everyday
                    citizens, property buyers, employees, and small business proprietors. Our
                    objective is to structure reliable legal information into plain, well-organized
                    references covering Indian constitutional provisions, civil remedies, criminal
                    procedure safeguards, and regulatory compliance.
                  </p>
                </div>
              </div>

              {/* Three Pillars */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_2px_10px_rgba(21,59,67,0.05)] p-6">
                  <Scale className="h-6 w-6 text-[#B58A4A] mb-3" strokeWidth={1.75} />
                  <h3 className="font-serif text-lg font-semibold text-[#153B43] mb-2">
                    Statutory Accuracy
                  </h3>
                  <p className="text-sm text-[#263238]/75 leading-relaxed">
                    Every directory entry references actual Indian statutes, procedural codes, and
                    statutory time limits.
                  </p>
                </div>

                <div className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_2px_10px_rgba(21,59,67,0.05)] p-6">
                  <BookOpenCheck className="h-6 w-6 text-[#B58A4A] mb-3" strokeWidth={1.75} />
                  <h3 className="font-serif text-lg font-semibold text-[#153B43] mb-2">
                    Public Accessibility
                  </h3>
                  <p className="text-sm text-[#263238]/75 leading-relaxed">
                    Complex legal procedures are explained in clear language so citizens understand
                    available remedies and steps.
                  </p>
                </div>

                <div className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_2px_10px_rgba(21,59,67,0.05)] p-6">
                  <ShieldCheck className="h-6 w-6 text-[#B58A4A] mb-3" strokeWidth={1.75} />
                  <h3 className="font-serif text-lg font-semibold text-[#153B43] mb-2">
                    Ethical Transparency
                  </h3>
                  <p className="text-sm text-[#263238]/75 leading-relaxed">
                    Strict adherence to factual representation without exaggerated claims,
                    solicitation, or unverified metrics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Registration Ledger Table (White Section) */}
      <section className="bg-white border-b border-[#E8E9E6]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-4xl">
            <p className="text-xs font-semibold text-[#B58A4A] mb-2">
              Verified Enterprise Record
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#153B43] mb-6">
              Official Business &amp; GST Registration Details
            </h2>
            <div className="border border-[#E8E9E6] rounded-lg overflow-hidden shadow-[0_2px_12px_rgba(21,59,67,0.04)] overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <tbody className="divide-y divide-[#E8E9E6] text-sm">
                  <tr className="bg-[#F5F2E9]/55">
                    <th className="py-4 px-5 font-semibold text-[#153B43] w-1/3">
                      Trade / Business Name
                    </th>
                    <td className="py-4 px-5 text-[#263238] font-medium">
                      {BUSINESS_IDENTITY.brandName}
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <th className="py-4 px-5 font-semibold text-[#153B43]">Legal Name</th>
                    <td className="py-4 px-5 text-[#263238]">
                      {BUSINESS_IDENTITY.legalName} ({BUSINESS_IDENTITY.advocateName})
                    </td>
                  </tr>
                  <tr className="bg-[#F5F2E9]/55">
                    <th className="py-4 px-5 font-semibold text-[#153B43]">
                      Business Constitution
                    </th>
                    <td className="py-4 px-5 text-[#263238]">
                      {BUSINESS_IDENTITY.constitution}
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <th className="py-4 px-5 font-semibold text-[#153B43]">Registration Type</th>
                    <td className="py-4 px-5 text-[#263238]">
                      {BUSINESS_IDENTITY.registrationType}
                    </td>
                  </tr>
                  <tr className="bg-[#F5F2E9]/55">
                    <th className="py-4 px-5 font-semibold text-[#153B43]">GSTIN</th>
                    <td className="py-4 px-5 text-[#153B43] font-mono tabular-nums font-semibold">
                      {BUSINESS_IDENTITY.gstin}
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <th className="py-4 px-5 font-semibold text-[#153B43]">
                      GST Registration Date
                    </th>
                    <td className="py-4 px-5 text-[#263238] font-mono tabular-nums">
                      {BUSINESS_IDENTITY.gstRegistrationDate}
                    </td>
                  </tr>
                  <tr className="bg-[#F5F2E9]/55">
                    <th className="py-4 px-5 font-semibold text-[#153B43]">
                      Principal Place of Business
                    </th>
                    <td className="py-4 px-5 text-[#263238] leading-relaxed">
                      {BUSINESS_IDENTITY.fullAddress}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
