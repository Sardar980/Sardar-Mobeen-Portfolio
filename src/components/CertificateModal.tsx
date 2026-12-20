import { AnimatePresence, motion } from 'framer-motion';
import { Award, Calendar, Download, ExternalLink, FileText, ShieldCheck, X } from 'lucide-react';
import { useEffect } from 'react';
import type { CertificateItem } from '../data/certificates';
import { usePdfAvailability } from '../hooks/useAssetAvailability';
import { resolveAssetUrl } from '../utils/assets';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const pdfStatus = usePdfAvailability(certificate?.pdfPath ?? '');

  useEffect(() => {
    if (!certificate) return;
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
  }, [certificate, onClose]);

  const pdfUrl = certificate ? resolveAssetUrl(certificate.pdfPath) : '';

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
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
            className="surface-glass relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] p-5 sm:p-6">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 rounded-full border border-sky-400/35 bg-sky-500/10 px-2.5 py-0.5 font-medium text-[var(--accent-cyan)]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verified Credential
                  </span>
                  {certificate.coursesCount && (
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[var(--text-secondary)]">
                      {certificate.coursesCount}
                    </span>
                  )}
                </div>
                <h2
                  id="certificate-modal-title"
                  className="mt-2 font-display text-xl font-semibold text-[var(--text-primary)] sm:text-2xl"
                >
                  {certificate.title}
                </h2>
                <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--text-muted)]">
                  <span>{certificate.issuer}</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    Completed {certificate.completedDate}
                  </span>
                  <span className="font-mono">ID: {certificate.credentialId}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              {pdfStatus === 'available' ? (
                <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-black/30">
                  <iframe
                    src={`${pdfUrl}#toolbar=1&view=FitH`}
                    title={certificate.title}
                    className="h-[52vh] min-h-[340px] w-full"
                  />
                </div>
              ) : (
                <div className="relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-gradient-to-br from-[#0B1222] via-[#090F1B] to-[#11152A] p-7 text-center sm:p-10">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-400/35 bg-sky-500/12 text-sky-400">
                    <Award className="h-7 w-7" />
                  </div>
                  <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-sky-400">
                    {certificate.issuer} · {certificate.subtitle}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                    {certificate.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    Completed on <strong className="text-white">{certificate.completedDate}</strong>
                    {certificate.coursesCount ? ` · ${certificate.coursesCount}` : ''}
                  </p>
                  <p className="mt-3 font-mono text-xs text-slate-400">
                    Credential ID: {certificate.credentialId}
                  </p>
                  <div className="mx-auto mt-6 max-w-md rounded-xl border border-dashed border-slate-600/60 bg-slate-900/60 px-4 py-3 text-left text-xs leading-relaxed text-slate-300">
                    <div className="flex items-start gap-2.5">
                      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                      <span>
                        Original certificate PDF not yet placed in this build. Drop the file at{' '}
                        <code className="font-mono text-sky-300">public/{certificate.pdfPath}</code>{' '}
                        to render the original PDF right here. Use the verified Coursera button
                        below to inspect the live credential anytime.
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] p-5 sm:p-6">
              <a
                href={certificate.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <ShieldCheck className="h-4 w-4" />
                Verify on Coursera
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>

              {pdfStatus === 'available' && (
                <div className="flex flex-wrap gap-2">
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    Open PDF
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={pdfUrl}
                    download={`${certificate.id}.pdf`}
                    className="btn-secondary"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download PDF
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
