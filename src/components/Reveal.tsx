import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
  amount?: number | 'some' | 'all';
}

const EDITORIAL_SPRING = {
  type: 'spring' as const,
  stiffness: 115,
  damping: 26,
  mass: 0.9,
};

export function Reveal({
  children,
  delay = 0,
  yOffset = 18,
  className = '',
  amount = 0.12,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        ...EDITORIAL_SPRING,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
