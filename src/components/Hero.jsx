import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';
import { EASE_OUT_EXPO } from '../utils/motion';
import { Button } from './ui/Button';

export function Hero() {
  const { hero } = PORTFOLIO;

  return (
    <section
      id="top"
      className="relative flex min-h-[94vh] flex-col justify-between px-6 pb-12 pt-32 lg:px-8 lg:pt-40"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Eyebrow signal badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/[0.09] bg-[#111114]/80 px-4 py-1.5 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#A78BFA]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
            {hero.eyebrow}
          </span>
        </motion.div>

        {/* Monumental Editorial Typography */}
        <div className="max-w-5xl">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="font-display text-[2.65rem] font-semibold leading-[1.03] tracking-[-0.038em] text-[#FAFAFA] sm:text-6xl md:text-7xl lg:text-[5.25rem]"
          >
            {hero.headlineLine1}{' '}
            <span className="font-serif italic font-normal bg-gradient-to-r from-[#C4B5FD] via-[#A78BFA] to-[#E9D5FF] bg-clip-text text-transparent">
              {hero.headlineAccent}
            </span>{' '}
            <span className="block text-[#FAFAFA]/90">
              {hero.headlineLine2}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: EASE_OUT_EXPO }}
            className="mt-8 max-w-2xl text-base leading-[1.7] text-[#A1A1AA] sm:text-lg"
          >
            {hero.description}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: EASE_OUT_EXPO }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button href="#work" variant="primary" className="px-6 py-3">
              <span>Explore Selected Work</span>
              <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button href="#contact" variant="secondary" className="px-6 py-3">
              <span>Start a Conversation</span>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Architectural Focus Strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.38, ease: EASE_OUT_EXPO }}
        className="mx-auto mt-20 w-full max-w-6xl border-t border-white/[0.08] pt-7"
      >
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:grid-cols-12 lg:items-end">
          {hero.focusPillars.map((pillar, idx) => (
            <div
              key={pillar.label}
              className={`lg:col-span-3 ${
                idx > 0 ? 'sm:border-l sm:border-white/[0.07] sm:pl-6' : ''
              }`}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A]">
                {pillar.label}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#FAFAFA]/90">
                {pillar.value}
              </p>
            </div>
          ))}

          <div className="hidden justify-end lg:col-span-3 lg:flex">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#71717A] transition-colors hover:text-[#A78BFA]"
            >
              <span>Scroll to Work</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
