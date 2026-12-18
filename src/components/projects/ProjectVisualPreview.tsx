"use client";

import React from "react";
import Image from "next/image";
import type { ProjectCaseStudy } from "@/data/projects";

interface ProjectVisualPreviewProps {
  project: ProjectCaseStudy;
}

export function ProjectVisualPreview({ project }: ProjectVisualPreviewProps) {
  return (
    <div className="relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0D0408] shadow-[0_24px_70px_rgba(0,0,0,0.68)]">
      {/* Studio Browser Window Bar */}
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#15060C] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-stone-600/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-stone-600/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-stone-600/80" />
        </div>
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-stone-400">
          {project.title}
        </span>
        <span className="h-2 w-2 rounded-full bg-emerald-400/85" />
      </div>

      {/* High-Res Authentic Project Screenshot */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#060204]">
        <Image
          src={project.image}
          alt={`${project.title} live application preview`}
          fill
          priority
          sizes="(max-width: 768px) 92vw, 620px"
          className="object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
        />
      </div>
    </div>
  );
}
