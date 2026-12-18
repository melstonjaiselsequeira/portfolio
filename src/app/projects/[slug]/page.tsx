import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, Download, ExternalLink, Info } from "lucide-react";
import { GithubIcon as Github } from "@/components/ui/BrandIcons";
import { getProjectBySlug, projects } from "@/data/projects";
import { ProjectVisualPreview } from "@/components/projects/ProjectVisualPreview";
import { BackToDoorsButton } from "@/components/projects/BackToDoorsButton";
import { ProjectRoomEntrance } from "@/components/projects/ProjectRoomEntrance";
import { GlobalShaderLayer } from "@/components/canvas/GlobalShaderLayer";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — Case Study`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="relative min-h-screen bg-[#060204] py-14 sm:py-20">
      <GlobalShaderLayer />
      <div className="relative z-10">
        <ProjectRoomEntrance slug={project.slug}>
        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
          {/* Top Back to the Doors POV Trigger */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <BackToDoorsButton project={project} variant="top" />

            <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-stone-500">
              Door {project.number} / {projects.length}
            </span>
          </div>

          {/* Dedicated Cinema Showcase Header */}
          <header className="mt-10 border-b border-white/10 pb-8">
            <div className="flex flex-wrap items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.18em]">
              <span className="text-[#FDA4AF]">{project.categoryLabel}</span>
              <span className="text-white/20">·</span>
              <span className="text-[#F3D5A5]">{project.status}</span>
              {project.contextBadge && (
                <>
                  <span className="text-white/20">·</span>
                  <span className="text-stone-400">{project.contextBadge}</span>
                </>
              )}
            </div>

            <h1 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <p className="mt-2 text-lg text-stone-400">{project.subtitle}</p>
          </header>

          {/* Main Cinema Showcase Card */}
          <section className="mt-10 overflow-hidden rounded-[28px] border border-white/10 bg-[#110509]/88 p-7 shadow-[0_28px_80px_rgba(0,0,0,0.72)] backdrop-blur-2xl sm:p-10">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* Left Narrative */}
              <div className="lg:col-span-6">
                <p className="text-base leading-relaxed text-stone-200">
                  {project.overview}
                </p>

                <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#060204]/75 p-5">
                  <h2 className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#FDA4AF]">
                    Problem Solved
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-stone-300">
                    {project.problemSolved}
                  </p>
                </div>

                {/* Tech Stack */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-[#060204] px-3 py-1 font-mono-tech text-[11px] text-stone-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Verified External Links */}
                <div className="mt-7 flex flex-wrap gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#060204] transition-colors hover:bg-rose-50"
                    >
                      <span>Open Live Deployment</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                  {project.downloadAppUrl && (
                    <a
                      href={project.downloadAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#BE123C]/50 bg-gradient-to-r from-[#881337]/45 to-[#9F1239]/35 px-5 py-2.5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,232,238,0.16)] transition-all hover:border-rose-300/70 hover:from-[#9F1239]/60 hover:to-[#BE123C]/50"
                    >
                      <Download className="h-4 w-4 text-[#F3D5A5]" />
                      <span>{project.downloadAppLabel ?? "Download App"}</span>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-stone-100 transition-colors hover:border-[#BE123C]/60 hover:bg-[#881337]/25"
                    >
                      <Github className="h-4 w-4" />
                      <span>Inspect GitHub Source</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right High-Res Project Screenshot */}
              <div className="lg:col-span-6">
                <ProjectVisualPreview project={project} />
              </div>
            </div>

            {/* Architecture & Verified Key Features */}
            <div className="mt-10 grid gap-8 border-t border-white/[0.08] pt-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-stone-400">
                  Architecture Pipeline
                </h2>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {project.architectureNodes.map((node, i) => (
                    <React.Fragment key={node}>
                      <span className="rounded-xl border border-white/10 bg-[#060204] px-3.5 py-2 font-mono-tech text-xs text-stone-100">
                        {node}
                      </span>
                      {i < project.architectureNodes.length - 1 && (
                        <span className="text-[#FDA4AF]">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {project.scopeNote && (
                  <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#F3D5A5]/25 bg-[#F3D5A5]/[0.06] p-4 text-xs leading-relaxed text-[#F3D5A5]/90">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F3D5A5]" />
                    <span>{project.scopeNote}</span>
                  </div>
                )}
              </div>

              <div className="lg:col-span-7">
                <h2 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-stone-400">
                  Key Features Verified From Code
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-[#060204]/70 p-3.5 text-sm text-stone-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FB7185]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Bottom Back to the Doors POV Trigger */}
          <div className="mt-10 flex justify-start">
            <BackToDoorsButton project={project} variant="bottom" />
          </div>
        </div>
        </ProjectRoomEntrance>
      </div>
    </main>
  );
}
