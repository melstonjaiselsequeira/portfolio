import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, ArrowUpRight, CheckCircle2, Github, Layers, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-ivory/15 bg-graphite p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-ivory/10 pb-6">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em]">
                  <span className="text-cobalt">{project.number}</span>
                  <span className="text-ivory/30">/</span>
                  <span className="text-silver">{project.category}</span>
                  <span className="rounded-full border border-ivory/15 bg-obsidian/60 px-2.5 py-0.5 text-[10px] text-ivory/80">
                    {project.status}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold text-ivory sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-silver">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ivory/15 bg-obsidian text-silver transition-colors hover:border-ivory/40 hover:text-ivory"
                aria-label="Close project details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Optional Screenshot */}
            {project.image && (
              <div className="mt-6 overflow-hidden rounded-xl border border-ivory/10 bg-obsidian">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="h-56 w-full object-cover object-top sm:h-64"
                />
              </div>
            )}

            {/* Overview */}
            <div className="mt-6 space-y-3">
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-silver">
                System Overview
              </h4>
              <p className="text-sm leading-relaxed text-ivory/90 sm:text-base">
                {project.overview}
              </p>
            </div>

            {/* Pipeline / Architecture Flow */}
            <div className="mt-6 rounded-xl border border-ivory/10 bg-obsidian/70 p-4">
              <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-silver">
                <Layers className="h-3.5 w-3.5 text-cobalt" />
                <span>Workflow Architecture</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {project.architectureNodes.map((node, i) => (
                  <React.Fragment key={node}>
                    <span className="rounded-lg border border-ivory/10 bg-graphite px-3 py-1.5 font-mono text-xs text-ivory">
                      {node}
                    </span>
                    {i < project.architectureNodes.length - 1 && (
                      <span className="font-mono text-xs text-cobalt">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Key Features */}
            <div className="mt-6">
              <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-silver">
                Key Capabilities
              </h4>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 rounded-lg border border-ivory/8 bg-obsidian/40 p-3 text-sm text-ivory/85"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Prototype Caveat (e.g., TerraWatch AI) */}
            {project.caveat && (
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-ember/30 bg-ember/10 p-4 text-sm text-ivory/90">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                <p>{project.caveat}</p>
              </div>
            )}

            {/* Tech Stack */}
            <div className="mt-6">
              <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-silver">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-ivory/12 bg-obsidian px-3 py-1 font-mono text-xs text-silver"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Verified External Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-ivory/10 pt-6">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ivory px-5 py-2.5 text-sm font-semibold text-obsidian transition-colors hover:bg-cobalt hover:text-ivory"
                >
                  <span>Open Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-ivory/20 bg-obsidian px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  <Github className="h-4 w-4" />
                  <span>View Source on GitHub</span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
