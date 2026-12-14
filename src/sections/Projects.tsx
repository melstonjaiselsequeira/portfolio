import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ArrowUpRight, Github, Layers, Plus } from 'lucide-react';
import { projects, type ProjectItem } from '../data/projects';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectModal } from '../components/ProjectModal';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { BorderTrail } from '../components/ui/BorderTrail';
import { ActionSpiralMotif } from '../animations/ActionSpiralMotif';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { cn } from '../utils/cn';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  variant: 'featured' | 'split' | 'compact';
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, variant }) => {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);

  // Subtle ref-driven 3D tilt (zero React state re-renders)
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(1200px) rotateX(${(-y * 4.5).toFixed(
      2
    )}deg) rotateY(${(x * 4.5).toFixed(2)}deg) translateY(-3px)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  const accentBadge =
    project.accent === 'violet'
      ? 'text-violet border-violet/30 bg-violet/10'
      : project.accent === 'ember'
      ? 'text-ember border-ember/30 bg-ember/10'
      : 'text-cobalt border-cobalt/30 bg-cobalt/10';

  const visualPanel = (
    <div className="relative overflow-hidden rounded-xl border border-ivory/10 bg-obsidian">
      {project.image ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <img
            src={project.image}
            alt={`${project.title} interface preview`}
            width={1200}
            height={750}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/10 to-transparent" />
        </div>
      ) : (
        /* Clean architectural pipeline visualization for prototypes without bundled static screenshots */
        <div className="bg-editorial-grid relative flex aspect-[16/10] w-full flex-col justify-between p-5 sm:p-6">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-cobalt" />
              <span>System Architecture</span>
            </span>
            <span>SYS // {project.number}</span>
          </div>

          <div className="my-auto grid grid-cols-2 gap-2.5 py-4">
            {project.architectureNodes.map((node, i) => (
              <div
                key={node}
                className="rounded-lg border border-ivory/10 bg-graphite/90 px-3 py-2.5"
              >
                <span className="block font-mono text-[10px] text-cobalt">
                  STEP 0{i + 1}
                </span>
                <span className="mt-0.5 block text-xs font-medium text-ivory">{node}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] text-silver/70">
            <span>{project.category}</span>
            <span>{project.status}</span>
          </div>
        </div>
      )}
    </div>
  );

  const spotlightTint =
    project.accent === 'violet'
      ? 'rgba(139, 92, 246, 0.14)'
      : project.accent === 'ember'
      ? 'rgba(249, 115, 22, 0.14)'
      : 'rgba(59, 130, 246, 0.15)';

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ willChange: 'transform' }}
      className="group relative rounded-2xl"
    >
      <SpotlightCard
        spotlightColor={spotlightTint}
        className="h-full rounded-2xl p-5 sm:p-7"
      >
        {variant === 'featured' && <BorderTrail size={110} duration={9} />}
        <div
          className={cn(
            'h-full',
            variant === 'featured' && 'grid grid-cols-1 items-center gap-8 lg:grid-cols-12',
            variant === 'split' && 'flex flex-col justify-between gap-6',
            variant === 'compact' && 'flex flex-col justify-between gap-5'
          )}
        >
      {/* Visual Side */}
      <div
        className={cn(
          variant === 'featured' && 'lg:col-span-7',
          'cursor-pointer'
        )}
        onClick={() => onSelect(project)}
        data-cursor="interactive"
      >
        {visualPanel}
      </div>

      {/* Content Side */}
      <div
        className={cn(
          'flex flex-col justify-between',
          variant === 'featured' && 'lg:col-span-5'
        )}
      >
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 font-mono text-xs">
              <span className="text-cobalt">{project.number}</span>
              <span className="text-ivory/25">/</span>
              <span className="text-silver">{project.category}</span>
            </div>
            <span
              className={cn(
                'rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider',
                accentBadge
              )}
            >
              {project.status}
            </span>
          </div>

          <h3 className="font-display text-2xl font-bold text-ivory transition-colors group-hover:text-cobalt sm:text-[26px]">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-xs text-silver">{project.subtitle}</p>

          <p className="mt-4 text-sm leading-relaxed text-ivory/85">
            {project.summary}
          </p>

          {project.caveat && (
            <div className="mt-3 flex items-start gap-2 rounded-lg border border-ember/25 bg-ember/10 px-3 py-2 text-xs text-ivory/85">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember" />
              <span>{project.caveat}</span>
            </div>
          )}

          {/* Tech Stack */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, variant === 'compact' ? 5 : 8).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-ivory/10 bg-obsidian/75 px-2.5 py-1 font-mono text-[11px] text-silver"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > (variant === 'compact' ? 5 : 8) && (
              <span className="rounded-md border border-ivory/10 bg-obsidian/75 px-2.5 py-1 font-mono text-[11px] text-cobalt">
                +{project.technologies.length - (variant === 'compact' ? 5 : 8)}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-ivory/8 pt-5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-ivory px-4 py-2 text-xs font-semibold text-obsidian transition-colors hover:bg-cobalt hover:text-ivory"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Case Study</span>
          </button>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-ivory/15 bg-obsidian px-4 py-2 text-xs font-medium text-ivory transition-colors hover:border-cobalt hover:text-cobalt"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-ivory/15 bg-obsidian px-3.5 py-2 text-xs font-medium text-silver transition-colors hover:border-ivory/35 hover:text-ivory"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
      </div>
      </SpotlightCard>
    </motion.article>
  );
};

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const featured = projects[0];
  const splitPair = projects.slice(1, 3);
  const editorialTriad = projects.slice(3, 6);

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <ActionSpiralMotif
        accent="cobalt"
        size={300}
        className="absolute -left-24 top-28 hidden opacity-20 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          index="03"
          eyebrow="Selected Works"
          title="Featured Projects & Prototypes."
          description="Six real-world builds spanning NLP, insider-threat anomaly detection, biometric liveness verification, satellite change detection, and full-stack web apps."
        />

        {/* 1. Hero Wide Featured Project */}
        <div className="space-y-6">
          <ProjectCard project={featured} onSelect={setSelectedProject} variant="featured" />

          {/* 2. Asymmetric 2-Column Split Pair (Sentinel Guard & LiveShield) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {splitPair.map((proj) => (
              <ProjectCard
                key={proj.id}
                project={proj}
                onSelect={setSelectedProject}
                variant="split"
              />
            ))}
          </div>

          {/* 3. Editorial 3-Column Triad (ExpenseFlow, TerraWatch AI, OBSERA-Health) */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {editorialTriad.map((proj) => (
              <ProjectCard
                key={proj.id}
                project={proj}
                onSelect={setSelectedProject}
                variant="compact"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Expandable Case Study Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};
