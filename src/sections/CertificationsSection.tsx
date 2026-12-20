import { Award, Calendar, ExternalLink, Eye, ShieldCheck } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { CERTIFICATES, type CertificateItem } from '../data/certificates';

interface CertificationsSectionProps {
  onSelectCertificate: (certificate: CertificateItem) => void;
}

const ACCENT_STYLES: Record<CertificateItem['accent'], string> = {
  blue: 'from-blue-500/18 via-sky-500/10 to-transparent border-blue-400/25',
  cyan: 'from-sky-500/20 via-cyan-500/10 to-transparent border-sky-400/25',
  indigo: 'from-indigo-500/20 via-blue-500/10 to-transparent border-indigo-400/25',
};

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
            Every certificate links directly to its live Coursera verification record and supports
            original PDF previewing once placed in <code className="font-mono text-[11px]">public/assets/certificates/</code>.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATES.map((cert, idx) => (
          <Reveal
            key={cert.id}
            delay={idx * 0.06}
            className={idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''}
          >
            <article className="surface-glass-interactive group flex h-full flex-col rounded-2xl p-5 sm:p-6">
              {/* Visual credential preview plate */}
              <button
                type="button"
                onClick={() => onSelectCertificate(cert)}
                className={`relative flex w-full cursor-pointer flex-col justify-between overflow-hidden rounded-xl border bg-gradient-to-br p-5 text-left transition-transform duration-300 group-hover:scale-[1.01] ${ACCENT_STYLES[cert.accent]} ${
                  idx === 0 ? 'min-h-[172px]' : 'min-h-[156px]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/12 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide uppercase text-[var(--accent-cyan)]">
                    <ShieldCheck className="h-3 w-3" />
                    Verified
                  </span>
                  {cert.coursesCount && (
                    <span className="font-mono text-[11px] font-medium text-[var(--text-secondary)]">
                      {cert.coursesCount}
                    </span>
                  )}
                </div>

                <div className="mt-5">
                  <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-black/25 text-[var(--accent-cyan)]">
                    <Award className="h-5 w-5" />
                  </div>
                  <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--text-muted)]">
                    {cert.issuer}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                    ID: {cert.credentialId}
                  </p>
                </div>
              </button>

              <div className="mt-4 flex flex-1 flex-col">
                <p className="text-[11px] font-medium text-[var(--accent-cyan)]">
                  {cert.subtitle}
                </p>
                <h3 className="mt-1 font-display text-lg leading-snug font-semibold text-[var(--text-primary)]">
                  {cert.title}
                </h3>
                <p className="mt-2 mb-5 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <Calendar className="h-3.5 w-3.5" />
                  Completed: {cert.completedDate}
                </p>

                <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectCertificate(cert)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </button>
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-[var(--accent-cyan)] transition-colors hover:bg-sky-500/20"
                  >
                    Verify Certificate
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
