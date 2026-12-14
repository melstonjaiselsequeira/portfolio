import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/cn';

interface BlurTextProps {
  text: string;
  className?: string;
  highlightWords?: string[];
  highlightClassName?: string;
  delay?: number;
}

/**
 * React Bits-inspired staggered word-by-word blur-to-crisp reveal.
 * Uses Framer Motion and gracefully degrades under prefers-reduced-motion.
 */
export const BlurText: React.FC<BlurTextProps> = ({
  text,
  className,
  highlightWords = [],
  highlightClassName = 'text-cobalt',
  delay = 0.08,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');
  const highlightSet = new Set(highlightWords.map((w) => w.toLowerCase()));

  if (prefersReducedMotion) {
    return (
      <span className={className}>
        {words.map((word, idx) => {
          const clean = word.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
          const isHighlighted = highlightSet.has(clean);
          return (
            <React.Fragment key={`${word}-${idx}`}>
              <span className={isHighlighted ? highlightClassName : undefined}>{word}</span>
              {idx < words.length - 1 ? ' ' : ''}
            </React.Fragment>
          );
        })}
      </span>
    );
  }

  return (
    <span className={cn('inline', className)}>
      {words.map((word, idx) => {
        const clean = word.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
        const isHighlighted = highlightSet.has(clean);
        return (
          <React.Fragment key={`${word}-${idx}`}>
            <motion.span
              initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 0.65,
                delay: delay + idx * 0.055,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn('inline-block will-change-transform', isHighlighted && highlightClassName)}
            >
              {word}
            </motion.span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </span>
  );
};
