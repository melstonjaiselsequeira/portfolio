import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Cpu, Mic, Trophy, Workflow } from 'lucide-react';
import { hackathonsList, jobSimulationsList, workshopsList } from '../data/credentials';
import { SectionHeading } from '../components/SectionHeading';

export const ExperienceActivities: React.FC = () => {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          index="04"
          eyebrow="Experience & Activities"
          title="Industry Simulations, Hackathons & Workshops."
          description="Practical exposure through structured industry job simulations, ten competitive hackathons, and hands-on AI & automation workshops."
        />

        {/* === 1. INDUSTRY JOB SIMULATIONS === */}
        <div className="mb-20">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Briefcase className="h-4 w-4 text-cobalt" />
              <h3 className="font-display text-xl font-bold text-ivory sm:text-2xl">
                Industry Job Simulations
              </h3>
            </div>
            <span className="rounded-full border border-ivory/12 bg-graphite px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-silver">
              Virtual Simulations · Practical Casework
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {jobSimulationsList.map((sim, idx) => (
              <motion.article
                key={sim.company}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="editorial-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-cobalt/30 bg-cobalt/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cobalt">
                      {sim.typeLabel}
                    </span>
                    <span className="font-mono text-xs text-silver/60">
                      0{idx + 1}
                    </span>
                  </div>

                  <h4 className="font-display text-xl font-bold text-ivory">
                    {sim.company}
                  </h4>
                  <p className="mt-1 font-mono text-xs text-violet">{sim.program}</p>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-ivory/85">
                    {sim.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-ivory/8 pt-4">
                  {sim.skillsGained.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-ivory/10 bg-obsidian/70 px-2.5 py-1 font-mono text-[11px] text-silver"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* === 2. HACKATHON PARTICIPATION (ALL 10) === */}
        <div className="mb-20">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Trophy className="h-4 w-4 text-ember" />
              <h3 className="font-display text-xl font-bold text-ivory sm:text-2xl">
                Hackathon Participation
              </h3>
            </div>
            <span className="font-mono text-xs text-silver">
              {hackathonsList.length} Hackathons Completed
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {hackathonsList.map((name, idx) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.03 }}
                className="editorial-card group flex flex-col justify-between rounded-xl p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] text-ember">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-ivory/20 transition-colors group-hover:bg-ember" />
                </div>
                <p className="font-display text-sm font-semibold text-ivory">
                  {name}
                </p>
                <span className="mt-2 font-mono text-[10px] uppercase tracking-wider text-silver/70">
                  Participant
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* === 3. TECHNICAL WORKSHOPS === */}
        <div>
          <div className="mb-6 flex items-center gap-2.5">
            <Cpu className="h-4 w-4 text-violet" />
            <h3 className="font-display text-xl font-bold text-ivory sm:text-2xl">
              Technical Workshops
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {workshopsList.map((ws, idx) => (
              <motion.article
                key={ws.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="editorial-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet/30 bg-violet/10 text-violet">
                      {idx === 0 ? <Mic className="h-4 w-4" /> : <Workflow className="h-4 w-4" />}
                    </span>
                    <span className="rounded-full border border-ivory/12 bg-obsidian px-3 py-1 font-mono text-[11px] text-silver">
                      {ws.organizer}
                    </span>
                  </div>

                  <h4 className="font-display text-xl font-bold text-ivory">
                    {ws.title} — <span className="text-silver">{ws.organizer}</span>
                  </h4>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ivory/85">
                    {ws.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-ivory/8 pt-4">
                  {ws.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-ivory/10 bg-obsidian/70 px-2.5 py-1 font-mono text-[11px] text-silver"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
