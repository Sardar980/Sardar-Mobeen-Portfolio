import { BookOpen, Calendar, ExternalLink, FileCode2 } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { ARTICLES } from '../data/articles';

export function ArticlesSection() {
  return (
    <section
      id="articles"
      aria-labelledby="articles-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 md:py-24"
    >
      <Reveal>
        <span className="section-label">Articles &amp; Publications</span>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="articles-heading"
              className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Technical Write-Ups &amp; Reports
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
              Original capstone reports, architecture guides, and production release documentation
              hosted inside my public GitHub repositories (transparently labeled as repository docs,
              not external journal publications).
            </p>
          </div>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {ARTICLES.map((article, idx) => (
          <Reveal key={article.id} delay={idx * 0.05}>
            <article className="surface-glass-interactive flex h-full flex-col rounded-2xl p-6">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/12 px-2.5 py-0.5 text-[10px] font-semibold uppercase text-[var(--accent-cyan)]">
                  <BookOpen className="h-3 w-3" />
                  {article.type}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--text-muted)]">
                  <Calendar className="h-3 w-3" />
                  {article.date}
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg leading-snug font-semibold text-[var(--text-primary)]">
                {article.title}
              </h3>

              <p className="mt-2 mb-4 text-xs leading-relaxed text-[var(--text-muted)]">
                {article.summary}
              </p>

              <div className="mb-5 flex flex-wrap gap-1.5">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] text-[var(--text-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
                <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                  <FileCode2 className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                  {article.sourceLabel}
                </span>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-cyan)] hover:underline"
                >
                  Read Docs
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
