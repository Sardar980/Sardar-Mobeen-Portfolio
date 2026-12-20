import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Loader2,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { PROFILE } from '../data/profile';
import type { AssetStatus } from '../hooks/useAssetAvailability';
import { resolveAssetUrl } from '../utils/assets';

interface EuropassCvSectionProps {
  cvStatus: AssetStatus;
  onCvAction: (mode: 'view' | 'download') => void;
  onOpenPreview: () => void;
}

export function EuropassCvSection({
  cvStatus,
  onCvAction,
  onOpenPreview,
}: EuropassCvSectionProps) {
  const cvUrl = resolveAssetUrl(PROFILE.cvPath);
  const isAvailable = cvStatus === 'available';

  return (
    <section
      id="cv"
      aria-labelledby="cv-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 sm:px-6 md:py-20"
    >
      <Reveal>
        <div className="surface-glass relative overflow-hidden rounded-3xl p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-[90px]"
            style={{
              background:
                'radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(99,102,241,0.12) 60%, transparent 78%)',
            }}
          />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="section-label">Europass Curriculum Vitae</span>
              <h2
                id="cv-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                Review my latest Europass CV
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
                Access the original uploaded Europass CV in standard European PDF format — open it
                directly in a new tab or download it with a clean professional filename.
              </p>

              {/* Dynamic asset status badge */}
              <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2 text-xs">
                {cvStatus === 'checking' && (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--accent-cyan)]" />
                    <span className="text-[var(--text-muted)]">Checking CV PDF availability…</span>
                  </>
                )}
                {isAvailable && (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-[var(--text-secondary)]">
                      Original PDF verified —{' '}
                      <code className="font-mono text-[var(--text-primary)]">
                        {PROFILE.cvDownloadName}
                      </code>
                    </span>
                  </>
                )}
                {cvStatus === 'missing' && (
                  <>
                    <AlertCircle className="h-3.5 w-3.5 text-amber-400" />
                    <span className="text-[var(--text-secondary)]">
                      File missing — add it at{' '}
                      <code className="font-mono text-[var(--accent-cyan)]">
                        public/{PROFILE.cvPath}
                      </code>
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-5 lg:flex-col lg:items-end">
              {isAvailable ? (
                <>
                  <a
                    href={cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full whitespace-nowrap sm:w-auto lg:min-w-[240px]"
                  >
                    <FileText className="h-4 w-4 shrink-0" />
                    View Europass CV
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" />
                  </a>

                  <a
                    href={cvUrl}
                    download={PROFILE.cvDownloadName}
                    className="btn-secondary w-full whitespace-nowrap sm:w-auto lg:min-w-[240px]"
                  >
                    <Download className="h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
                    Download Europass CV
                  </a>

                  <button
                    type="button"
                    onClick={onOpenPreview}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 px-2 py-1 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent-cyan)]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview PDF inside page
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => onCvAction('view')}
                    className="btn-primary w-full whitespace-nowrap sm:w-auto lg:min-w-[240px]"
                  >
                    <FileText className="h-4 w-4 shrink-0" />
                    View Europass CV
                  </button>
                  <button
                    type="button"
                    onClick={() => onCvAction('download')}
                    className="btn-secondary w-full whitespace-nowrap sm:w-auto lg:min-w-[240px]"
                  >
                    <Download className="h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
                    Download Europass CV
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
