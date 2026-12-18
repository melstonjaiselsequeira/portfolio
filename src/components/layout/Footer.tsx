import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import {
  GithubIcon as Github,
  LinkedinIcon as Linkedin,
} from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#060204]/92 py-7 backdrop-blur-2xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#BE123C]/50 to-transparent"
      />

      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-8 lg:px-10">
        {/* Brand Identity & Precision Tagline */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-[#881337]/45 via-[#110509] to-[#BE123C]/30 font-display text-xs font-bold tracking-tight text-white">
              MJS
            </span>
            <span className="font-display text-base font-bold tracking-tight text-white">
              {profile.name}
            </span>
          </div>
          <p className="font-mono-tech text-xs text-stone-300/90">
            Data Engineer | Machine Learning | Software Engineer | Full Stack Developer
          </p>
          <p className="text-xs text-stone-500">
            © 2026 {profile.name}. Built with precision in Bengaluru.
          </p>
        </div>

        {/* Circular Social Icon Buttons + Back to Top */}
        <div className="flex items-center gap-3">
          <a
            href={profile.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/[0.03] text-stone-200 transition-all hover:border-rose-300/65 hover:bg-[#881337]/30 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={profile.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/[0.03] text-stone-200 transition-all hover:border-rose-300/65 hover:bg-[#881337]/30 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${profile.contact.email}`}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/[0.03] text-stone-200 transition-all hover:border-rose-300/65 hover:bg-[#881337]/30 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/[0.03] text-stone-200 transition-all hover:border-[#F3D5A5]/65 hover:bg-[#881337]/30 hover:text-[#F3D5A5]"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
