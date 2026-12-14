import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import { certificationsList } from '../data/credentials';
import { SectionHeading } from '../components/SectionHeading';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          index="05"
          eyebrow="Certifications & Courses"
          title="Continuous learning across AI, data, and software."
          description="Eight completed courses and specializations from universities and global technology leaders."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {certificationsList.map((cert, idx) => (
            <motion.article
              key={`${cert.name}-${cert.issuer}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="editorial-card group flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-cobalt/25 bg-cobalt/10 text-cobalt">
                    <Award className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-[11px] text-silver/60">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="font-display text-base font-bold leading-snug text-ivory">
                  {cert.name}
                </h3>
                <p className="mt-2 font-mono text-xs text-cobalt">{cert.issuer}</p>
              </div>

              <div className="mt-5 border-t border-ivory/8 pt-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-silver">
                  {cert.domain}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
