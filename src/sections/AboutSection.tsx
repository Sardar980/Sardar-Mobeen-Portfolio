import { BrainCircuit, Code2, Compass, Target } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { ABOUT_PARAGRAPHS, PROFILE } from '../data/profile';

const FOCUS_PILLARS = [
  {
    icon: Code2,
    title: 'Software Engineering Roots',
    desc: 'Trained in structured problem solving, database design, web technologies, and maintainable code practices.',
  },
  {
    icon: BrainCircuit,
    title: 'Data Science & ML Focus',
    desc: 'Hands-on exploration with Python, Pandas, NumPy, Scikit-learn, statistical testing, and predictive modeling.',
  },
  {
    icon: Target,
    title: 'Continuous Learning',
    desc: 'Strengthening foundations through verified IBM and Johns Hopkins University credentials on Coursera.',
  },
  {
    icon: Compass,
    title: 'Practical Discipline',
    desc: 'Bringing real-world observation, safety awareness, and dependable reporting habits into technical teams.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 md:py-24"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <Reveal className="lg:col-span-5">
          <span className="section-label">01 · About Me</span>
          <h2
            id="about-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Engineering discipline meets analytical curiosity.
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
            {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3 text-xs">
            <span className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2 text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">University:</strong>{' '}
              {PROFILE.university}
            </span>
            <span className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2 text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">Base:</strong> {PROFILE.location}
            </span>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {FOCUS_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={idx * 0.06}>
                <article className="surface-glass-interactive h-full rounded-2xl p-6">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-[var(--accent-cyan)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {pillar.desc}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
