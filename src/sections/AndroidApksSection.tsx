import {
  AlertCircle,
  BookOpen,
  Calendar,
  Download,
  ExternalLink,
  FileArchive,
  HardDrive,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { ANDROID_APK_RELEASES, type ProjectItem } from '../data/projects';
import { resolveAssetUrl } from '../utils/assets';

interface AndroidApksSectionProps {
  onOpenCaseStudy: (projectId: string) => void;
  onSelectProject: (project: ProjectItem) => void;
}

const INSTALL_STEPS = [
  'Download the verified APK file directly to your Android device (Android 7.0–16 depending on package minSdk).',
  'Open the downloaded .apk from your Downloads folder or notification bar.',
  'If prompted by Android security settings, enable "Install unknown apps" for your browser or file manager.',
  'Verify the package name and app icon on the Android installer prompt, then tap Install.',
];

export function AndroidApksSection({
  onOpenCaseStudy,
  onSelectProject,
}: AndroidApksSectionProps) {
  return (
    <section
      id="android-apks"
      aria-labelledby="android-apks-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 md:py-24"
    >
      <Reveal>
        <span className="section-label">Mobile Distribution · Separate from Web Apps</span>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="android-apks-heading"
              className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Android APK Download Center
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
              Dedicated distribution hub for verified public Android APK builds — kept completely
              separate from live web applications. Every download URL below returned HTTP 200 OK
              during verification on December 31, 2026.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-xl border border-violet-400/35 bg-violet-500/10 px-3.5 py-2 text-xs font-medium text-[var(--accent-cyan)]">
            <Smartphone className="h-3.5 w-3.5" />
            {ANDROID_APK_RELEASES.length} Verified Public APKs
          </span>
        </div>
      </Reveal>

      {/* APK Cards */}
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {ANDROID_APK_RELEASES.map((app, idx) => (
          <Reveal key={app.id} delay={(idx % 4) * 0.04}>
            <article className="surface-glass-interactive flex h-full flex-col rounded-2xl p-5">
              <div className="flex items-start gap-3.5">
                {app.brandIcon ? (
                  <img
                    src={resolveAssetUrl(app.brandIcon)}
                    alt=""
                    loading="lazy"
                    className="h-12 w-12 shrink-0 rounded-xl border border-[var(--border-subtle)] bg-black/45 object-contain p-1"
                  />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/12 text-[var(--accent-cyan)]">
                    <Smartphone className="h-5 w-5" />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-[10px] font-semibold text-[var(--accent-cyan)]">
                      #{app.slotNumber}
                    </span>
                    {app.version && (
                      <span className="rounded-md border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                        {app.version}
                      </span>
                    )}
                    <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
                      {app.apkBuildType || 'Public APK'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(app)}
                    className="mt-1 block w-full cursor-pointer truncate text-left font-display text-lg font-semibold text-[var(--text-primary)] hover:text-[var(--accent-cyan)]"
                  >
                    {app.title}
                  </button>

                  {app.packageName && (
                    <p className="mt-0.5 truncate font-mono text-[11px] text-[var(--text-muted)]">
                      {app.packageName}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-[var(--border-subtle)] bg-black/15 p-3 text-xs">
                <div className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                  <HardDrive className="h-3.5 w-3.5 shrink-0 text-[var(--accent-cyan)]" />
                  <span className="truncate">{app.apkSize || 'Size shown on host'}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-[var(--accent-cyan)]" />
                  <span className="truncate">
                    {app.apkReleaseDate || app.updatedDate || 'Date not listed'}
                  </span>
                </div>
                {app.apkSha256 && (
                  <div className="col-span-2 border-t border-[var(--border-subtle)] pt-2 font-mono text-[10px] text-emerald-300/90 break-all">
                    SHA-256: {app.apkSha256}
                  </div>
                )}
              </div>

              {app.disclaimer && (
                <p className="mt-3 text-[11px] leading-relaxed text-[var(--text-muted)]">
                  {app.disclaimer}
                </p>
              )}

              <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4 mt-4">
                <a
                  href={app.androidApkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !px-3.5 !py-2 !text-xs"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download APK
                  <ExternalLink className="h-3 w-3 opacity-80" />
                </a>

                {app.releaseUrl && (
                  <a
                    href={app.releaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary !px-3 !py-2 !text-xs"
                  >
                    <FileArchive className="h-3.5 w-3.5" />
                    Release Notes
                  </a>
                )}

                {app.androidApkPreviewUrl && (
                  <a
                    href={app.androidApkPreviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary !px-3 !py-2 !text-xs"
                  >
                    Drive Preview
                    <ExternalLink className="h-3 w-3 opacity-80" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(app.id)}
                  className="ml-auto inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--accent-cyan)]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Case Study
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Installation Guidance & Honest Testing Disclosure */}
      <Reveal delay={0.08}>
        <div className="surface-glass mt-8 rounded-2xl p-5 sm:p-6">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-[var(--text-primary)]">
                <ShieldCheck className="h-5 w-5 text-[var(--accent-cyan)]" />
                Android Installation Guidance
              </h3>
              <ol className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {INSTALL_STEPS.map((step, i) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-violet-400/35 bg-violet-500/12 font-mono text-[10px] font-bold text-[var(--accent-cyan)]">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center rounded-xl border border-amber-400/25 bg-amber-500/8 p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
              <div className="flex items-center gap-2 font-semibold text-amber-300">
                <AlertCircle className="h-4 w-4 shrink-0" />
                Verification &amp; Testing Transparency
              </div>
              <p className="mt-2">
                All APK download links above are verified public URLs (HTTP 200 OK). Build signing
                status (Signed Release APK vs. Debug APK) and exact byte sizes are reported honestly
                from Gradle / <code className="font-mono">apksigner</code> outputs. Where physical
                Android handset testing has not yet been performed, it is explicitly disclosed on
                each release card.
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
