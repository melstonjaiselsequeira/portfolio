"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

type RendererTier = "checking" | "webgpu-ready" | "webgl" | "fallback";

function detectGraphicsTier(): RendererTier {
  if (typeof window === "undefined") return "fallback";
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const isSmallMobile = window.innerWidth < 768;
  if (reducedMotion || isSmallMobile) return "fallback";

  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    if (!gl) return "fallback";

    const hasWebGPU = "gpu" in navigator;
    return hasWebGPU ? "webgpu-ready" : "webgl";
  } catch {
    return "fallback";
  }
}

// ThreeUI-inspired undulating 3D Burgundy-Champagne Particle Wave Field
function BurgundyWaveField() {
  const pointsRef = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);

  const { basePositions, colors, count } = useMemo(() => {
    const cols = 48;
    const rows = 26;
    const total = cols * rows;
    const pos = new Float32Array(total * 3);
    const col = new Float32Array(total * 3);

    const cWine = new THREE.Color("#9f1239");
    const cRose = new THREE.Color("#fb7185");
    const cChampagne = new THREE.Color("#f3d5a5");
    const tmp = new THREE.Color();

    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const u = c / (cols - 1);
        const v = r / (rows - 1);
        pos[idx * 3] = (u - 0.5) * 11.5;
        pos[idx * 3 + 1] = 0;
        pos[idx * 3 + 2] = (v - 0.5) * 6.5;

        tmp.copy(cWine).lerp(cRose, u * 0.75).lerp(cChampagne, Math.pow(v, 2) * 0.35);
        col[idx * 3] = tmp.r;
        col[idx * 3 + 1] = tmp.g;
        col[idx * 3 + 2] = tmp.b;
        idx++;
      }
    }

    return { basePositions: pos, colors: col, count: total };
  }, []);

  const livePositions = useMemo(() => new Float32Array(basePositions), [basePositions]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      const targetRotX = 0.42 + state.pointer.y * 0.08;
      const targetRotY = -0.14 + state.pointer.x * 0.12;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 2.5)
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 2.5)
      );
    }

    if (pointsRef.current) {
      const attr = pointsRef.current.geometry.attributes
        .position as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < count; i++) {
        const x = basePositions[i * 3];
        const z = basePositions[i * 3 + 2];
        arr[i * 3 + 1] =
          Math.sin(x * 0.55 + t * 0.85) * 0.42 +
          Math.cos(z * 0.7 - t * 0.65) * 0.34 +
          Math.sin((x + z) * 0.35 + t * 0.5) * 0.22;
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} position={[0, -1.45, -1.2]}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[livePositions, 3]}
          />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.042}
          vertexColors
          transparent
          opacity={0.72}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [tier, setTier] = useState<RendererTier>("checking");

  // Only initialize & run the Three.js WebGL wave field while #home is near/in viewport
  // so returning straight to #projects never stalls the main thread compiling an off-screen WebGL context.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const updateTier = () => setTier(detectGraphicsTier());
    updateTier();
    window.addEventListener("resize", updateTier);
    return () => window.removeEventListener("resize", updateTier);
  }, [isVisible]);

  const shouldRenderCanvas =
    isVisible && tier !== "checking" && tier !== "fallback";

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {shouldRenderCanvas && (
        <Canvas
          camera={{ position: [0, 1.2, 5.8], fov: 48 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          className="h-full w-full opacity-85"
        >
          <BurgundyWaveField />
        </Canvas>
      )}
    </div>
  );
}
