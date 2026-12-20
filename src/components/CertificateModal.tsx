import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Calendar,
  Download,
  ExternalLink,
  FileText,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CertificateItem } from '../data/certificates';
import { usePdfAvailability } from '../hooks/useAssetAvailability';
import { resolveAssetUrl } from '../utils/assets';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const pdfStatus = usePdfAvailability(certificate?.pdfPath ?? '');
  const [pdfModeForId, setPdfModeForId] = useState<string | null>(null);
  const viewMode: 'image' | 'pdf' =
    certificate && pdfModeForId === certificate.id ? 'pdf' : 'image';
  const setViewMode = (mode: 'image' | 'pdf') => {
    setPdfModeForId(mode === 'pdf' && certificate ? certificate.id : null);
  };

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
  const thumbUrl = certificate ? resolveAssetUrl(certificate.thumbnailPath) : '';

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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="surface-glass relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl"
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
                  {pdfStatus === 'available' && (
                    <div className="ml-1 inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-0.5 text-[11px]">
                      <button
                        type="button"
                        onClick={() => setViewMode('image')}
                        className={`cursor-pointer rounded-md px-2.5 py-0.5 font-medium transition-colors ${
                          viewMode === 'image'
                            ? 'bg-sky-500/20 text-[var(--accent-cyan)]'
                            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        Snapshot
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode('pdf')}
                        className={`cursor-pointer rounded-md px-2.5 py-0.5 font-medium transition-colors ${
                          viewMode === 'pdf'
                            ? 'bg-sky-500/20 text-[var(--accent-cyan)]'
                            : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        PDF Viewer
                      </button>
                    </div>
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
                viewMode === 'image' ? (
                  <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white shadow-xl">
                    <img
                      src={thumbUrl}
                      alt={`${certificate.title} original certificate`}
                      className="h-auto w-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-black/30">
                    <iframe
                      src={`${pdfUrl}#toolbar=1&view=FitH`}
                      title={certificate.title}
                      className="h-[58vh] min-h-[380px] w-full"
                    />
                  </div>
                )
              ) : (
                <div className="rounded-2xl border border-dashed border-amber-400/35 bg-amber-500/6 p-6 sm:p-8">
                  <div className="flex items-start gap-3.5">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                        Original certificate PDF not found
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        Expected file location:{' '}
                        <code className="font-mono text-[var(--accent-cyan)]">
                          public/{certificate.pdfPath}
                        </code>
                        . Use the official Coursera verification button below to view the live
                        record.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2.5">
                {pdfStatus === 'available' && (
                  <>
                    <a
                      href={pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      <FileText className="h-4 w-4" />
                      Open Original PDF
                      <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                    </a>
                    <a
                      href={pdfUrl}
                      download={certificate.downloadFilename}
                      className="btn-secondary"
                    >
                      <Download className="h-4 w-4 text-[var(--accent-cyan)]" />
                      Download PDF
                    </a>
                  </>
                )}
              </div>

              <a
                href={certificate.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <ShieldCheck className="h-4 w-4 text-[var(--accent-cyan)]" />
                Verify Certificate
                <ExternalLink className="h-3.5 w-3.5 opacity-80" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
