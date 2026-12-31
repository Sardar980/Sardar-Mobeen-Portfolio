import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  FileArchive,
  Globe,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectItem } from '../data/projects';
import { resolveAssetUrl } from '../utils/assets';
import { GitHubIcon } from './BrandIcons';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenCaseStudy?: (projectId: string) => void;
}

export function ProjectModal({ project, onClose, onOpenCaseStudy }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="surface-glass relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-5 sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated-solid)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] sm:top-5 sm:right-5"
            >
              <X className="h-4 w-4" />
            </button>

            <ProjectArtwork
              variant={project.artwork}
              coverImage={project.coverImage ? resolveAssetUrl(project.coverImage) : undefined}
              coverMode={project.coverMode}
              brandAccent={project.brandAccent}
              brandLabel={project.title}
              brandTagline={project.coverTagline || project.category}
              alt={`${project.title} cover artwork`}
              className="mb-5"
            />

            <div className="flex flex-wrap items-center gap-2">
              {project.brandIcon && (
                <img
                  src={resolveAssetUrl(project.brandIcon)}
                  alt=""
                  className="h-7 w-7 rounded-lg border border-[var(--border-subtle)] bg-black/40 object-contain p-0.5"
                />
              )}
              <span className="font-mono text-xs text-[var(--accent-cyan)]">
                #{project.slotNumber}
              </span>
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-secondary)]">
                {project.category}
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                  project.status.startsWith('Live')
                    ? 'border-emerald-400/35 bg-emerald-500/12 text-emerald-300'
                    : 'border-violet-400/35 bg-violet-500/10 text-[var(--accent-cyan)]'
                }`}
              >
                {project.status}
              </span>
              {project.updatedDate && (
                <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                  <Calendar className="h-3 w-3" />
                  {project.updatedDate}
                </span>
              )}
            </div>

            <h2
              id="project-modal-title"
              className="mt-3 pr-8 font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl"
            >
              {project.title}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.fullDescription}
            </p>

            {project.artifactName && (
              <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
                <FileArchive className="h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
                <span>
                  Repository file:{' '}
                  <code className="font-mono text-[var(--text-primary)]">
                    {project.artifactName}
                  </code>
                </span>
              </div>
            )}

            {project.packageName && (
              <div className="mt-4 grid gap-2 rounded-xl border border-emerald-400/25 bg-emerald-950/25 p-3.5 text-xs sm:grid-cols-2">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    Android Package &amp; Release
                  </span>
                  <p className="mt-0.5 font-mono text-[12px] text-[var(--text-primary)]">
                    {project.packageName} {project.version ? `(${project.version})` : ''}
                  </p>
                </div>
                {project.apkSize && (
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Signed APK Size
                    </span>
                    <p className="mt-0.5 font-mono text-[12px] text-[var(--text-primary)]">
                      {project.apkSize}
                    </p>
                  </div>
                )}
                {project.apkSha256 && (
                  <div className="sm:col-span-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Verified SHA-256 Checksum
                    </span>
                    <p className="mt-0.5 break-all font-mono text-[11px] text-emerald-300">
                      {project.apkSha256}
                    </p>
                  </div>
                )}
              </div>
            )}

            {project.galleryImages && project.galleryImages.length > 0 && (
              <div className="mt-5">
                <h3 className="font-mono text-[11px] tracking-[0.12em] uppercase text-[var(--text-muted)]">
                  Application Screenshots
                </h3>
                <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                  {project.galleryImages.map((img) => (
                    <figure
                      key={img.src}
                      className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-black/25"
                    >
                      <img
                        src={resolveAssetUrl(img.src)}
                        alt={img.caption}
                        loading="lazy"
                        className="h-36 w-full object-cover object-top"
                      />
                      <figcaption className="px-2.5 py-1.5 text-[11px] text-[var(--text-muted)]">
                        {img.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}

            {project.disclaimer && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-400/30 bg-amber-500/8 px-3.5 py-3 text-xs leading-relaxed">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span className="text-[var(--text-secondary)]">{project.disclaimer}</span>
              </div>
            )}

            <div className="mt-5">
              <h3 className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] uppercase text-[var(--text-muted)]">
                <Sparkles className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                Project Highlights
              </h3>
              <ul className="mt-2.5 space-y-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <h3 className="font-mono text-[11px] tracking-[0.12em] uppercase text-[var(--text-muted)]">
                Technologies &amp; Methods
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
              {onOpenCaseStudy && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCaseStudy(project.id);
                  }}
                  className="btn-secondary cursor-pointer"
                >
                  <Sparkles className="h-4 w-4 text-[var(--accent-cyan)]" />
                  Read Full Case Study
                </button>
              )}

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <Globe className="h-4 w-4" />
                  Open Live App
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                </a>
              )}

              {project.androidApkUrl && (
                <a
                  href={project.androidApkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Download className="h-4 w-4 text-[var(--accent-cyan)]" />
                  {project.androidApkLabel || 'Download Android APK'}
                </a>
              )}

              {project.androidApkPreviewUrl && (
                <a
                  href={project.androidApkPreviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <ExternalLink className="h-4 w-4 text-emerald-400" />
                  Preview APK on Drive
                </a>
              )}

              {project.releaseUrl && (
                <a
                  href={project.releaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <FileArchive className="h-4 w-4" />
                  View GitHub Release
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                </a>
              )}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={project.liveDemoUrl ? 'btn-secondary' : 'btn-primary'}
                >
                  <GitHubIcon className="h-4 w-4" />
                  View Source on GitHub
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                </a>
              ) : !project.liveDemoUrl ? (
                <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2.5 text-xs font-medium text-[var(--text-muted)]">
                  GitHub repository link not published yet
                </span>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
