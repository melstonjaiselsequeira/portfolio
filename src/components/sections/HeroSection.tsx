"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Download,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react";
import { profile } from "@/data/profile";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  GithubIcon as Github,
  LinkedinIcon as Linkedin,
} from "@/components/ui/BrandIcons";

const HeroCanvas = dynamic(
  () =>
    import("@/components/canvas/HeroCanvas").then((mod) => mod.HeroCanvas),
  { ssr: false }
);

const FLIP_ROLES = [
  "Full-Stack Developer",
  "Software Engineer",
  "AI / ML Developer",
  "Data Engineer",
];

const RING_COUNT = 14;

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
  });
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const heroParallaxY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % FLIP_ROLES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 9,
      rotateY: (px - 0.5) * 9,
    });
  };

  const handlePortraitLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden pt-[72px] pb-3 sm:pt-[76px] sm:pb-3.5"
    >
      {/* Overhead Deep Burgundy Studio Light Cone */}
      <div
        aria-hidden="true"
        className="studio-beam pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-[radial-gradient(ellipse_at_top,rgba(159,18,57,0.28),rgba(136,19,55,0.12)_44%,transparent_72%)] blur-3xl"
      />

      {/* Interactive 3D Crimson Liquid-Chrome Sculpture */}
      <div className="pointer-events-none absolute inset-0 opacity-80">
        <HeroCanvas />
      </div>

      {/* Main Spatial Studio Split */}
      <motion.div
        style={{ y: prefersReducedMotion ? 0 : heroParallaxY }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-start pt-2 sm:pt-3 lg:justify-center lg:pt-0 px-6 sm:px-8 lg:px-10"
      >
        <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Left Typographic + Spatial HUD Column */}
          <div className="lg:col-span-7">
            {/* Smoked-Glass Live Availability Pill */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-3 inline-flex items-center gap-2.5 rounded-full border border-white/[0.14] bg-[#0C070A]/80 px-3.5 py-1.5 shadow-[0_10px_35px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-2xl"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.18em] text-stone-100">
                {profile.availability.status}
              </span>
              <span className="hidden sm:inline text-white/20">·</span>
              <span className="hidden sm:inline-flex items-center gap-1 font-mono-tech text-[10.5px] text-rose-300">
                <MapPin className="h-3 w-3" />
                Bengaluru, India
              </span>
            </motion.div>

            {/* Staggered Masked Editorial Headline (Larger & bolder while fitting 100% screen) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.72,
                delay: 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl lg:text-[clamp(2.65rem,6.5vh,3.9rem)]">
                <span className="block">{profile.heroHeadingLine1}</span>
                <span className="mt-1 block bg-gradient-to-r from-[#FB7185] via-[#FDA4AF] to-[#F3D5A5] bg-clip-text text-transparent">
                  {profile.heroHeadingLine2}
                </span>
              </h1>
            </motion.div>

            {/* Chrome-Ring Smoked-Glass Mechanical Flip-Card */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.14 }}
              className="mt-4 max-w-xl"
            >
              <div className="relative pt-2.5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-5 right-5 z-20 flex items-center justify-between"
                >
                  {Array.from({ length: RING_COUNT }).map((_, i) => (
                    <div key={i} className="flex flex-col items-center">
                      <span className="h-4 w-1.5 rounded-full bg-gradient-to-b from-white via-stone-300 to-stone-600 shadow-[0_2px_6px_rgba(0,0,0,0.85)]" />
                      <span className="-mt-1 h-1.5 w-1.5 rounded-full bg-[#050305] ring-1 ring-white/25" />
                    </div>
                  ))}
                </div>

                <div
                  style={{ perspective: "1200px" }}
                  className="relative overflow-hidden rounded-[20px] border border-white/[0.15] bg-gradient-to-b from-[#240813]/84 via-[#14050B]/90 to-[#090205]/94 px-5 pt-5 pb-3.5 shadow-[0_24px_65px_rgba(0,0,0,0.78),inset_0_1px_0_rgba(255,232,238,0.16)] backdrop-blur-2xl sm:px-6"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#E11D48]/65 to-transparent"
                  />

                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#FDA4AF]/90">
                      <Terminal className="h-3 w-3" />
                      Hi, I&apos;m Melston — I am a
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono-tech text-[10px] text-stone-300">
                      0{roleIndex + 1} / 0{FLIP_ROLES.length}
                    </span>
                  </div>

                  <div className="relative mt-1.5 h-10 sm:h-11 flex items-center overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={FLIP_ROLES[roleIndex]}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, rotateX: -72, y: -10 }
                        }
                        animate={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 1, rotateX: 0, y: 0 }
                        }
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, rotateX: 72, y: 12 }
                        }
                        transition={{
                          duration: 0.45,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{ transformOrigin: "top center" }}
                        className="font-display text-2xl font-bold tracking-[-0.025em] bg-gradient-to-r from-white via-[#FECDD3] to-[#F3D5A5] bg-clip-text text-transparent sm:text-3xl lg:text-[clamp(1.6rem,3.6vh,2.05rem)]"
                      >
                        {FLIP_ROLES[roleIndex]}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Concise Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="mt-3.5 max-w-xl text-[15px] leading-relaxed text-stone-200/90 sm:text-base"
            >
              {profile.heroIntro}
            </motion.p>

            {/* Primary CTAs: EXPLORE MY WORK + LET'S CONNECT */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28 }}
              className="mt-4 space-y-3"
            >
              <div className="flex flex-wrap items-center gap-3.5">
                <MagneticButton
                  href="#projects"
                  className="group relative overflow-hidden rounded-full bg-[#F7F4F2] px-6 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#060204] shadow-[0_0_40px_rgba(190,18,60,0.34)] hover:bg-rose-50"
                >
                  <span
                    aria-hidden="true"
                    className="cta-shimmer pointer-events-none absolute inset-y-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-rose-400/35 to-transparent"
                  />
                  <span className="relative z-10">Explore My Work</span>
                  <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>

                <MagneticButton
                  href="#contact"
                  className="group rounded-full border border-white/20 bg-[#0C070A]/80 px-6 py-2.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-stone-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl hover:border-rose-400/55 hover:bg-[#190D12]/88"
                >
                  <span>Let&apos;s Connect</span>
                  <ArrowUpRight className="h-4 w-4 text-rose-200 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>
              </div>

              {/* Subtle un-highlighted row below CTAs: GitHub · LinkedIn · Download Resume */}
              <div className="flex flex-wrap items-center gap-4 pl-1 pt-0.5 text-stone-400">
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Melston Sequeira on GitHub"
                  className="inline-flex items-center justify-center transition-colors hover:text-stone-100"
                >
                  <Github className="h-[18px] w-[18px]" />
                </a>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Melston Sequeira on LinkedIn"
                  className="inline-flex items-center justify-center transition-colors hover:text-stone-100"
                >
                  <Linkedin className="h-[18px] w-[18px]" />
                </a>
                <span aria-hidden="true" className="h-3.5 w-px bg-white/15" />
                <a
                  href={profile.contact.resumeUrl}
                  download="Melston_Jaisel_Sequeira_Resume.pdf"
                  className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] transition-colors hover:text-stone-100"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Resume</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Spatial 3D-Tilt Studio Portrait (Generous & viewport-height adaptive for 100% laptop fit) */}
          <motion.div
            style={{ y: prefersReducedMotion ? 0 : portraitParallaxY }}
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.14 }}
            className="relative mx-auto w-full max-w-[330px] lg:col-span-5 lg:max-w-[min(410px,57vh)] xl:max-w-[min(435px,59vh)]"
          >
            {/* Subtle Architectural HUD Corner Brackets */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 -left-2.5 h-5 w-5 border-t border-l border-white/25 rounded-tl-md"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2.5 -right-2.5 h-5 w-5 border-t border-r border-white/25 rounded-tr-md"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-5 w-5 border-b border-l border-white/25 rounded-bl-md"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-5 w-5 border-b border-r border-white/25 rounded-br-md"
            />

            <div
              style={{ perspective: "1000px" }}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
            >
              <motion.div
                animate={{
                  rotateX: tilt.rotateX,
                  rotateY: tilt.rotateY,
                }}
                transition={{ type: "spring", stiffness: 180, damping: 20 }}
                className="relative overflow-hidden rounded-[1.85rem] border border-white/[0.14] bg-[#110509]/85 p-2 shadow-[0_32px_90px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl transition-colors duration-300 hover:border-white/[0.26]"
              >
                <div className="relative aspect-[3.8/4.5] w-full overflow-hidden rounded-[1.4rem] bg-[#110509]">
                  <Image
                    src="/images/melston-portrait.png"
                    alt="Melston Jaisel Sequeira"
                    fill
                    priority
                    sizes="(max-width: 768px) 84vw, 390px"
                    className="object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060204] via-[#060204]/20 to-transparent"
                  />

                  <div className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#060204]/80 px-2.5 py-1 font-mono-tech text-[10px] text-[#FECDD3] backdrop-blur-xl">
                    <Sparkles className="h-3 w-3 text-[#F3D5A5]" />
                    <span>MCA · PES University</span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 z-10 rounded-2xl border border-white/[0.14] bg-[#0B0306]/85 px-3.5 py-2.5 backdrop-blur-2xl">
                    <p className="font-display text-sm font-bold text-white">
                      {profile.name}
                    </p>
                    <p className="mt-0.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FDA4AF]/90">
                      Full-Stack · AI/ML · Data
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Crisp Studio Bottom Telemetry Rail */}
      <div className="relative z-10 mx-auto mt-3 w-full max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.09] pt-2.5 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-stone-400">
          <span className="inline-flex items-center gap-2 text-stone-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Available for Work
          </span>
          <span className="hidden sm:inline">
            Full-Stack Developer · Software Engineer · AI/ML Enthusiast
          </span>
          <span>Bengaluru, India · Open to Relocate &amp; Remote</span>
        </div>
      </div>
    </section>
  );
}
