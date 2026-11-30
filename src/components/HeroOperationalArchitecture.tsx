import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { PageRoute } from './SiteHeader';

interface OperationalNode {
  id: string;
  index: string;
  label: string;
  angleDeg: number;
  cx: number;
  cy: number;
  diagnosisFocus: string;
  businessOutcome: string;
  capabilityId: string;
}

const NODES: OperationalNode[] = [
  {
    id: 'estimating',
    index: '01',
    label: 'Quoting & Intake',
    angleDeg: -90,
    cx: 240,
    cy: 72,
    diagnosisFocus:
      'Audit manual RFQ extraction, specification gaps, and quoting delays.',
    businessOutcome:
      'Faster, consistent commercial estimates aligned to real plant capacity.',
    capabilityId: 'administrative-efficiency',
  },
  {
    id: 'engineering',
    index: '02',
    label: 'Engineering & BOM',
    angleDeg: -18,
    cx: 398,
    cy: 186,
    diagnosisFocus:
      'Trace revision handoffs and bill-of-material errors before release.',
    businessOutcome:
      'Clean production releases without mid-run floor rework.',
    capabilityId: 'process-workflow',
  },
  {
    id: 'procurement',
    index: '03',
    label: 'Supply & Purchasing',
    angleDeg: 54,
    cx: 338,
    cy: 368,
    diagnosisFocus:
      'Examine supplier follow-up drag, stockouts, and expedite frequency.',
    businessOutcome:
      'Synchronized material availability and lower working capital drift.',
    capabilityId: 'procurement-supply-chain',
  },
  {
    id: 'production',
    index: '04',
    label: 'Floor & Planning',
    angleDeg: 126,
    cx: 142,
    cy: 368,
    diagnosisFocus:
      'Uncover hidden changeover idle time, bottlenecks, and offline schedules.',
    businessOutcome:
      'Reliable schedules and higher output from existing equipment.',
    capabilityId: 'production-planning',
  },
  {
    id: 'quality',
    index: '05',
    label: 'Systems & Visibility',
    angleDeg: 198,
    cx: 82,
    cy: 186,
    diagnosisFocus:
      'Connect ERP, quality records, and job costing into unified operational truth.',
    businessOutcome:
      'Timely leadership visibility across throughput, scrap, and margin.',
    capabilityId: 'data-driven-operations',
  },
];

interface HeroOperationalArchitectureProps {
  onNavigate: (route: PageRoute, capabilityId?: string) => void;
}

export function HeroOperationalArchitecture({
  onNavigate,
}: HeroOperationalArchitectureProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % NODES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const activeNode = NODES[activeIndex];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative flex h-full flex-col justify-between overflow-hidden border border-[#292C29]/15 bg-[#243D35] text-[#F0EDE4]"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="architectural-grid-dark pointer-events-none absolute inset-0 opacity-70"
      />

      {/* Top Architectural Header Strip */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#F0EDE4]/14 px-5 py-3.5 text-xs">
        <div className="flex items-center gap-2.5">
          <img
            src="/assets/aistudio/Cynestia-Logo_56943e7c.png"
            alt=""
            aria-hidden="true"
            className="h-5 w-5 bg-[#F0EDE4] p-0.5 object-contain"
          />
          <span className="font-medium tracking-wide text-[#F0EDE4]">
            Plant Operational Architecture
          </span>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-[#E29F82]">
          Audit-First Loop
        </span>
      </div>

      {/* Central Continuously Animated Precision Diagram */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-4 sm:py-6">
        <svg
          viewBox="0 0 480 430"
          role="img"
          aria-label="Interactive animated manufacturing operational synchronization diagram"
          className="h-auto w-full max-w-[440px]"
        >
          <defs>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#B86F50" stopOpacity="0.22" />
              <stop offset="65%" stopColor="#243D35" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#243D35" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle ambient radial depth */}
          <circle cx="240" cy="230" r="195" fill="url(#coreGlow)" />

          {/* Outer slow-rotating precision drafting ring */}
          <motion.g
            style={{ originX: '240px', originY: '230px' }}
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{
              duration: 56,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <circle
              cx="240"
              cy="230"
              r="176"
              fill="none"
              stroke="#F0EDE4"
              strokeOpacity="0.14"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
            <circle cx="240" cy="54" r="2.5" fill="#B86F50" />
            <circle cx="416" cy="230" r="2.5" fill="#89917A" />
            <circle cx="240" cy="406" r="2.5" fill="#B86F50" />
            <circle cx="64" cy="230" r="2.5" fill="#89917A" />
          </motion.g>

          {/* Counter-rotating inner precision calibration ring */}
          <motion.g
            style={{ originX: '240px', originY: '230px' }}
            animate={prefersReducedMotion ? undefined : { rotate: -360 }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <circle
              cx="240"
              cy="230"
              r="116"
              fill="none"
              stroke="#B86F50"
              strokeOpacity="0.32"
              strokeWidth="1"
              strokeDasharray="18 10 3 10"
            />
          </motion.g>

          {/* Pentagon synchronization conduit connecting all 5 operational departments */}
          <polygon
            points="240,72 398,186 338,368 142,368 82,186"
            fill="none"
            stroke="#F0EDE4"
            strokeOpacity="0.16"
            strokeWidth="1.25"
          />

          {/* Continuous animated flow pulse traveling along the operational loop */}
          {!prefersReducedMotion && (
            <motion.polygon
              points="240,72 398,186 338,368 142,368 82,186"
              fill="none"
              stroke="#B86F50"
              strokeWidth="2"
              strokeDasharray="65 820"
              animate={{ strokeDashoffset: [0, -885] }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          )}

          {/* Radial spoke connecting center core to the currently active node */}
          <motion.line
            x1="240"
            y1="230"
            x2={activeNode.cx}
            y2={activeNode.cy}
            stroke="#E29F82"
            strokeWidth="1.75"
            strokeDasharray="4 4"
            initial={false}
            animate={{
              x2: activeNode.cx,
              y2: activeNode.cy,
            }}
            transition={{ type: 'spring', stiffness: 160, damping: 24 }}
          />

          {/* Center Core: Cynestia Progressive Crescent Geometry */}
          <g transform="translate(240, 230)">
            <motion.circle
              r="58"
              fill="#1B2F29"
              stroke="#F0EDE4"
              strokeOpacity="0.22"
              strokeWidth="1.25"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: [1, 1.035, 1] }
              }
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            {/* Three crescent arcs echoing Cynestia's brand mark */}
            <motion.g
              transform="translate(-26, -24) scale(0.5)"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { opacity: [0.85, 1, 0.85] }
              }
              transition={{
                duration: 3.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <path
                d="M 46 6 A 42 42 0 0 0 46 90 Z"
                fill="#F0EDE4"
              />
              <path
                d="M 78 6 A 42 42 0 0 0 78 90 Z"
                fill="#E29F82"
              />
              <path
                d="M 102 6 A 42 42 0 0 0 102 90 Z"
                fill="#89917A"
              />
            </motion.g>
          </g>

          {/* 5 Interactive Departmental Nodes */}
          {NODES.map((node, idx) => {
            const isSelected = idx === activeIndex;
            const labelOffsetY = node.cy > 260 ? 34 : -26;

            return (
              <g
                key={node.id}
                className="cursor-pointer"
                onClick={() => setActiveIndex(idx)}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${node.label}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
              >
                {isSelected && !prefersReducedMotion && (
                  <motion.circle
                    cx={node.cx}
                    cy={node.cy}
                    r="24"
                    fill="none"
                    stroke="#B86F50"
                    strokeWidth="1.5"
                    initial={{ scale: 0.8, opacity: 0.9 }}
                    animate={{ scale: 1.45, opacity: 0 }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }}
                  />
                )}
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r={isSelected ? 19 : 16}
                  fill={isSelected ? '#B86F50' : '#1B2F29'}
                  stroke={isSelected ? '#F7F5EE' : '#F0EDE4'}
                  strokeOpacity={isSelected ? 1 : 0.35}
                  strokeWidth="1.5"
                />
                <text
                  x={node.cx}
                  y={node.cy + 4}
                  textAnchor="middle"
                  fill="#F7F5EE"
                  fontSize="11"
                  fontFamily="IBM Plex Mono, monospace"
                  fontWeight="500"
                >
                  {node.index}
                </text>
                <text
                  x={node.cx}
                  y={node.cy + labelOffsetY}
                  textAnchor="middle"
                  fill={isSelected ? '#F7F5EE' : '#C5CCC0'}
                  fontSize="11"
                  fontWeight={isSelected ? '600' : '500'}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Live Interactive Focus Readout */}
      <div className="relative z-10 border-t border-[#F0EDE4]/14 bg-[#1B2F29] px-5 py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-[11px] text-[#C5CCC0]">
                <span className="font-mono tabular-nums text-[#E29F82]">
                  Function {activeNode.index}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#F0EDE4]">
                  {activeNode.label}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F0EDE4]/85">
                {activeNode.diagnosisFocus}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#E29F82]">
                Outcome: {activeNode.businessOutcome}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('capabilities', activeNode.capabilityId)}
              className="inline-flex items-center gap-1.5 border border-[#F0EDE4]/25 px-3 py-1.5 text-[11px] font-medium text-[#F0EDE4] transition-colors hover:border-[#B86F50] hover:bg-[#B86F50] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Inspect Area</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
