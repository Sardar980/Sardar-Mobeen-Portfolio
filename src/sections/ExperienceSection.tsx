import { Building2, Calendar, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { EXPERIENCE } from '../data/profile';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 md:py-24"
    >
      <Reveal>
        <span className="section-label">06 · Experience</span>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="experience-heading"
            className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Professional Experience
          </h2>
          <p className="max-w-md text-sm text-[var(--text-muted)]">
            Operational workplace experience presented accurately and transparently.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 space-y-6">
        {EXPERIENCE.map((item, idx) => (
          <Reveal key={item.organization} delay={idx * 0.08}>
            <article className="surface-glass-interactive rounded-3xl p-6 sm:p-8">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/10 text-[var(--accent-cyan)]">
                    <ShieldAlert className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                      {item.role}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)]">
                      <Building2 className="h-4 w-4 text-[var(--accent-cyan)]" />
                      {item.organization}
                    </p>
                  </div>
                </div>

                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-1.5 font-mono text-xs text-[var(--accent-cyan)]">
                  <Calendar className="h-3.5 w-3.5" />
                  {item.period}
                </span>
              </div>

              <p className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-3 text-xs leading-relaxed text-[var(--text-muted)]">
                {item.contextNote}
              </p>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {item.responsibilities.map((resp) => (
                  <li
                    key={resp}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
