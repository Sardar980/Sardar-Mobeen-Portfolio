import { BrainCircuit, Code2, Compass, Target } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { ABOUT_PARAGRAPHS, PROFILE } from '../data/profile';
import { resolveAssetUrl } from '../utils/assets';

const FOCUS_PILLARS = [
  {
    icon: Code2,
    title: 'Full-Stack & Web Systems',
    desc: 'Building responsive SaaS dashboards, ERP/LMS platforms, PWAs, and clean TypeScript codebases deployed on Vercel.',
  },
  {
    icon: BrainCircuit,
    title: 'Data Science & ML Focus',
    desc: 'Applied Python, Pandas, NumPy, Scikit-learn, biostatistics, and supervised/unsupervised modeling across 16+ analytical repos.',
  },
  {
    icon: Target,
    title: '3D, Canvas & Android AR',
    desc: 'Creating interactive Three.js worlds, offline arcade platforms, and signed ARCore Android builds.',
  },
  {
    icon: Compass,
    title: 'Verified Continuous Learning',
    desc: 'Backed by 14 original Coursera certificates from IBM and Johns Hopkins University alongside operational discipline from POF.',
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
          <span className="section-label">About Me</span>
          <h2
            id="about-heading"
            className="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Engineering discipline meets creative execution.
          </h2>

          {/* Consistent real profile portrait presentation in About */}
          <div className="surface-glass mt-6 flex items-center gap-4 rounded-2xl p-3.5">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-violet-400/30 bg-[#0e0e18]">
              <img
                src={resolveAssetUrl(PROFILE.profileImage)}
                alt={`${PROFILE.fullName} portrait`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-base font-semibold text-[var(--text-primary)]">
                {PROFILE.fullName}
              </p>
              <p className="truncate font-mono text-[10px] tracking-[0.1em] uppercase text-[var(--accent-cyan)]">
                Mobeen Digital Solutions
              </p>
              <p className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
                {PROFILE.location}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
            {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2.5 text-xs">
            <span className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2 text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">University:</strong>{' '}
              {PROFILE.university}
            </span>
            <span className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2 text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">CGPA:</strong> {PROFILE.cgpa}
            </span>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {FOCUS_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={idx * 0.06}>
                <article className="surface-glass-interactive h-full rounded-2xl p-6">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/12 text-[var(--accent-cyan)]">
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
