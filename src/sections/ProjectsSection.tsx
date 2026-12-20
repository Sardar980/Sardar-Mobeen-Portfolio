import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, ChevronUp, ExternalLink, Layers } from 'lucide-react';
import { useMemo, useState } from 'react';
import { GitHubIcon } from '../components/BrandIcons';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { Reveal } from '../components/Reveal';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const base =
      activeCategory === 'All'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === activeCategory);
    if (activeCategory === 'All' && !showAll) {
      return base.filter((p) => p.featured);
    }
    return base;
  }, [activeCategory, showAll]);

  const hiddenCount = PROJECTS.length - PROJECTS.filter((p) => p.featured).length;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 md:py-24"
    >
      <Reveal>
        <span className="section-label">04 · Featured Projects</span>
        <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="projects-heading"
              className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Selected Work &amp; Repositories
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
              Real public repositories from <span className="font-mono text-[var(--accent-cyan)]">Sardar980</span>{' '}
              alongside upcoming AI concepts — clearly labeled by completion status.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2 text-xs text-[var(--text-secondary)]">
            <Layers className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            <span>
              <strong className="text-[var(--text-primary)]">14</strong> GitHub Repos ·{' '}
              <strong className="text-[var(--text-primary)]">2</strong> Planned Concepts
            </span>
          </div>
        </div>

        {/* Category filters */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === 'All'
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === category).length;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? 'border-sky-400/45 bg-sky-500/15 text-[var(--accent-cyan)] shadow-[0_0_20px_-8px_rgba(56,189,248,0.5)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {category}
                <span className="ml-1.5 font-mono text-[11px] opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Project cards grid */}
      <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="surface-glass-interactive group flex h-full flex-col rounded-2xl p-4"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="block cursor-pointer text-left"
                aria-label={`Open details for ${project.title}`}
              >
                <div className="relative overflow-hidden rounded-xl">
                  <ProjectArtwork
                    variant={project.artwork}
                    className="transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-md border border-white/15 bg-black/65 px-2 py-0.5 font-mono text-[10px] font-medium text-sky-300 backdrop-blur-md">
                    {project.slotNumber}
                  </span>
                  <span
                    className={`absolute top-2.5 right-2.5 rounded-md border px-2 py-0.5 text-[10px] font-medium backdrop-blur-md ${
                      project.status === 'Concept / Planned'
                        ? 'border-indigo-400/35 bg-indigo-950/80 text-indigo-200'
                        : 'border-sky-400/35 bg-slate-950/80 text-sky-200'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
              </button>

              <div className="mt-4 flex flex-1 flex-col">
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--accent-cyan)]">
                  {project.category}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="mt-1 cursor-pointer text-left font-display text-lg leading-snug font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-cyan)]"
                >
                  {project.title}
                </button>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[var(--text-muted)]">
                  {project.shortDescription}
                </p>

                <div className="mt-4 mb-5 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-cyan)]"
                  >
                    Details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      GitHub
                      <ExternalLink className="h-3 w-3 opacity-70" />
                    </a>
                  ) : (
                    <span className="rounded-lg border border-dashed border-[var(--border-subtle)] px-2.5 py-1 text-[10px] font-medium text-[var(--text-muted)]">
                      Concept Only
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Expand/collapse remaining verified repositories */}
      {activeCategory === 'All' && hiddenCount > 0 && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="btn-secondary"
          >
            {showAll ? (
              <>
                Show Flagship 9 Only
                <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                Show {hiddenCount} More Verified GitHub Projects (10–16)
                <ChevronDown className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
