import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Download,
  ExternalLink,
  FileArchive,
  Globe,
  Layers,
  Palette,
  ShieldCheck,
  Target,
  Wrench,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import type { CaseStudyDocument } from '../data/caseStudies';
import { resolveAssetUrl } from '../utils/assets';
import { GitHubIcon } from './BrandIcons';
import { ProjectArtwork } from './ProjectArtwork';

interface CaseStudyModalProps {
  caseStudy: CaseStudyDocument | null;
  onClose: () => void;
  onNavigate?: (direction: 'prev' | 'next') => void;
}

export function CaseStudyModal({ caseStudy, onClose, onNavigate }: CaseStudyModalProps) {
  useEffect(() => {
    if (!caseStudy) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onNavigate) onNavigate('prev');
      if (e.key === 'ArrowRight' && onNavigate) onNavigate('next');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [caseStudy, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {caseStudy && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="surface-glass relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-5 sm:p-8"
          >
            {/* Header Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/35 bg-violet-500/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase text-[var(--accent-cyan)]">
                    <BookOpen className="h-3 w-3" />
                    Case Study #{caseStudy.slotNumber}
                  </span>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] text-[var(--text-secondary)]">
                    {caseStudy.category}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                      caseStudy.status.startsWith('Live')
                        ? 'border-emerald-400/35 bg-emerald-500/12 text-emerald-300'
                        : 'border-violet-400/35 bg-violet-500/10 text-[var(--accent-cyan)]'
                    }`}
                  >
                    {caseStudy.status}
                  </span>
                </div>
                <h2
                  id="case-study-modal-title"
                  className="mt-2.5 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
                >
                  {caseStudy.title}
                </h2>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {onNavigate && (
                  <>
                    <button
                      type="button"
                      onClick={() => onNavigate('prev')}
                      aria-label="Previous case study"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('next')}
                      aria-label="Next case study"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated-solid)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* 10 Structured Case Study Sections */}
            <div className="mt-6 space-y-6">
              {/* 1. Project Overview */}
              <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 p-4 sm:p-5">
                <h3 className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--accent-cyan)]">
                  <Layers className="h-3.5 w-3.5" /> 01. Project Overview
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {caseStudy.overview}
                </p>
              </section>

              {/* 2 & 3. Problem/Objective + Solution/Implementation */}
              <div className="grid gap-4 md:grid-cols-2">
                <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 p-4 sm:p-5">
                  <h3 className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--accent-cyan)]">
                    <Target className="h-3.5 w-3.5" /> 02. Problem &amp; Objective
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {caseStudy.problemAndObjective}
                  </p>
                </section>

                <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 p-4 sm:p-5">
                  <h3 className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--accent-cyan)]">
                    <Cpu className="h-3.5 w-3.5" /> 03. Solution &amp; Implementation
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {caseStudy.solutionAndImplementation}
                  </p>
                </section>
              </div>

              {/* 4. Main Features */}
              <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 p-4 sm:p-5">
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--accent-cyan)]">
                  04. Main Features
                </h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {caseStudy.mainFeatures.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 5 & 6. Technologies Used + UI/UX & Design Approach */}
              <div className="grid gap-4 md:grid-cols-2">
                <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 p-4 sm:p-5">
                  <h3 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--accent-cyan)]">
                    05. Technologies Used
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {caseStudy.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[var(--border-subtle)] bg-black/20 px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>

                <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 p-4 sm:p-5">
                  <h3 className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--accent-cyan)]">
                    <Palette className="h-3.5 w-3.5" /> 06. UI/UX &amp; Design Approach
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {caseStudy.designApproach}
                  </p>
                </section>
              </div>

              {/* 7. Screenshots & Relevant Media */}
              <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 p-4 sm:p-5">
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--accent-cyan)]">
                  07. Screenshots &amp; Relevant Media
                </h3>
                <p className="mt-1.5 text-xs text-[var(--text-muted)]">{caseStudy.mediaSummary}</p>

                <div className="mt-3">
                  <ProjectArtwork
                    variant={caseStudy.project.artwork}
                    coverImage={
                      caseStudy.project.coverImage
                        ? resolveAssetUrl(caseStudy.project.coverImage)
                        : undefined
                    }
                    coverMode={caseStudy.project.coverMode}
                    brandAccent={caseStudy.project.brandAccent}
                    brandLabel={caseStudy.title}
                    brandTagline={caseStudy.project.coverTagline || caseStudy.category}
                    alt={`${caseStudy.title} visual showcase`}
                  />
                </div>

                {caseStudy.project.galleryImages && caseStudy.project.galleryImages.length > 0 && (
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {caseStudy.project.galleryImages.map((img) => (
                      <figure
                        key={img.src}
                        className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-black/25"
                      >
                        <img
                          src={resolveAssetUrl(img.src)}
                          alt={img.caption}
                          loading="lazy"
                          className="h-40 w-full object-cover object-top"
                        />
                        <figcaption className="px-3 py-2 text-[11px] text-[var(--text-muted)]">
                          {img.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </section>

              {/* 8 & 9. Development Challenges + Results & Current Project Status */}
              <div className="grid gap-4 md:grid-cols-2">
                <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 p-4 sm:p-5">
                  <h3 className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--accent-cyan)]">
                    <Wrench className="h-3.5 w-3.5" /> 08. Development Challenges
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm text-[var(--text-secondary)]">
                    {caseStudy.developmentChallenges.map((ch) => (
                      <li key={ch} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                        <span>{ch}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 p-4 sm:p-5">
                  <h3 className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--accent-cyan)]">
                    <ShieldCheck className="h-3.5 w-3.5" /> 09. Results &amp; Current Project Status
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {caseStudy.resultsAndStatus}
                  </p>
                  {caseStudy.project.disclaimer && (
                    <p className="mt-2.5 flex items-start gap-1.5 rounded-lg border border-amber-400/25 bg-amber-500/8 p-2.5 text-xs text-[var(--text-secondary)]">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                      <span>{caseStudy.project.disclaimer}</span>
                    </p>
                  )}
                  <p className="mt-2.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
                    {caseStudy.metricsDisclosure}
                  </p>
                </section>
              </div>

              {/* 10. Verified Links */}
              <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/55 p-4 sm:p-5">
                <h3 className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--accent-cyan)]">
                  10. Verified Links &amp; Artifacts
                </h3>
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  {caseStudy.project.liveDemoUrl && (
                    <a
                      href={caseStudy.project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary !px-4 !py-2 !text-xs"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Visit Live App
                      <ExternalLink className="h-3 w-3 opacity-80" />
                    </a>
                  )}
                  {caseStudy.project.githubUrl && (
                    <a
                      href={caseStudy.project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary !px-3.5 !py-2 !text-xs"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      GitHub Repository
                      <ExternalLink className="h-3 w-3 opacity-80" />
                    </a>
                  )}
                  {caseStudy.project.releaseUrl && (
                    <a
                      href={caseStudy.project.releaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary !px-3.5 !py-2 !text-xs"
                    >
                      <FileArchive className="h-3.5 w-3.5" />
                      GitHub Release
                    </a>
                  )}
                  {caseStudy.project.androidApkUrl && (
                    <a
                      href={caseStudy.project.androidApkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary !px-3.5 !py-2 !text-xs"
                    >
                      <Download className="h-3.5 w-3.5 text-emerald-400" />
                      {caseStudy.project.androidApkLabel || 'Download Android APK'}
                    </a>
                  )}
                  {!caseStudy.project.liveDemoUrl &&
                    !caseStudy.project.githubUrl &&
                    !caseStudy.project.releaseUrl && (
                      <span className="rounded-xl border border-dashed border-[var(--border-subtle)] px-3.5 py-2 text-xs text-[var(--text-muted)]">
                        Concept / Planned — no public GitHub repository or live deployment published yet.
                      </span>
                    )}
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
