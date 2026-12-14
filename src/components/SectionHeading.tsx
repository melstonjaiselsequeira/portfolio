import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  index,
  eyebrow,
  title,
  description,
  className,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={cn('mb-14 md:mb-16', className)}
    >
      <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-silver">
        <span className="text-cobalt">{index}</span>
        <span className="h-px w-8 bg-ivory/20" />
        <span>{eyebrow}</span>
      </div>

      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="font-display text-3xl font-bold tracking-tight text-ivory sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {description && (
          <p className="max-w-xl text-sm leading-relaxed text-silver sm:text-base">
            {description}
          </p>
        )}
      </div>

      <div className="mt-8 h-px w-full bg-gradient-to-r from-ivory/15 via-ivory/8 to-transparent" />
    </motion.div>
  );
};
