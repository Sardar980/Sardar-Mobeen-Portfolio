import {
  BarChart3,
  Brain,
  Code2,
  Database,
  Globe,
  Palette,
  Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SKILL_CATEGORIES } from '../data/profile';

const ICON_MAP: Record<string, LucideIcon> = {
  programming: Code2,
  'data-science': BarChart3,
  'machine-learning': Brain,
  databases: Database,
  'web-development': Globe,
  tools: Wrench,
  other: Palette,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 md:py-24"
    >
      <Reveal>
        <span className="section-label">03 · Technical Skills</span>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="skills-heading"
            className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Capabilities &amp; Toolkit
          </h2>
          <p className="max-w-md text-sm text-[var(--text-muted)]">
            Organized by domain without arbitrary proficiency percentages — focused on practical
            languages, libraries, and engineering tools.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((group, idx) => {
          const Icon = ICON_MAP[group.id] || Code2;
          return (
            <Reveal
              key={group.id}
              delay={idx * 0.05}
              className={idx === SKILL_CATEGORIES.length - 1 ? 'sm:col-span-2 lg:col-span-3' : ''}
            >
              <article className="surface-glass-interactive h-full rounded-2xl p-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-gradient-to-br from-sky-500/15 to-indigo-500/15 text-[var(--accent-cyan)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      {group.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">{group.subtitle}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
