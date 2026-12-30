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
              Every web application listed below returned HTTP 200 OK during verification on
              December 28, 2026. Android APK downloads are separated clearly below.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-medium text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {LIVE_APPLICATIONS.length} Verified Live Web Apps
          </span>
        </div>
      </Reveal>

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
