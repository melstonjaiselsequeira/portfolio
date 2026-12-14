import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { educationList } from '../data/credentials';
import { SectionHeading } from '../components/SectionHeading';

export const Education: React.FC = () => {
  return (
    <section id="education" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          index="06"
          eyebrow="Academic Foundation"
          title="Education."
          description="Formal computer applications training combining graduate specialization with strong undergraduate fundamentals."
        />

        <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-2">
          {educationList.map((edu, idx) => (
            <motion.article
              key={edu.shortDegree}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="editorial-card relative flex flex-col justify-between rounded-2xl p-7 sm:p-8"
            >
              <div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-cobalt/30 bg-cobalt/10 px-3.5 py-1 font-mono text-xs font-semibold text-cobalt">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>{edu.shortDegree}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-silver">
                    <Calendar className="h-3.5 w-3.5 text-silver/70" />
                    <span>{edu.period}</span>
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-ivory">
                  {edu.degree}
                </h3>

                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-silver">
                  <span className="font-medium text-ivory/90">{edu.institution}</span>
                  <span className="text-ivory/25">·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-cobalt" />
                    {edu.location}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-silver">
                  {edu.focus}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-ivory/10 pt-5">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                    Cumulative GPA
                  </span>
                  <span className="font-display text-lg font-bold text-ivory">
                    {edu.cgpa}
                  </span>
                </div>

                <span className="rounded-full border border-ivory/15 bg-obsidian px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider text-ivory/85">
                  {edu.status}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
