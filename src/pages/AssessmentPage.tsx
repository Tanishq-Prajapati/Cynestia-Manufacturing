import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  ASSESSMENT_EXAMINATION_PILLARS,
  CAPABILITY_AREAS,
} from '../data/siteContent';
import {
  buildAssessmentScopePreview,
  type AssessmentInput,
} from '../utils/assessmentLogic';
import { ConversionBanner } from '../components/ConversionBanner';
import { Reveal } from '../components/Reveal';
import type { PageRoute } from '../components/SiteHeader';

interface AssessmentPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AssessmentPage({ onNavigate }: AssessmentPageProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'process-workflow',
    'procurement-supply-chain',
    'systems-integration',
  ]);
  const [primaryFriction, setPrimaryFriction] =
    useState<AssessmentInput['primaryFriction']>('handoffs');
  const [disruptionTolerance, setDisruptionTolerance] =
    useState<AssessmentInput['disruptionTolerance']>('low');

  const toggleCapability = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const preview = buildAssessmentScopePreview({
    selectedCapabilityIds: selectedIds,
    primaryFriction,
    disruptionTolerance,
  });

  return (
    <div>
      {/* Header */}
      <section className="architectural-grid-light border-b border-[#292C29]/12 bg-[#F0EDE4] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
                Business Assessment &amp; Audit
              </p>
              <h1 className="mt-3 font-editorial text-4xl font-medium leading-tight text-[#292C29] lg:text-5xl text-balance">
                Know where operational value is leaking before committing to new
                systems or technology.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#555954] lg:text-lg">
                Our Operational Assessment is a structured, business-focused
                investigation—not a technical software checklist. We examine how
                your operation converts customer demand into shipped product,
                where margin or capacity is lost, and which improvements belong
                first on your roadmap.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2.5 bg-[#243D35] px-6 py-3.5 text-sm font-medium text-[#F0EDE4] transition-colors hover:bg-[#1B2F29] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Initiate an Assessment Conversation</span>
                <ArrowRight className="h-4 w-4 text-[#B86F50]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Business-Focused Rather Than Tech-Focused */}
      <section className="border-b border-[#292C29]/12 bg-[#F7F5EE] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal yOffset={14}>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
                What the Assessment Examines
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-[#292C29]">
                Four commercial and operational pillars under review.
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ASSESSMENT_EXAMINATION_PILLARS.map((pillar, idx) => (
              <Reveal
                key={pillar.number}
                delay={idx * 0.06}
                className="border border-[#292C29]/12 bg-[#F0EDE4]/70 p-6"
              >
                <span className="font-mono text-xs tabular-nums text-[#B86F50]">
                  {pillar.number}
                </span>
                <h3 className="mt-3 font-editorial text-xl font-medium text-[#292C29]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#555954]">
                  {pillar.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Assessment Scope Builder */}
      <section className="border-b border-[#292C29]/12 bg-[#F0EDE4] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal yOffset={14}>
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
                Interactive Scope Explorer
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-medium text-[#292C29]">
                Preview how an assessment structures your improvement roadmap.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#555954]">
                Select the operational areas and friction patterns relevant to
                your facility to preview how findings are sequenced into a
                practical roadmap.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Controls */}
            <div className="space-y-8 border border-[#292C29]/14 bg-[#F7F5EE] p-6 sm:p-8 lg:col-span-6">
              <div>
                <h3 className="text-xs font-semibold tracking-wide text-[#243D35]">
                  1. Operational Areas to Examine
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {CAPABILITY_AREAS.map((area) => {
                    const checked = selectedIds.includes(area.id);
                    return (
                      <button
                        key={area.id}
                        type="button"
                        aria-pressed={checked}
                        onClick={() => toggleCapability(area.id)}
                        className={`flex items-center justify-between gap-2 border px-3.5 py-2.5 text-left text-xs font-medium transition-colors duration-150 cursor-pointer ${
                          checked
                            ? 'border-[#243D35] bg-[#243D35] text-[#F0EDE4]'
                            : 'border-[#292C29]/15 bg-[#F0EDE4]/60 text-[#292C29] hover:bg-[#E4DFD3]'
                        }`}
                      >
                        <span className="truncate">{area.shortLabel}</span>
                        {checked && (
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#B86F50]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-[#292C29]/12 pt-6">
                <h3 className="text-xs font-semibold tracking-wide text-[#243D35]">
                  2. Primary Friction Observed
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {(
                    [
                      { id: 'handoffs', label: 'Departmental Handoff Delays' },
                      { id: 'manual-work', label: 'Excessive Manual Re-Entry' },
                      { id: 'visibility', label: 'Limited Cost & Floor Visibility' },
                      { id: 'capacity', label: 'Bottlenecks & Capacity Drift' },
                    ] as const
                  ).map((item) => {
                    const active = primaryFriction === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setPrimaryFriction(item.id)}
                        className={`border px-3.5 py-2.5 text-left text-xs font-medium transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'border-[#B86F50] bg-[#B86F50] text-[#F7F5EE]'
                            : 'border-[#292C29]/15 bg-[#F0EDE4]/60 text-[#292C29] hover:bg-[#E4DFD3]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-[#292C29]/12 pt-6">
                <h3 className="text-xs font-semibold tracking-wide text-[#243D35]">
                  3. Operational Disruption Posture
                </h3>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'low', label: 'Protect Daily Flow' },
                      { id: 'moderate', label: 'Balanced Phasing' },
                      { id: 'comprehensive', label: 'Full Modernization' },
                    ] as const
                  ).map((item) => {
                    const active = disruptionTolerance === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setDisruptionTolerance(item.id)}
                        className={`border px-3 py-2.5 text-center text-xs font-medium transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'border-[#243D35] bg-[#243D35] text-[#F0EDE4]'
                            : 'border-[#292C29]/15 bg-[#F0EDE4]/60 text-[#292C29] hover:bg-[#E4DFD3]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Live Roadmap Output */}
            <div className="flex flex-col justify-between border border-[#292C29]/14 bg-[#243D35] p-6 text-[#F0EDE4] sm:p-8 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between border-b border-[#F0EDE4]/15 pb-4 text-xs">
                  <span className="font-mono text-[#E29F82]">
                    Sample Assessment Framing
                  </span>
                  <span className="font-mono tabular-nums text-[#F0EDE4]/85">
                    {preview.selectedCount}{' '}
                    {preview.selectedCount === 1 ? 'area' : 'areas'} selected
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#F0EDE4]/90">
                  {preview.primaryAuditAngle}
                </p>

                <div className="mt-6">
                  <h4 className="text-xs font-semibold tracking-wide text-[#C5CCC0]">
                    Representative Diagnostic Inquiries
                  </h4>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#F0EDE4]/85">
                    {preview.investigationTracks.map((track) => (
                      <li key={track} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#E29F82]"
                        />
                        <span>{track}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-[#F0EDE4]/15 pt-6">
                  <h4 className="text-xs font-semibold tracking-wide text-[#C5CCC0]">
                    Illustrative Prioritized Sequencing
                  </h4>
                  <div className="mt-4 space-y-4">
                    {preview.sequencedHorizons.map((seq) => (
                      <div
                        key={seq.horizon}
                        className="border border-[#F0EDE4]/14 bg-[#1B2F29] p-4"
                      >
                        <div className="text-xs font-semibold text-[#E29F82]">
                          {seq.horizonLabel}
                        </div>
                        <p className="mt-1 text-xs text-[#F0EDE4]/75">
                          {seq.focusGuidance}
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-[#F0EDE4]">
                          {seq.items.map((item, idx) => (
                            <span key={item.id}>
                              {item.shortLabel}
                              {idx < seq.items.length - 1 ? ' ·' : ''}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-[#F0EDE4]/15 pt-5">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#B86F50] px-5 py-3 text-sm font-medium text-[#F7F5EE] transition-colors hover:bg-[#A15D40] cursor-pointer"
                >
                  <span>Discuss an Assessment for Your Facility</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      <ConversionBanner
        title="Ready to establish an objective operational baseline?"
        description="Start a direct conversation with our practice to discuss your plant's structure, operational priorities, and whether an Operational Assessment is the right next step."
        onNavigate={onNavigate}
      />
    </div>
  );
}
