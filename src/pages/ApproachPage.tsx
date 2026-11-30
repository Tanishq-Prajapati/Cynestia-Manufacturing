import { ArrowRight } from 'lucide-react';
import { METHODOLOGY_STAGES, IMAGE_ASSETS } from '../data/siteContent';
import { DiagnosisArchitectureDiagram } from '../components/DiagnosisArchitectureDiagram';
import { PrioritizationMatrixSection } from '../components/PrioritizationMatrixSection';
import { EditorialImage } from '../components/EditorialImage';
import { ConversionBanner } from '../components/ConversionBanner';
import { Reveal } from '../components/Reveal';
import type { PageRoute } from '../components/SiteHeader';

interface ApproachPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ApproachPage({ onNavigate }: ApproachPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="architectural-grid-light border-b border-[#292C29]/12 bg-[#F0EDE4] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
                Our Methodology
              </p>
              <h1 className="mt-3 font-editorial text-4xl font-medium leading-tight text-[#292C29] lg:text-5xl text-balance">
                Diagnosis before strategy. Strategy before technology.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#555954] lg:text-lg">
                Manufacturing transformation fails when solutions are chosen
                before the operational problem is understood. Our methodology
                protects capital and plant stability by grounding every
                recommendation in verified operational conditions.
              </p>
            </div>
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('assessment')}
                className="inline-flex items-center gap-2.5 bg-[#243D35] px-6 py-3.5 text-sm font-medium text-[#F0EDE4] transition-colors hover:bg-[#1B2F29] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Examine Our Business Assessment</span>
                <ArrowRight className="h-4 w-4 text-[#B86F50]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Relationship: Diagnosis -> Strategy -> Implementation */}
      <section className="border-b border-[#292C29]/12 bg-[#F7F5EE] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal yOffset={14}>
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
                Operating Architecture
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-[#292C29]">
                How diagnosis, strategy, and execution connect.
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <DiagnosisArchitectureDiagram />
          </Reveal>
        </div>
      </section>

      {/* Detailed Five Stages Breakdown */}
      <section className="border-b border-[#292C29]/12 bg-[#F0EDE4] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal yOffset={14}>
            <div className="mb-14 max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
                End-to-End Engagement
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-[#292C29] lg:text-4xl">
                The five stages in detail.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#555954]">
                Each stage builds an objective foundation for the next, ensuring
                leadership never commits to unnecessary software spend or
                disruptive floor changes without clear commercial rationale.
              </p>
            </div>
          </Reveal>

          <div className="space-y-8">
            {METHODOLOGY_STAGES.map((stage, idx) => (
              <Reveal key={stage.id} delay={idx * 0.04}>
                <article
                  className="grid grid-cols-1 gap-8 border border-[#292C29]/14 bg-[#F7F5EE] p-7 lg:grid-cols-12 lg:p-10"
                >
                <div className="lg:col-span-4">
                  <span className="font-mono text-xs tabular-nums text-[#B86F50]">
                    Stage {stage.stageNumber}
                  </span>
                  <h3 className="mt-2 font-editorial text-2xl font-medium text-[#292C29] lg:text-3xl">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#243D35]">
                    {stage.principle}
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-base leading-relaxed text-[#292C29]/90">
                    {stage.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#292C29]/12 pt-6 sm:grid-cols-2">
                    <div>
                      <h4 className="text-xs font-semibold tracking-wider text-[#89917A] uppercase">
                        Key Focus Areas
                      </h4>
                      <ul className="mt-3 space-y-2 text-sm text-[#555954]">
                        {stage.whatWeExamine.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B86F50]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border border-[#292C29]/12 bg-[#F0EDE4] p-5">
                      <h4 className="text-xs font-semibold tracking-wider text-[#243D35] uppercase">
                        Expected Outcome
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#292C29]">
                        {stage.outcome}
                      </p>
                    </div>
                  </div>
                </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Avoiding Unnecessary Technology Investments */}
      <section className="surface-dark border-b border-[#F0EDE4]/10 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#E29F82]">
                Commercial Discipline
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-medium text-[#F0EDE4] lg:text-4xl text-balance">
                Avoiding unnecessary technology investments.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#F0EDE4]/85">
                Many manufacturers already pay for capable ERP, quality, or
                planning platforms that sit partially unused because the
                surrounding workflows were never aligned.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#F0EDE4]/80">
                Before recommending new tools or AI systems, we examine whether
                process redesign, clearer role ownership, or targeted
                configuration of existing software solves the bottleneck at far
                lower cost and disruption. Technology is introduced only when it
                makes clear commercial sense.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-6">
              <EditorialImage
                src={IMAGE_ASSETS.logisticsBay.src}
                alt={IMAGE_ASSETS.logisticsBay.alt}
                aspectClass="aspect-[16/9]"
              />
              <p className="mt-3 text-xs text-[#F0EDE4]/70">
                {IMAGE_ASSETS.logisticsBay.caption}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Prioritization Matrix */}
      <section className="bg-[#F0EDE4] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <PrioritizationMatrixSection />
          </Reveal>
        </div>
      </section>

      <ConversionBanner
        title="Discuss how this methodology applies to your operation."
        onNavigate={onNavigate}
      />
    </div>
  );
}
