import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Copy, Mail } from 'lucide-react';
import { FIRM_CONTACT } from '../data/siteContent';
import {
  formatInquiryBrief,
  INITIAL_INQUIRY_FORM,
  validateInquiryForm,
  type InquiryFieldErrors,
  type InquiryFormData,
} from '../utils/inquiryValidation';
import { Reveal } from '../components/Reveal';
import { BrandLogo } from '../components/BrandLogo';

const MANUFACTURING_SECTORS = [
  'Precision Machining & Metal Fabrication',
  'Industrial Equipment & Machinery',
  'Automotive & Mobility Supply',
  'Electronics & Electrical Assembly',
  'Plastics, Composites & Polymers',
  'Packaging, Paper & Converting',
  'Food, Beverage & Consumer Processing',
  'Building Products & Materials',
  'Other Manufacturing Sector',
];

const PRIMARY_CHALLENGES = [
  'Disconnected departmental workflows & handoffs',
  'Excessive manual data entry & spreadsheet workarounds',
  'Production scheduling bottlenecks & capacity drift',
  'Underutilized ERP / MRP or disconnected systems',
  'Limited visibility into job costing & plant performance',
  'Procurement, vendor coordination & inventory alignment',
  'Preparing an objective operational assessment before tech spend',
];

export function ContactPage() {
  const [formData, setFormData] = useState<InquiryFormData>(INITIAL_INQUIRY_FORM);
  const [errors, setErrors] = useState<InquiryFieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<InquiryFormData | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const updateField = <K extends keyof InquiryFormData>(
    key: K,
    value: InquiryFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validateInquiryForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData(formData);
    }, 280);
  };

  const handleCopyBrief = async () => {
    if (!submittedData) return;
    try {
      await navigator.clipboard.writeText(formatInquiryBrief(submittedData));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = submittedData
    ? `mailto:${FIRM_CONTACT.email}?subject=${encodeURIComponent(
        `Manufacturing Operational Conversation — ${submittedData.company}`
      )}&body=${encodeURIComponent(formatInquiryBrief(submittedData))}`
    : `mailto:${FIRM_CONTACT.email}`;

  return (
    <div className="bg-[#F0EDE4] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Context & Direct Channels */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5">
              <BrandLogo size="sm" surface="light" />
              <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
                Start a Conversation · {FIRM_CONTACT.brandName}
              </p>
            </div>
            <h1 className="mt-3 font-editorial text-4xl font-medium leading-tight text-[#292C29] lg:text-5xl text-balance">
              Begin with a direct business conversation.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#555954]">
              Share brief context on your operation and primary challenges. An
              initial discussion focuses strictly on understanding how your
              plant runs today and whether an Operational Assessment or targeted
              initiative makes commercial sense.
            </p>

            <div className="mt-10 space-y-6 border-t border-[#292C29]/14 pt-8">
              <div>
                <h2 className="text-xs font-semibold tracking-wide text-[#243D35]">
                  Direct Email
                </h2>
                <a
                  href={`mailto:${FIRM_CONTACT.email}`}
                  className="mt-2 inline-flex items-center gap-2 text-base font-medium text-[#292C29] underline decoration-[#B86F50] underline-offset-4 hover:text-[#243D35]"
                >
                  <Mail className="h-4 w-4 text-[#B86F50]" />
                  <span>{FIRM_CONTACT.email}</span>
                </a>
              </div>

              <div>
                <h2 className="text-xs font-semibold tracking-wide text-[#243D35]">
                  Executive Profile
                </h2>
                <a
                  href={FIRM_CONTACT.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-base font-medium text-[#292C29] underline decoration-[#89917A] underline-offset-4 hover:text-[#243D35]"
                >
                  <span>{FIRM_CONTACT.linkedinLabel}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#B86F50]" />
                </a>
              </div>

              <Reveal delay={0.08}>
                <div className="border border-[#292C29]/12 bg-[#F7F5EE] p-5">
                  <h2 className="text-xs font-semibold tracking-wide text-[#243D35]">
                    What to Expect
                  </h2>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#555954]">
                    <li>
                      1. Candid review of your operational context—no generic
                      software pitch.
                    </li>
                    <li>
                      2. Discussion of whether an operational audit or targeted
                      workflow review fits your priorities.
                    </li>
                    <li>
                      3. Clear next steps respected around your executive
                      schedule.
                    </li>
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right Form or Confirmation */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="border border-[#292C29]/14 bg-[#F7F5EE] p-7 sm:p-10">
              {submittedData ? (
                <div role="status" aria-live="polite" className="space-y-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-[#243D35]" />
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-[#9D5639]">
                        Inquiry Prepared
                      </p>
                      <h2 className="mt-1 font-editorial text-2xl font-medium text-[#292C29]">
                        Thank you, {submittedData.name}. Your operational brief
                        is ready.
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#555954]">
                        We have organized your details for{' '}
                        <strong className="font-semibold text-[#292C29]">
                          {submittedData.company}
                        </strong>
                        . Use the button below to send directly via your email
                        client to{' '}
                        <span className="font-medium text-[#243D35]">
                          {FIRM_CONTACT.email}
                        </span>{' '}
                        or copy the structured brief.
                      </p>
                    </div>
                  </div>

                  <div className="border border-[#292C29]/12 bg-[#F0EDE4] p-5 text-xs leading-relaxed text-[#292C29]">
                    <pre className="whitespace-pre-wrap font-sans">
                      {formatInquiryBrief(submittedData)}
                    </pre>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 bg-[#243D35] px-5 py-3 text-sm font-medium text-[#F0EDE4] transition-colors hover:bg-[#1B2F29]"
                    >
                      <Mail className="h-4 w-4 text-[#B86F50]" />
                      <span>Open in Email Client</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 border border-[#292C29]/20 bg-[#F0EDE4] px-4 py-3 text-xs font-medium text-[#292C29] hover:bg-[#E4DFD3] cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>{copied ? 'Copied Brief' : 'Copy Summary'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedData(null);
                        setFormData(INITIAL_INQUIRY_FORM);
                      }}
                      className="text-xs font-medium text-[#555954] underline underline-offset-4 hover:text-[#292C29] cursor-pointer"
                    >
                      Edit or Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="border-b border-[#292C29]/12 pb-4">
                    <h2 className="font-editorial text-2xl font-medium text-[#292C29]">
                      Operational Context
                    </h2>
                    <p className="mt-1 text-xs text-[#555954]">
                      Fields marked * help frame an informed initial business
                      discussion.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold text-[#292C29]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="e.g., Sarah Jenkins"
                        className="mt-1.5 w-full border border-[#292C29]/20 bg-[#F0EDE4] px-3.5 py-2.5 text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-[#9A3412]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-semibold text-[#292C29]"
                      >
                        Business Email *
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full border border-[#292C29]/20 bg-[#F0EDE4] px-3.5 py-2.5 text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-[#9A3412]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-company"
                        className="block text-xs font-semibold text-[#292C29]"
                      >
                        Company / Plant Name *
                      </label>
                      <input
                        id="inquiry-company"
                        type="text"
                        value={formData.company}
                        onChange={(e) => updateField('company', e.target.value)}
                        aria-invalid={Boolean(errors.company)}
                        placeholder="e.g., Heartland Precision Mfg."
                        className="mt-1.5 w-full border border-[#292C29]/20 bg-[#F0EDE4] px-3.5 py-2.5 text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                      />
                      {errors.company && (
                        <p className="mt-1 text-xs text-[#9A3412]">
                          {errors.company}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-position"
                        className="block text-xs font-semibold text-[#292C29]"
                      >
                        Position / Title *
                      </label>
                      <input
                        id="inquiry-position"
                        type="text"
                        value={formData.position}
                        onChange={(e) =>
                          updateField('position', e.target.value)
                        }
                        aria-invalid={Boolean(errors.position)}
                        placeholder="e.g., COO, Plant Manager, Owner"
                        className="mt-1.5 w-full border border-[#292C29]/20 bg-[#F0EDE4] px-3.5 py-2.5 text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                      />
                      {errors.position && (
                        <p className="mt-1 text-xs text-[#9A3412]">
                          {errors.position}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-sector"
                      className="block text-xs font-semibold text-[#292C29]"
                    >
                      Manufacturing Sector *
                    </label>
                    <select
                      id="inquiry-sector"
                      value={formData.sector}
                      onChange={(e) => updateField('sector', e.target.value)}
                      aria-invalid={Boolean(errors.sector)}
                      className="mt-1.5 w-full border border-[#292C29]/20 bg-[#F0EDE4] px-3.5 py-2.5 text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                    >
                      <option value="">Select manufacturing sector...</option>
                      {MANUFACTURING_SECTORS.map((sector) => (
                        <option key={sector} value={sector}>
                          {sector}
                        </option>
                      ))}
                    </select>
                    {errors.sector && (
                      <p className="mt-1 text-xs text-[#9A3412]">
                        {errors.sector}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-challenge"
                      className="block text-xs font-semibold text-[#292C29]"
                    >
                      Primary Operational Challenge *
                    </label>
                    <select
                      id="inquiry-challenge"
                      value={formData.challenge}
                      onChange={(e) => updateField('challenge', e.target.value)}
                      aria-invalid={Boolean(errors.challenge)}
                      className="mt-1.5 w-full border border-[#292C29]/20 bg-[#F0EDE4] px-3.5 py-2.5 text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                    >
                      <option value="">
                        Select primary operational focus...
                      </option>
                      {PRIMARY_CHALLENGES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    {errors.challenge && (
                      <p className="mt-1 text-xs text-[#9A3412]">
                        {errors.challenge}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-context"
                      className="block text-xs font-semibold text-[#292C29]"
                    >
                      Additional Operational Context (Optional)
                    </label>
                    <textarea
                      id="inquiry-context"
                      rows={4}
                      value={formData.context}
                      onChange={(e) => updateField('context', e.target.value)}
                      placeholder="Briefly describe your current systems, workflow bottlenecks, or goals for the next 6–12 months..."
                      className="mt-1.5 w-full border border-[#292C29]/20 bg-[#F0EDE4] px-3.5 py-2.5 text-sm text-[#292C29] focus:border-[#243D35] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-3 border-t border-[#292C29]/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs text-[#555954]">
                      Direct response from {FIRM_CONTACT.brandName} advisory.
                    </span>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center bg-[#243D35] px-6 py-3 text-sm font-medium text-[#F0EDE4] transition-colors hover:bg-[#1B2F29] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isSubmitting
                        ? 'Preparing Conversation Brief...'
                        : 'Prepare Conversation Brief'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
