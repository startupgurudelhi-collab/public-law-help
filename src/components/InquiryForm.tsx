import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { PRACTICE_AREAS } from '../data/legalData';

interface InquiryFormProps {
  compact?: boolean;
  defaultSubject?: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  subjectArea: string;
  message: string;
  acknowledgedNotice: boolean;
}

export const InquiryForm: React.FC<InquiryFormProps> = ({
  compact = false,
  defaultSubject = '',
}) => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    subjectArea: defaultSubject || 'General Legal Awareness Query',
    message: '',
    acknowledgedNotice: false,
  });

  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (form.fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }

    const digitsOnly = form.phone.replace(/\D/g, '');
    if (form.phone.trim() && digitsOnly.length < 10) {
      setError('If providing a phone number, please enter at least 10 digits.');
      return;
    }

    if (form.message.trim().length < 15) {
      setError('Please describe your legal knowledge query in at least 15 characters.');
      return;
    }

    if (!form.acknowledgedNotice) {
      setError('Please confirm that you understand this form is for informational inquiry only.');
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setError(null);
    setForm({
      fullName: '',
      email: '',
      phone: '',
      subjectArea: defaultSubject || 'General Legal Awareness Query',
      message: '',
      acknowledgedNotice: false,
    });
  };

  if (submitted) {
    return (
      <div className="bg-white border border-[#E8E9E6] rounded-lg shadow-[0_4px_20px_rgba(21,59,67,0.06)] p-8 sm:p-10">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="h-7 w-7 text-[#153B43] shrink-0 mt-0.5" />
          <div className="space-y-3">
            <h3 className="font-serif text-xl font-semibold text-[#153B43]">
              Inquiry Recorded — PUBLIC LAW HELP
            </h3>
            <p className="text-sm text-[#263238] leading-relaxed">
              Thank you, <span className="font-medium">{form.fullName}</span>. Your informational
              query regarding <span className="font-medium">{form.subjectArea}</span> has been
              formatted for the Chambers of Adv. Javed Akhtar in New Delhi.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center rounded-lg bg-[#153B43] px-5 py-2.5 text-xs font-semibold text-[#F5F2E9] hover:bg-[#0E292F] transition-colors cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white border border-[#E8E9E6] rounded-lg shadow-[0_4px_20px_rgba(21,59,67,0.06)] ${
        compact ? 'p-6 sm:p-8' : 'p-8 sm:p-10'
      }`}
    >
      <div className="mb-6">
        <p className="text-xs font-semibold text-[#B58A4A] mb-1">Chambers Correspondence</p>
        <h3 className="font-serif text-2xl font-semibold text-[#153B43]">
          Submit an Informational Inquiry
        </h3>
        <p className="mt-1.5 text-sm text-[#263238]/75">
          Reach out to PUBLIC LAW HELP chambers for public legal awareness topics or chamber
          correspondence.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-md border border-[#B58A4A]/50 bg-[#F5F2E9] px-4 py-3 text-sm text-[#263238]"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#B58A4A]" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="inquiry-name"
            className="block text-xs font-semibold text-[#153B43] mb-1.5"
          >
            Full Name <span className="text-[#B58A4A]">*</span>
          </label>
          <input
            id="inquiry-name"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className="w-full rounded-md border border-[#E8E9E6] bg-white px-3.5 py-2.5 text-sm text-[#263238] placeholder:text-neutral-400 focus:border-[#153B43] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-email"
            className="block text-xs font-semibold text-[#153B43] mb-1.5"
          >
            Email Address <span className="text-[#B58A4A]">*</span>
          </label>
          <input
            id="inquiry-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@example.com"
            className="w-full rounded-md border border-[#E8E9E6] bg-white px-3.5 py-2.5 text-sm text-[#263238] placeholder:text-neutral-400 focus:border-[#153B43] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-phone"
            className="block text-xs font-semibold text-[#153B43] mb-1.5"
          >
            Phone Number (Optional)
          </label>
          <input
            id="inquiry-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 XXXXX XXXXX"
            className="w-full rounded-md border border-[#E8E9E6] bg-white px-3.5 py-2.5 text-sm text-[#263238] placeholder:text-neutral-400 focus:border-[#153B43] focus:outline-none tabular-nums"
          />
        </div>

        <div>
          <label
            htmlFor="inquiry-subject"
            className="block text-xs font-semibold text-[#153B43] mb-1.5"
          >
            Legal Subject Area
          </label>
          <select
            id="inquiry-subject"
            value={form.subjectArea}
            onChange={(e) => setForm({ ...form, subjectArea: e.target.value })}
            className="w-full rounded-md border border-[#E8E9E6] bg-white px-3.5 py-2.5 text-sm text-[#263238] focus:border-[#153B43] focus:outline-none"
          >
            <option value="General Legal Awareness Query">General Legal Awareness Query</option>
            {PRACTICE_AREAS.map((area) => (
              <option key={area.slug} value={area.fullTitle}>
                {area.fullTitle}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="inquiry-message"
          className="block text-xs font-semibold text-[#153B43] mb-1.5"
        >
          Subject Details &amp; Question <span className="text-[#B58A4A]">*</span>
        </label>
        <textarea
          id="inquiry-message"
          rows={compact ? 3 : 4}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Outline the legal subject or statutory question you are inquiring about..."
          className="w-full rounded-md border border-[#E8E9E6] bg-white px-3.5 py-2.5 text-sm text-[#263238] placeholder:text-neutral-400 focus:border-[#153B43] focus:outline-none"
        />
      </div>

      <div className="mt-4 flex items-start gap-2.5">
        <input
          id="inquiry-ack"
          type="checkbox"
          checked={form.acknowledgedNotice}
          onChange={(e) => setForm({ ...form, acknowledgedNotice: e.target.checked })}
          className="mt-1 h-4 w-4 accent-[#153B43] cursor-pointer"
        />
        <label
          htmlFor="inquiry-ack"
          className="text-xs text-[#263238]/75 leading-relaxed cursor-pointer"
        >
          I acknowledge that PUBLIC LAW HELP provides informational legal awareness and submitting
          this form does not by itself create an advocate-client relationship.
        </label>
      </div>

      <div className="mt-6">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-lg bg-[#153B43] border border-[#B58A4A]/50 px-7 py-3 text-sm font-semibold text-[#F5F2E9] hover:bg-[#0E292F] transition-colors duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B58A4A]"
        >
          Send Chambers Inquiry
        </button>
      </div>
    </form>
  );
};
