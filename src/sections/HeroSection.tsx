import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Mail, MapPin, GraduationCap } from 'lucide-react';
import { useState } from 'react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { PROFILE } from '../data/profile';
import type { AssetStatus } from '../hooks/useAssetAvailability';
import { resolveAssetUrl } from '../utils/assets';

interface HeroSectionProps {
  cvStatus: AssetStatus;
  onCvAction: (mode: 'download' | 'view') => void;
  publicRepoCount: number;
}

export function HeroSection({ cvStatus, onCvAction, publicRepoCount }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative mx-auto flex min-h-[92vh] max-w-6xl items-center px-5 pt-28 pb-16 sm:px-6 md:pt-32 md:pb-24"
    >
      <div className="grid w-full items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left copy */}
        <div className="order-2 lg:order-1 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            <span>Hello, I&apos;m</span>
            <span className="text-[var(--text-muted)]">·</span>
            <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
              <MapPin className="h-3 w-3 text-[var(--accent-cyan)]" />
              {PROFILE.location}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-4xl leading-[1.05] font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl md:text-6xl lg:text-[64px]"
          >
            {PROFILE.fullName}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-2xl font-display text-lg leading-snug font-medium text-gradient-accent sm:text-xl md:text-2xl"
          >
            {PROFILE.displayRole}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
          >
            {PROFILE.shortBio}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="btn-primary"
            >
              View My Projects
              <ArrowDownRight className="h-4 w-4" />
            </button>

            {cvStatus === 'available' ? (
              <a
                href={resolveAssetUrl(PROFILE.cvPath)}
                download={PROFILE.cvDownloadName}
                className="btn-secondary"
              >
                <Download className="h-4 w-4 text-[var(--accent-cyan)]" />
                Download CV
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onCvAction('download')}
                className="btn-secondary"
                title="Europass CV PDF status & setup"
              >
                <Download className="h-4 w-4 text-[var(--accent-cyan)]" />
                Download CV
              </button>
            )}

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="btn-secondary"
            >
              <Mail className="h-4 w-4 text-[var(--accent-cyan)]" />
              Contact Me
            </button>
          </motion.div>

          {/* Social links row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-all hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub Profile
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-all hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <LinkedInIcon className="h-4 w-4 text-sky-400" />
              LinkedIn Profile
            </a>
          </motion.div>

          {/* Subtle real-facts strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-[var(--border-subtle)] pt-6"
          >
            <div>
              <p className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                3.40
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">CGPA / 4.00</p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                {publicRepoCount}
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">Public GitHub Repos</p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                5
              </p>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">Verified Certificates</p>
            </div>
          </motion.div>
        </div>

        {/* Right portrait frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <div className="relative flex items-center justify-center">
            {/* Soft blue ambient glow behind frame */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(99,102,241,0.16) 52%, transparent 74%)',
              }}
            />

            {/* Subtle rotating hairline ring */}
            <div
              aria-hidden="true"
              className="portrait-ring-spin absolute -inset-3 rounded-[2.6rem] border border-dashed border-sky-400/25 sm:-inset-4 sm:rounded-full"
            />

            {/* Portrait frame */}
            <div className="relative h-64 w-64 overflow-hidden rounded-[2rem] border border-sky-400/35 bg-[#090F1B] p-1.5 shadow-[0_30px_70px_-24px_rgba(37,99,235,0.45)] sm:h-80 sm:w-80 sm:rounded-full">
              <div className="relative h-full w-full overflow-hidden rounded-[1.65rem] bg-[#0B1220] sm:rounded-full">
                {!imgError ? (
                  <img
                    src={resolveAssetUrl(PROFILE.profileImage)}
                    alt={`Professional portrait of ${PROFILE.fullName}`}
                    onError={() => setImgError(true)}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950/60 to-slate-950 p-6 text-center">
                    <span className="font-display text-5xl font-bold text-sky-400">MI</span>
                    <p className="mt-2 font-mono text-[11px] text-slate-400">
                      public/assets/profile.jpg
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Grounded academic caption card */}
            <div className="surface-glass absolute -bottom-5 left-1/2 flex w-[92%] -translate-x-1/2 items-center gap-3 rounded-2xl px-4 py-2.5 sm:left-0 sm:w-auto sm:translate-x-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/12 text-[var(--accent-cyan)]">
                <GraduationCap className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                  BS Software Engineering
                </p>
                <p className="truncate text-[11px] text-[var(--text-muted)]">
                  AUST · Class of {PROFILE.graduationYear}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
