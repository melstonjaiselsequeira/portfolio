import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Layers,
  Server,
  Terminal,
  Wrench,
} from 'lucide-react';
import { skillCategories } from '../data/skills';
import { SectionHeading } from '../components/SectionHeading';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { cn } from '../utils/cn';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  languages: <Code2 className="h-4 w-4" />,
  frontend: <Layers className="h-4 w-4" />,
  backend: <Server className="h-4 w-4" />,
  databases: <Database className="h-4 w-4" />,
  data: <Cpu className="h-4 w-4" />,
  'ai-ml': <BrainCircuit className="h-4 w-4" />,
  tools: <Wrench className="h-4 w-4" />,
  engineering: <Terminal className="h-4 w-4" />,
};

export const Skills: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleCategories =
    selectedId === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedId);

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          index="02"
          eyebrow="Technical Capabilities"
          title="Tools, languages, and systems I build with."
          description="Organized across full-stack engineering, databases, data processing, and applied machine learning — accurately reflecting hands-on project work."
        />

        {/* Interactive Category Filter Bar */}
        <div
          className="mb-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter technical skills by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === 'all'}
            onClick={() => setSelectedId('all')}
            className={cn(
              'min-h-[44px] rounded-full border px-4 py-2 font-mono text-xs transition-all',
              selectedId === 'all'
                ? 'border-ivory bg-ivory font-semibold text-obsidian'
                : 'border-ivory/12 bg-graphite/70 text-silver hover:border-ivory/30 hover:text-ivory'
            )}
          >
            All ({skillCategories.length})
          </button>

          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedId === cat.id}
              onClick={() => setSelectedId(cat.id)}
              className={cn(
                'min-h-[44px] rounded-full border px-4 py-2 font-mono text-xs transition-all',
                selectedId === cat.id
                  ? 'border-cobalt bg-cobalt/15 font-semibold text-ivory'
                  : 'border-ivory/12 bg-graphite/70 text-silver hover:border-ivory/30 hover:text-ivory'
              )}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Editorial Bento Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {visibleCategories.map((cat, idx) => {
            const accentColor =
              cat.accent === 'violet'
                ? 'text-violet border-violet/25 bg-violet/10'
                : cat.accent === 'ember'
                ? 'text-ember border-ember/25 bg-ember/10'
                : 'text-cobalt border-cobalt/25 bg-cobalt/10';

            const isWide = selectedId === 'all' && (cat.id === 'ai-ml' || cat.id === 'tools');

            const spotlightTint =
              cat.accent === 'violet'
                ? 'rgba(139, 92, 246, 0.13)'
                : cat.accent === 'ember'
                ? 'rgba(249, 115, 22, 0.13)'
                : 'rgba(59, 130, 246, 0.14)';

            return (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className={cn('group', isWide && 'lg:col-span-2')}
              >
                <SpotlightCard
                  spotlightColor={spotlightTint}
                  className="flex h-full flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <span
                        className={cn(
                          'inline-flex h-9 w-9 items-center justify-center rounded-xl border',
                          accentColor
                        )}
                      >
                        {CATEGORY_ICONS[cat.id]}
                      </span>
                      <span className="font-mono text-xs text-silver/70">{cat.index}</span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-ivory">
                      {cat.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-silver">
                      {cat.tagline}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-ivory/8 pt-5">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-ivory/10 bg-obsidian/70 px-3 py-1.5 font-mono text-xs text-ivory/90 transition-colors group-hover:border-ivory/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
