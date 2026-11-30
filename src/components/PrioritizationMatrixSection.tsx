import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PRIORITIZATION_CRITERIA } from '../data/siteContent';

type HorizonKey = 'immediate' | 'medium' | 'long';

interface HorizonSpec {
  key: HorizonKey;
  index: string;
  label: string;
  timing: string;
  objective: string;
  characteristics: string[];
  examples: string[];
  disruptionLevel: string;
}

const HORIZONS: HorizonSpec[] = [
  {
    key: 'immediate',
    index: 'Horizon 01',
    label: 'Immediate Operational Relief',
    timing: 'Near-Term Stabilization',
    objective:
      'Remove acute workflow friction, duplicate data re-entry, and coordination bottlenecks without interrupting daily production.',
    characteristics: [
      'Low operational disruption to active floor teams',
      'Solves visible handoff gaps and manual administrative drag',
      'Frees key planner and supervisor bandwidth for deeper work',
    ],
    examples: [
      'Stage-gate order release checklists between estimating, engineering, and floor scheduling',
      'Automated RFQ specification parsing and validation under buyer review',
      'Standardized exception escalation between purchasing and production control',
    ],
    disruptionLevel: 'Low Disruption',
  },
  {
    key: 'medium',
    index: 'Horizon 02',
    label: 'Medium-Term Structural Initiatives',
    timing: 'Operational Alignment',
    objective:
      'Strengthen core planning cadences, vendor reliability, inventory synchronization, and quality traceability across departments.',
    characteristics: [
      'Moderate coordination across two or more plant functions',
      'Aligns ERP/MRP settings and floor workflows with real capacity',
      'Establishes dependable cross-shift operational consistency',
    ],
    examples: [
      'Finite-capacity scheduling discipline tailored to bottleneck work centers',
      'Synchronized receiving, kitting, and WIP material movement tracking',
      'Closed-loop supplier lead-time drift and non-conformance workflows',
    ],
    disruptionLevel: 'Managed Transition',
  },
  {
    key: 'long',
    index: 'Horizon 03',
    label: 'Longer-Term Transformation',
    timing: 'Scalable Infrastructure',
    objective:
      'Modernize disconnected software architectures, build custom internal operational systems, and unify plant-wide data visibility.',
    characteristics: [
      'Positioned after foundational workflows are stabilized',
      'Eliminates structural system silos across ERP, quoting, and finance',
      'Supports sustained multi-line or multi-facility growth',
    ],
    examples: [
      'Bidirectional integration connecting commercial quoting, ERP, and shop-floor execution',
      'Custom internal operational platforms where off-the-shelf software forces workarounds',
      'Unified job-costing and operational decision reporting infrastructure',
    ],
    disruptionLevel: 'Phased Rollout',
  },
];

export function PrioritizationMatrixSection() {
  const [selectedHorizon, setSelectedHorizon] = useState<HorizonKey>('immediate');
  const active =
    HORIZONS.find((h) => h.key === selectedHorizon) ?? HORIZONS[0];

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* Left Column: Evaluation Criteria */}
      <div className="lg:col-span-5">
        <h3 className="font-editorial text-2xl font-medium text-[#292C29]">
          How Opportunities Are Evaluated
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#555954]">
          Rather than recommending that a plant change everything simultaneously,
          every finding from diagnosis is weighed across four commercial and
          operational lenses.
        </p>

        <div className="mt-6 divide-y divide-[#292C29]/12 border-t border-b border-[#292C29]/12">
          {PRIORITIZATION_CRITERIA.map((criterion, idx) => (
            <div key={criterion.label} className="py-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs tabular-nums text-[#9D5639]">
                  0{idx + 1}
                </span>
                <h4 className="text-sm font-semibold text-[#292C29]">
                  {criterion.label}
                </h4>
              </div>
              <p className="mt-1.5 pl-7 text-xs leading-relaxed text-[#555954]">
                {criterion.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Interactive Three-Horizon Sequencer */}
      <div className="lg:col-span-7">
        <div className="border border-[#292C29]/14 bg-[#F7F5EE]">
          <div
            role="tablist"
            aria-label="Implementation prioritization horizons"
            className="grid grid-cols-3 border-b border-[#292C29]/12"
          >
            {HORIZONS.map((horizon, idx) => {
              const isSelected = horizon.key === selectedHorizon;
              return (
                <button
                  key={horizon.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedHorizon(horizon.key)}
                  className={`flex flex-col items-start gap-1 px-4 py-4 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B86F50] sm:px-6 ${
                    idx < HORIZONS.length - 1 ? 'border-r border-[#292C29]/12' : ''
                  } ${
                    isSelected
                      ? 'bg-[#243D35] text-[#F0EDE4]'
                      : 'bg-[#F0EDE4]/60 text-[#292C29] hover:bg-[#E4DFD3]'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isSelected ? 'text-[#E29F82]' : 'text-[#4F5647]'
                    }`}
                  >
                    {horizon.index}
                  </span>
                  <span className="text-xs font-semibold sm:text-sm">
                    {horizon.timing}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.key}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#555954]">
                  <span className="font-mono tabular-nums text-[#9D5639]">
                    {active.index}
                  </span>
                  <span>Profile: {active.disruptionLevel}</span>
                </div>

                <h4 className="mt-2 font-editorial text-2xl font-medium text-[#292C29]">
                  {active.label}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#555954]">
                  {active.objective}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#292C29]/12 pt-6 sm:grid-cols-2">
                  <div>
                    <h5 className="text-xs font-semibold tracking-wide text-[#243D35]">
                      Selection Criteria
                    </h5>
                    <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#292C29]">
                      {active.characteristics.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#89917A]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className="text-xs font-semibold tracking-wide text-[#243D35]">
                      Representative Initiatives
                    </h5>
                    <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#555954]">
                      {active.examples.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#B86F50]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
