"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

type ShaderTier = "checking" | "gpu" | "fallback";

function detectShaderSupport(): ShaderTier {
  if (typeof window === "undefined") return "fallback";
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (reducedMotion) return "fallback";

  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return gl ? "gpu" : "fallback";
  } catch {
    return "fallback";
  }
}

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

// 3D Normal-Mapped Liquid Burgundy Silk & Studio Key-Light Shader
// Inspired by ThreeUI Liquid Silk / MotionSites / GetLayers volumetric backgrounds
const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform float uScroll;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  // Sculpted harmonic silk-fold height field (draped satin ribbons)
  float silkHeight(vec2 p, float t, vec2 mouse) {
    // Diagonal silk flow axis
    vec2 q = mat2(0.84, -0.54, 0.54, 0.84) * p;
    q.y += uScroll * 1.15;

    float w1 = sin(q.x * 2.4 + t * 0.55 + sin(q.y * 1.6 - t * 0.35) * 1.35);
    float w2 = sin(q.x * 4.2 - q.y * 2.1 - t * 0.42 + cos(q.x * 1.8 + t * 0.25) * 1.1) * 0.55;
    float w3 = sin(q.y * 3.1 + q.x * 1.4 + t * 0.32) * 0.35;

    // Soft organic velvet micro-warp
    float n = noise(q * 1.6 + vec2(t * 0.14, -t * 0.1)) * 0.45;

    // Gentle interactive silk ripple around cursor
    float dMouse = length(p - mouse);
    float ripple = exp(-dMouse * dMouse * 4.5) * sin(dMouse * 9.0 - t * 2.4) * 0.22;

    return (w1 + w2 + w3) * 0.42 + n + ripple;
  }

  // Soft rising champagne-rose bokeh light motes
  float bokehLayer(vec2 uv, float scale, float speed, float t) {
    vec2 p = uv * scale;
    p.y -= t * speed + uScroll * scale * 0.12;
    vec2 id = floor(p);
    vec2 gv = fract(p) - 0.5;
    float r = hash(id);
    if (r < 0.88) return 0.0;
    vec2 off = (vec2(hash(id + 17.3), hash(id + 43.1)) - 0.5) * 0.6;
    float d = length(gv - off);
    float pulse = 0.5 + 0.5 * sin(t * 1.6 + r * 38.0);
    return smoothstep(0.11, 0.015, d) * pulse;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 uv = (vUv - 0.5) * aspect;
    vec2 mouse = (uPointer - 0.5) * aspect;
    float t = uTime * 0.72;

    // Compute analytical 3D normal from silk height field
    float eps = 0.016;
    float hC = silkHeight(uv, t, mouse);
    float hX = silkHeight(uv + vec2(eps, 0.0), t, mouse);
    float hY = silkHeight(uv + vec2(0.0, eps), t, mouse);
    vec3 normal = normalize(vec3((hC - hX) / eps * 0.42, (hC - hY) / eps * 0.42, 1.0));

    // Studio key light + moving cursor studio light + cool-rose fill
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 keyLightDir = normalize(vec3(0.45, 0.58, 0.75));
    vec3 rimLightDir = normalize(vec3(-0.65, -0.35, 0.65));
    vec3 mouseLightPos = vec3(mouse, 0.65);
    vec3 mouseLightDir = normalize(mouseLightPos - vec3(uv, 0.0));
    float mouseAtten = exp(-length(uv - mouse) * 2.2);

    float diffKey = max(dot(normal, keyLightDir), 0.0);
    float diffRim = max(dot(normal, rimLightDir), 0.0);
    float diffMouse = max(dot(normal, mouseLightDir), 0.0) * mouseAtten;

    // Anisotropic-feel satin specular highlights
    vec3 halfKey = normalize(keyLightDir + viewDir);
    float specKey = pow(max(dot(normal, halfKey), 0.0), 22.0);

    vec3 halfMouse = normalize(mouseLightDir + viewDir);
    float specMouse = pow(max(dot(normal, halfMouse), 0.0), 18.0) * mouseAtten;

    // Fresnel silk sheen along steep wave folds
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.4);

    // Rich Luxury Burgundy / Bordeaux Palette
    vec3 colObsidian   = vec3(0.024, 0.006, 0.014);
    vec3 colOxblood    = vec3(0.165, 0.018, 0.058);
    vec3 colBurgundy   = vec3(0.490, 0.055, 0.185);
    vec3 colBordeaux   = vec3(0.710, 0.115, 0.285);
    vec3 colRoseSilk   = vec3(0.920, 0.360, 0.480);
    vec3 colChampagne  = vec3(0.960, 0.840, 0.650);

    // Base draped burgundy fabric lighting
    float foldBand = smoothstep(-0.65, 0.95, hC);
    vec3 baseCol = mix(colObsidian, colOxblood, foldBand * 0.9);
    baseCol = mix(baseCol, colBurgundy, diffKey * 0.78);
    baseCol += colBordeaux * diffRim * 0.28;

    // Silk ridge Fresnel & studio specular gleam
    baseCol += mix(colRoseSilk, colChampagne, 0.35) * specKey * 0.46;
    baseCol += colBordeaux * fresnel * 0.55;

    // Cursor-illuminated velvet sheen
    baseCol += colBordeaux * diffMouse * 0.42;
    baseCol += mix(colRoseSilk, colChampagne, 0.5) * specMouse * 0.42;

    // Flowing luminous wine-champagne contour threads along wave peaks
    float contour = smoothstep(0.055, 0.0, abs(fract(hC * 2.2) - 0.5)) * foldBand;
    baseCol += mix(colRoseSilk, colChampagne, 0.45) * contour * 0.11;

    // Subtle rising champagne bokeh light dust
    float motes = bokehLayer(uv, 8.5, 0.12, t) * 0.45
                + bokehLayer(uv + 3.1, 15.0, 0.18, t) * 0.28;
    baseCol += colChampagne * motes * 0.32;

    // Editorial dark vignette so typography stays razor-sharp everywhere
    float vig = smoothstep(1.42, 0.22, length(uv * vec2(0.82, 1.05)));
    baseCol *= (0.34 + 0.66 * vig);

    gl_FragColor = vec4(baseCol, 1.0);
  }
`;

function LiquidBurgundySilkQuad() {
  const { size } = useThree();
  const pointerTarget = useRef(new THREE.Vector2(0.5, 0.5));
  const pointerCurrent = useRef(new THREE.Vector2(0.5, 0.5));
  const scrollTarget = useRef(0);
  const scrollCurrent = useRef(0);

  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(1440, 900) },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uScroll: { value: 0 },
    }),
    []
  );

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointerTarget.current.set(
        e.clientX / Math.max(window.innerWidth, 1),
        1.0 - e.clientY / Math.max(window.innerHeight, 1)
      );
    };
    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollTarget.current = window.scrollY / maxScroll;
    };

    onScroll();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useFrame((state, delta) => {
    const mat = materialRef.current;
    if (!mat) return;

    mat.uniforms.uTime.value = state.clock.getElapsedTime();
    mat.uniforms.uResolution.value.set(size.width, size.height);

    const smooth = Math.min(1, delta * 3.0);
    pointerCurrent.current.lerp(pointerTarget.current, smooth);
    mat.uniforms.uPointer.value.copy(pointerCurrent.current);

    scrollCurrent.current = THREE.MathUtils.lerp(
      scrollCurrent.current,
      scrollTarget.current,
      Math.min(1, delta * 3.8)
    );
    mat.uniforms.uScroll.value = scrollCurrent.current;
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

export function AmbientShaderBackdrop() {
  const [tier] = useState<ShaderTier>(() =>
    typeof window === "undefined" ? "checking" : detectShaderSupport()
  );
  const [paused, setPaused] = useState(false);

  // Pause background WebGL shader ticks during the ~0.7s door zoom transition
  // so 100% of GPU bandwidth goes to buttery 60/120fps compositor door animation.
  useEffect(() => {
    const onDoorTransition = (event: Event) => {
      const detail = (event as CustomEvent<{ hidden?: boolean }>).detail;
      setPaused(Boolean(detail?.hidden));
    };
    window.addEventListener("portfolio:door-transition", onDoorTransition);
    return () =>
      window.removeEventListener("portfolio:door-transition", onDoorTransition);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#060204]"
    >
      {tier === "gpu" ? (
        <Canvas
          frameloop={paused ? "never" : "always"}
          dpr={[0.75, 1]}
          gl={{
            antialias: false,
            alpha: false,
            powerPreference: "high-performance",
          }}
          className="h-full w-full"
        >
          <LiquidBurgundySilkQuad />
        </Canvas>
      ) : (
        <div className="absolute inset-0">
          <div className="ambient-orb-1 absolute -top-32 left-[8%] h-[540px] w-[540px] rounded-full bg-[#881337]/34 blur-[135px]" />
          <div className="ambient-orb-2 absolute top-[34%] right-[5%] h-[520px] w-[520px] rounded-full bg-[#9F1239]/26 blur-[145px]" />
          <div className="ambient-orb-3 absolute bottom-[-10%] left-[28%] h-[460px] w-[460px] rounded-full bg-[#F3D5A5]/12 blur-[145px]" />
        </div>
      )}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_32%,rgba(6,2,4,0.52)_100%)]" />
    </div>
  );
}
