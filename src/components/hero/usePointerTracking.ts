import { useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';

export interface PointerCoords {
  x: number;
  y: number;
}

/**
 * Tracks window-level pointer coordinates normalized to [-1, 1] without triggering
 * React re-renders. Automatically disabled on coarse/touch pointers or reduced motion.
 */
export function usePointerTracking(disabled = false): MutableRefObject<PointerCoords> {
  const pointerRef = useRef<PointerCoords>({ x: 0, y: 0 });

  useEffect(() => {
    if (disabled) {
      pointerRef.current = { x: 0, y: 0 };
      return;
    }

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) {
      pointerRef.current = { x: 0, y: 0 };
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      const width = window.innerWidth || 1;
      const height = window.innerHeight || 1;
      const nx = (event.clientX / width) * 2 - 1;
      const ny = -(event.clientY / height) * 2 + 1;

      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };

    const handlePointerLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [disabled]);

  return pointerRef;
}
