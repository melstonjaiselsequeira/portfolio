import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { profile } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import { cn } from '../utils/cn';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience & Activities' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-ivory/10 bg-obsidian/90 backdrop-blur-md py-3.5'
          : 'border-b border-transparent bg-transparent py-5'
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Monogram Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-3"
          aria-label="Melston Jaisel Sequeira — Back to top"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 bg-graphite font-display text-xs font-bold tracking-widest text-ivory transition-colors group-hover:border-cobalt group-hover:text-cobalt">
            {profile.monogram}
          </span>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-tight text-ivory">
              Melston Sequeira
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
              Bengaluru, IN
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:block" aria-label="Primary Navigation">
          <ul className="flex items-center gap-1 rounded-full border border-ivory/10 bg-graphite/70 px-2 py-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={cn(
                      'relative block rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors',
                      isActive ? 'text-ivory' : 'text-silver hover:text-ivory'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-ivory/10 border border-ivory/15"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-ivory px-4 py-2 text-xs font-semibold text-obsidian transition-all hover:bg-cobalt hover:border-cobalt hover:text-ivory"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 bg-graphite text-ivory lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[68px] bottom-0 z-40 flex flex-col justify-between border-t border-ivory/10 bg-obsidian px-6 py-8 lg:hidden"
          >
            <nav aria-label="Mobile Navigation">
              <ul className="flex flex-col gap-2">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id);
                        }}
                        className={cn(
                          'flex items-center justify-between rounded-xl border px-4 py-3.5 font-display text-lg font-semibold transition-colors',
                          isActive
                            ? 'border-cobalt/50 bg-cobalt/10 text-ivory'
                            : 'border-ivory/8 bg-graphite/40 text-silver hover:text-ivory'
                        )}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-xs text-silver/60">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="pt-6 border-t border-ivory/10">
              <a
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-ivory py-3.5 text-sm font-semibold text-obsidian"
              >
                <Download className="h-4 w-4" />
                <span>Download Master Resume (PDF)</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
