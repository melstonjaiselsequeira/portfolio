import React, { useEffect, useRef, useState } from 'react';
import { HandScene } from './HandScene';
import { HeroContent } from './HeroContent';
import { usePointerTracking } from './usePointerTracking';
import type { HandScrollState, ViewportMode } from './useHandScrollAnimation';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './hero.css';

function getViewportMode(): ViewportMode {
  if (typeof window === 'undefined') return 'desktop';
  if (window.innerWidth < 768) return 'mobile';
  if (window.innerWidth < 1024) return 'tablet';
  return 'desktop';
}

/**
 * Full-screen scroll-driven 3D Hero Section.
 * Uses a tall scroll stage (triggerRef) to drive the fixed 3D hand canvas
 * from the left viewport edge to the center while keeping HTML typography
 * sticky, crisp, and completely interactive.
 */
export const HeroSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const triggerRef = useRef<HTMLElement>(null);
  const [viewportMode, setViewportMode] = useState<ViewportMode>(getViewportMode);
  const [isCanvasVisible, setIsCanvasVisible] = useState(true);

  const scrollStateRef = useRef<HandScrollState>({
    progress: 0,
    rimIntensity: 0.45,
    lightBoost: 0.5,
  });

  const pointerRef = usePointerTracking(prefersReducedMotion || viewportMode === 'mobile');

  // Update responsive viewport mode on resize & orientation change
  useEffect(() => {
    const handleResize = () => {
      setViewportMode(getViewportMode());
    };
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('orientationchange', handleResize, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  // Fade out the fixed 3D canvas cleanly once the user scrolls past the hero stage
  useEffect(() => {
    const el = triggerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsCanvasVisible(entry.isIntersecting);
      },
      { threshold: 0.02 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="home"
      ref={triggerRef}
      aria-label="Hero Introduction"
      className="hero-3d-stage"
    >
      {/* Fixed 3D Three.js Canvas behind HTML content */}
      <HandScene
        triggerRef={triggerRef}
        pointerRef={pointerRef}
        scrollStateRef={scrollStateRef}
        viewportMode={viewportMode}
        prefersReducedMotion={prefersReducedMotion}
        isVisible={isCanvasVisible}
      />

      {/* Sticky Editorial HTML Overlay above 3D Canvas */}
      <HeroContent prefersReducedMotion={prefersReducedMotion} />
    </section>
  );
};

export default HeroSection;
