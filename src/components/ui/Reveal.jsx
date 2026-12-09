import { motion } from 'framer-motion';
import { EASE_OUT_EXPO, VIEWPORT_CONFIG } from '../../utils/motion';

export function Reveal({
  children,
  delay = 0,
  y = 20,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: 0.65,
        delay,
        ease: EASE_OUT_EXPO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
