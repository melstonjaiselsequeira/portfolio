import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/cn';

interface ScrollProgressProps {
  className?: string;
}

/**
 * Motion Primitives-inspired spring-smoothed page scroll progress indicator.
 */
export const ScrollProgress: React.FC<ScrollProgressProps> = ({ className }) => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress }}
      className={cn(
        'pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-cobalt via-ivory/90 to-ember',
        className
      )}
    />
  );
};
