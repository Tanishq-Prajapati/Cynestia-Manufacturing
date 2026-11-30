import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { METHODOLOGY_STAGES } from '../data/siteContent';

interface FiveStageStepperProps {
  onSelectApproach?: () => void;
  showFullLink?: boolean;
}

export function FiveStageStepper({
  onSelectApproach,
  showFullLink = true,
}: FiveStageStepperProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStage = METHODOLOGY_STAGES[activeIndex];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left: Stage Rail */}
      <div
        role="tablist"
        aria-label="Five-stage consultative methodology"
        className="flex flex-col border-t border-[#292C29]/15 lg:col-span-5"
      >
        {METHODOLOGY_STAGES.map((stage, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`stage-panel-${stage.id}`}
              id={`stage-tab-${stage.id}`}
              onClick={() => setActiveIndex(idx)}
              className={`group flex items-baseline justify-between gap-4 border-b border-[#292C29]/15 px-4 py-5 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B86F50] ${
                isActive
                  ? 'bg-[#243D35] text-[#F0EDE4]'
                  : 'bg-transparent text-[#292C29] hover:bg-[#E4DFD3]/70'
              }`}
            >
              <div className="flex items-baseline gap-4">
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? 'text-[#E29F82]' : 'text-[#4F5647]'
                  }`}
                >
                  {stage.stageNumber}
                </span>
                <div>
                  <span className="block font-editorial text-xl font-medium">
                    {stage.title}
                  </span>
                  <span
                    className={`mt-1 block text-xs ${
                      isActive ? 'text-[#F0EDE4]/75' : 'text-[#555954]'
                    }`}
                  >
                    {stage.principle}
                  </span>
                </div>
              </div>
              <ArrowRight
                aria-hidden="true"
                className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                  isActive
                    ? 'translate-x-0 text-[#B86F50]'
                    : '-translate-x-1 text-[#89917A] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Right: Stage Briefing Card */}
      <div className="lg:col-span-7">
        <div className="h-full border border-[#292C29]/14 bg-[#F7F5EE] p-7 sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStage.id}
              id={`stage-panel-${currentStage.id}`}
              role="tabpanel"
              aria-labelledby={`stage-tab-${currentStage.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full flex-col justify-between gap-8"
            >
              <div>
                <div className="flex items-center gap-3 text-xs text-[#555954]">
                  <span className="font-mono font-medium tabular-nums text-[#9D5639]">
                    Stage {currentStage.stageNumber} of 05
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{currentStage.principle}</span>
                </div>

                <h3 className="mt-3 font-editorial text-2xl font-medium text-[#292C29] sm:text-3xl">
                  {currentStage.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#292C29]/85">
                  {currentStage.summary}
                </p>

                <div className="mt-8 border-t border-[#292C29]/12 pt-6">
                  <h4 className="text-xs font-semibold tracking-wide text-[#243D35]">
                    What This Stage Investigates &amp; Establishes
                  </h4>
                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {currentStage.whatWeExamine.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#555954]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B86F50]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-[#292C29]/12 pt-6 sm:flex-row sm:items-center">
                <div className="max-w-md">
                  <span className="block text-xs font-semibold tracking-wide text-[#4F5647]">
                    Stage Deliverable
                  </span>
                  <p className="mt-1 text-sm font-medium text-[#292C29]">
                    {currentStage.outcome}
                  </p>
                </div>

                {showFullLink && onSelectApproach && (
                  <button
                    type="button"
                    onClick={onSelectApproach}
                    className="inline-flex items-center gap-2 border border-[#243D35] px-4 py-2 text-xs font-medium text-[#243D35] transition-colors duration-150 hover:bg-[#243D35] hover:text-[#F0EDE4] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Explore Full Methodology</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
