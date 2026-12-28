import {
  AlertCircle,
  Award,
  Calendar,
  Download,
  ExternalLink,
  Eye,
  ShieldCheck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Reveal } from '../components/Reveal';
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATES,
  type CertificateCategory,
  type CertificateItem,
} from '../data/certificates';
import { usePdfAvailability } from '../hooks/useAssetAvailability';
import { resolveAssetUrl } from '../utils/assets';

interface CertificationsSectionProps {
  onSelectCertificate: (certificate: CertificateItem) => void;
}

interface CertificateCardProps {
  cert: CertificateItem;
  delay: number;
  onSelectCertificate: (certificate: CertificateItem) => void;
}

function CertificateCard({
  cert,
  delay,
  onSelectCertificate,
}: CertificateCardProps) {
  const pdfStatus = usePdfAvailability(cert.pdfPath);
  const [thumbFailed, setThumbFailed] = useState(false);

  const pdfUrl = resolveAssetUrl(cert.pdfPath);
  const thumbUrl = resolveAssetUrl(cert.thumbnailPath);
  const isAvailable = pdfStatus === 'available';

  return (
    <Reveal delay={delay}>
      <article className="surface-glass-interactive group flex h-full flex-col rounded-2xl p-5">
        <button
          type="button"
          onClick={() => onSelectCertificate(cert)}
          aria-label={`Preview ${cert.title}`}
          className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-white text-left"
        >
          {!thumbFailed ? (
            <img
              src={thumbUrl}
              alt={`${cert.title} certificate issued by ${cert.issuer}`}
              loading="lazy"
              decoding="async"
              onError={() => setThumbFailed(true)}
              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#12121f] p-6 text-center">
              <Award className="mb-2 h-8 w-8 text-[var(--accent-cyan)]" />
              <p className="text-xs font-medium text-slate-300">{cert.issuer}</p>
            </div>
          )}

          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 bg-gradient-to-b from-black/70 via-black/20 to-transparent p-2.5">
            <span className="inline-flex items-center gap-1 rounded-full border border-violet-300/40 bg-black/75 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide uppercase text-violet-200 backdrop-blur-md">
              <ShieldCheck className="h-3 w-3" />
              Verified
            </span>
            {cert.coursesCount && (
              <span className="rounded-full border border-white/15 bg-black/75 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur-md">
                {cert.coursesCount}
              </span>
            )}
          </div>
        </button>

        <div className="mt-4 flex flex-1 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-medium text-[var(--accent-cyan)]">{cert.issuer}</p>
            <span className="font-mono text-[10px] text-[var(--text-muted)]">
              {cert.credentialId}
            </span>
          </div>

          <h3 className="mt-1.5 font-display text-base leading-snug font-semibold text-[var(--text-primary)]">
            {cert.title}
          </h3>

          <p className="mt-2 mb-4 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
            <Calendar className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            {cert.completedDate}
          </p>

          {pdfStatus === 'missing' && (
            <div className="mb-3 flex items-start gap-2 rounded-xl border border-amber-400/30 bg-amber-500/8 px-3 py-2 text-[11px] text-[var(--text-secondary)]">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
              <span>NEEDS USER FILE: public/{cert.pdfPath}</span>
            </div>
          )}

          <div className="mt-auto flex flex-wrap items-center gap-1.5 border-t border-[var(--border-subtle)] pt-3.5">
            {isAvailable ? (
              <>
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-violet-400/40 bg-violet-500/14 px-2.5 py-1.5 text-[11px] font-semibold text-[var(--accent-cyan)] transition-colors hover:bg-violet-500/24"
                >
                  <Eye className="h-3 w-3" />
                  View PDF
                </a>
                <a
                  href={pdfUrl}
                  download={cert.downloadFilename}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <Download className="h-3 w-3" />
                  Download
                </a>
              </>
            ) : (
              <button
                type="button"
                onClick={() => onSelectCertificate(cert)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-[11px] text-[var(--text-muted)]"
              >
                <Eye className="h-3 w-3" />
                {pdfStatus === 'checking' ? 'Checking…' : 'Preview'}
              </button>
            )}

            <a
              href={cert.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-1 rounded-lg border border-indigo-400/35 bg-indigo-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-indigo-300 transition-colors hover:bg-indigo-500/20"
            >
              Verify
              <ExternalLink className="h-2.5 w-2.5" />
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function CertificationsSection({
  onSelectCertificate,
}: CertificationsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CertificateCategory>('All');

  const items = useMemo(
    () =>
      activeCategory === 'All'
        ? CERTIFICATES
        : CERTIFICATES.filter((c) => c.category === activeCategory),
    [activeCategory]
  );

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 md:py-24"
    >
      <Reveal>
        <span className="section-label">Certificates</span>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="certifications-heading"
              className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              14 Verified Coursera Credentials
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
              Original unmodified PDFs with page-1 previews, instant downloads, and live Coursera
              verification links — 5 preserved core certificates + 9 newly added course records.
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter certificates by category"
          className="mt-7 flex flex-wrap gap-2"
        >
          {CERTIFICATE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === 'All'
                ? CERTIFICATES.length
                : CERTIFICATES.filter((c) => c.category === category).length;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? 'border-violet-400/45 bg-violet-500/16 text-[var(--accent-cyan)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {category}
                <span className="ml-1.5 font-mono text-[10px] opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((cert, idx) => (
          <CertificateCard
            key={cert.id}
            cert={cert}
            delay={(idx % 6) * 0.04}
            onSelectCertificate={onSelectCertificate}
          />
        ))}
      </div>
    </section>
  );
}
