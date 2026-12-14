import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { DynamicHandSpiral } from '../animations/DynamicHandSpiral';
import { MagneticButton } from '../animations/MagneticButton';
import { BlurText } from '../components/ui/BlurText';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const Hero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-24"
    >
      {/* Subtle architectural grid + ambient radial lighting */}
      <div className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-65" />
      <div
        className="pointer-events-none absolute -top-32 left-[-10%] h-[520px] w-[520px] rounded-full opacity-35 blur-[130px]"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.35) 0%, transparent 70%)',
        }}
      />
      <div
        className="pointer-events-none absolute bottom-[-10%] right-[-5%] h-[420px] w-[420px] rounded-full opacity-25 blur-[130px]"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.32) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          {/* Status / Location Eyebrow */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex flex-wrap items-center gap-3 rounded-full border border-ivory/12 bg-graphite/80 px-4 py-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-cobalt animate-pulse" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ivory/90">
              Open to Entry-Level Roles
            </span>
            <span className="hidden text-ivory/25 sm:inline">·</span>
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-silver">
              <MapPin className="h-3 w-3 text-cobalt" />
              Bengaluru, India
            </span>
          </motion.div>

          {/* Display Name */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.28em] text-silver">
              MELSTON JAISEL SEQUEIRA
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-ivory sm:text-5xl md:text-6xl xl:text-[64px]">
              <BlurText
                text={profile.headline}
                highlightWords={['Intelligent', 'Solutions']}
                highlightClassName="text-cobalt"
                delay={0.08}
              />
            </h1>
          </motion.div>

          {/* Animated Role Ticker */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-silver">
              Focus //
            </span>
            <div className="relative h-7 min-w-[260px] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={profile.roles[roleIndex]}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-0 font-mono text-sm font-medium text-cobalt sm:text-base"
                >
                  {profile.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Resume-grounded Supporting Description */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-silver sm:text-lg"
          >
            {profile.heroSummary}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={scrollToProjects}
              className="rounded-full bg-ivory px-7 py-3.5 text-sm font-semibold text-obsidian hover:bg-cobalt hover:text-ivory"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className="rounded-full border border-ivory/20 bg-graphite/70 px-7 py-3.5 text-sm font-medium text-ivory hover:border-cobalt hover:text-cobalt"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </MagneticButton>
          </motion.div>

          {/* Social Links & Quick Index */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.48 }}
            className="mt-10 flex flex-wrap items-center gap-6 border-t border-ivory/10 pt-6"
          >
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm text-silver transition-colors hover:text-ivory"
            >
              <Github className="h-4 w-4 text-cobalt transition-transform group-hover:-translate-y-0.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>

            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm text-silver transition-colors hover:text-ivory"
            >
              <Linkedin className="h-4 w-4 text-violet transition-transform group-hover:-translate-y-0.5" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>

            <span className="hidden h-4 w-px bg-ivory/12 sm:block" />

            <span className="font-mono text-xs text-silver/80">
              PES University · MCA Candidate
            </span>
          </motion.div>
        </div>

        {/* Right Signature Visual Column: Dynamic Hand + Action Spiral */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <DynamicHandSpiral />
        </motion.div>
      </div>

      {/* Custom Scroll Indicator */}
      <button
        type="button"
        onClick={scrollToAbout}
        aria-label="Scroll to About section"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-silver/70 transition-colors hover:text-ivory md:inline-flex"
      >
        <span>Scroll to Explore</span>
        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-ivory/15 transition-colors group-hover:border-cobalt group-hover:text-cobalt">
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </span>
      </button>
    </section>
  );
};
