import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { MagneticButton } from '../animations/MagneticButton';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-ivory/10 bg-obsidian py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center lg:px-10">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/20 bg-graphite font-display text-xs font-bold tracking-widest text-ivory">
              {profile.monogram}
            </span>
            <span className="font-display text-base font-semibold text-ivory">
              {profile.name}
            </span>
          </div>
          <p className="mt-2 font-mono text-xs text-silver">
            {profile.identityLine}
          </p>
          <p className="mt-1 text-xs text-muted">
            © {new Date().getFullYear()} {profile.name}. Built with precision in Bengaluru.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/12 bg-graphite text-silver transition-colors hover:border-cobalt hover:text-ivory"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/12 bg-graphite text-silver transition-colors hover:border-cobalt hover:text-ivory"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/12 bg-graphite text-silver transition-colors hover:border-cobalt hover:text-ivory"
          >
            <Mail className="h-4 w-4" />
          </a>

          <MagneticButton
            onClick={scrollToTop}
            ariaLabel="Scroll back to top"
            className="ml-2 rounded-full border border-ivory/15 bg-graphite px-4 py-2.5 text-xs font-medium text-ivory hover:border-cobalt hover:text-cobalt"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
};
