import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ViewportMode } from './useHandScrollAnimation';

interface HeroParticlesProps {
  viewportMode: ViewportMode;
  prefersReducedMotion: boolean;
}

/**
 * Lightweight, restrained atmospheric emerald & off-white dust particles.
 * Automatically reduces count on mobile and disposes GPU buffers on unmount.
 */
export const HeroParticles: React.FC<HeroParticlesProps> = ({
  viewportMode,
  prefersReducedMotion,
}) => {
  const pointsRef = useRef<THREE.Points>(null);

  const count = viewportMode === 'mobile' ? 42 : viewportMode === 'tablet' ? 72 : 108;

  const { geometry, material } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const emerald = new THREE.Color('#00FF88');
    const mint = new THREE.Color('#86efac');
    const ivory = new THREE.Color('#d1d5db');

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.5;

      const pick = Math.random();
      const c = pick < 0.55 ? emerald : pick < 0.82 ? mint : ivory;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: viewportMode === 'mobile' ? 0.032 : 0.038,
      vertexColors: true,
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    return { geometry: geo, material: mat };
  }, [count, viewportMode]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state) => {
    if (!pointsRef.current || prefersReducedMotion) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.025;
    pointsRef.current.position.y = Math.sin(t * 0.25) * 0.14;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
};
