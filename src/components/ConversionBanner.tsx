import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { FIRM_CONTACT } from '../data/siteContent';
import { Reveal } from './Reveal';
import type { PageRoute } from './SiteHeader';

interface ConversionBannerProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryRoute?: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export function ConversionBanner({
  title = 'Begin with a grounded conversation about your operations.',
  description = 'Speak directly with our advisory practice about current operational constraints, departmental bottlenecks, or preparing an objective business assessment.',
  primaryLabel = 'Start a Conversation',
  primaryRoute = 'contact',
  onNavigate,
}: ConversionBannerProps) {
  return (
    <section className="border-t border-[#292C29]/12 bg-[#F7F5EE] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 items-end gap-10 border border-[#292C29]/14 bg-[#243D35] p-8 text-[#F0EDE4] lg:grid-cols-12 lg:p-14">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-wide text-[#C5CCC0]">
              Executive Engagement
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-medium leading-tight text-[#F0EDE4] lg:text-4xl text-balance">
              {title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F0EDE4]/80">
              {description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-6 text-sm text-[#F0EDE4]/85">
              <a
                href={`mailto:${FIRM_CONTACT.email}`}
                className="inline-flex items-center gap-2 underline decoration-[#B86F50] underline-offset-4 hover:text-[#F0EDE4]"
              >
                <Mail className="h-4 w-4 text-[#B86F50]" />
                <span>{FIRM_CONTACT.email}</span>
              </a>
              <a
                href={FIRM_CONTACT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline decoration-[#89917A] underline-offset-4 hover:text-[#F0EDE4]"
              >
                <span>{FIRM_CONTACT.linkedinLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#B86F50]" />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <button
              type="button"
              onClick={() => onNavigate(primaryRoute)}
              className="inline-flex items-center gap-2.5 bg-[#B86F50] px-6 py-3.5 text-sm font-medium text-[#F7F5EE] transition-colors duration-150 hover:bg-[#A15D40] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0EDE4] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('assessment')}
              className="text-xs font-medium text-[#F0EDE4]/80 underline underline-offset-4 transition-colors hover:text-[#F0EDE4] cursor-pointer"
            >
              Explore our Operational Assessment
            </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
