import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Download, ExternalLink, FileText, X } from 'lucide-react';
import { useEffect } from 'react';
import { PROFILE } from '../data/profile';
import type { AssetStatus } from '../hooks/useAssetAvailability';
import { resolveAssetUrl } from '../utils/assets';

interface CvModalProps {
  open: boolean;
  cvStatus: AssetStatus;
  onClose: () => void;
}

export function CvModal({ open, cvStatus, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  const cvUrl = resolveAssetUrl(PROFILE.cvPath);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 p-4 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="surface-glass relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] p-5 sm:p-6">
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--accent-cyan)]">
                  Europass Curriculum Vitae
                </p>
                <h2
                  id="cv-modal-title"
                  className="mt-1 font-display text-xl font-semibold text-[var(--text-primary)] sm:text-2xl"
                >
                  {PROFILE.fullName} — Europass CV
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close CV dialog"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              {cvStatus === 'available' ? (
                <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-black/30">
                  <iframe
                    src={`${cvUrl}#toolbar=1&view=FitH`}
                    title="Europass CV PDF Viewer"
                    className="h-[58vh] min-h-[380px] w-full"
                  />
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-amber-400/35 bg-amber-500/6 p-6 sm:p-8">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-500/10 text-amber-400">
                      <AlertCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                        Europass CV PDF not added yet
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        To keep this portfolio honest and avoid fake downloads, both the{' '}
                        <strong>View</strong> and <strong>Download</strong> buttons automatically
                        activate as soon as your original PDF is placed at:
                      </p>
                      <div className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated-solid)] px-4 py-3 font-mono text-xs text-[var(--accent-cyan)]">
                        public/{PROFILE.cvPath}
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                        Once added, clicking <strong>View Europass CV</strong> opens your PDF in a
                        new tab and <strong>Download Europass CV</strong> downloads it as{' '}
                        <code className="font-mono text-[var(--text-primary)]">
                          {PROFILE.cvDownloadName}
                        </code>
                        .
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] p-5 sm:p-6">
              {cvStatus === 'available' ? (
                <>
                  <a
                    href={cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <FileText className="h-4 w-4" />
                    Open in New Tab
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                  </a>
                  <a
                    href={cvUrl}
                    download={PROFILE.cvDownloadName}
                    className="btn-secondary"
                  >
                    <Download className="h-4 w-4 text-[var(--accent-cyan)]" />
                    Download PDF
                  </a>
                </>
              ) : (
                <>
                  <a href={`mailto:${PROFILE.email}?subject=Request%20for%20Europass%20CV`} className="btn-primary">
                    Request CV via Email
                  </a>
                  <button type="button" onClick={onClose} className="btn-secondary">
                    Close
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
