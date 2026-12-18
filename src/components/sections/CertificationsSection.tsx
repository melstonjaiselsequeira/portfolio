"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Award, CheckCircle2 } from "lucide-react";
import { certifications } from "@/data/experience";
import { cn } from "@/lib/utils";
import { SpotlightGlassCard } from "@/components/ui/SpotlightGlassCard";

const categories = [
  "All",
  "AI & ML",
  "Data & Analytics",
  "Software & Web",
  "Design & Finance",
] as const;

export function CertificationsSection() {
  const [selected, setSelected] = useState<(typeof categories)[number]>("All");
  const [showOptional, setShowOptional] = useState(false);

  const visibleCerts = useMemo(() => {
    return certifications.filter((cert) => {
      if (!showOptional && cert.optional) return false;
      if (selected === "All") return true;
      return cert.category === selected;
    });
  }, [selected, showOptional]);

  return (
    <section
      id="certifications"
      className="relative flex min-h-[100dvh] flex-col justify-center border-t border-white/[0.08] bg-[#070205]/38 pt-[76px] pb-6 backdrop-blur-[1px]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BE123C]/40 bg-[#881337]/25 px-3.5 py-1 font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#FDA4AF]">
              Verified Credentials
            </span>
            <h2 className="mt-2.5 font-display text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-3xl lg:text-4xl">
              Certifications across
              <span className="block bg-gradient-to-r from-[#FB7185] via-[#FECDD3] to-[#F3D5A5] bg-clip-text text-transparent">
                leading ecosystems.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap lg:flex-nowrap items-center gap-1 rounded-2xl border border-white/[0.1] bg-[#110509]/88 p-1 shadow-[inset_0_1px_0_rgba(255,232,238,0.08)] backdrop-blur-2xl">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={cn(
                  "relative whitespace-nowrap rounded-xl px-2.5 py-1 font-mono-tech text-[10.5px] transition-colors",
                  selected === cat
                    ? "text-[#050305] font-semibold"
                    : "text-stone-400 hover:text-white"
                )}
              >
                {selected === cat && (
                  <motion.span
                    layoutId="cert-filter-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-white"
                  />
                )}
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleCerts.map((cert, index) => (
            <motion.div
              key={cert.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
            >
              <SpotlightGlassCard
                showCrosshairs
                spotlightColor="rgba(239, 68, 68, 0.16)"
                className="h-full p-4 sm:p-5"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-rose-400/25 bg-gradient-to-br from-red-500/18 to-rose-500/12 text-rose-200">
                        <Award className="h-3.5 w-3.5" />
                      </span>
                      <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.14em] text-stone-500">
                        {cert.category}
                      </span>
                    </div>
                    <h3 className="mt-3.5 font-display text-[15px] font-bold leading-snug text-white">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-2.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-200">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      {cert.issuer}
                    </span>
                    {cert.optional && (
                      <span className="font-mono-tech text-[10px] text-stone-500">
                        Additional
                      </span>
                    )}
                  </div>
                </div>
              </SpotlightGlassCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={() => setShowOptional((prev) => !prev)}
            className="font-mono-tech text-[11px] text-stone-400 underline-offset-4 transition-colors hover:text-rose-200 hover:underline"
          >
            {showOptional
              ? "Hide additional finance programmes"
              : "Show additional verified finance programmes (Deloitte, St. Aloysius)"}
          </button>
        </div>
      </div>
    </section>
  );
}
