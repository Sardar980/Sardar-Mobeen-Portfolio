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
      className="mx-auto max-w-6xl scroll-mt-24 px-3.5 py-14 sm:px-6 sm:py-20 md:py-24"
    >
      <Reveal>
        <span className="section-label">Mobile Distribution · Separate from Web Apps</span>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <h2
              id="android-apks-heading"
              className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Android APK Download Center
            </h2>
            <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-[var(--text-muted)] sm:text-sm">
              Dedicated distribution hub for verified public Android APK builds — kept completely
              separate from live web applications. Every download URL below returned HTTP 200 OK
              during verification on December 31, 2026.
            </p>
          </div>
          <span className="inline-flex w-fit max-w-full flex-wrap items-center gap-1.5 rounded-xl border border-violet-400/35 bg-violet-500/10 px-3 py-1.5 text-[11px] font-medium text-[var(--accent-cyan)] sm:gap-2 sm:px-3.5 sm:py-2 sm:text-xs">
            <Smartphone className="h-3.5 w-3.5 shrink-0" />
            <span>{ANDROID_APK_RELEASES.length} Verified Public APKs</span>
          </span>
        </div>
      </Reveal>

      {/* APK Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 md:grid-cols-2">
        {ANDROID_APK_RELEASES.map((app, idx) => (
          <Reveal key={app.id} delay={(idx % 4) * 0.04} className="w-full min-w-0">
            <article className="surface-glass-interactive flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl p-4 sm:p-5">
              <div className="flex min-w-0 items-start gap-3 sm:gap-3.5">
                {app.brandIcon ? (
                  <img
                    src={resolveAssetUrl(app.brandIcon)}
                    alt=""
                    loading="lazy"
                    className="h-11 w-11 shrink-0 rounded-xl border border-[var(--border-subtle)] bg-black/45 object-contain p-1 sm:h-12 sm:w-12"
                  />
                ) : (
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/12 text-[var(--accent-cyan)] sm:h-12 sm:w-12">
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
                    className="mt-1 block w-full cursor-pointer break-words whitespace-normal text-left font-display text-[16px] leading-snug font-semibold text-[var(--text-primary)] hover:text-[var(--accent-cyan)] sm:truncate sm:text-lg"
                  >
                    {app.title}
                  </button>

                  {app.packageName && (
                    <p className="mt-0.5 break-all font-mono text-[10.5px] leading-snug text-[var(--text-muted)] sm:truncate sm:text-[11px]">
                      {app.packageName}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-2 rounded-xl border border-[var(--border-subtle)] bg-black/15 p-3 text-xs sm:mt-4 sm:grid-cols-2">
                <div className="flex min-w-0 items-start gap-1.5 text-[var(--text-secondary)] sm:items-center">
                  <HardDrive className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-cyan)] sm:mt-0" />
                  <span className="break-words leading-snug sm:truncate">
                    {app.apkSize || 'Size shown on host'}
                  </span>
                </div>
                <div className="flex min-w-0 items-start gap-1.5 text-[var(--text-secondary)] sm:items-center">
                  <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-cyan)] sm:mt-0" />
                  <span className="break-words leading-snug sm:truncate">
                    {app.apkReleaseDate || app.updatedDate || 'Date not listed'}
                  </span>
                </div>
                {app.apkSha256 && (
                  <div className="border-t border-[var(--border-subtle)] pt-2 font-mono text-[10px] leading-relaxed text-emerald-300/90 break-all sm:col-span-2">
                    SHA-256: {app.apkSha256}
                  </div>
                )}
              </div>

              {app.disclaimer && (
                <p className="mt-3 break-words text-[11px] leading-relaxed text-[var(--text-muted)]">
                  {app.disclaimer}
                </p>
              )}

              <div className="mt-auto pt-4">
                <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3.5 sm:pt-4">
                  <a
                    href={app.androidApkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full justify-center !px-3.5 !py-2 !text-xs sm:w-auto"
                  >
                    <Download className="h-3.5 w-3.5 shrink-0" />
                    Download APK
                    <ExternalLink className="h-3 w-3 shrink-0 opacity-80" />
                  </a>

                  {app.releaseUrl && (
                    <a
                      href={app.releaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary !px-2.5 !py-1.5 !text-[11px] sm:!px-3 sm:!py-2 sm:!text-xs"
                    >
                      <FileArchive className="h-3.5 w-3.5 shrink-0" />
                      Release Notes
                    </a>
                  )}

                  {app.androidApkPreviewUrl && (
                    <a
                      href={app.androidApkPreviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary !px-2.5 !py-1.5 !text-[11px] sm:!px-3 sm:!py-2 sm:!text-xs"
                    >
                      Drive Preview
                      <ExternalLink className="h-3 w-3 shrink-0 opacity-80" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(app.id)}
                    className="ml-auto inline-flex cursor-pointer items-center gap-1 py-1 text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--accent-cyan)]"
                  >
                    <BookOpen className="h-3.5 w-3.5 shrink-0" />
                    Case Study
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Installation Guidance & Honest Testing Disclosure */}
      <Reveal delay={0.08} className="w-full min-w-0">
        <div className="surface-glass mt-6 rounded-2xl p-4 sm:mt-8 sm:p-6">
          <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <h3 className="flex items-center gap-2 font-display text-base font-semibold text-[var(--text-primary)] sm:text-lg">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[var(--accent-cyan)]" />
                <span>Android Installation Guidance</span>
              </h3>
              <ol className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {INSTALL_STEPS.map((step, i) => (
                  <li key={step} className="flex min-w-0 items-start gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-violet-400/35 bg-violet-500/12 font-mono text-[10px] font-bold text-[var(--accent-cyan)]">
                      {i + 1}
                    </span>
                    <span className="min-w-0 break-words">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex min-w-0 flex-col justify-center rounded-xl border border-amber-400/25 bg-amber-500/8 p-4 text-xs leading-relaxed text-[var(--text-secondary)] lg:col-span-5">
              <div className="flex items-center gap-2 font-semibold text-amber-300">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>Verification &amp; Testing Transparency</span>
              </div>
              <p className="mt-2 break-words">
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
