import React, { Suspense, useEffect, useState } from 'react';
import type { MutableRefObject, RefObject } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { HandModel } from './HandModel';
import { HandLighting } from './HandLighting';
import { HeroParticles } from './HeroParticles';
import type { PointerCoords } from './usePointerTracking';
import type { HandScrollState, ViewportMode } from './useHandScrollAnimation';

interface HandSceneProps {
  triggerRef: RefObject<HTMLElement>;
  pointerRef: MutableRefObject<PointerCoords>;
  scrollStateRef: MutableRefObject<HandScrollState>;
  viewportMode: ViewportMode;
  prefersReducedMotion: boolean;
  isVisible: boolean;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class ModelErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Unable to load /hand.glb 3D asset.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('[HandScene] 3D model loading error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="status"
          className="pointer-events-auto fixed bottom-6 right-6 z-40 max-w-sm rounded-xl border border-emerald-400/30 bg-[#07110d]/90 px-4 py-3 font-mono text-xs text-ivory/90 backdrop-blur-md"
        >
          <p className="font-semibold text-[#00FF88]">3D Asset Notice (/hand.glb)</p>
          <p className="mt-1 text-silver">{this.state.message}</p>
        </div>
      );
    }
    return this.props.children;
  }
}

/** Dynamically updates PerspectiveCamera position & FOV on breakpoint changes */
const ResponsiveCameraRig: React.FC<{ viewportMode: ViewportMode }> = ({ viewportMode }) => {
  const { camera } = useThree();

  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    if (viewportMode === 'mobile') {
      cam.position.set(0, 0, 6.2);
      cam.fov = 44;
    } else if (viewportMode === 'tablet') {
      cam.position.set(0, 0, 5.4);
      cam.fov = 40;
    } else {
      cam.position.set(0, 0, 4.9);
      cam.fov = 38;
    }
    cam.updateProjectionMatrix();
  }, [camera, viewportMode]);

  return null;
};

/**
 * Fixed full-screen 3D Canvas rendered behind the HTML hero content.
 * Uses pointer-events: none so it never blocks navigation, text selection, or buttons.
 */
export const HandScene: React.FC<HandSceneProps> = ({
  triggerRef,
  pointerRef,
  scrollStateRef,
  viewportMode,
  prefersReducedMotion,
  isVisible,
}) => {
  const [webGLAvailable, setWebGLAvailable] = useState(true);

  useEffect(() => {
    try {
      const testCanvas = document.createElement('canvas');
      const gl =
        testCanvas.getContext('webgl2') ||
        testCanvas.getContext('webgl') ||
        testCanvas.getContext('experimental-webgl');
      if (!gl) setWebGLAvailable(false);
    } catch {
      setWebGLAvailable(false);
    }
  }, []);

  if (!webGLAvailable) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="hero-3d-canvas-shell"
      style={{ opacity: isVisible ? 1 : 0 }}
    >
      <div className="hero-3d-aura" />

      <ModelErrorBoundary>
        <Canvas
          shadows
          dpr={viewportMode === 'mobile' ? [1, 1.5] : [1, 2]}
          camera={{ position: [0, 0, 4.9], fov: 38, near: 0.1, far: 50 }}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
          style={{
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            background: 'transparent',
          }}
        >
          <ResponsiveCameraRig viewportMode={viewportMode} />
          <HandLighting scrollStateRef={scrollStateRef} />
          <HeroParticles
            viewportMode={viewportMode}
            prefersReducedMotion={prefersReducedMotion}
          />
          <Suspense fallback={null}>
            <HandModel
              triggerRef={triggerRef}
              pointerRef={pointerRef}
              scrollStateRef={scrollStateRef}
              viewportMode={viewportMode}
              prefersReducedMotion={prefersReducedMotion}
            />
          </Suspense>
        </Canvas>
      </ModelErrorBoundary>
    </div>
  );
};
