import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  CAPABILITY_AREAS,
  IMAGE_ASSETS,
  OPERATIONAL_CHALLENGES,
} from '../data/siteContent';
import { EditorialImage } from '../components/EditorialImage';
import { HeroOperationalArchitecture } from '../components/HeroOperationalArchitecture';
import { FiveStageStepper } from '../components/FiveStageStepper';
import { PrioritizationMatrixSection } from '../components/PrioritizationMatrixSection';
import { ConversionBanner } from '../components/ConversionBanner';
import { Reveal } from '../components/Reveal';
import type { PageRoute } from '../components/SiteHeader';

interface HomePageProps {
  onNavigate: (route: PageRoute, capabilityId?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeChallengeId, setActiveChallengeId] = useState(
    OPERATIONAL_CHALLENGES[0].id
  );
  const activeChallenge =
    OPERATIONAL_CHALLENGES.find((c) => c.id === activeChallengeId) ??
    OPERATIONAL_CHALLENGES[0];

  const featuredCapabilities = [
    CAPABILITY_AREAS[0], // Operational Efficiency
    CAPABILITY_AREAS[1], // Process & Workflow
    CAPABILITY_AREAS[3], // Procurement & Supply Chain
    CAPABILITY_AREAS[4], // Production & Planning
    CAPABILITY_AREAS[7], // Business Systems & Integration
    CAPABILITY_AREAS[9], // Data-Driven Operations
  ];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="architectural-grid-light relative overflow-hidden border-b border-[#292C29]/12 bg-[#F0EDE4] pt-12 pb-16 lg:pt-20 lg:pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="inline-flex items-center gap-2.5">
                  <span className="relative flex h-2 w-2 items-center justify-center">
                    {!prefersReducedMotion && (
                      <motion.span
                        aria-hidden="true"
                        className="absolute inline-flex h-full w-full bg-[#B86F50]"
                        animate={{ scale: [1, 2.2, 1], opacity: [0.65, 0, 0.65] }}
                        transition={{
                          duration: 2.8,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                    )}
                    <span className="relative inline-flex h-2 w-2 bg-[#B86F50]" />
                  </span>
                  <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
                    United States Manufacturing Transformation
                  </p>
                </div>

                <h1 className="mt-4 font-editorial text-[clamp(2.25rem,4.1vw,3.75rem)] font-medium leading-[1.08] tracking-tight text-[#292C29] text-balance">
                  Operational improvement built around how your plant actually runs.
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#555954] lg:text-lg">
                  Cynestia works exclusively with manufacturing executives to
                  investigate operational friction, design prioritized strategies,
                  and implement practical improvements that protect margin and
                  throughput.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="group inline-flex items-center gap-2.5 bg-[#243D35] px-6 py-3.5 text-sm font-medium text-[#F0EDE4] transition-colors duration-150 hover:bg-[#1B2F29] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B86F50] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Start a Business Conversation</span>
                    <ArrowRight className="h-4 w-4 text-[#B86F50] transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('assessment')}
                    className="inline-flex items-center gap-2 border-b border-[#292C29]/30 pb-1 text-sm font-medium text-[#292C29] transition-colors duration-150 hover:border-[#B86F50] hover:text-[#243D35] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Explore Our Operational Assessment</span>
                  </button>
                </div>
              </div>

              <div className="mt-10 border-t border-[#292C29]/12 pt-5 text-xs leading-relaxed text-[#555954]">
                Built for plant owners, COOs, general managers, and operations
                leaders seeking commercial outcomes rather than off-the-shelf
                software packages.
              </div>
            </div>

            {/* Hero Animated Plant Operational Architecture */}
            <div className="lg:col-span-6">
              <HeroOperationalArchitecture onNavigate={onNavigate} />
            </div>
          </div>

          {/* Full-width 4-Column Structural Positioning Strip */}
          <div className="relative mt-14 overflow-hidden border border-[#292C29]/12 bg-[#F7F5EE]">
            {!prefersReducedMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 left-0 h-[2px] overflow-hidden"
              >
                <motion.div
                  className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#B86F50]/80 to-transparent"
                  animate={{ x: ['-100%', '400%'] }}
                  transition={{
                    duration: 7.5,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              <div className="border-b border-[#292C29]/12 p-5 sm:border-r lg:border-b-0">
                <span className="font-mono text-xs tabular-nums text-[#9D5639]">
                  01
                </span>
                <h2 className="mt-2 text-sm font-semibold text-[#292C29]">
                  Manufacturing Exclusive
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#555954]">
                  Dedicated solely to production, supply chain, and industrial
                  operations.
                </p>
              </div>
              <div className="border-b border-[#292C29]/12 p-5 lg:border-r lg:border-b-0">
                <span className="font-mono text-xs tabular-nums text-[#9D5639]">
                  02
                </span>
                <h2 className="mt-2 text-sm font-semibold text-[#292C29]">
                  Audit-First Discipline
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#555954]">
                  We diagnose operational realities before proposing any system or
                  change.
                </p>
              </div>
              <div className="border-b border-[#292C29]/12 p-5 sm:border-r sm:border-b-0">
                <span className="font-mono text-xs tabular-nums text-[#9D5639]">
                  03
                </span>
                <h2 className="mt-2 text-sm font-semibold text-[#292C29]">
                  Tailored Execution
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#555954]">
                  Process redesign, integration, automation, or custom software
                  matched to need.
                </p>
              </div>
              <div className="p-5">
                <span className="font-mono text-xs tabular-nums text-[#9D5639]">
                  04
                </span>
                <h2 className="mt-2 text-sm font-semibold text-[#292C29]">
                  Business Accountability
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#555954]">
                  Every initiative is tied to measurable capacity, cost, or
                  visibility gains.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OPERATIONAL REALITIES & CHALLENGES */}
      <section className="border-b border-[#292C29]/12 bg-[#F7F5EE] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal yOffset={14}>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
                Operational Realities
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-medium text-[#292C29] lg:text-4xl text-balance">
                Where manufacturing performance quietly erodes.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#555954]">
                Strong manufacturers rarely suffer from a lack of effort. Margin
                and capacity leak through the friction between departments,
                manual workarounds, and disconnected business systems.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Challenge Selector List */}
            <div className="divide-y divide-[#292C29]/12 border-t border-b border-[#292C29]/12 lg:col-span-6">
              {OPERATIONAL_CHALLENGES.map((challenge) => {
                const isSelected = challenge.id === activeChallengeId;
                return (
                  <button
                    key={challenge.id}
                    type="button"
                    onClick={() => setActiveChallengeId(challenge.id)}
                    className={`flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B86F50] ${
                      isSelected
                        ? 'bg-[#243D35] text-[#F0EDE4]'
                        : 'bg-transparent text-[#292C29] hover:bg-[#E4DFD3]/60'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? 'text-[#E29F82]' : 'text-[#555954]'
                        }`}
                      >
                        {challenge.index}
                      </span>
                      <span className="text-sm font-semibold sm:text-base">
                        {challenge.title}
                      </span>
                    </div>
                    <ArrowRight
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? 'text-[#E29F82]' : 'text-[#555954]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Challenge Diagnosis Panel */}
            <div className="lg:col-span-6">
              <div className="flex h-full flex-col justify-between border border-[#292C29]/14 bg-[#F0EDE4] p-7 sm:p-9">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeChallenge.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="flex items-center gap-3 text-xs text-[#555954]">
                      <span className="font-mono tabular-nums text-[#9D5639]">
                        Challenge {activeChallenge.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Operational Friction Pattern</span>
                    </div>

                    <h3 className="mt-3 font-editorial text-2xl font-medium text-[#292C29]">
                      {activeChallenge.title}
                    </h3>

                    <div className="mt-6 space-y-5">
                      <div>
                        <h4 className="text-xs font-semibold tracking-wide text-[#243D35]">
                          What It Looks Like on the Ground
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#292C29]">
                          {activeChallenge.symptom}
                        </p>
                      </div>

                      <div className="border-t border-[#292C29]/12 pt-5">
                        <h4 className="text-xs font-semibold tracking-wide text-[#243D35]">
                          Commercial &amp; Operational Implication
                        </h4>
                        <p className="mt-2 text-sm leading-relaxed text-[#555954]">
                          {activeChallenge.operationalImplication}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#292C29]/12 pt-5">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('capabilities', activeChallenge.relatedCapabilityId)
                    }
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#243D35] underline decoration-[#B86F50] underline-offset-4 hover:text-[#B86F50] cursor-pointer"
                  >
                    <span>Inspect Related Improvement Area</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('assessment')}
                    className="text-xs font-medium text-[#555954] hover:text-[#292C29] cursor-pointer"
                  >
                    How we audit this
                  </button>
                </div>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* 3. WHY UNDERSTANDING MUST PRECEDE SOLUTIONS (DEEP FOREST ANCHOR) */}
      <section className="surface-dark architectural-grid-dark border-b border-[#F0EDE4]/10 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6" yOffset={16}>
              <p className="text-xs font-semibold tracking-wide text-[#E29F82]">
                Core Conviction
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-medium leading-tight text-[#F0EDE4] lg:text-4xl text-balance">
                No two plants fail in the same way—so predetermined software
                packages rarely work.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#F0EDE4]/85">
                Conventional technology vendors arrive with a fixed product and
                ask your operation to adapt around it. We take the opposite
                posture: we study your margins, workflows, equipment limits, and
                team structure before recommending a single change.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#F0EDE4]/80">
                Sometimes the highest-return move is tightening an engineering-to-purchasing
                handoff. Other times it requires connecting an aging ERP,
                eliminating manual quote entry, or building custom operational
                tooling. Technology is only an enabler—business improvement is
                the product.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#F0EDE4]/15 pt-7 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold text-[#F0EDE4]">
                    Predetermined Push
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F0EDE4]/70">
                    Starts with a software or AI tool, bypasses root-cause
                    handoffs, and leaves staff maintaining new workarounds.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#E29F82]">
                    Consultative Audit-First
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F0EDE4]/85">
                    Investigates real plant economics first, prioritizes low-disruption
                    gains, and deploys tailored solutions where warranted.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="border border-[#F0EDE4]/15 bg-[#1B2F29] p-4">
                <EditorialImage
                  src={IMAGE_ASSETS.executiveReview.src}
                  alt={IMAGE_ASSETS.executiveReview.alt}
                  aspectClass="aspect-[4/3]"
                />
                <p className="mt-3 px-1 text-xs leading-relaxed text-[#F0EDE4]/70">
                  {IMAGE_ASSETS.executiveReview.caption}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. CONSULTATIVE FIVE-STAGE METHODOLOGY */}
      <section className="border-b border-[#292C29]/12 bg-[#F0EDE4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal yOffset={14}>
            <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
                  Five-Stage Engagement Model
                </p>
                <h2 className="mt-3 font-editorial text-3xl font-medium text-[#292C29] lg:text-4xl text-balance">
                  A structured path from diagnosis to lasting operational value.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#555954]">
                Every engagement follows a disciplined five-stage sequence
                designed to uncover real bottlenecks before committing resources to
                implementation.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <FiveStageStepper onSelectApproach={() => onNavigate('approach')} />
          </Reveal>
        </div>
      </section>

      {/* 5. BROADER AREAS OF BUSINESS IMPROVEMENT */}
      <section className="border-b border-[#292C29]/12 bg-[#F7F5EE] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal yOffset={14}>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
                  Areas of Investigation &amp; Improvement
                </p>
                <h2 className="mt-3 font-editorial text-3xl font-medium text-[#292C29] lg:text-4xl text-balance">
                  Cross-functional capabilities applied where your operation needs
                  them most.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('capabilities')}
                className="inline-flex items-center gap-2 border border-[#243D35] px-5 py-2.5 text-xs font-medium text-[#243D35] transition-colors duration-150 hover:bg-[#243D35] hover:text-[#F0EDE4] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View All 10 Operational Areas</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredCapabilities.map((area, index) => (
              <Reveal
                key={area.id}
                delay={index * 0.05}
                className={`flex flex-col justify-between border border-[#292C29]/12 bg-[#F0EDE4]/65 p-7 transition-colors duration-150 hover:bg-[#F0EDE4] ${
                  index === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#555954]">
                    <span className="font-mono tabular-nums text-[#B86F50]">
                      {area.index}
                    </span>
                    <span>{area.horizonFit} Horizon</span>
                  </div>
                  <h3 className="mt-3 font-editorial text-2xl font-medium text-[#292C29]">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#555954]">
                    {area.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#292C29]/10 pt-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('capabilities', area.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#243D35] hover:text-[#B86F50] cursor-pointer"
                  >
                    <span>Examine Challenges &amp; Approach</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PRIORITIZATION & IMPLEMENTATION PHILOSOPHY */}
      <section className="border-b border-[#292C29]/12 bg-[#F0EDE4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal yOffset={14}>
            <div className="mb-12 max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
                Strategy &amp; Prioritization
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-medium text-[#292C29] lg:text-4xl text-balance">
                Sequenced improvement that respects floor bandwidth.
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <PrioritizationMatrixSection />
          </Reveal>
        </div>
      </section>

      {/* 7. MEASURABLE OUTCOMES & PERSONALIZED ENGAGEMENT */}
      <section className="bg-[#F7F5EE] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <EditorialImage
                src={IMAGE_ASSETS.precisionWorkstation.src}
                alt={IMAGE_ASSETS.precisionWorkstation.alt}
                caption={IMAGE_ASSETS.precisionWorkstation.caption}
                aspectClass="aspect-[4/3]"
              />
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
                Execution &amp; Partnership
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-medium text-[#292C29] lg:text-4xl text-balance">
                Accountable for practical implementation and ongoing business
                outcomes.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#555954]">
                Advisory decks without implementation leave plants exactly where
                they started. When an improvement initiative is approved, we
                design and deliver the solution—whether that calls for workflow
                restructuring, ERP integration, custom internal software, or
                targeted intelligent automation.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#292C29]/12 pt-7 sm:grid-cols-3">
                <div>
                  <h3 className="text-sm font-semibold text-[#292C29]">
                    Tailored Scope
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#555954]">
                    Every engagement is sized to your plant&apos;s specific
                    bottlenecks and internal resources.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#292C29]">
                    Outcome Focus
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#555954]">
                    Success is tracked in reduced manual overhead, lead-time
                    reliability, and protected margins.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#292C29]">
                    Continuous Improvement
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#555954]">
                    Optional ongoing partnership to refine workflows as product
                    mix and volume evolve.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. CONVERSION SECTION */}
      <ConversionBanner onNavigate={onNavigate} />
    </div>
  );
}
