import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { EDUCATION } from '../data/profile';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 md:py-24"
    >
      <Reveal>
        <span className="section-label">02 · Education</span>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="education-heading"
            className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Academic Journey
          </h2>
          <p className="max-w-md text-sm text-[var(--text-muted)]">
            Consistent academic progression from pre-engineering foundations to a Software
            Engineering degree.
          </p>
        </div>
      </Reveal>

      <div className="relative mt-10 pl-6 sm:pl-9">
        {/* Timeline vertical beam */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[7px] w-[2px] bg-gradient-to-b from-sky-400 via-blue-500/60 to-transparent sm:left-[11px]"
        />

        <div className="space-y-6">
          {EDUCATION.map((item, idx) => (
            <Reveal key={item.degree} delay={idx * 0.08}>
              <article className="surface-glass-interactive relative rounded-2xl p-6 sm:p-7">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute top-7 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[33px] ${
                    idx === 0
                      ? 'border-sky-400 bg-sky-400/25 shadow-[0_0_16px_rgba(56,189,248,0.65)]'
                      : 'border-[var(--accent-blue)] bg-[var(--bg-primary)]'
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                </span>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[var(--accent-cyan)]">
                        <Calendar className="h-3.5 w-3.5" />
                        {item.period}
                      </span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.location}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                      {item.degree}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)]">
                      <GraduationCap className="h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
                      {item.institution}
                    </p>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
                      {item.details}
                    </p>
                  </div>

                  <div className="shrink-0 rounded-2xl border border-sky-400/25 bg-sky-500/8 px-4 py-3 sm:min-w-[148px] sm:text-right">
                    <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-[var(--text-muted)]">
                      {item.scoreLabel}
                    </p>
                    <p className="mt-0.5 font-display text-xl font-semibold text-[var(--text-primary)]">
                      {item.scoreValue}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
