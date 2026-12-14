import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Refined desktop custom cursor: crisp center point + trailing magnetic ring.
 * Automatically disabled on touch devices and when prefers-reduced-motion is active.
 */
export const CustomCursor: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);

    const pos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    let isHoveringInteractive = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      isHoveringInteractive = Boolean(
        target.closest('a, button, input, textarea, [data-cursor="interactive"]')
      );
    };

    const tick = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.16;
      ringPos.y += (pos.y - ringPos.y) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x - 3}px, ${pos.y - 3}px, 0)`;
      }
      if (ringRef.current) {
        const scale = isHoveringInteractive ? 1.65 : 1;
        ringRef.current.style.transform = `translate3d(${ringPos.x - 18}px, ${
          ringPos.y - 18
        }px, 0) scale(${scale})`;
        ringRef.current.style.borderColor = isHoveringInteractive
          ? 'rgba(59, 130, 246, 0.75)'
          : 'rgba(244, 243, 239, 0.28)';
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-1.5 w-1.5 rounded-full bg-ivory mix-blend-difference lg:block"
        style={{ willChange: 'transform' }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden h-9 w-9 rounded-full border border-ivory/30 transition-[border-color] duration-200 lg:block"
        style={{ willChange: 'transform' }}
      />
    </>
  );
};
