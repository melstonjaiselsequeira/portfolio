import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/cn';

interface BorderTrailProps {
  className?: string;
  size?: number;
  duration?: number;
}

/**
 * Motion Primitives-inspired luminous border trail traveling smoothly
 * around the perimeter of a featured card.
 */
export const BorderTrail: React.FC<BorderTrailProps> = ({
  className,
  size = 96,
  duration = 8,
}) => {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]"
    >
      <motion.div
        className={cn(
          'absolute aspect-square bg-gradient-to-r from-transparent via-cobalt to-ember opacity-80',
          className
        )}
        style={{
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
        }}
        animate={{ offsetDistance: ['0%', '100%'] }}
        transition={{
          repeat: Infinity,
          duration,
          ease: 'linear',
        }}
      />
    </div>
  );
};
