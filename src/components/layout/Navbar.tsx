"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { getPendingDoorExit } from "@/lib/projectDoorTransition";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Story", href: "#experience", id: "experience" },
  { label: "Contact", href: "#contact", id: "contact" },
];

function getInitialNavbarReturnState() {
  if (typeof window === "undefined") {
    return { returning: false, hideForExit: false };
  }
  // Only reads in-memory SPA return state (always false on SSR & hard loads -> zero hydration mismatch)
  const pending = getPendingDoorExit();
  const hasDoorExit = Boolean(pending.slug);
  const returning = pending.returnToProjects || hasDoorExit;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  return {
    returning,
    hideForExit: hasDoorExit && !reducedMotion,
  };
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(
    () => getInitialNavbarReturnState().returning
  );
  const [activeId, setActiveId] = useState(() =>
    getInitialNavbarReturnState().returning ? "projects" : "home"
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [doorTransitionHidden, setDoorTransitionHidden] = useState(
    () => getInitialNavbarReturnState().hideForExit
  );

  useEffect(() => {
    const onDoorTransition = (event: Event) => {
      const detail = (event as CustomEvent<{ hidden?: boolean }>).detail;
      setDoorTransitionHidden(Boolean(detail?.hidden));
    };
    window.addEventListener("portfolio:door-transition", onDoorTransition);
    return () =>
      window.removeEventListener("portfolio:door-transition", onDoorTransition);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.4] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled ? "py-2.5" : "py-3.5",
        doorTransitionHidden
          ? "pointer-events-none -translate-y-2 opacity-0"
          : "translate-y-0 opacity-100"
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "relative flex items-center justify-between rounded-full px-3.5 py-2 transition-all duration-300 sm:px-4",
            scrolled
              ? "border border-white/[0.12] bg-[#100408]/88 shadow-[0_18px_50px_rgba(0,0,0,0.78),inset_0_1px_0_rgba(255,232,238,0.12)] backdrop-blur-2xl"
              : "border border-white/[0.08] bg-[#100408]/55 shadow-[inset_0_1px_0_rgba(255,232,238,0.08)] backdrop-blur-xl"
          )}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#BE123C]/65 to-transparent"
          />

          <Link
            href="#home"
            aria-label="Melston Jaisel Sequeira — Home"
            className="group flex items-center gap-2.5 pl-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE123C] rounded-full"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-[#881337]/50 via-[#110509] to-[#BE123C]/35 font-display text-xs font-bold tracking-tight text-white transition-all group-hover:border-rose-300/60 group-hover:shadow-[0_0_20px_rgba(159,18,57,0.45)]">
              MS
            </span>
            <span className="hidden sm:inline text-xs font-semibold tracking-wide text-stone-100">
              Melston
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-xs tracking-wide transition-colors duration-200",
                    isActive
                      ? "text-white font-semibold"
                      : "text-stone-400 hover:text-stone-100"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-glass"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#BE123C]/45 bg-gradient-to-r from-[#881337]/45 via-[#9F1239]/32 to-[#F3D5A5]/12 shadow-[inset_0_1px_0_rgba(255,232,238,0.16)]"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={profile.contact.resumeUrl}
              download="Melston_Jaisel_Sequeira_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#BE123C]/50 bg-gradient-to-r from-[#881337]/45 to-[#9F1239]/35 px-4 py-1.5 text-xs font-medium text-white shadow-[inset_0_1px_0_rgba(255,232,238,0.16)] transition-all hover:border-rose-300/70 hover:from-[#9F1239]/60 hover:to-[#BE123C]/50"
            >
              <Download className="h-3.5 w-3.5 text-[#F3D5A5]" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-stone-200"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-4 mt-3 rounded-3xl border border-white/12 bg-[#0C070A]/98 p-5 shadow-2xl backdrop-blur-2xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "block rounded-2xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                      activeId === item.id
                        ? "bg-white/[0.08] text-white"
                        : "text-stone-300 hover:bg-white/[0.04] hover:text-white"
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={profile.contact.resumeUrl}
              download="Melston_Jaisel_Sequeira_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-[#050305]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
