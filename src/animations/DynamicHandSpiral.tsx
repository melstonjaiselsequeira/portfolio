import React, { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Generates a smooth mathematical Archimedean/logarithmic spiral SVG path
 * centered at (cx, cy).
 */
function buildSpiralPath(
  cx: number,
  cy: number,
  turns: number,
  startRadius: number,
  maxRadius: number,
  phaseOffset = 0,
  steps = 220
): string {
  const points: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * Math.PI * 2 * turns + phaseOffset;
    const radius = startRadius + Math.pow(t, 1.12) * (maxRadius - startRadius);
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    points.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return points.join(' ');
}

/**
 * Signature Hero Visual: Artistic Architectural Hand + Expressive Action Spiral.
 * Uses direct DOM/SVG refs + GSAP (zero React re-renders on pointer move)
 * and responds to both cursor proximity and scroll position.
 */
export const DynamicHandSpiral: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const parallaxGroupRef = useRef<SVGGElement>(null);
  const spiralOuterRef = useRef<SVGGElement>(null);
  const spiralInnerRef = useRef<SVGGElement>(null);
  const handGroupRef = useRef<SVGGElement>(null);
  const thumbRef = useRef<SVGGElement>(null);
  const indexFingerRef = useRef<SVGGElement>(null);
  const middleFingerRef = useRef<SVGGElement>(null);
  const ringFingerRef = useRef<SVGGElement>(null);
  const pinkyFingerRef = useRef<SVGGElement>(null);
  const primaryFlowRef = useRef<SVGPathElement>(null);
  const accentFlowRef = useRef<SVGPathElement>(null);

  // Spiral origin aligned gracefully above the extended index & middle fingertips
  const cx = 318;
  const cy = 222;

  const { primarySpiral, secondarySpiral, emberArc, orbitNodes } = useMemo(() => {
    const pSpiral = buildSpiralPath(cx, cy, 3.25, 14, 212, -0.4, 240);
    const sSpiral = buildSpiralPath(cx, cy, 2.75, 22, 185, 1.15, 200);
    const eArc = buildSpiralPath(cx, cy, 1.65, 18, 128, 2.5, 130);

    const nodes = [0.22, 0.42, 0.62, 0.8, 0.94].map((t, idx) => {
      const angle = t * Math.PI * 2 * 3.25 - 0.4;
      const r = 14 + Math.pow(t, 1.12) * (212 - 14);
      return {
        id: idx,
        x: cx + Math.cos(angle) * r,
        y: cy + Math.sin(angle) * r,
        r: idx % 2 === 0 ? 3.5 : 2.4,
        color: idx === 1 ? '#F97316' : idx % 2 === 0 ? '#3B82F6' : '#8B5CF6',
      };
    });

    return {
      primarySpiral: pSpiral,
      secondarySpiral: sSpiral,
      emberArc: eArc,
      orbitNodes: nodes,
    };
  }, []);

  // GSAP idle choreography & ScrollTrigger uncoiling
  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Spiral continuous rotation + gentle breathing expansion/contraction
      gsap.to(spiralOuterRef.current, {
        rotation: 360,
        transformOrigin: `${cx}px ${cy}px`,
        duration: 46,
        repeat: -1,
        ease: 'none',
      });

      gsap.to(spiralInnerRef.current, {
        rotation: -360,
        scale: 1.055,
        transformOrigin: `${cx}px ${cy}px`,
        duration: 32,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Flowing energy stroke along primary spiral
      if (primaryFlowRef.current) {
        const len = primaryFlowRef.current.getTotalLength();
        gsap.set(primaryFlowRef.current, {
          strokeDasharray: `${len * 0.28} ${len * 0.72}`,
          strokeDashoffset: len,
        });
        gsap.to(primaryFlowRef.current, {
          strokeDashoffset: 0,
          duration: 6.5,
          repeat: -1,
          ease: 'none',
        });
      }

      if (accentFlowRef.current) {
        const len = accentFlowRef.current.getTotalLength();
        gsap.set(accentFlowRef.current, {
          strokeDasharray: `${len * 0.18} ${len * 0.82}`,
          strokeDashoffset: 0,
        });
        gsap.to(accentFlowRef.current, {
          strokeDashoffset: -len,
          duration: 8.5,
          repeat: -1,
          ease: 'none',
        });
      }

      // Subtle breathing & wrist poise on the Dynamic Hand
      gsap.to(handGroupRef.current, {
        y: -8,
        rotation: 1.8,
        transformOrigin: '260px 510px',
        duration: 4.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Organic articulated finger gestures
      gsap.to(thumbRef.current, {
        rotation: 4.5,
        transformOrigin: '208px 392px',
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(indexFingerRef.current, {
        rotation: -3.2,
        transformOrigin: '252px 322px',
        duration: 2.9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(middleFingerRef.current, {
        rotation: 2.6,
        transformOrigin: '286px 312px',
        duration: 3.7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.3,
      });

      gsap.to(ringFingerRef.current, {
        rotation: 3.8,
        transformOrigin: '322px 326px',
        duration: 3.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.6,
      });

      gsap.to(pinkyFingerRef.current, {
        rotation: 5.0,
        transformOrigin: '352px 350px',
        duration: 3.9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 0.9,
      });

      // Scroll-reactive spiral expansion and downward guiding drift
      gsap.to(containerRef.current, {
        y: 36,
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Smooth cursor-reactive parallax via rAF (no React state updates)
  useEffect(() => {
    if (prefersReducedMotion) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;

      if (parallaxGroupRef.current) {
        const tx = (current.x * 16).toFixed(2);
        const ty = (current.y * 12).toFixed(2);
        parallaxGroupRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      }

      if (handGroupRef.current) {
        const hx = (current.x * -8).toFixed(2);
        const hy = (current.y * -6).toFixed(2);
        handGroupRef.current.style.transform = `translate3d(${hx}px, ${hy}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-[540px] select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Subtle atmospheric aura behind the spiral origin */}
      <div
        className="absolute left-1/2 top-[38%] h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-[90px]"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.34) 0%, rgba(139,92,246,0.18) 52%, transparent 75%)',
        }}
      />

      <svg
        viewBox="0 0 600 580"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-auto w-full overflow-visible"
      >
        <defs>
          <linearGradient id="spiralGradPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F97316" stopOpacity="0.7" />
          </linearGradient>

          <linearGradient id="spiralGradSubtle" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F4F3EF" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#3B82F6" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.04" />
          </linearGradient>

          <linearGradient id="handContourGrad" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#F4F3EF" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#C8D2E8" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.32" />
          </linearGradient>

          <linearGradient id="handFillGrad" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#1B2236" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#07080B" stopOpacity="0.92" />
          </linearGradient>

          <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* === ACTION SPIRAL SYSTEM === */}
        <g ref={parallaxGroupRef} style={{ willChange: 'transform' }}>
          {/* Outer rotating architectural spiral */}
          <g ref={spiralOuterRef}>
            <path
              d={primarySpiral}
              stroke="url(#spiralGradSubtle)"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <path
              ref={primaryFlowRef}
              d={primarySpiral}
              stroke="url(#spiralGradPrimary)"
              strokeWidth="2.4"
              strokeLinecap="round"
              filter="url(#softGlow)"
            />

            {/* Orbital kinetic nodes on the spiral */}
            {orbitNodes.map((node) => (
              <g key={node.id}>
                <circle cx={node.x} cy={node.y} r={node.r * 2.5} fill={node.color} opacity="0.18" />
                <circle cx={node.x} cy={node.y} r={node.r} fill={node.color} />
              </g>
            ))}
          </g>

          {/* Counter-rotating inner expressive spiral + ember energy arc */}
          <g ref={spiralInnerRef}>
            <path
              d={secondarySpiral}
              stroke="#8B5CF6"
              strokeOpacity="0.28"
              strokeWidth="1"
              strokeDasharray="4 7"
            />
            <path
              ref={accentFlowRef}
              d={emberArc}
              stroke="#F97316"
              strokeOpacity="0.78"
              strokeWidth="1.75"
              strokeLinecap="round"
              filter="url(#softGlow)"
            />
            {/* Focal origin core */}
            <circle cx={cx} cy={cy} r="10" stroke="#3B82F6" strokeOpacity="0.45" strokeWidth="1" />
            <circle cx={cx} cy={cy} r="3.5" fill="#F4F3EF" filter="url(#softGlow)" />
          </g>

          {/* Subtle architectural crosshair ticks & concentric telemetry ring around spiral */}
          <g stroke="#F4F3EF" strokeOpacity="0.13" strokeWidth="1">
            <circle cx={cx} cy={cy} r="224" strokeDasharray="2 10" />
            <circle cx={cx} cy={cy} r="154" strokeDasharray="1 14" stroke="#3B82F6" strokeOpacity="0.22" />
            <line x1={cx - 236} y1={cy} x2={cx - 214} y2={cy} />
            <line x1={cx + 214} y1={cy} x2={cx + 236} y2={cy} />
            <line x1={cx} y1={cy - 236} x2={cx} y2={cy - 214} />
          </g>
        </g>

        {/* === DYNAMIC ARTISTIC HAND === */}
        <g ref={handGroupRef} style={{ willChange: 'transform' }}>
          {/* Wrist & Forearm architectural cuff */}
          <path
            d="M226 565 L234 468 C236 446 218 430 206 410 L218 394 C232 372 246 348 250 326 L346 346 C362 364 366 402 356 442 C348 474 334 504 330 565"
            fill="url(#handFillGrad)"
            stroke="url(#handContourGrad)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Subtle sculptural palm topography lines */}
          <path
            d="M244 456 C268 444 306 446 336 462"
            stroke="#3B82F6"
            strokeOpacity="0.4"
            strokeWidth="1.1"
          />
          <path
            d="M250 422 C276 410 312 414 342 430"
            stroke="#F4F3EF"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          <path
            d="M262 378 C288 370 318 376 344 392"
            stroke="#8B5CF6"
            strokeOpacity="0.3"
            strokeWidth="1"
          />

          {/* Thumb — articulated group */}
          <g ref={thumbRef}>
            <path
              d="M214 416 C188 398 164 368 156 342 C151 326 162 314 176 320 C192 327 208 352 224 374"
              fill="url(#handFillGrad)"
              stroke="url(#handContourGrad)"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="182" cy="346" r="2.2" fill="#3B82F6" />
          </g>

          {/* Index Finger — reaching toward the Action Spiral core */}
          <g ref={indexFingerRef}>
            <path
              d="M246 334 C248 296 254 260 264 232 C269 218 283 219 285 234 C287 262 282 298 280 330"
              fill="url(#handFillGrad)"
              stroke="url(#handContourGrad)"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Energy filament connecting fingertip to spiral */}
            <path
              d="M275 224 Q295 212 315 221"
              stroke="#3B82F6"
              strokeOpacity="0.65"
              strokeWidth="1.2"
              strokeDasharray="3 4"
            />
            <circle cx="274" cy="228" r="2.8" fill="#F4F3EF" filter="url(#softGlow)" />
            <circle cx="268" cy="274" r="2" fill="#3B82F6" opacity="0.85" />
          </g>

          {/* Middle Finger — poised sculptural extension */}
          <g ref={middleFingerRef}>
            <path
              d="M280 326 C286 284 294 244 304 214 C309 199 324 202 325 218 C326 248 318 288 314 328"
              fill="url(#handFillGrad)"
              stroke="url(#handContourGrad)"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="315" cy="212" r="2.6" fill="#8B5CF6" filter="url(#softGlow)" />
            <circle cx="306" cy="264" r="2" fill="#8B5CF6" opacity="0.85" />
          </g>

          {/* Ring Finger */}
          <g ref={ringFingerRef}>
            <path
              d="M314 334 C324 296 336 266 348 244 C354 233 367 239 365 253 C361 280 350 314 342 346"
              fill="url(#handFillGrad)"
              stroke="url(#handContourGrad)"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="348" cy="278" r="1.9" fill="#3B82F6" opacity="0.7" />
          </g>

          {/* Pinky Finger */}
          <g ref={pinkyFingerRef}>
            <path
              d="M342 354 C356 326 370 302 384 286 C392 278 403 286 398 298 C390 320 374 348 358 378"
              fill="url(#handFillGrad)"
              stroke="url(#handContourGrad)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="384" cy="296" r="1.8" fill="#F97316" opacity="0.8" />
          </g>

          {/* Knuckle telemetry arc */}
          <path
            d="M254 334 Q296 320 348 354"
            stroke="#3B82F6"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="2 5"
          />
        </g>
      </svg>

      {/* Subtle technical caption anchored below visual */}
      <div className="mt-2 flex items-center justify-between px-4 font-mono text-[10px] uppercase tracking-[0.22em] text-silver/60">
        <span>KINETIC · HAND / SPIRAL</span>
        <span>INTERACTIVE · 01</span>
      </div>
    </div>
  );
};
