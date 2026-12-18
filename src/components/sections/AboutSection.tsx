"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Layers, Cpu, Terminal, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { SpotlightGlassCard } from "@/components/ui/SpotlightGlassCard";

const pillarIcons = [Layers, Terminal, Cpu, GraduationCap];
const pillarSpotlights = [
  "rgba(159, 18, 57, 0.24)",
  "rgba(190, 18, 60, 0.22)",
  "rgba(136, 19, 55, 0.26)",
  "rgba(243, 213, 165, 0.14)",
];
const pillarIconTones = [
  "border-[#BE123C]/40 bg-[#881337]/30 text-[#FDA4AF]",
  "border-[#E11D48]/35 bg-[#9F1239]/25 text-[#FECDD3]",
  "border-[#F3D5A5]/30 bg-[#F3D5A5]/10 text-[#F3D5A5]",
  "border-[#BE123C]/40 bg-[#881337]/30 text-[#FDA4AF]",
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-[100dvh] flex-col justify-center border-t border-white/[0.08] bg-[#060204]/36 pt-[74px] pb-5 backdrop-blur-[1px]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-4 flex flex-col justify-between gap-3 border-b border-white/[0.08] pb-3.5 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BE123C]/40 bg-[#881337]/25 px-3 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#FDA4AF]">
              <Sparkles className="h-3 w-3 text-[#F3D5A5]" />
              {profile.about.eyebrow}
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-3xl lg:text-[2.1rem]">
              Engineering practical systems where{" "}
              <span className="bg-gradient-to-r from-[#FB7185] via-[#FECDD3] to-[#F3D5A5] bg-clip-text text-transparent">
                software, data &amp; intelligence
              </span>{" "}
              converge.
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {profile.secondaryIdentities.map((identity) => (
              <span
                key={identity}
                className="rounded-full border border-white/[0.1] bg-[#0C070A]/80 px-2.5 py-1 font-mono-tech text-[10px] text-stone-300 backdrop-blur-md"
              >
                {identity}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-3.5 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <SpotlightGlassCard
              showCrosshairs
              spotlightColor="rgba(239, 68, 68, 0.16)"
              className="h-full p-4 sm:p-5"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.22em] text-rose-300/90">
                    Academic &amp; Engineering Profile
                  </p>
                  <div className="mt-2.5 space-y-2 text-[12.5px] leading-[1.55] text-stone-300/95 sm:text-[13px]">
                    {profile.about.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div className="mt-3.5 grid grid-cols-2 gap-2.5 border-t border-white/[0.08] pt-3">
                  <div className="rounded-xl border border-white/[0.08] bg-[#050305]/75 p-2.5">
                    <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.16em] text-stone-500">
                      Current Degree
                    </p>
                    <p className="mt-0.5 font-display text-[13px] font-bold text-white">
                      MCA · PES University
                    </p>
                    <p className="mt-0.5 font-mono-tech text-[9.5px] text-rose-300">
                      Bengaluru · 2025 – Present
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/[0.08] bg-[#050305]/75 p-2.5">
                    <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.16em] text-stone-500">
                      Core Domain
                    </p>
                    <p className="mt-0.5 font-display text-[13px] font-bold text-white">
                      Full-Stack &amp; AI/ML
                    </p>
                    <p className="mt-0.5 font-mono-tech text-[9.5px] text-amber-200/90">
                      Data · Software Systems
                    </p>
                  </div>
                </div>
              </div>
            </SpotlightGlassCard>
          </motion.div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {profile.about.pillars.map((pillar, index) => {
              const Icon = pillarIcons[index % pillarIcons.length];
              return (
                <motion.div
                  key={pillar.index}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.07 }}
                >
                  <SpotlightGlassCard
                    showCrosshairs
                    spotlightColor={
                      pillarSpotlights[index % pillarSpotlights.length]
                    }
                    className="h-full p-4"
                  >
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono-tech text-[11px] tracking-[0.18em] text-stone-500">
                            {pillar.index}
                          </span>
                          <span
                            className={`flex h-8 w-8 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
                              pillarIconTones[index % pillarIconTones.length]
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-display text-base font-bold text-white">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-[12.5px] leading-[1.5] text-stone-400">
                          {pillar.description}
                        </p>
                      </div>

                      <div className="mt-3 h-[2px] w-10 rounded-full bg-gradient-to-r from-red-500/80 via-rose-400/55 to-transparent transition-all duration-500 group-hover:w-28" />
                    </div>
                  </SpotlightGlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
