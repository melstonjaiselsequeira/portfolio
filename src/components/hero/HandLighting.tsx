import React, { useRef } from 'react';
import type { MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import type * as THREE from 'three';
import type { HandScrollState } from './useHandScrollAnimation';

interface HandLightingProps {
  scrollStateRef: MutableRefObject<HandScrollState>;
}

/**
 * Balanced dark studio lighting rig designed to sculpt realistic hand contours
 * with ethereal emerald rim lighting and controlled mint reflections.
 */
export const HandLighting: React.FC<HandLightingProps> = ({ scrollStateRef }) => {
  const rimLightRef = useRef<THREE.SpotLight>(null);
  const backPointRef = useRef<THREE.PointLight>(null);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const boost = scrollStateRef.current.lightBoost;
    const lerp = Math.min(1, dt * 5);

    if (rimLightRef.current) {
      const targetIntensity = 5.2 * boost;
      rimLightRef.current.intensity +=
        (targetIntensity - rimLightRef.current.intensity) * lerp;
    }
    if (backPointRef.current) {
      const targetIntensity = 3.2 * boost;
      backPointRef.current.intensity +=
        (targetIntensity - backPointRef.current.intensity) * lerp;
    }
  });

  return (
    <>
      {/* Restrained dark atmospheric hemisphere light */}
      <hemisphereLight args={['#143325', '#020403', 0.45]} />

      {/* Cool sculptural key light for realistic palm & finger volume */}
      <directionalLight
        position={[3.8, 4.2, 4.5]}
        intensity={1.35}
        color="#d8f3e6"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Primary ethereal emerald rim spotlight carving luminous contours */}
      <spotLight
        ref={rimLightRef}
        position={[-4.5, 3.2, -2.2]}
        angle={0.55}
        penumbra={0.85}
        intensity={3.5}
        color="#00FF88"
        distance={16}
      />

      {/* Secondary soft mint-emerald under/back rim fill */}
      <pointLight
        ref={backPointRef}
        position={[1.8, -2.4, -2.6]}
        intensity={2.2}
        color="#6effb8"
        distance={12}
      />

      {/* Subtle cool charcoal front-left contour fill */}
      <directionalLight position={[-3.2, -1.2, 2.5]} intensity={0.45} color="#10b981" />
    </>
  );
};
