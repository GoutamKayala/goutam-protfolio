import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface Reveal3DProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  rotateX?: number;
}

export function Reveal3D({
  children,
  className = '',
  delay = 0,
  rotateX = 5,
}: Reveal3DProps) {
  const clampedDelay = Math.min(delay, 0.06);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, rotateX }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.26, delay: clampedDelay, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformPerspective: 1100 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
