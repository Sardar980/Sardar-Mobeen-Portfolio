import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Globe,
  Layers,
  Search,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { GitHubIcon } from '../components/BrandIcons';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { Reveal } from '../components/Reveal';
import {
  LIVE_APPLICATIONS,
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { resolveAssetUrl } from '../utils/assets';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const normalizedQuery = query.trim().toLowerCase();

  const matching = useMemo(() => {
    return PROJECTS.filter((p) => {
      const catOk = activeCategory === 'All' || p.category === activeCategory;
      if (!catOk) return false;
      if (!normalizedQuery) return true;
      return (
        p.title.toLowerCase().includes(normalizedQuery) ||
        p.shortDescription.toLowerCase().includes(normalizedQuery) ||
        p.category.toLowerCase().includes(normalizedQuery) ||
        p.technologies.some((t) => t.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [activeCategory, normalizedQuery]);

  const displayed = useMemo(() => {
    if (activeCategory === 'All' && !normalizedQuery && !showAll) {
      return matching.slice(0, 9);
    }
    return matching;
  }, [activeCategory, matching, normalizedQuery, showAll]);

  const remainingCount = matching.length - displayed.length;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 md:py-24"
    >
      <Reveal>
        <span className="section-label">All Projects</span>
        <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="projects-heading"
              className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Complete Project Archive
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
              All meaningful applications, 3D/AR games, ML repositories, and documented concepts
              under <span className="font-mono text-[var(--accent-cyan)]">Sardar980</span> — empty
              and duplicate repos excluded.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs text-[var(--text-secondary)]">
            <Layers className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            <span>
              <strong className="text-[var(--text-primary)]">{PROJECTS.length}</strong> Projects ·{' '}
              <strong className="text-[var(--text-primary)]">{LIVE_APPLICATIONS.length}</strong>{' '}
              Live Apps
            </span>
          </div>
        </div>

        {/* Search input */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects, technologies, or categories…"
              aria-label="Search projects"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] py-2.5 pr-9 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cyan)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            Showing <strong className="text-[var(--text-primary)]">{displayed.length}</strong> of{' '}
            {matching.length} matching projects
          </p>
        </div>

        {/* Category filters */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-5 flex flex-wrap gap-2"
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
                className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? 'border-violet-400/45 bg-violet-500/16 text-[var(--accent-cyan)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {category}
                <span className="ml-1.5 font-mono text-[10px] opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Grid */}
      {displayed.length === 0 ? (
        <div className="surface-glass mt-8 rounded-2xl p-10 text-center">
          <p className="font-display text-lg font-semibold text-[var(--text-primary)]">
            No matching projects found
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Try clearing your search or selecting &ldquo;All&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCategory('All');
            }}
            className="btn-secondary mt-4"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {displayed.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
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
                      coverImage={
                        project.coverImage ? resolveAssetUrl(project.coverImage) : undefined
                      }
                      coverMode={project.coverMode}
                      brandAccent={project.brandAccent}
                      brandLabel={project.title}
                      brandTagline={project.coverTagline || project.category}
                      alt={`${project.title} logo and cover artwork`}
                      className="transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-md border border-white/15 bg-black/70 px-2 py-0.5 font-mono text-[10px] font-medium text-violet-200 backdrop-blur-md">
                      {project.slotNumber}
                    </span>
                    <span
                      className={`absolute top-2.5 right-2.5 rounded-md border px-2 py-0.5 text-[10px] font-medium backdrop-blur-md ${
                        project.status.startsWith('Live')
                          ? 'border-emerald-400/35 bg-emerald-950/80 text-emerald-200'
                          : project.status === 'Concept / Planned'
                            ? 'border-indigo-400/35 bg-indigo-950/80 text-indigo-200'
                            : 'border-violet-400/35 bg-slate-950/80 text-violet-200'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                </button>

                <div className="mt-4 flex flex-1 flex-col">
                  <div className="flex items-center gap-2.5">
                    {project.brandIcon && (
                      <img
                        src={resolveAssetUrl(project.brandIcon)}
                        alt=""
                        loading="lazy"
                        className="h-8 w-8 shrink-0 rounded-lg border border-[var(--border-subtle)] bg-black/40 object-contain p-0.5"
                      />
                    )}
                    <div className="min-w-0">
                      <p
                        className="font-mono text-[10px] tracking-[0.12em] uppercase"
                        style={{ color: project.brandAccent || 'var(--accent-cyan)' }}
                      >
                        {project.category}
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="block w-full cursor-pointer truncate text-left font-display text-[17px] leading-snug font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-cyan)]"
                      >
                        {project.title}
                      </button>
                    </div>
                  </div>
                  <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[var(--text-muted)]">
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

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-cyan)]"
                    >
                      Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    <div className="flex items-center gap-1.5">
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-1.5 text-[11px] font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20"
                        >
                          <Globe className="h-3 w-3" />
                          Live
                        </a>
                      )}
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          GitHub
                          <ExternalLink className="h-2.5 w-2.5 opacity-70" />
                        </a>
                      ) : !project.liveDemoUrl ? (
                        <span className="rounded-lg border border-dashed border-[var(--border-subtle)] px-2.5 py-1 text-[10px] font-medium text-[var(--text-muted)]">
                          Concept
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {activeCategory === 'All' && !normalizedQuery && (remainingCount > 0 || showAll) && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="btn-secondary"
          >
            {showAll ? (
              <>
                Show Top 9 Flagship Projects
                <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                Show All {PROJECTS.length} Projects (+{remainingCount} More)
                <ChevronDown className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
}
