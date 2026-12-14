import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react';
import { profile } from '../../data/profile';
import { MagneticButton } from '../../animations/MagneticButton';

interface HeroContentProps {
  prefersReducedMotion: boolean;
}

const HEADLINE_LINES = ['BUILDING', 'INTELLIGENT', 'EXPERIENCES.'];

/**
 * Crisp editorial HTML overlay rendered above the fixed 3D canvas.
 * Keeps typography, semantic buttons, and links fully independent and accessible.
 */
export const HeroContent: React.FC<HeroContentProps> = ({ prefersReducedMotion }) => {
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal-eyebrow', {
        opacity: 0,
        y: 16,
        duration: 0.7,
        ease: 'power3.out',
      });

      gsap.from('.hero-reveal-line', {
        opacity: 0,
        y: 44,
        duration: 0.9,
        stagger: 0.12,
        delay: 0.12,
        ease: 'power3.out',
      });

      gsap.from('.hero-reveal-meta', {
        opacity: 0,
        y: 22,
        duration: 0.75,
        stagger: 0.09,
        delay: 0.42,
        ease: 'power3.out',
      });
    }, contentRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={contentRef} className="hero-sticky-viewport w-full">
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-between px-6 pt-28 pb-10 sm:px-8 lg:px-10 lg:pt-32">
        <div className="w-full max-w-5xl">
          {/* Eyebrow */}
          <div className="hero-reveal-eyebrow mb-6 inline-flex items-center gap-3 rounded-full border border-emerald-400/25 bg-[#06120d]/75 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#00FF88] shadow-[0_0_12px_#00FF88]" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-ivory/90">
              DATA ENGINEER / CREATIVE DEVELOPER
            </span>
          </div>

          {/* Oversized Editorial Headline */}
          <h1 className="hero-display-headline text-[clamp(2.05rem,5.8vw,5.35rem)] font-extrabold uppercase text-ivory">
            {HEADLINE_LINES.map((line, idx) => (
              <span key={line} className="block py-0.5">
                <span
                  className={
                    idx === 1
                      ? 'hero-reveal-line block hero-emerald-accent'
                      : 'hero-reveal-line block'
                  }
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          {/* Supporting Copy */}
          <p className="hero-reveal-meta mt-7 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg">
            I build intelligent digital experiences through software engineering, data,
            machine learning, and creative technology.
          </p>

          {/* Primary CTAs */}
          <div className="hero-reveal-meta mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton
              onClick={() => scrollToSection('projects')}
              className="hero-btn-primary min-h-[48px] rounded-full px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em]"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollToSection('contact')}
              className="hero-btn-secondary min-h-[48px] rounded-full px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em]"
            >
              <span>LET&apos;S CONNECT</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>

        {/* Bottom Editorial Utility Strip */}
        <div className="hero-reveal-meta mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-ivory/10 pt-5">
          <div className="flex flex-wrap items-center gap-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ivory/75">
              {profile.name}
            </span>
            <span className="hidden h-3.5 w-px bg-ivory/15 sm:block" />
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs text-silver transition-colors hover:text-[#00FF88]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs text-silver transition-colors hover:text-[#00FF88]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs text-silver transition-colors hover:text-[#00FF88]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume PDF</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection('about')}
            aria-label="Scroll to experience the 3D hand transition and portfolio"
            className="inline-flex min-h-[44px] items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-silver/80 transition-colors hover:text-[#00FF88]"
          >
            <span>Scroll to Reach</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-emerald-400/30 text-[#00FF88]">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
