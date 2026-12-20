import {
  AlertCircle,
  Award,
  Calendar,
  Download,
  ExternalLink,
  Eye,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { Reveal } from '../components/Reveal';
import { CERTIFICATES, type CertificateItem } from '../data/certificates';
import { usePdfAvailability } from '../hooks/useAssetAvailability';
import { resolveAssetUrl } from '../utils/assets';

interface CertificationsSectionProps {
  onSelectCertificate: (certificate: CertificateItem) => void;
}

interface CertificateCardProps {
  cert: CertificateItem;
  featured?: boolean;
  delay: number;
  onSelectCertificate: (certificate: CertificateItem) => void;
}

function CertificateCard({
  cert,
  featured = false,
  delay,
  onSelectCertificate,
}: CertificateCardProps) {
  const pdfStatus = usePdfAvailability(cert.pdfPath);
  const [thumbFailed, setThumbFailed] = useState(false);

  const pdfUrl = resolveAssetUrl(cert.pdfPath);
  const thumbUrl = resolveAssetUrl(cert.thumbnailPath);
  const isAvailable = pdfStatus === 'available';

  return (
    <Reveal delay={delay} className={featured ? 'md:col-span-2 lg:col-span-2' : ''}>
      <article className="surface-glass-interactive group flex h-full flex-col rounded-2xl p-5 sm:p-6">
        {/* Authentic certificate preview thumbnail */}
        <button
          type="button"
          onClick={() => onSelectCertificate(cert)}
          aria-label={`Preview ${cert.title}`}
          className={`relative block w-full cursor-pointer overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#0b1120] text-left ${
            featured ? 'aspect-[16/10] md:aspect-[16/9]' : 'aspect-[4/3]'
          }`}
        >
          {!thumbFailed ? (
            <img
              src={thumbUrl}
              alt={`${cert.title} certificate issued by ${cert.issuer}`}
              loading="lazy"
              decoding="async"
              onError={() => setThumbFailed(true)}
              className="h-full w-full object-contain bg-white transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950/60 to-slate-950 p-6 text-center">
              <Award className="mb-2 h-8 w-8 text-sky-400" />
              <p className="text-xs font-medium text-slate-300">{cert.issuer}</p>
            </div>
          )}

          {/* Subtle top metadata strip & hover overlay */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 bg-gradient-to-b from-slate-950/75 via-slate-950/25 to-transparent p-3">
            <span className="inline-flex items-center gap-1 rounded-full border border-sky-400/40 bg-slate-950/80 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide uppercase text-sky-300 backdrop-blur-md">
              <ShieldCheck className="h-3 w-3" />
              Verified
            </span>
            {cert.coursesCount && (
              <span className="rounded-full border border-white/15 bg-slate-950/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-100 backdrop-blur-md">
                {cert.coursesCount}
              </span>
            )}
          </div>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-950/0 transition-colors duration-300 group-hover:bg-slate-950/40">
            <span className="inline-flex translate-y-2 items-center gap-1.5 rounded-full border border-sky-400/45 bg-slate-950/85 px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <Eye className="h-3.5 w-3.5 text-sky-400" />
              Quick Preview
            </span>
          </div>
        </button>

        {/* Details */}
        <div className="mt-4 flex flex-1 flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] font-medium text-[var(--accent-cyan)]">{cert.issuer}</p>
            <span className="font-mono text-[10px] text-[var(--text-muted)]">
              ID: {cert.credentialId}
            </span>
          </div>

          <h3 className="mt-1.5 font-display text-lg leading-snug font-semibold text-[var(--text-primary)]">
            {cert.title}
          </h3>

          <p className="mt-1.5 text-xs text-[var(--text-muted)]">{cert.subtitle}</p>

          <p className="mt-2 mb-5 inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
            <Calendar className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
            Completed: {cert.completedDate}
          </p>

          {pdfStatus === 'missing' && (
            <div className="mb-4 flex items-start gap-2 rounded-xl border border-amber-400/30 bg-amber-500/8 px-3 py-2 text-[11px] leading-relaxed text-[var(--text-secondary)]">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
              <span>
                PDF file missing at <code className="font-mono">public/{cert.pdfPath}</code>. Add
                the original file to enable viewing and downloading.
              </span>
            </div>
          )}

          {/* Fully functional action buttons */}
          <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4">
            {isAvailable ? (
              <>
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/40 bg-sky-500/12 px-3 py-2 text-xs font-semibold text-[var(--accent-cyan)] transition-colors hover:bg-sky-500/22"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View Certificate
                </a>
                <a
                  href={pdfUrl}
                  download={cert.downloadFilename}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
              </>
            ) : (
              <button
                type="button"
                onClick={() => onSelectCertificate(cert)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2 text-xs font-medium text-[var(--text-muted)] hover:border-[var(--border-strong)]"
              >
                <Eye className="h-3.5 w-3.5" />
                {pdfStatus === 'checking' ? 'Checking PDF…' : 'File Unavailable'}
              </button>
            )}

            <a
              href={cert.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/35 bg-indigo-500/10 px-3 py-2 text-xs font-semibold text-indigo-300 transition-colors hover:bg-indigo-500/20"
            >
              Verify Certificate
              <ExternalLink className="h-3 w-3" />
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
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 md:py-24"
    >
      <Reveal>
        <span className="section-label">05 · Certifications &amp; Achievements</span>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="certifications-heading"
            className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Verified Credentials
          </h2>
          <p className="max-w-md text-sm text-[var(--text-muted)]">
            Authentic Coursera certificates rendered directly from the original PDFs — view in a
            new tab, download the PDF, or verify live on Coursera.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATES.map((cert, idx) => (
          <CertificateCard
            key={cert.id}
            cert={cert}
            featured={idx === 0}
            delay={idx * 0.06}
            onSelectCertificate={onSelectCertificate}
          />
        ))}
      </div>
    </section>
  );
}
