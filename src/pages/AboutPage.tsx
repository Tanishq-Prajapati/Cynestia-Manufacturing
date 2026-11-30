import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { FIRM_CONTACT, IMAGE_ASSETS } from '../data/siteContent';
import { EditorialImage } from '../components/EditorialImage';
import { ConversionBanner } from '../components/ConversionBanner';
import { Reveal } from '../components/Reveal';
import { BrandLogo } from '../components/BrandLogo';
import type { PageRoute } from '../components/SiteHeader';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const OPERATING_PRINCIPLES = [
  {
    index: '01',
    title: 'Manufacturing Exclusivity',
    body: 'We do not split focus across consumer apps, retail marketing, or unrelated sectors. Every method we use is shaped around industrial production, procurement, scheduling, quality, and plant economics.',
  },
  {
    index: '02',
    title: 'Diagnosis Before Recommendation',
    body: 'Arriving with a predetermined technical product disrespects the complexity of an operating plant. We earn the right to recommend solutions by first understanding how work actually moves across your teams.',
  },
  {
    index: '03',
    title: 'Personalized Strategy Over Templates',
    body: 'Two plants producing comparable parts can have completely different constraints, margins, and ERP configurations. Every roadmap is constructed around your specific constraints and commercial priorities.',
  },
  {
    index: '04',
    title: 'Accountability Through Implementation',
    body: 'Strategy matters only when it translates into working floor and office improvements. We take responsibility for implementing agreed initiatives and measuring their real operational impact.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Header */}
      <section className="architectural-grid-light border-b border-[#292C29]/12 bg-[#F0EDE4] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5">
                <BrandLogo size="sm" surface="light" />
                <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
                  About {FIRM_CONTACT.brandName}
                </p>
              </div>
              <h1 className="mt-3 font-editorial text-4xl font-medium leading-tight text-[#292C29] lg:text-5xl text-balance">
                A manufacturing transformation partner built on operational
                clarity, not technology hype.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#555954] lg:text-lg">
                {FIRM_CONTACT.brandName} exists to help manufacturing business
                owners and operational executives uncover where inefficiency,
                disconnected processes, and underutilized systems hold back
                performance—and to implement tailored improvements that create
                lasting commercial value.
              </p>
            </div>
            <div className="lg:col-span-5">
              <EditorialImage
                src={IMAGE_ASSETS.executiveReview.src}
                alt={IMAGE_ASSETS.executiveReview.alt}
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why We Exist */}
      <section className="border-b border-[#292C29]/12 bg-[#F7F5EE] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal yOffset={14} className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
                Our Perspective
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-[#292C29]">
                Why we reject one-size-fits-all technology pitches.
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="space-y-5 text-base leading-relaxed text-[#292C29]/90 lg:col-span-8">
              <p>
                Manufacturing leaders are frequently approached by software
                vendors and automation agencies promising immediate transformation
                through a single platform or AI tool. Yet when those tools are
                deployed without addressing underlying workflow handoffs,
                incentives, and master data structure, teams revert to manual
                spreadsheets within months.
              </p>
              <p>
                We built our practice around a more grounded premise:
                technology is only valuable when it solves a verified business
                constraint. By starting with an objective operational diagnosis,
                we distinguish between problems that require process redesign,
                problems that require connecting existing systems, and areas
                where custom software or intelligent automation delivers clear
                financial return.
              </p>
              <p>
                Our engagements are designed for direct, candid collaboration
                with owners, CEOs, COOs, plant managers, and departmental
                leaders across US manufacturing organizations—focused strictly on
                measurable operational progress.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Four Principles */}
      <section className="border-b border-[#292C29]/12 bg-[#F0EDE4] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal yOffset={14}>
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
                Operating Philosophy
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-[#292C29]">
                Principles that govern every engagement.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {OPERATING_PRINCIPLES.map((item, idx) => (
              <Reveal
                key={item.index}
                delay={idx * 0.06}
                className="border border-[#292C29]/12 bg-[#F7F5EE] p-8"
              >
                <span className="font-mono text-xs tabular-nums text-[#B86F50]">
                  {item.index}
                </span>
                <h3 className="mt-3 font-editorial text-2xl font-medium text-[#292C29]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#555954]">
                  {item.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Practice Contact */}
      <section className="bg-[#F7F5EE] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="grid grid-cols-1 items-center gap-8 border border-[#292C29]/14 bg-[#F0EDE4] p-8 lg:grid-cols-12 lg:p-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2.5">
                  <BrandLogo size="sm" surface="light" />
                  <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
                    Direct Advisory Contact
                  </p>
                </div>
                <h2 className="mt-3 font-editorial text-2xl font-medium text-[#292C29] lg:text-3xl">
                  Connect directly with {FIRM_CONTACT.brandName} leadership.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#555954]">
                  Whether you are evaluating an operational bottleneck, exploring
                  an audit-first assessment, or considering systems modernization,
                  you can reach Tanishq Prajapati directly.
                </p>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                <a
                  href={`mailto:${FIRM_CONTACT.email}`}
                  className="inline-flex items-center gap-2 border border-[#243D35] bg-[#243D35] px-5 py-3 text-sm font-medium text-[#F0EDE4] transition-colors hover:bg-[#1B2F29]"
                >
                  <Mail className="h-4 w-4 text-[#B86F50]" />
                  <span>{FIRM_CONTACT.email}</span>
                </a>
                <a
                  href={FIRM_CONTACT.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#243D35] underline decoration-[#B86F50] underline-offset-4 hover:text-[#B86F50]"
                >
                  <span>{FIRM_CONTACT.linkedinLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('approach')}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#555954] hover:text-[#292C29] cursor-pointer"
                >
                  <span>Review our five-stage methodology</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ConversionBanner onNavigate={onNavigate} />
    </div>
  );
}
