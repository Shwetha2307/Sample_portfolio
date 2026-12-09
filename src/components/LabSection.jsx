import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FlaskConical } from 'lucide-react';
import { LAB_EXPERIMENTS } from '../data/capabilitiesData';
import { EASE_OUT_EXPO } from '../utils/motion';
import { Reveal } from './ui/Reveal';
import { SectionHeader } from './ui/SectionHeader';

export function LabSection() {
  const [expandedIndex, setExpandedIndex] = useState('01');

  return (
    <section
      id="lab"
      className="relative scroll-mt-24 border-t border-white/[0.06] px-6 py-24 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="03"
          eyebrow="Innovation Lab"
          title="Research notes &"
          accentWord="explorations"
          description="Ongoing architecture explorations, model reliability notes, and roadmap directions powering my applied AI and IoT builds."
        />

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {LAB_EXPERIMENTS.map((item, idx) => {
            const isOpen = expandedIndex === item.index;
            return (
              <Reveal key={item.index} delay={idx * 0.05}>
                <div className="group transition-colors duration-300 hover:bg-white/[0.015]">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedIndex(isOpen ? null : item.index)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full flex-col gap-3 px-2 py-6 text-left sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-4 cursor-pointer"
                  >
                    <div className="flex items-start gap-4 sm:items-center sm:gap-6">
                      <span className="font-mono text-xs text-[#A78BFA]">
                        {item.index}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-medium tracking-[-0.015em] text-[#FAFAFA] transition-colors duration-300 group-hover:text-[#C4B5FD] sm:text-lg">
                          {item.title}
                        </h3>
                        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]">
                          {item.domain}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 pl-8 sm:justify-end sm:pl-0">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#111114] px-3 py-1 font-mono text-[11px] text-[#A1A1AA]">
                        <FlaskConical className="h-3 w-3 text-[#A78BFA]" />
                        {item.metric}
                      </span>
                      <span className="font-mono text-xs text-[#71717A]">
                        {item.year}
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 text-[#71717A] transition-all duration-300 group-hover:text-[#A78BFA] ${
                          isOpen ? 'rotate-45 text-[#A78BFA]' : ''
                        }`}
                      />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pl-10 pr-4 sm:pl-14 sm:pr-12">
                          <p className="max-w-3xl border-l border-[#A78BFA]/35 pl-4 text-sm leading-relaxed text-[#A1A1AA]">
                            {item.note}
                          </p>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
