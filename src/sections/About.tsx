import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Sparkles } from 'lucide-react';
import { profile } from '../data/profile';
import { SectionHeading } from '../components/SectionHeading';
import { ActionSpiralMotif } from '../animations/ActionSpiralMotif';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 md:py-32">
      {/* Subtle Action Spiral Echo */}
      <ActionSpiralMotif
        accent="violet"
        size={280}
        className="absolute -right-20 top-16 hidden opacity-20 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Engineering with curiosity, clarity, and rigor."
          description="Grounded in computer applications, driven by real-world full-stack systems, data pipelines, and applied machine learning."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Asymmetric Portrait & Quick Metadata */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-4"
          >
            {/* Single clean architectural portrait frame (no nested cards) */}
            <div className="relative overflow-hidden rounded-2xl border border-ivory/12 bg-obsidian">
              <img
                src={profile.avatarUrl}
                alt="Melston Jaisel Sequeira"
                width={480}
                height={600}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div>
                  <p className="font-display text-sm font-semibold text-ivory">
                    {profile.name}
                  </p>
                  <p className="font-mono text-[11px] text-silver">{profile.location}</p>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-cobalt shadow-[0_0_12px_#3B82F6]" />
              </div>
            </div>

            {/* Domain Pillars */}
            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <div className="editorial-card rounded-xl p-3 text-center">
                <Database className="mx-auto mb-1.5 h-4 w-4 text-cobalt" />
                <span className="block font-mono text-[10px] uppercase tracking-wider text-silver">
                  Data Eng
                </span>
              </div>
              <div className="editorial-card rounded-xl p-3 text-center">
                <Sparkles className="mx-auto mb-1.5 h-4 w-4 text-violet" />
                <span className="block font-mono text-[10px] uppercase tracking-wider text-silver">
                  AI &amp; NLP
                </span>
              </div>
              <div className="editorial-card rounded-xl p-3 text-center">
                <Code2 className="mx-auto mb-1.5 h-4 w-4 text-ember" />
                <span className="block font-mono text-[10px] uppercase tracking-wider text-silver">
                  Full Stack
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative & Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="flex flex-col justify-between lg:col-span-8"
          >
            <div className="space-y-5 text-base leading-relaxed text-ivory/88 sm:text-lg">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Structured Highlights Grid */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {profile.aboutHighlights.map((item) => (
                <div key={item.label} className="editorial-card rounded-xl p-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                    {item.label}
                  </span>
                  <p className="mt-2 font-display text-base font-bold text-ivory">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-silver">{item.detail}</p>
                </div>
              ))}
            </div>

            {/* Soft Skills from Resume */}
            <div className="mt-8 border-t border-ivory/10 pt-6">
              <span className="mb-3 block font-mono text-[11px] uppercase tracking-[0.2em] text-silver">
                Core Strengths &amp; Work Ethic
              </span>
              <div className="flex flex-wrap gap-2">
                {profile.softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-ivory/10 bg-graphite px-3.5 py-1.5 text-xs text-ivory/85"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
