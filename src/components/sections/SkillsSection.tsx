"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layout,
  Server,
  Sparkles,
  Wrench,
} from "lucide-react";
import { skillCategories, softSkills } from "@/data/skills";
import { cn } from "@/lib/utils";
import { SpotlightGlassCard } from "@/components/ui/SpotlightGlassCard";

const categoryIcons: Record<string, React.ElementType> = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  aiml: Cpu,
  data: Sparkles,
  tools: Wrench,
  engineering: GitBranch,
};

const accentStyles = {
  blue: "border-[#BE123C]/40 bg-[#881337]/30 text-[#FDA4AF]",
  violet: "border-[#E11D48]/35 bg-[#9F1239]/25 text-[#FECDD3]",
  indigo: "border-[#F3D5A5]/30 bg-[#F3D5A5]/10 text-[#F3D5A5]",
  cyan: "border-[#BE123C]/40 bg-[#881337]/25 text-[#FDA4AF]",
};

const spotlightByAccent = {
  blue: "rgba(159, 18, 57, 0.24)",
  violet: "rgba(190, 18, 60, 0.22)",
  indigo: "rgba(243, 213, 165, 0.14)",
  cyan: "rgba(136, 19, 55, 0.26)",
};

export function SkillsSection() {
  const [focusedCategory, setFocusedCategory] = useState<string>("all");

  const allSkillsFlat = useMemo(
    () => skillCategories.flatMap((c) => c.skills),
    []
  );
  const marqueeRowA = allSkillsFlat.slice(0, Math.ceil(allSkillsFlat.length / 2));
  const marqueeRowB = allSkillsFlat.slice(Math.ceil(allSkillsFlat.length / 2));

  return (
    <section
      id="skills"
      className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden border-t border-white/[0.08] bg-[#070205]/38 pt-[76px] pb-6 backdrop-blur-[1px]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BE123C]/40 bg-[#881337]/25 px-3 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#FDA4AF]">
              <Sparkles className="h-3 w-3 text-[#F3D5A5]" />
              Technical Capabilities
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-3xl lg:text-[2.1rem]">
              Tools, languages &amp;
              <span className="block bg-gradient-to-r from-[#FB7185] via-[#FECDD3] to-[#F3D5A5] bg-clip-text text-transparent">
                systems I build with.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap lg:flex-nowrap items-center gap-1 rounded-2xl border border-white/[0.1] bg-[#110509]/88 p-1 shadow-[inset_0_1px_0_rgba(255,232,238,0.08)] backdrop-blur-2xl">
            <button
              type="button"
              onClick={() => setFocusedCategory("all")}
              className={cn(
                "relative whitespace-nowrap rounded-xl px-2.5 py-1 font-mono-tech text-[10.5px] transition-colors",
                focusedCategory === "all"
                  ? "text-[#050305] font-semibold"
                  : "text-stone-400 hover:text-white"
              )}
            >
              {focusedCategory === "all" && (
                <motion.span
                  layoutId="skill-filter-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-xl bg-white"
                />
              )}
              All
            </button>

            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFocusedCategory(cat.id)}
                className={cn(
                  "relative whitespace-nowrap rounded-xl px-2.5 py-1 font-mono-tech text-[10.5px] transition-colors",
                  focusedCategory === cat.id
                    ? "text-[#050305] font-semibold"
                    : "text-stone-400 hover:text-white"
                )}
              >
                {focusedCategory === cat.id && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-red-400 to-rose-200"
                  />
                )}
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Continuous Kinetic Dual-Track Technology Ribbon (never pauses on hover) */}
        <div
          aria-hidden="true"
          className="relative mt-4 space-y-1.5 overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          <div className="animate-marquee flex w-max gap-2">
            {[...marqueeRowA, ...marqueeRowA].map((item, idx) => (
              <span
                key={`a-${idx}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.09] bg-[#0C070A]/80 px-3 py-1 font-mono-tech text-[10.5px] text-stone-200 backdrop-blur-md"
              >
                <span className="h-1 w-1 rounded-full bg-red-400/85" />
                {item}
              </span>
            ))}
          </div>
          <div className="animate-marquee-reverse flex w-max gap-2">
            {[...marqueeRowB, ...marqueeRowB].map((item, idx) => (
              <span
                key={`b-${idx}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/20 bg-red-500/[0.07] px-3 py-1 font-mono-tech text-[10.5px] text-rose-100/90 backdrop-blur-md"
              >
                <span className="h-1 w-1 rounded-full bg-rose-400/85" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div
          className={cn(
            "mt-4 grid gap-3",
            focusedCategory === "all"
              ? "sm:grid-cols-2 lg:grid-cols-4"
              : "max-w-xl"
          )}
        >
          {skillCategories
            .filter(
              (category) =>
                focusedCategory === "all" || focusedCategory === category.id
            )
            .map((category, index) => {
              const Icon = categoryIcons[category.id] || Code2;

              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.03 }}
                >
                  <SpotlightGlassCard
                    showCrosshairs
                    spotlightColor={spotlightByAccent[category.accent]}
                    onClick={() =>
                      setFocusedCategory((prev) =>
                        prev === category.id ? "all" : category.id
                      )
                    }
                    className="h-full cursor-pointer p-3.5 sm:p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          "flex h-8 w-8 items-center justify-center rounded-xl border",
                          accentStyles[category.accent]
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-stone-500">
                        {category.skills.length} items
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-[15px] font-bold text-white">
                      {category.label}
                    </h3>

                    <div className="mt-2 flex flex-wrap gap-1">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-white/[0.08] bg-[#050305]/85 px-2 py-0.5 font-mono-tech text-[10.5px] text-stone-200 transition-colors hover:border-rose-400/45 hover:text-white"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </SpotlightGlassCard>
                </motion.div>
              );
            })}
        </div>

        <SpotlightGlassCard
          spotlightColor="rgba(251, 113, 133, 0.16)"
          className="mt-3.5 px-5 py-3"
        >
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-rose-200/90 shrink-0">
              Core Soft Skills
            </p>
            <div className="flex flex-wrap gap-1.5">
              {softSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-rose-400/20 bg-red-500/[0.08] px-3 py-1 text-[11px] font-medium text-rose-100"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </SpotlightGlassCard>
      </div>
    </section>
  );
}
