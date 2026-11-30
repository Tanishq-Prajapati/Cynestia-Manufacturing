import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type PillarId = 'diagnosis' | 'strategy' | 'implementation';

interface PillarDetail {
  id: PillarId;
  index: string;
  label: string;
  headline: string;
  description: string;
  safeguard: string;
  deliverables: string[];
}

const PILLARS: PillarDetail[] = [
  {
    id: 'diagnosis',
    index: '01',
    label: 'Operational Diagnosis',
    headline: 'Establish the commercial and floor-level facts first.',
    description:
      'Before evaluating any tool or redesigning a workflow, we trace how orders, specifications, materials, and decisions actually travel through the facility.',
    safeguard:
      'Prevents investing capital in software or automation that leaves root bottlenecks untouched.',
    deliverables: [
      'Cross-departmental workflow & handoff mapping',
      'Identification of manual workarounds & cost leakage',
      'Assessment of existing ERP, MRP & system utilization',
    ],
  },
  {
    id: 'strategy',
    index: '02',
    label: 'Prioritized Strategy',
    headline: 'Rank opportunities by commercial return and operational fit.',
    description:
      'Uncovered improvements are evaluated against financial impact, implementation complexity, resource capacity, and shop-floor disruption.',
    safeguard:
      'Protects ongoing customer shipments by avoiding simultaneous, unsequenced changes.',
    deliverables: [
      'Immediate, medium-term, and longer-term horizon roadmap',
      'Process-first recommendations before technology spend',
      'Clear resource requirements & decision criteria',
    ],
  },
  {
    id: 'implementation',
    index: '03',
    label: 'Accountable Implementation',
    headline: 'Deliver working operational improvements tied to business goals.',
    description:
      'Whether the right solution requires workflow redesign, systems integration, custom internal software, or targeted automation, we execute it end-to-end.',
    safeguard:
      'Measures success by throughput, margin protection, and coordination clarity—not software deployment alone.',
    deliverables: [
      'Coordinated process rollout and team enablement',
      'System integrations, custom operational tools, or automation',
      'Post-launch impact review and ongoing refinement',
    ],
  },
];

export function DiagnosisArchitectureDiagram() {
  const [activeId, setActiveId] = useState<PillarId>('diagnosis');
  const activePillar = PILLARS.find((p) => p.id === activeId) ?? PILLARS[0];

  return (
    <div className="border border-[#292C29]/14 bg-[#F7F5EE]">
      {/* Architectural Interactive Header Strip */}
      <div className="grid grid-cols-1 border-b border-[#292C29]/12 md:grid-cols-3">
        {PILLARS.map((pillar, idx) => {
          const isSelected = pillar.id === activeId;
          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => setActiveId(pillar.id)}
              className={`group relative flex flex-col items-start gap-2 p-6 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#B86F50] ${
                idx < PILLARS.length - 1
                  ? 'border-b border-[#292C29]/12 md:border-r md:border-b-0'
                  : ''
              } ${
                isSelected
                  ? 'bg-[#243D35] text-[#F0EDE4]'
                  : 'bg-[#F7F5EE] text-[#292C29] hover:bg-[#E4DFD3]/70'
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isSelected ? 'text-[#E29F82]' : 'text-[#4F5647]'
                  }`}
                >
                  {pillar.index}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-6 transition-colors ${
                    isSelected ? 'bg-[#B86F50]' : 'bg-[#292C29]/15'
                  }`}
                />
              </div>
              <span className="font-editorial text-xl font-medium">
                {pillar.label}
              </span>
              <span
                className={`text-xs leading-relaxed ${
                  isSelected ? 'text-[#F0EDE4]/80' : 'text-[#555954]'
                }`}
              >
                {pillar.headline}
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive Architectural Flow Diagram + Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Clean Vector Flow Architecture */}
        <div className="flex flex-col justify-between border-b border-[#292C29]/12 bg-[#F0EDE4]/60 p-6 lg:col-span-5 lg:border-r lg:border-b-0 lg:p-8">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#4F5647]">
              Structural Sequence
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#292C29]">
              Recommendations flow strictly from verified operational evidence—never
              from pre-packaged technology preferences.
            </p>
          </div>

          <svg
            viewBox="0 0 360 170"
            role="img"
            aria-label="Diagram illustrating the progression from Operational Diagnosis to Prioritized Strategy to Accountable Implementation"
            className="my-6 w-full"
          >
            {/* Baseline connector line */}
            <line
              x1="44"
              y1="56"
              x2="316"
              y2="56"
              stroke="#89917A"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            {/* Active progression line */}
            <line
              x1="44"
              y1="56"
              x2={
                activeId === 'diagnosis'
                  ? 44
                  : activeId === 'strategy'
                    ? 180
                    : 316
              }
              y2="56"
              stroke="#B86F50"
              strokeWidth="2.5"
            />

            {/* Node 1: Diagnosis */}
            <g
              className="cursor-pointer"
              onClick={() => setActiveId('diagnosis')}
            >
              <rect
                x="14"
                y="26"
                width="60"
                height="60"
                fill={activeId === 'diagnosis' ? '#243D35' : '#F7F5EE'}
                stroke={activeId === 'diagnosis' ? '#B86F50' : '#292C29'}
                strokeOpacity={activeId === 'diagnosis' ? 1 : 0.25}
                strokeWidth="1.5"
              />
              <text
                x="44"
                y="60"
                textAnchor="middle"
                fill={activeId === 'diagnosis' ? '#F0EDE4' : '#292C29'}
                fontSize="13"
                fontFamily="IBM Plex Mono, monospace"
              >
                01
              </text>
              <text
                x="44"
                y="108"
                textAnchor="middle"
                fill="#292C29"
                fontSize="11"
                fontWeight="600"
              >
                Diagnosis
              </text>
            </g>

            {/* Node 2: Strategy */}
            <g
              className="cursor-pointer"
              onClick={() => setActiveId('strategy')}
            >
              <rect
                x="150"
                y="26"
                width="60"
                height="60"
                fill={activeId === 'strategy' ? '#243D35' : '#F7F5EE'}
                stroke={activeId === 'strategy' ? '#B86F50' : '#292C29'}
                strokeOpacity={activeId === 'strategy' ? 1 : 0.25}
                strokeWidth="1.5"
              />
              <text
                x="180"
                y="60"
                textAnchor="middle"
                fill={activeId === 'strategy' ? '#F0EDE4' : '#292C29'}
                fontSize="13"
                fontFamily="IBM Plex Mono, monospace"
              >
                02
              </text>
              <text
                x="180"
                y="108"
                textAnchor="middle"
                fill="#292C29"
                fontSize="11"
                fontWeight="600"
              >
                Strategy
              </text>
            </g>

            {/* Node 3: Implementation */}
            <g
              className="cursor-pointer"
              onClick={() => setActiveId('implementation')}
            >
              <rect
                x="286"
                y="26"
                width="60"
                height="60"
                fill={activeId === 'implementation' ? '#243D35' : '#F7F5EE'}
                stroke={activeId === 'implementation' ? '#B86F50' : '#292C29'}
                strokeOpacity={activeId === 'implementation' ? 1 : 0.25}
                strokeWidth="1.5"
              />
              <text
                x="316"
                y="60"
                textAnchor="middle"
                fill={activeId === 'implementation' ? '#F0EDE4' : '#292C29'}
                fontSize="13"
                fontFamily="IBM Plex Mono, monospace"
              >
                03
              </text>
              <text
                x="316"
                y="108"
                textAnchor="middle"
                fill="#292C29"
                fontSize="11"
                fontWeight="600"
              >
                Execution
              </text>
            </g>

            {/* Feedback loop arc */}
            <path
              d="M 316 122 C 316 154, 44 154, 44 122"
              fill="none"
              stroke="#89917A"
              strokeWidth="1.25"
              strokeDasharray="3 3"
            />
            <text
              x="180"
              y="156"
              textAnchor="middle"
              fill="#555954"
              fontSize="10"
            >
              Continuous Performance Feedback &amp; Refinement
            </text>
          </svg>

          <p className="text-xs text-[#555954]">
            Select any stage above to inspect its commercial safeguard and core
            outputs.
          </p>
        </div>

        {/* Right: Active Stage Breakdown */}
        <div className="p-6 lg:col-span-7 lg:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePillar.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center gap-3 text-xs font-medium text-[#555954]">
                  <span className="font-mono tabular-nums text-[#9D5639]">
                    Stage Pillar {activePillar.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activePillar.label}</span>
                </div>
                <h3 className="mt-3 font-editorial text-2xl font-medium text-[#292C29] lg:text-3xl text-balance">
                  {activePillar.headline}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#555954]">
                  {activePillar.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-[#292C29]/12 pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-[#243D35]">
                    Key Outputs
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#292C29]">
                    {activePillar.deliverables.map((item) => (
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
                  <h4 className="text-xs font-semibold tracking-wide text-[#243D35]">
                    Commercial Safeguard
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#555954]">
                    {activePillar.safeguard}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
