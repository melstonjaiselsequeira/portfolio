import React, { useEffect, useMemo, useRef } from 'react';
import type { MutableRefObject, RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import type { PointerCoords } from './usePointerTracking';
import { useHandScrollAnimation } from './useHandScrollAnimation';
import type { HandScrollState, ViewportMode } from './useHandScrollAnimation';

interface HandModelProps {
  triggerRef: RefObject<HTMLElement>;
  pointerRef: MutableRefObject<PointerCoords>;
  scrollStateRef: MutableRefObject<HandScrollState>;
  viewportMode: ViewportMode;
  prefersReducedMotion: boolean;
}

const TARGET_HEIGHT: Record<ViewportMode, number> = {
  desktop: 3.35,
  tablet: 2.75,
  mobile: 2.1,
};

/**
 * Loads /hand.glb, clones it safely, normalizes scale/centering, applies a custom
 * ethereal emerald Fresnel rim-light MeshPhysicalMaterial, and separates transform
 * responsibilities across 3 nested groups:
 *   1. rootGroupRef        -> GSAP ScrollTrigger (scrub: 1.5)
 *   2. interactionGroupRef -> Damped pointer-tracking tilt
 *   3. modelGroupRef       -> Gentle local idle floating motion
 */
export const HandModel: React.FC<HandModelProps> = ({
  triggerRef,
  pointerRef,
  scrollStateRef,
  viewportMode,
  prefersReducedMotion,
}) => {
  const gltf = useGLTF('/hand.glb');

  const rootGroupRef = useRef<THREE.Group>(null);
  const interactionGroupRef = useRef<THREE.Group>(null);
  const modelGroupRef = useRef<THREE.Group>(null);
  const rimUniformRef = useRef<{ value: number }>({ value: 0.45 });

  // Clone scene safely so Drei's cached GLTF is never mutated
  const { clonedScene, normalizedScale, centerOffset, createdMaterials } = useMemo(() => {
    const sceneClone = gltf.scene.clone(true);
    sceneClone.updateMatrixWorld(true);

    // Measure original geometry bounds to center and normalize proportions
    const box = new THREE.Box3().setFromObject(sceneClone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxAxis = Math.max(size.x, size.y, size.z, 0.001);
    const baseHeight = size.y > 0.001 ? size.y : maxAxis;
    const scaleFactor = TARGET_HEIGHT[viewportMode] / baseHeight;

    // Create custom dark obsidian material with GLSL Fresnel emerald rim-light injection
    const materials: THREE.Material[] = [];

    const etherealMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#090f0c'),
      emissive: new THREE.Color('#021a10'),
      emissiveIntensity: 0.42,
      roughness: 0.42,
      metalness: 0.28,
      clearcoat: 0.35,
      clearcoatRoughness: 0.28,
      reflectivity: 0.65,
      sheen: 0.45,
      sheenRoughness: 0.5,
      sheenColor: new THREE.Color('#6effb8'),
    });

    etherealMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uRimColor = { value: new THREE.Color('#00FF88') };
      shader.uniforms.uMintColor = { value: new THREE.Color('#9BFFCF') };
      shader.uniforms.uRimPower = { value: 2.55 };
      shader.uniforms.uRimIntensity = rimUniformRef.current;

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform vec3 uRimColor;
          uniform vec3 uMintColor;
          uniform float uRimPower;
          uniform float uRimIntensity;`
        )
        .replace(
          '#include <dithering_fragment>',
          `
          vec3 fresnelViewDir = normalize(vViewPosition);
          vec3 fresnelNormal = normalize(normal);
          float ndotv = clamp(dot(fresnelNormal, fresnelViewDir), 0.0, 1.0);
          float fresnel = pow(1.0 - ndotv, uRimPower);
          float tightEdge = pow(1.0 - ndotv, 5.0);
          vec3 rimContribution = mix(uRimColor, uMintColor, tightEdge * 0.6) * fresnel * uRimIntensity;
          gl_FragColor.rgb += rimContribution * 0.85;
          #include <dithering_fragment>
          `
        );
    };

    etherealMaterial.customProgramCacheKey = () => 'ethereal-emerald-hand-v1';
    materials.push(etherealMaterial);

    sceneClone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.material = etherealMaterial;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });

    return {
      clonedScene: sceneClone,
      normalizedScale: scaleFactor,
      centerOffset: new THREE.Vector3(
        -center.x * scaleFactor,
        -center.y * scaleFactor,
        -center.z * scaleFactor
      ),
      createdMaterials: materials,
    };
  }, [gltf.scene, viewportMode]);

  // Dispose materials created outside Drei's shared cache
  useEffect(() => {
    return () => {
      createdMaterials.forEach((mat) => mat.dispose());
    };
  }, [createdMaterials]);

  // Attach GSAP ScrollTrigger exclusively to rootGroupRef
  useHandScrollAnimation({
    triggerRef,
    rootGroupRef,
    scrollStateRef,
    viewportMode,
    prefersReducedMotion,
    isModelReady: Boolean(clonedScene),
  });

  // Smooth pointer tracking (interactionGroupRef) & subtle idle float (modelGroupRef)
  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.getElapsedTime();

    // Update Fresnel rim shader intensity from scroll state
    const targetRim = scrollStateRef.current.rimIntensity;
    rimUniformRef.current.value += (targetRim - rimUniformRef.current.value) * Math.min(1, dt * 6);

    // 1. Interaction Group: restrained damped pointer-tracking tilt
    if (interactionGroupRef.current) {
      const enablePointer = !prefersReducedMotion && viewportMode !== 'mobile';
      const targetRotY = enablePointer ? pointerRef.current.x * 0.24 : 0;
      const targetRotX = enablePointer ? -pointerRef.current.y * 0.16 : 0;
      const targetPosX = enablePointer ? pointerRef.current.x * 0.14 : 0;
      const targetPosY = enablePointer ? pointerRef.current.y * 0.1 : 0;

      const damp = 1 - Math.exp(-4.8 * dt);
      interactionGroupRef.current.rotation.y +=
        (targetRotY - interactionGroupRef.current.rotation.y) * damp;
      interactionGroupRef.current.rotation.x +=
        (targetRotX - interactionGroupRef.current.rotation.x) * damp;
      interactionGroupRef.current.position.x +=
        (targetPosX - interactionGroupRef.current.position.x) * damp;
      interactionGroupRef.current.position.y +=
        (targetPosY - interactionGroupRef.current.position.y) * damp;
    }

    // 2. Model Group: gentle idle floating oscillation (independent of scroll & pointer)
    if (modelGroupRef.current && !prefersReducedMotion) {
      modelGroupRef.current.position.y = Math.sin(t * 1.15) * 0.085;
      modelGroupRef.current.position.z = Math.cos(t * 0.85) * 0.045;
      modelGroupRef.current.rotation.z = Math.sin(t * 0.72) * 0.028;
      modelGroupRef.current.rotation.y = Math.cos(t * 0.6) * 0.032;
    }
  });

  return (
    <group ref={rootGroupRef} name="HandRootScrollGroup">
      <group ref={interactionGroupRef} name="HandPointerInteractionGroup">
        <group ref={modelGroupRef} name="HandIdleFloatGroup">
          <primitive
            object={clonedScene}
            scale={normalizedScale}
            position={[centerOffset.x, centerOffset.y, centerOffset.z]}
          />
        </group>
      </group>
    </group>
  );
};

useGLTF.preload('/hand.glb');
