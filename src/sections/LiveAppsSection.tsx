import { ArrowUpRight, CheckCircle2, Download, ExternalLink, Globe, Smartphone } from 'lucide-react';
import { GitHubIcon } from '../components/BrandIcons';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { Reveal } from '../components/Reveal';
import { LIVE_APPLICATIONS, PROJECTS, type ProjectItem } from '../data/projects';
import { resolveAssetUrl } from '../utils/assets';

interface LiveAppsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function LiveAppsSection({ onSelectProject }: LiveAppsSectionProps) {
  const androidApps = LIVE_APPLICATIONS.filter((app) => Boolean(app.androidApkUrl));
  const mirevaAi = PROJECTS.find((project) => project.id === 'mireva-ai');
  const noorETilawat = PROJECTS.find((project) => project.id === 'noor-e-tilawat');
  const ironCrown = PROJECTS.find(
    (project) => project.id === 'iron-crown-wrestling-revolution'
  );

  return (
    <>
    <section
      id="live-apps"
      aria-labelledby="live-apps-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 md:py-24"
    >
      <Reveal>
        <span className="section-label">My Live Applications</span>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="live-apps-heading"
              className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Verified Live Deployments
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
              Every web application listed below returned HTTP 200 OK during verification through
              December 31, 2026. Signed Android APK downloads are verified and listed below.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-medium text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {LIVE_APPLICATIONS.length} Verified Live Web Apps
          </span>
        </div>
      </Reveal>

      {/* Flagship Luxury AI Fashion Platform Spotlight — MIRÉVA AI v1.0.0 */}
      {mirevaAi && (
        <Reveal delay={0.03}>
          <div
            id="mireva-ai-spotlight"
            className="mt-8 overflow-hidden rounded-3xl border border-[#d4ae60]/40 p-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] sm:p-7"
            style={{
              background:
                'radial-gradient(ellipse 85% 75% at 15% 12%, rgba(212,174,96,0.18), transparent 65%), linear-gradient(145deg, #0b0b0d 0%, #151419 55%, #09090b 100%)',
            }}
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
              <div className="flex flex-col items-center gap-4 sm:flex-row lg:w-[44%] lg:flex-col lg:items-start">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(mirevaAi)}
                    className="h-24 w-24 shrink-0 cursor-pointer overflow-hidden rounded-2xl border-2 border-[#d4ae60]/60 shadow-[0_14px_34px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:scale-[1.03] sm:h-28 sm:w-28"
                    aria-label="Open MIRÉVA AI v1.0.0 details"
                  >
                    <img
                      src={resolveAssetUrl('assets/brands/mireva-ai-icon.png')}
                      alt="MIRÉVA AI Luxury Monogram Emblem"
                      className="h-full w-full object-cover"
                    />
                  </button>
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4ae60]/45 bg-[#d4ae60]/12 px-3 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#f0d9a7]">
                      Flagship AI Fashion · {mirevaAi.version}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                      MIRÉVA AI
                    </h3>
                    <p className="text-xs text-[#e2c37e]">
                      Your Personal Fashion Universe · Created by Sardar Mobeen • Mobeen Digital Solutions
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#c8b9a3]/85">
                      {mirevaAi.packageName} · {mirevaAi.apkSize}
                    </p>
                  </div>
                </div>

                {mirevaAi.galleryImages && (
                  <div className="grid w-full grid-cols-3 gap-2">
                    {mirevaAi.galleryImages.slice(0, 3).map((shot) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => onSelectProject(mirevaAi)}
                        className="group overflow-hidden rounded-xl border border-[#d4ae60]/25 bg-black/40 text-left cursor-pointer"
                        title={shot.caption}
                      >
                        <img
                          src={resolveAssetUrl(shot.src)}
                          alt={shot.caption}
                          loading="lazy"
                          className="h-20 w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm leading-relaxed text-[#efe7da]/90">
                  {mirevaAi.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {[
                    'AI Virtual Try-On Studio',
                    'Pakistani Unstitched Tailoring',
                    'Private Digital Wardrobe',
                    'English & اردو RTL',
                    '22 Supabase RLS Tables',
                    'Signed Android APK v1.0.0',
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="rounded-lg border border-[#d4ae60]/30 bg-black/35 px-2.5 py-1 text-[11px] font-medium text-[#f0d9a7]"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  {mirevaAi.liveDemoUrl && (
                    <a
                      id="btn-mireva-live-app"
                      href={mirevaAi.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#e2c37e] to-[#c89e4f] px-4 py-2 text-xs font-bold text-[#0b0b0d] shadow-lg transition hover:brightness-105"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Launch Live App
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {mirevaAi.androidApkUrl && (
                    <a
                      id="btn-mireva-apk-direct"
                      href={mirevaAi.androidApkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#d4ae60]/50 bg-[#d4ae60]/15 px-4 py-2 text-xs font-semibold text-[#f0d9a7] transition hover:bg-[#d4ae60]/25"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Direct Signed APK (v1.0.0)
                    </a>
                  )}
                  {mirevaAi.githubUrl && (
                    <a
                      id="btn-mireva-github"
                      href={mirevaAi.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/8 px-3 py-2 text-xs font-medium text-white/90 transition hover:bg-white/15"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectProject(mirevaAi)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#d4ae60]/35 px-3 py-2 text-xs font-medium text-[#f0d9a7] transition hover:bg-[#d4ae60]/12"
                  >
                    Full Details &amp; SHA-256
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      )}

      {/* Flagship Islamic App Release Spotlight — Noor-e-Tilawat v1.2.1 */}
      {noorETilawat && (
        <Reveal delay={0.04}>
          <div
            id="noor-e-tilawat-spotlight"
            className="mt-8 overflow-hidden rounded-3xl border border-amber-400/35 p-5 shadow-[0_24px_60px_-20px_rgba(4,36,29,0.75)] sm:p-7"
            style={{
              background:
                'radial-gradient(ellipse 85% 75% at 15% 15%, rgba(226,194,115,0.16), transparent 65%), linear-gradient(145deg, #04241d 0%, #063128 55%, #031914 100%)',
            }}
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
              <div className="flex flex-col items-center gap-4 sm:flex-row lg:w-[44%] lg:flex-col lg:items-start">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(noorETilawat)}
                    className="h-24 w-24 shrink-0 cursor-pointer overflow-hidden rounded-2xl border-2 border-amber-300/55 shadow-[0_14px_34px_rgba(0,0,0,0.48)] transition-transform duration-300 hover:scale-[1.03] sm:h-28 sm:w-28"
                    aria-label="Open Noor-e-Tilawat v1.2.1 details"
                  >
                    <img
                      src={resolveAssetUrl('assets/brands/noor-e-tilawat-icon.png')}
                      alt="Noor-e-Tilawat v1.2.1 3D Gold Quran Launcher Icon"
                      className="h-full w-full object-cover"
                    />
                  </button>
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/12 px-3 py-0.5 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-amber-200">
                      Flagship Release · {noorETilawat.version}
                    </span>
                    <h3 className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 font-display text-2xl font-bold text-white sm:text-3xl">
                      <span>Noor-e-Tilawat</span>
                      <span dir="rtl" className="whitespace-nowrap text-amber-300">
                        نورِ تلاوت
                      </span>
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-emerald-200/80">
                      {noorETilawat.packageName} · {noorETilawat.apkSize}
                    </p>
                  </div>
                </div>

                {noorETilawat.galleryImages && (
                  <div className="grid w-full grid-cols-3 gap-2">
                    {noorETilawat.galleryImages.slice(0, 3).map((shot) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => onSelectProject(noorETilawat)}
                        className="group overflow-hidden rounded-xl border border-amber-200/20 bg-black/30 text-left cursor-pointer"
                        title={shot.caption}
                      >
                        <img
                          src={resolveAssetUrl(shot.src)}
                          alt={shot.caption}
                          loading="lazy"
                          className="h-20 w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm leading-relaxed text-emerald-50/90">
                  {noorETilawat.shortDescription}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {[
                    '604-Page 15-Line Madinah Mushaf',
                    '7 Manzils',
                    '25 Verified Qaris',
                    'Urdu Tafseer',
                    'Adhan & Qibla',
                    'Android 12–16 Signed APK',
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="rounded-lg border border-amber-300/25 bg-black/25 px-2.5 py-1 text-[11px] font-medium text-amber-100/95"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  {noorETilawat.liveDemoUrl && (
                    <a
                      id="btn-noor-live-app"
                      href={noorETilawat.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 px-4 py-2 text-xs font-bold text-emerald-950 shadow-lg transition hover:brightness-105"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Launch Live App
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {noorETilawat.androidApkUrl && (
                    <a
                      id="btn-noor-apk-direct"
                      href={noorETilawat.androidApkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300/45 bg-emerald-500/20 px-4 py-2 text-xs font-semibold text-emerald-100 transition hover:bg-emerald-500/30"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Direct Signed APK (v1.2.1)
                    </a>
                  )}
                  {noorETilawat.androidApkPreviewUrl && (
                    <a
                      id="btn-noor-apk-preview"
                      href={noorETilawat.androidApkPreviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/8 px-3 py-2 text-xs font-medium text-white/90 transition hover:bg-white/15"
                    >
                      APK Preview
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {noorETilawat.githubUrl && (
                    <a
                      id="btn-noor-github"
                      href={noorETilawat.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/8 px-3 py-2 text-xs font-medium text-white/90 transition hover:bg-white/15"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectProject(noorETilawat)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-amber-300/30 px-3 py-2 text-xs font-medium text-amber-200 transition hover:bg-amber-300/10"
                  >
                    Full Details &amp; SHA-256
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      )}

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {LIVE_APPLICATIONS.map((app, idx) => (
          <Reveal key={app.id} delay={(idx % 6) * 0.04}>
            <article className="surface-glass-interactive group flex h-full flex-col rounded-2xl p-4">
              <button
                type="button"
                onClick={() => onSelectProject(app)}
                className="relative block cursor-pointer overflow-hidden rounded-xl text-left"
                aria-label={`Open details for ${app.title}`}
              >
                <ProjectArtwork
                  variant={app.artwork}
                  coverImage={app.coverImage ? resolveAssetUrl(app.coverImage) : undefined}
                  coverMode={app.coverMode}
                  brandAccent={app.brandAccent}
                  brandLabel={app.title}
                  brandTagline={app.coverTagline}
                  alt={`${app.title} logo and cover artwork`}
                  className="transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-black/75 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Live
                </span>
              </button>

              <div className="mt-4 flex flex-1 flex-col">
                <div className="flex items-center gap-2.5">
                  {app.brandIcon && (
                    <img
                      src={resolveAssetUrl(app.brandIcon)}
                      alt=""
                      loading="lazy"
                      className="h-8 w-8 shrink-0 rounded-lg border border-[var(--border-subtle)] bg-black/40 object-contain p-0.5"
                    />
                  )}
                  <div className="min-w-0">
                    <p
                      className="font-mono text-[10px] tracking-[0.12em] uppercase"
                      style={{ color: app.brandAccent || 'var(--accent-cyan)' }}
                    >
                      {app.category}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectProject(app)}
                      className="block w-full cursor-pointer truncate text-left font-display text-[17px] leading-snug font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-cyan)]"
                    >
                      {app.title}
                    </button>
                  </div>
                </div>
                <p className="mt-2.5 mb-4 line-clamp-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {app.shortDescription}
                </p>

                <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3.5">
                  {app.liveDemoUrl && (
                    <a
                      href={app.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary !px-3 !py-1.5 !text-xs"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Launch App
                      <ExternalLink className="h-3 w-3 opacity-80" />
                    </a>
                  )}
                  {app.githubUrl && (
                    <a
                      href={app.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary !px-2.5 !py-1.5 !text-xs"
                      aria-label={`${app.title} GitHub repository`}
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      Code
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectProject(app)}
                    className="ml-auto inline-flex cursor-pointer items-center gap-0.5 text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--accent-cyan)]"
                  >
                    Details
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

    </section>

    {/* Featured Game & Android Release */}
    {ironCrown && (
      <section
        aria-labelledby="featured-game-release-heading"
        className="mx-auto max-w-6xl px-5 pb-12 sm:px-6"
      >
        <Reveal>
          <div className="surface-glass-interactive overflow-hidden rounded-2xl border border-orange-500/25 p-5 sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onSelectProject(ironCrown)}
                className="w-full cursor-pointer overflow-hidden rounded-xl text-left sm:w-2/5"
                aria-label="Open Iron Crown Wrestling Revolution details"
              >
                <ProjectArtwork
                  variant={ironCrown.artwork}
                  coverImage={ironCrown.coverImage ? resolveAssetUrl(ironCrown.coverImage) : undefined}
                  coverMode={ironCrown.coverMode}
                  brandAccent={ironCrown.brandAccent}
                  brandLabel={ironCrown.title}
                  brandTagline={ironCrown.coverTagline}
                  alt="Iron Crown Wrestling Revolution game artwork"
                />
              </button>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-orange-400">
                  Featured Game & Android Release
                </p>
                <h2
                  id="featured-game-release-heading"
                  className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl"
                >
                  {ironCrown.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {ironCrown.shortDescription}
                </p>
                <div className="mt-3 inline-flex rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-xs text-violet-300">
                  {ironCrown.status} · Version 1.1.0
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {ironCrown.releaseUrl && (
                    <a
                      href={ironCrown.releaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary !px-3 !py-2 !text-xs"
                    >
                      <Download className="h-4 w-4" />
                      Android Release v1.1.0
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {ironCrown.githubUrl && (
                    <a
                      href={ironCrown.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary !px-3 !py-2 !text-xs"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      GitHub Repository
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    )}


    {/* Dedicated Android APK section */}
    {androidApps.length > 0 && (
      <section
        id="android-apks"
        aria-labelledby="android-apks-heading"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-6 md:py-20"
      >
        <Reveal delay={0.1}>
          <div className="surface-glass rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/12 text-[var(--accent-cyan)]">
                <Smartphone className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--accent-cyan)]">
                  Android APK Releases
                </p>
                <div>
                  <h2 id="android-apks-heading" className="mt-0.5 font-display text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                    Android APK Downloads
                  </h2>
                </div>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Only APK links with a verified public download are listed here.
                </p>
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {androidApps.map((app) => (
                <div key={app.id} className="flex flex-col gap-3 rounded-xl border border-[var(--border-subtle)] bg-black/10 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                      {app.title}
                    </h4>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      {app.androidApkLabel || 'Android APK download'}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <a
                      href={app.androidApkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary shrink-0 whitespace-nowrap !px-3 !py-2 !text-xs"
                    >
                      <Download className="h-4 w-4" />
                      Download APK
                      <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                    </a>
                    {app.androidApkPreviewUrl && (
                      <a
                        href={app.androidApkPreviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary shrink-0 whitespace-nowrap !px-2.5 !py-2 !text-xs"
                      >
                        Preview
                        <ExternalLink className="h-3 w-3 opacity-80" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    )}
    </>
  );
}
