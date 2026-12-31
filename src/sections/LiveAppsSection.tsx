import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  Globe,
  Smartphone,
} from 'lucide-react';
import { GitHubIcon } from '../components/BrandIcons';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { Reveal } from '../components/Reveal';
import { LIVE_APPLICATIONS, PROJECTS, type ProjectItem } from '../data/projects';
import { resolveAssetUrl } from '../utils/assets';

interface LiveAppsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenCaseStudy: (projectId: string) => void;
}

export function LiveAppsSection({ onSelectProject, onOpenCaseStudy }: LiveAppsSectionProps) {
  const mirevaAi = PROJECTS.find((project) => project.id === 'mireva-ai');
  const noorETilawat = PROJECTS.find((project) => project.id === 'noor-e-tilawat');
  const ironCrown = PROJECTS.find(
    (project) => project.id === 'iron-crown-wrestling-revolution'
  );

  const scrollToApks = () => {
    const el = document.getElementById('android-apks');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', '#android-apks');
    }
  };

  return (
    <>
      <section
        id="live-apps"
        aria-labelledby="live-apps-heading"
        className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 md:py-24"
      >
        <Reveal>
          <span className="section-label">Verified Live Web Applications</span>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="live-apps-heading"
                className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                Verified Live Applications
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
                All {LIVE_APPLICATIONS.length} deployed web applications — including all 16 core
                portfolio deployments plus flagship releases — were re-tested via live HTTP requests
                on December 31, 2026 and returned HTTP 200 OK. Android APK downloads are maintained
                separately in the{' '}
                <button
                  type="button"
                  onClick={scrollToApks}
                  className="cursor-pointer font-medium text-[var(--accent-cyan)] underline-offset-2 hover:underline"
                >
                  Android APK Download Center
                </button>
                .
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-medium text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {LIVE_APPLICATIONS.length} Verified Live Web Apps · HTTP 200
            </span>
          </div>
        </Reveal>

        {/* Flagship Spotlight 1 — MIRÉVA AI v1.0.0 (Web App Focus) */}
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
                        Your Personal Fashion Universe · Mobeen Digital Solutions
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-emerald-300/90">
                        Live Web App · HTTP 200 Verified Dec 31, 2026
                      </p>
                    </div>
                  </div>

                  {mirevaAi.galleryImages && (
                    <div className="grid w-full grid-cols-3 gap-2">
                      {mirevaAi.galleryImages.slice(0, 3).map((shot) => (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => onOpenCaseStudy(mirevaAi.id)}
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
                        Visit Live App
                        <ExternalLink className="h-3 w-3" />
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
                      onClick={() => onOpenCaseStudy(mirevaAi.id)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#d4ae60]/35 px-3 py-2 text-xs font-medium text-[#f0d9a7] transition hover:bg-[#d4ae60]/12"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Read Case Study
                    </button>
                    <button
                      type="button"
                      onClick={scrollToApks}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-white/15 px-3 py-2 text-xs text-[#c8b9a3] hover:text-white"
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      Android APK ↓
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Flagship Spotlight 2 — Noor-e-Tilawat v1.2.1 (Web App Focus) */}
        {noorETilawat && (
          <Reveal delay={0.05}>
            <div
              id="noor-e-tilawat-spotlight"
              className="mt-6 overflow-hidden rounded-3xl border border-amber-400/35 p-5 shadow-[0_24px_60px_-20px_rgba(4,36,29,0.75)] sm:p-7"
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
                        Flagship Islamic App · {noorETilawat.version}
                      </span>
                      <h3 className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 font-display text-2xl font-bold text-white sm:text-3xl">
                        <span>Noor-e-Tilawat</span>
                        <span dir="rtl" className="whitespace-nowrap text-amber-300">
                          نورِ تلاوت
                        </span>
                      </h3>
                      <p className="mt-1 font-mono text-[11px] text-emerald-200/85">
                        Live Web App · HTTP 200 Verified Dec 31, 2026
                      </p>
                    </div>
                  </div>

                  {noorETilawat.galleryImages && (
                    <div className="grid w-full grid-cols-3 gap-2">
                      {noorETilawat.galleryImages.slice(0, 3).map((shot) => (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => onOpenCaseStudy(noorETilawat.id)}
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
                        Visit Live App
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
                      onClick={() => onOpenCaseStudy(noorETilawat.id)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-amber-300/35 px-3 py-2 text-xs font-medium text-amber-200 transition hover:bg-amber-300/10"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Read Case Study
                    </button>
                    <button
                      type="button"
                      onClick={scrollToApks}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-white/15 px-3 py-2 text-xs text-emerald-100/80 hover:text-white"
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      Android APK ↓
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* All Verified Live Web Applications Grid (strictly Web Apps — no mixed APK downloads) */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LIVE_APPLICATIONS.map((app, idx) => (
            <Reveal key={app.id} delay={(idx % 6) * 0.03}>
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
                  <span className="absolute top-2.5 left-2.5 rounded-md border border-white/15 bg-black/70 px-2 py-0.5 font-mono text-[10px] font-medium text-violet-200 backdrop-blur-md">
                    #{app.slotNumber}
                  </span>
                  <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-black/75 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Live · 200 OK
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
                        Visit Live App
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
                        GitHub
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(app.id)}
                      className="ml-auto inline-flex cursor-pointer items-center gap-0.5 text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--accent-cyan)]"
                    >
                      Case Study
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured Game & Android Release — Iron Crown Wrestling (strictly NOT classified as a live web app) */}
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
                    coverImage={
                      ironCrown.coverImage ? resolveAssetUrl(ironCrown.coverImage) : undefined
                    }
                    coverMode={ironCrown.coverMode}
                    brandAccent={ironCrown.brandAccent}
                    brandLabel={ironCrown.title}
                    brandTagline={ironCrown.coverTagline}
                    alt="Iron Crown Wrestling Revolution game artwork"
                  />
                </button>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-orange-400">
                    Project #34 · Featured Game &amp; Android Release (Not a Live Web App)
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
                    {ironCrown.status} · Version 1.1.0 · {ironCrown.apkSize}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {ironCrown.releaseUrl && (
                      <a
                        href={ironCrown.releaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary !px-3.5 !py-2 !text-xs"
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
                        className="btn-secondary !px-3.5 !py-2 !text-xs"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        GitHub Repository
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(ironCrown.id)}
                      className="btn-secondary !px-3.5 !py-2 !text-xs"
                    >
                      <BookOpen className="h-4 w-4 text-[var(--accent-cyan)]" />
                      Read Case Study
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      )}
    </>
  );
}
