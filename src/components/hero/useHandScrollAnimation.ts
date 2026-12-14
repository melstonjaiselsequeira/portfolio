import { useLayoutEffect } from 'react';
import type { MutableRefObject, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export interface HandScrollState {
  progress: number;
  rimIntensity: number;
  lightBoost: number;
}

interface UseHandScrollAnimationParams {
  triggerRef: RefObject<HTMLElement>;
  rootGroupRef: RefObject<THREE.Group>;
  scrollStateRef: MutableRefObject<HandScrollState>;
  viewportMode: ViewportMode;
  prefersReducedMotion: boolean;
  isModelReady: boolean;
}

interface BreakpointPose {
  startX: number;
  mid1X: number;
  mid2X: number;
  endX: number;
  startY: number;
  endY: number;
  startZ: number;
  mid2Z: number;
  endZ: number;
}

const POSES: Record<ViewportMode, BreakpointPose> = {
  desktop: {
    startX: -5.4,
    mid1X: -2.4,
    mid2X: -0.25,
    endX: 0.72,
    startY: -0.35,
    endY: -0.05,
    startZ: -1.35,
    mid2Z: 0.42,
    endZ: 0.15,
  },
  tablet: {
    startX: -4.2,
    mid1X: -1.85,
    mid2X: -0.1,
    endX: 0.45,
    startY: -0.3,
    endY: -0.1,
    startZ: -1.25,
    mid2Z: 0.25,
    endZ: 0.05,
  },
  mobile: {
    startX: -3.2,
    mid1X: -1.35,
    mid2X: 0.0,
    endX: 0.12,
    startY: -0.55,
    endY: -0.58,
    startZ: -1.4,
    mid2Z: -0.1,
    endZ: -0.22,
  },
};

/**
 * Binds GSAP ScrollTrigger (scrub: 1.5) exclusively to the Root Group of the 3D hand
 * and shared shader/lighting intensity ref, preventing conflicts with pointer tracking
 * or idle floating motion.
 */
export function useHandScrollAnimation({
  triggerRef,
  rootGroupRef,
  scrollStateRef,
  viewportMode,
  prefersReducedMotion,
  isModelReady,
}: UseHandScrollAnimationParams): void {
  useLayoutEffect(() => {
    const triggerEl = triggerRef.current;
    const rootGroup = rootGroupRef.current;
    if (!triggerEl || !rootGroup || !isModelReady) return;

    const pose = POSES[viewportMode];

    // Simplified static presentation for reduced-motion preference
    if (prefersReducedMotion) {
      rootGroup.position.set(pose.endX, pose.endY, pose.endZ);
      rootGroup.rotation.set(0.02, 0.22, 0.04);
      scrollStateRef.current.progress = 1;
      scrollStateRef.current.rimIntensity = 1.25;
      scrollStateRef.current.lightBoost = 1.0;
      return;
    }

    const ctx = gsap.context(() => {
      // Initial state: outside left edge, turned slightly away, low intensity
      gsap.set(rootGroup.position, {
        x: pose.startX,
        y: pose.startY,
        z: pose.startZ,
      });
      gsap.set(rootGroup.rotation, {
        x: 0.22,
        y: -0.95,
        z: -0.36,
      });
      scrollStateRef.current.progress = 0;
      scrollStateRef.current.rimIntensity = 0.42;
      scrollStateRef.current.lightBoost = 0.45;

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollStateRef.current.progress = self.progress;
          },
        },
      });

      // Stage 1: 0% -> 30% (Emerges from left edge, begins rotating toward viewer)
      tl.fromTo(
        rootGroup.position,
        { x: pose.startX, y: pose.startY, z: pose.startZ },
        { x: pose.mid1X, y: pose.startY * 0.65, z: -0.45, duration: 0.3 },
        0
      )
        .fromTo(
          rootGroup.rotation,
          { x: 0.22, y: -0.95, z: -0.36 },
          { x: 0.1, y: -0.42, z: -0.18, duration: 0.3 },
          0
        )
        .fromTo(
          scrollStateRef.current,
          { rimIntensity: 0.42, lightBoost: 0.45 },
          { rimIntensity: 0.96, lightBoost: 0.85, duration: 0.3 },
          0
        );

      // Stage 2: 30% -> 70% (Approaches center, opens palm/fingers & reaches toward viewer)
      tl.to(
        rootGroup.position,
        { x: pose.mid2X, y: pose.endY + 0.08, z: pose.mid2Z, duration: 0.4 },
        0.3
      )
        .to(
          rootGroup.rotation,
          { x: -0.05, y: 0.1, z: -0.04, duration: 0.4 },
          0.3
        )
        .to(
          scrollStateRef.current,
          { rimIntensity: 1.48, lightBoost: 1.25, duration: 0.4 },
          0.3
        );

      // Stage 3: 70% -> 100% (Settles into balanced final hero pose)
      tl.to(
        rootGroup.position,
        { x: pose.endX, y: pose.endY, z: pose.endZ, duration: 0.3 },
        0.7
      )
        .to(
          rootGroup.rotation,
          { x: 0.02, y: 0.22, z: 0.04, duration: 0.3 },
          0.7
        )
        .to(
          scrollStateRef.current,
          { rimIntensity: 1.28, lightBoost: 1.08, duration: 0.3 },
          0.7
        );
    }, triggerEl);

    return () => {
      ctx.revert();
    };
  }, [triggerRef, rootGroupRef, scrollStateRef, viewportMode, prefersReducedMotion, isModelReady]);
}
