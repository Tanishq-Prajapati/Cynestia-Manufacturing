import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Search } from 'lucide-react';
import { CAPABILITY_AREAS } from '../data/siteContent';
import { filterCapabilities } from '../utils/assessmentLogic';
import { ConversionBanner } from '../components/ConversionBanner';
import { Reveal } from '../components/Reveal';
import type { PageRoute } from '../components/SiteHeader';

interface CapabilitiesPageProps {
  initialCapabilityId?: string;
  onNavigate: (route: PageRoute) => void;
}

type HorizonFilter = 'All' | 'Immediate' | 'Medium-Term' | 'Longer-Term';

export function CapabilitiesPage({
  initialCapabilityId,
  onNavigate,
}: CapabilitiesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [horizonFilter, setHorizonFilter] = useState<HorizonFilter>('All');
  const [selectedId, setSelectedId] = useState<string>(
    initialCapabilityId && CAPABILITY_AREAS.some((c) => c.id === initialCapabilityId)
      ? initialCapabilityId
      : CAPABILITY_AREAS[0].id
  );

  useEffect(() => {
    if (
      initialCapabilityId &&
      CAPABILITY_AREAS.some((c) => c.id === initialCapabilityId)
    ) {
      setSelectedId(initialCapabilityId);
      setHorizonFilter('All');
      setSearchQuery('');
    }
  }, [initialCapabilityId]);

  const filteredAreas = filterCapabilities(searchQuery, horizonFilter);
  const activeArea =
    filteredAreas.find((a) => a.id === selectedId) ??
    filteredAreas[0] ??
    CAPABILITY_AREAS[0];

  return (
    <div>
      {/* Header */}
      <section className="architectural-grid-light border-b border-[#292C29]/12 bg-[#F0EDE4] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
            Areas of Improvement
          </p>
          <h1 className="mt-3 max-w-3xl font-editorial text-4xl font-medium leading-tight text-[#292C29] lg:text-5xl text-balance">
            Operational functions we investigate and strengthen.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#555954] lg:text-lg">
            These ten domains represent areas of potential operational
            investigation—not rigid, pre-packaged software bundles. Every
            engagement focuses strictly on the functions where your facility
            stands to gain the highest commercial value.
          </p>
        </div>
      </section>

      {/* Filter Toolbar & Interactive Explorer */}
      <section className="bg-[#F7F5EE] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {/* Controls Bar */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#292C29]/14 pb-6 lg:flex-row lg:items-center">
            <div className="relative w-full max-w-sm">
              <label htmlFor="capability-search" className="sr-only">
                Search operational areas
              </label>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#555954]"
              />
              <input
                id="capability-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by topic (quoting, ERP, inventory)..."
                className="w-full border border-[#292C29]/20 bg-[#F0EDE4] py-2.5 pr-4 pl-10 text-sm text-[#292C29] placeholder:text-[#555954]/70 focus:border-[#243D35] focus:outline-none"
              />
            </div>

            <div
              role="group"
              aria-label="Filter capabilities by typical implementation horizon"
              className="flex flex-wrap items-center gap-1 border border-[#292C29]/15 bg-[#F0EDE4] p-1"
            >
              {(['All', 'Immediate', 'Medium-Term', 'Longer-Term'] as const).map(
                (horizon) => {
                  const isActive = horizonFilter === horizon;
                  return (
                    <button
                      key={horizon}
                      type="button"
                      onClick={() => setHorizonFilter(horizon)}
                      className={`px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#243D35] text-[#F0EDE4]'
                          : 'text-[#555954] hover:text-[#292C29]'
                      }`}
                    >
                      {horizon === 'All' ? 'All Areas' : `${horizon} Fit`}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {/* Empty State if search yields nothing */}
          {filteredAreas.length === 0 ? (
            <div className="my-12 border border-[#292C29]/14 bg-[#F0EDE4] p-10 text-center">
              <p className="font-editorial text-xl text-[#292C29]">
                No operational areas matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <p className="mt-2 text-sm text-[#555954]">
                Try clearing your filter or resetting to all ten manufacturing
                domains.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setHorizonFilter('All');
                }}
                className="mt-5 border border-[#243D35] px-4 py-2 text-xs font-medium text-[#243D35] hover:bg-[#243D35] hover:text-[#F0EDE4] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <Reveal delay={0.06}>
              <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left Navigation Rail */}
              <div
                role="tablist"
                aria-label="Manufacturing improvement domains"
                className="divide-y divide-[#292C29]/12 border-t border-b border-[#292C29]/12 lg:col-span-4"
              >
                {filteredAreas.map((area) => {
                  const isSelected = area.id === activeArea.id;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedId(area.id)}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-4 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B86F50] ${
                        isSelected
                          ? 'bg-[#243D35] text-[#F0EDE4]'
                          : 'bg-transparent text-[#292C29] hover:bg-[#E4DFD3]/70'
                      }`}
                    >
                      <div className="flex items-baseline gap-3">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isSelected ? 'text-[#B86F50]' : 'text-[#89917A]'
                          }`}
                        >
                          {area.index}
                        </span>
                        <span className="text-sm font-semibold">
                          {area.shortLabel}
                        </span>
                      </div>
                      <ArrowRight
                        aria-hidden="true"
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isSelected ? 'text-[#B86F50]' : 'text-[#89917A]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right Detailed Investigation Panel */}
              <div className="lg:col-span-8">
                <div className="border border-[#292C29]/14 bg-[#F0EDE4] p-7 sm:p-10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeArea.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#555954]">
                        <span className="font-mono tabular-nums text-[#B86F50]">
                          Domain {activeArea.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Typical Fit: {activeArea.horizonFit} Horizon</span>
                      </div>

                      <h2 className="mt-3 font-editorial text-3xl font-medium text-[#292C29]">
                        {activeArea.title}
                      </h2>
                      <p className="mt-3 text-base leading-relaxed text-[#555954]">
                        {activeArea.summary}
                      </p>

                      {/* 1 & 2: Underlying Challenge + Why It Matters */}
                      <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#292C29]/12 pt-7 md:grid-cols-2">
                        <div>
                          <h3 className="text-xs font-semibold tracking-wide text-[#243D35]">
                            1. Underlying Business Challenge
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#292C29]">
                            {activeArea.underlyingChallenge}
                          </p>
                        </div>
                        <div>
                          <h3 className="text-xs font-semibold tracking-wide text-[#243D35]">
                            2. Why It Matters Commercially
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#292C29]">
                            {activeArea.whyItMatters}
                          </p>
                        </div>
                      </div>

                      {/* 3 & 4: Inefficiencies & Opportunities */}
                      <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[#292C29]/12 pt-7 md:grid-cols-2">
                        <div>
                          <h3 className="text-xs font-semibold tracking-wide text-[#4F5647]">
                            3. Inefficiencies Worth Investigating
                          </h3>
                          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#555954]">
                            {activeArea.inefficienciesToInvestigate.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#89917A]"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-xs font-semibold tracking-wide text-[#243D35]">
                            4. Improvement Opportunities
                          </h3>
                          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#292C29]">
                            {activeArea.improvementOpportunities.map((item) => (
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
                      </div>

                      {/* 5: Implementation Approach */}
                      <div className="mt-7 border border-[#292C29]/14 bg-[#F7F5EE] p-6">
                        <h3 className="text-xs font-semibold tracking-wider text-[#243D35] uppercase">
                          5. How an Appropriate Solution Is Developed &amp; Implemented
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#292C29]">
                          {activeArea.implementationApproach}
                        </p>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#292C29]/12 pt-6">
                        <span className="text-xs text-[#555954]">
                          Investigated only where operational diagnosis shows
                          commercial return.
                        </span>
                        <button
                          type="button"
                          onClick={() => onNavigate('contact')}
                          className="inline-flex items-center gap-2 bg-[#243D35] px-5 py-2.5 text-xs font-medium text-[#F0EDE4] transition-colors hover:bg-[#1B2F29] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Discuss This Area</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#B86F50]" />
                        </button>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
            </Reveal>
          )}
        </div>
      </section>

      <ConversionBanner
        title="Unsure which operational bottleneck carries the highest cost?"
        description="Begin with a structured Business Assessment rather than guessing which system or department needs intervention first."
        primaryLabel="Explore Business Assessment"
        primaryRoute="assessment"
        onNavigate={onNavigate}
      />
    </div>
  );
}
