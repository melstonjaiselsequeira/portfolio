import React, { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { cn } from '../utils/cn';

gsap.registerPlugin(ScrollTrigger);

interface ActionSpiralMotifProps {
  className?: string;
  size?: number;
  accent?: 'cobalt' | 'violet' | 'ember';
}

/**
 * Lightweight subtle Action Spiral motif that echoes the hero signature
 * across inner sections without obstructing content.
 */
export const ActionSpiralMotif: React.FC<ActionSpiralMotifProps> = ({
  className,
  size = 240,
  accent = 'cobalt',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);

  const strokeColor =
    accent === 'violet' ? '#8B5CF6' : accent === 'ember' ? '#F97316' : '#3B82F6';

  const spiralPath = useMemo(() => {
    const cx = 120;
    const cy = 120;
    const pts: string[] = [];
    const steps = 140;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * Math.PI * 2 * 2.6;
      const r = 8 + t * 102;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !svgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(svgRef.current, {
        rotation: 90,
        ease: 'none',
        scrollTrigger: {
          trigger: svgRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    }, svgRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none select-none opacity-25', className)}
    >
      <path
        d={spiralPath}
        stroke={strokeColor}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeDasharray="4 6"
      />
      <circle cx="120" cy="120" r="3" fill={strokeColor} />
    </svg>
  );
};
