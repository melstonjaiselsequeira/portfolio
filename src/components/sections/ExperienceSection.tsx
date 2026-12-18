"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, GraduationCap, Trophy, Workflow } from "lucide-react";
import {
  educationList,
  hackathons,
  jobSimulations,
  workshops,
} from "@/data/experience";
import { SpotlightGlassCard } from "@/components/ui/SpotlightGlassCard";

const yearMeta: Record<string, { range: string }> = {
  "2026": { range: "2026 · PRESENT" },
  "2025": { range: "2025" },
};

export function ExperienceSection() {
  const [activeYear, setActiveYear] = useState("2026");
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end end"],
  });
  const railHeight = useTransform(scrollYProgress, [0, 1], ["8%", "100%"]);

  const currentMeta = yearMeta[activeYear] ?? yearMeta["2026"];

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative border-t border-white/[0.08] bg-[#060204]/38 pt-[76px] pb-16 backdrop-blur-[1px]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT: Monumental Sticky Burgundy-Champagne Year Display */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#BE123C]/40 bg-[#881337]/25 px-3.5 py-1 font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#FDA4AF]">
                My Story
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl lg:text-4xl">
                Let&apos;s go back in time.
              </h2>

              <div className="relative mt-5 inline-block">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-8 rounded-full bg-gradient-to-tr from-[#881337]/35 via-transparent to-[#F3D5A5]/14 blur-3xl"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -top-2.5 left-2 font-display text-[5rem] font-extrabold leading-none tracking-[-0.05em] text-white/[0.04] sm:text-[6.5rem] lg:text-[7.5rem]"
                >
                  {activeYear}
                </span>
                <motion.div
                  key={activeYear}
                  initial={{ opacity: 0.35, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="relative font-display text-[4.75rem] font-extrabold leading-none tracking-[-0.05em] bg-gradient-to-b from-white via-[#FECDD3] to-[#BE123C]/75 bg-clip-text text-transparent sm:text-[6.25rem] lg:text-[7.25rem]"
                >
                  {activeYear}
                </motion.div>
              </div>

              <p className="mt-3 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#FDA4AF]/90">
                {currentMeta.range}
              </p>

              <div className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#110509]/88 p-1 shadow-[inset_0_1px_0_rgba(255,232,238,0.08)] backdrop-blur-xl">
                {["2026", "2025"].map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setActiveYear(yr)}
                    className={`rounded-full px-5 py-1.5 font-mono-tech text-xs transition-all ${
                      activeYear === yr
                        ? "bg-white text-[#060204] font-semibold shadow"
                        : "text-stone-400 hover:text-white"
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* CENTER: Glowing Burgundy-Champagne Vertical Scroll Spine */}
          <div className="hidden lg:col-span-1 lg:flex justify-center">
            <div className="relative h-full w-[2px] rounded-full bg-white/[0.08] overflow-hidden">
              <motion.div
                style={{ height: railHeight }}
                className="w-full rounded-full bg-gradient-to-b from-[#9F1239] via-[#E11D48] to-[#F3D5A5] shadow-[0_0_18px_rgba(190,18,60,0.65)]"
              />
            </div>
          </div>

          {/* RIGHT: Four Cleanly Separated Sections */}
          <div className="space-y-14 lg:col-span-6">
            {/* 01. EDUCATION */}
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="h-4 w-4 text-red-400" />
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-rose-300">
                    01 · Education
                  </p>
                </div>
                <span className="font-mono-tech text-xs text-stone-500">
                  MCA · BCA
                </span>
              </div>

              <div className="space-y-4">
                {educationList.map((edu) => (
                  <motion.div
                    key={edu.id}
                    onViewportEnter={() => setActiveYear(edu.year)}
                    viewport={{ margin: "-40% 0px -40% 0px" }}
                  >
                    <SpotlightGlassCard
                      showCrosshairs
                      spotlightColor="rgba(239, 68, 68, 0.16)"
                      className="p-6"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                          {edu.degree}
                        </h3>
                        <span className="rounded-full border border-white/10 bg-[#050305]/80 px-3 py-1 font-mono-tech text-[10px] text-stone-300">
                          {edu.period}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm font-medium text-rose-300">
                        {edu.institution} · {edu.location}{" "}
                        <span className="font-normal text-stone-400">
                          · {edu.grade}
                        </span>
                      </p>
                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-stone-400">
                        {edu.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </SpotlightGlassCard>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* 02. WORKSHOPS (Aura · 2026) */}
            <motion.div
              onViewportEnter={() => setActiveYear("2026")}
              viewport={{ margin: "-40% 0px -40% 0px" }}
              className="space-y-5"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <Workflow className="h-4 w-4 text-rose-300" />
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-rose-300">
                    02 · Workshops (Aura)
                  </p>
                </div>
                <span className="font-mono-tech text-xs text-rose-300">
                  2026
                </span>
              </div>

              <div className="grid gap-4">
                {workshops.map((ws) => (
                  <SpotlightGlassCard
                    key={ws.id}
                    showCrosshairs
                    spotlightColor="rgba(251, 113, 133, 0.16)"
                    className="p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-white">
                        {ws.title} — {ws.organizer}
                      </h3>
                      <span className="font-mono-tech text-[11px] text-rose-300">
                        {ws.format} · 2026
                      </span>
                    </div>
                    <ul className="mt-3.5 space-y-2 text-sm leading-relaxed text-stone-300/90">
                      {ws.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-2 border-t border-white/[0.06] pt-3.5">
                      {ws.skills.map((s) => (
                        <span
                          key={s}
                          className="rounded-full border border-rose-400/20 bg-red-500/[0.09] px-3 py-0.5 font-mono-tech text-[10px] text-rose-200"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </SpotlightGlassCard>
                ))}
              </div>
            </motion.div>

            {/* 03. HACKATHONS (2026) */}
            <motion.div
              onViewportEnter={() => setActiveYear("2026")}
              viewport={{ margin: "-40% 0px -40% 0px" }}
              className="space-y-5"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <Trophy className="h-4 w-4 text-amber-300" />
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-amber-200">
                    03 · Hackathons
                  </p>
                </div>
                <span className="font-mono-tech text-xs text-stone-400">
                  2026 · {hackathons.length} Events
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {hackathons.map((hk) => (
                  <div
                    key={hk.name}
                    className="group flex items-center justify-between gap-2 rounded-2xl border border-white/[0.08] bg-[#0C070A]/75 px-3.5 py-3 text-[13px] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl transition-all hover:border-rose-400/35 hover:bg-[#160B10]/85"
                  >
                    <span className="flex min-w-0 items-center gap-2 font-medium leading-snug text-stone-100">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                      <span>{hk.name}</span>
                    </span>
                    {hk.note && (
                      <span className="shrink-0 whitespace-nowrap font-mono-tech text-[9.5px] tracking-tight text-stone-400">
                        {hk.note}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* 04. INDUSTRY JOB SIMULATIONS (Forage · 2025) */}
            <motion.div
              onViewportEnter={() => setActiveYear("2025")}
              viewport={{ margin: "-40% 0px -40% 0px" }}
              className="space-y-5"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <Briefcase className="h-4 w-4 text-red-300" />
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-red-300">
                    04 · Industry Job Simulations (Forage)
                  </p>
                </div>
                <span className="font-mono-tech text-xs text-rose-300">
                  2025
                </span>
              </div>

              <div className="space-y-4">
                {jobSimulations.map((sim) => (
                  <SpotlightGlassCard
                    key={sim.id}
                    showCrosshairs
                    spotlightColor="rgba(239, 68, 68, 0.16)"
                    className="p-6"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-white">
                        {sim.role}
                      </h3>
                      <span className="rounded-full border border-rose-400/25 bg-red-500/12 px-3 py-0.5 font-mono-tech text-[11px] text-rose-200">
                        {sim.company}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-stone-300">
                      {sim.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {sim.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-white/[0.07] bg-[#050305]/85 px-2.5 py-0.5 font-mono-tech text-[10px] text-stone-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </SpotlightGlassCard>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
