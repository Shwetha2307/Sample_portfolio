import { motion } from 'framer-motion';

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#09090B]"
    >
      {/* Subtle architectural coordinate grid masked softly toward edges */}
      <div
        className="absolute inset-0 bg-architectural-grid opacity-80"
        style={{
          maskImage:
            'radial-gradient(ellipse 80% 60% at 50% 15%, rgba(0,0,0,0.9) 10%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 60% at 50% 15%, rgba(0,0,0,0.9) 10%, transparent 80%)',
        }}
      />

      {/* Top atmospheric soft-violet radial wash */}
      <motion.div
        animate={{
          x: ['-4%', '4%', '-4%'],
          y: ['-2%', '3%', '-2%'],
          scale: [1, 1.06, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-48 left-1/2 h-[34rem] w-[54rem] -translate-x-1/2 rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(167, 139, 250, 0.14) 0%, rgba(167, 139, 250, 0.04) 45%, transparent 72%)',
        }}
      />

      {/* Secondary lower-right subtle violet drift */}
      <motion.div
        animate={{
          x: ['3%', '-4%', '3%'],
          y: ['4%', '-3%', '4%'],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -right-40 top-[42%] h-[28rem] w-[32rem] rounded-full blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(167, 139, 250, 0.085) 0%, transparent 70%)',
        }}
      />

      {/* Subtle violet light-line at top viewport edge */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A78BFA]/35 to-transparent" />
    </div>
  );
}
