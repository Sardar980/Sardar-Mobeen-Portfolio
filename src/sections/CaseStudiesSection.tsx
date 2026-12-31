import { ArrowUpRight, BookOpen, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CASE_STUDIES, type CaseStudyDocument } from '../data/caseStudies';
import { PROJECT_CATEGORIES, type ProjectCategory } from '../data/projects';
import { Reveal } from '../components/Reveal';

interface CaseStudiesSectionProps {
  onSelectCaseStudy: (study: CaseStudyDocument) => void;
}

export function CaseStudiesSection({ onSelectCaseStudy }: CaseStudiesSectionProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');

  const normalized = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return CASE_STUDIES.filter((cs) => {
      const catOk = activeCategory === 'All' || cs.category === activeCategory;
      if (!catOk) return false;
      if (!normalized) return true;
      return (
        cs.title.toLowerCase().includes(normalized) ||
        cs.overview.toLowerCase().includes(normalized) ||
        cs.problemAndObjective.toLowerCase().includes(normalized) ||
        cs.technologies.some((t) => t.toLowerCase().includes(normalized)) ||
        cs.slotNumber.includes(normalized)
      );
    });
  }, [activeCategory, normalized]);

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 md:py-24"
    >
      <Reveal>
        <span className="section-label">Engineering Documentation</span>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="case-studies-heading"
              className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Complete Project Case Studies
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
              Structured 10-part engineering documentation for all {CASE_STUDIES.length} portfolio
              projects — covering objectives, architecture, UI/UX approach, challenges, verified
              status, and repository links without fabricated metrics.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-xl border border-violet-400/30 bg-violet-500/10 px-3.5 py-2 text-xs font-medium text-[var(--accent-cyan)]">
            <BookOpen className="h-3.5 w-3.5" />
            {CASE_STUDIES.length} Complete Case Studies
          </span>
        </div>

        {/* Search & Filter */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search case studies by project, problem, or stack…"
              aria-label="Search case studies"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] py-2.5 pr-9 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-cyan)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear case study search"
                className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            Showing <strong className="text-[var(--text-primary)]">{filtered.length}</strong> of{' '}
            {CASE_STUDIES.length} case studies
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? 'border-violet-400/45 bg-violet-500/16 text-[var(--accent-cyan)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </Reveal>

      {filtered.length === 0 ? (
        <div className="surface-glass mt-8 rounded-2xl p-8 text-center">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            No matching case studies found
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCategory('All');
            }}
            className="btn-secondary mt-3"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((study) => (
            <article
              key={study.projectId}
              className="surface-glass-interactive flex h-full flex-col rounded-2xl p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-[var(--accent-cyan)]">
                  CS-{study.slotNumber}
                </span>
                <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
                  {study.category}
                </span>
              </div>

              <h3 className="mt-2.5 font-display text-base font-semibold text-[var(--text-primary)] line-clamp-1">
                {study.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)] line-clamp-2">
                <strong className="text-[var(--text-secondary)]">Objective:</strong>{' '}
                {study.problemAndObjective}
              </p>

              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)] line-clamp-2">
                <strong className="text-[var(--text-secondary)]">Status:</strong>{' '}
                {study.resultsAndStatus}
              </p>

              <div className="mt-3 mb-4 flex flex-wrap gap-1.5">
                {study.technologies.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                <span className="text-[11px] text-[var(--text-muted)]">10-Part Breakdown</span>
                <button
                  type="button"
                  onClick={() => onSelectCaseStudy(study)}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[var(--accent-cyan)] hover:underline"
                >
                  Read Case Study
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
