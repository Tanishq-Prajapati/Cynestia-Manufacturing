import { ArrowUpRight, Mail } from 'lucide-react';
import { FIRM_CONTACT } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';
import type { PageRoute } from './SiteHeader';

interface SiteFooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="border-t border-[#292C29]/15 bg-[#243D35] text-[#F0EDE4]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Mandate */}
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-3 font-editorial text-2xl font-medium tracking-tight text-[#F0EDE4] hover:text-[#F7F5EE] cursor-pointer"
            >
              <BrandLogo size="md" surface="dark" />
              <span>{FIRM_CONTACT.brandName}</span>
            </button>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#F0EDE4]/80">
              A consultative, audit-first operational improvement and business
              transformation partner dedicated exclusively to US manufacturing
              businesses.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6 text-sm">
              <a
                href={`mailto:${FIRM_CONTACT.email}`}
                className="inline-flex items-center gap-2 text-[#F0EDE4] underline decoration-[#B86F50] underline-offset-4 transition-colors hover:text-[#F7F5EE]"
              >
                <Mail className="h-4 w-4 text-[#B86F50]" />
                <span>{FIRM_CONTACT.email}</span>
              </a>
              <a
                href={FIRM_CONTACT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F0EDE4] underline decoration-[#89917A] underline-offset-4 transition-colors hover:text-[#F7F5EE]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#B86F50]" />
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-sans text-xs font-semibold tracking-wide text-[#C5CCC0]">
                Practice
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('approach')}
                    className="text-[#F0EDE4]/85 transition-colors hover:text-[#F0EDE4] cursor-pointer"
                  >
                    Our Approach
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('capabilities')}
                    className="text-[#F0EDE4]/85 transition-colors hover:text-[#F0EDE4] cursor-pointer"
                  >
                    Areas of Improvement
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('assessment')}
                    className="text-[#F0EDE4]/85 transition-colors hover:text-[#F0EDE4] cursor-pointer"
                  >
                    Business Assessment
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold tracking-wide text-[#C5CCC0]">
                Firm
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="text-[#F0EDE4]/85 transition-colors hover:text-[#F0EDE4] cursor-pointer"
                  >
                    About Cynestia
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('insights')}
                    className="text-[#F0EDE4]/85 transition-colors hover:text-[#F0EDE4] cursor-pointer"
                  >
                    Insights & Resources
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="text-[#F0EDE4]/85 transition-colors hover:text-[#F0EDE4] cursor-pointer"
                  >
                    Start a Conversation
                  </button>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-sans text-xs font-semibold tracking-wide text-[#C5CCC0]">
                Regional Focus
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#F0EDE4]/75">
                {FIRM_CONTACT.focusRegion}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#F0EDE4]/60">
                Diagnosis before prescription. Practical implementation tied to
                business outcomes.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#F0EDE4]/14 pt-6 text-xs text-[#F0EDE4]/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {FIRM_CONTACT.brandName}. Manufacturing
            Operational Transformation.
          </p>
          <p>
            Consultative, audit-first advisory and implementation for industrial
            leaders.
          </p>
        </div>
      </div>
    </footer>
  );
}
