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
  const mobeenStudio = PROJECTS.find((project) => project.id === 'mobeen-studio');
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
        className="mx-auto max-w-6xl scroll-mt-24 px-3.5 py-14 sm:px-6 sm:py-20 md:py-24"
      >
        <Reveal>
          <span className="section-label">Verified Live Web Applications</span>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <h2
                id="live-apps-heading"
                className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                Verified Live Applications
              </h2>
              <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-[var(--text-muted)] sm:text-sm">
                All {LIVE_APPLICATIONS.length} deployed web applications — including all 16 core
                portfolio deployments plus flagship releases — were re-tested via live HTTP requests
                and returned HTTP 200 OK. Android APK downloads are maintained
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
            <span className="inline-flex w-fit max-w-full flex-wrap items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-medium text-emerald-400 sm:gap-2 sm:px-3.5 sm:py-2 sm:text-xs">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              <span>{LIVE_APPLICATIONS.length} Verified Live Web Apps · HTTP 200</span>
            </span>
          </div>
        </Reveal>

        {/* Flagship Spotlight — MOBEEN STUDIO v1.0.0 */}
        {mobeenStudio && (
          <Reveal delay={0.02} className="w-full min-w-0">
            <div
              id="mobeen-studio-spotlight"
              className="mt-6 overflow-hidden rounded-2xl border border-amber-500/40 p-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.88)] sm:mt-8 sm:rounded-3xl sm:p-7"
              style={{
                background:
                  'radial-gradient(ellipse 85% 75% at 15% 12%, rgba(245,158,11,0.18), transparent 65%), radial-gradient(ellipse 70% 70% at 88% 85%, rgba(20,184,166,0.14), transparent 65%), linear-gradient(145deg, #0b0d12 0%, #141925 55%, #090b10 100%)',
              }}
            >
              <div className="flex min-w-0 flex-col gap-4 sm:gap-6 lg:flex-row lg:items-center">
                <div className="flex w-full min-w-0 flex-col items-stretch gap-3.5 sm:gap-4 lg:w-[46%]">
                  <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(mobeenStudio)}
                      className="h-16 w-16 shrink-0 cursor-pointer overflow-hidden rounded-2xl border-2 border-amber-400/60 bg-[#0b0d12] p-1 shadow-[0_14px_34px_rgba(0,0,0,0.6)] transition-transform duration-300 hover:scale-[1.03] sm:h-24 sm:w-24"
                      aria-label="Open MOBEEN STUDIO details"
                    >
                      <img
                        src={resolveAssetUrl('assets/brands/mobeen-studio-icon.svg')}
                        alt="MOBEEN STUDIO Original Monogram Logo"
                        className="h-full w-full object-contain"
                      />
                    </button>
                    <div className="min-w-0 flex-1">
                      <span className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-full border border-amber-400/45 bg-amber-500/12 px-2.5 py-0.5 font-mono text-[9px] leading-snug font-semibold tracking-[0.1em] uppercase text-amber-300 sm:px-3 sm:text-[10px] sm:tracking-[0.14em]">
                        Featured Design Studio · {mobeenStudio.version}
                      </span>
                      <h3 className="mt-1.5 break-words font-display text-xl font-bold text-white sm:mt-2 sm:text-3xl">
                        MOBEEN STUDIO
                      </h3>
                      <p className="break-words text-[11px] leading-snug text-amber-300/95 sm:text-xs">
                        Create. Design. Inspire. · Mobeen Digital Solutions
                      </p>
                      <p className="mt-1 break-words font-mono text-[10px] leading-snug text-emerald-300/90 sm:text-[11px]">
                        Live on Vercel · HTTP 200 Verified Jan 2, 2027
                      </p>
                    </div>
                  </div>

                  {mobeenStudio.galleryImages && (
                    <div className="grid w-full grid-cols-3 gap-2">
                      {mobeenStudio.galleryImages.slice(0, 3).map((shot) => (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => onSelectProject(mobeenStudio)}
                          className="group cursor-pointer overflow-hidden rounded-xl border border-amber-400/25 bg-black/45 text-left"
                          title={shot.caption}
                        >
                          <img
                            src={resolveAssetUrl(shot.src)}
                            alt={shot.caption}
                            loading="lazy"
                            className="h-18 w-full object-cover object-top transition-transform duration-300 group-hover:scale-105 sm:h-22"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="break-words text-[13px] leading-relaxed text-slate-200/90 sm:text-sm">
                    {mobeenStudio.shortDescription}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-4">
                    {mobeenStudio.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="max-w-full break-words rounded-lg border border-amber-400/30 bg-black/35 px-2 py-0.5 text-[10.5px] font-medium text-amber-200 sm:px-2.5 sm:py-1 sm:text-[11px]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-2.5">
                    {mobeenStudio.liveDemoUrl && (
                      <a
                        id="btn-mobeen-studio-live-app"
                        href={mobeenStudio.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-3.5 py-2 text-xs font-bold text-[#0b0d12] shadow-lg transition hover:brightness-105 sm:px-4"
                      >
                        <Globe className="h-3.5 w-3.5 shrink-0" />
                        View Project
                        <ExternalLink className="h-3 w-3 shrink-0" />
                      </a>
                    )}
                    {mobeenStudio.githubUrl && (
                      <a
                        id="btn-mobeen-studio-github"
                        href={mobeenStudio.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/8 px-3 py-2 text-xs font-medium text-white/90 transition hover:bg-white/15"
                      >
                        <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
                        GitHub
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(mobeenStudio.id)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-amber-400/35 px-3 py-2 text-xs font-medium text-amber-200 transition hover:bg-amber-400/12"
                    >
                      <BookOpen className="h-3.5 w-3.5 shrink-0" />
                      Read Case Study
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Flagship Spotlight 1 — MIRÉVA AI v1.0.0 (Web App Focus) */}
        {mirevaAi && (
          <Reveal delay={0.03} className="w-full min-w-0">
            <div
              id="mireva-ai-spotlight"
              className="mt-6 overflow-hidden rounded-2xl border border-[#d4ae60]/40 p-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] sm:mt-8 sm:rounded-3xl sm:p-7"
              style={{
                background:
                  'radial-gradient(ellipse 85% 75% at 15% 12%, rgba(212,174,96,0.18), transparent 65%), linear-gradient(145deg, #0b0b0d 0%, #151419 55%, #09090b 100%)',
              }}
            >
              <div className="flex min-w-0 flex-col gap-4 sm:gap-6 lg:flex-row lg:items-center">
                <div className="flex w-full min-w-0 flex-col items-stretch gap-3.5 sm:flex-row sm:items-center sm:gap-4 lg:w-[44%] lg:flex-col lg:items-start">
                  <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(mirevaAi)}
                      className="h-16 w-16 shrink-0 cursor-pointer overflow-hidden rounded-2xl border-2 border-[#d4ae60]/60 shadow-[0_14px_34px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:scale-[1.03] sm:h-28 sm:w-28"
                      aria-label="Open MIRÉVA AI v1.0.0 details"
                    >
                      <img
                        src={resolveAssetUrl('assets/brands/mireva-ai-icon.png')}
                        alt="MIRÉVA AI Luxury Monogram Emblem"
                        className="h-full w-full object-cover"
                      />
                    </button>
                    <div className="min-w-0 flex-1">
                      <span className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-full border border-[#d4ae60]/45 bg-[#d4ae60]/12 px-2.5 py-0.5 font-mono text-[9px] leading-snug font-semibold tracking-[0.1em] uppercase text-[#f0d9a7] sm:gap-1.5 sm:px-3 sm:text-[10px] sm:tracking-[0.14em]">
                        Flagship AI Fashion · {mirevaAi.version}
                      </span>
                      <h3 className="mt-1.5 break-words font-display text-xl font-bold text-white sm:mt-2 sm:text-3xl">
                        MIRÉVA AI
                      </h3>
                      <p className="break-words text-[11px] leading-snug text-[#e2c37e] sm:text-xs">
                        Your Personal Fashion Universe · Mobeen Digital Solutions
                      </p>
                      <p className="mt-1 break-words font-mono text-[10px] leading-snug text-emerald-300/90 sm:text-[11px]">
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
                          className="group cursor-pointer overflow-hidden rounded-xl border border-[#d4ae60]/25 bg-black/40 text-left"
                          title={shot.caption}
                        >
                          <img
                            src={resolveAssetUrl(shot.src)}
                            alt={shot.caption}
                            loading="lazy"
                            className="h-16 w-full object-cover object-top transition-transform duration-300 group-hover:scale-105 sm:h-20"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="break-words text-[13px] leading-relaxed text-[#efe7da]/90 sm:text-sm">
                    {mirevaAi.shortDescription}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-4">
                    {[
                      'AI Virtual Try-On Studio',
                      'Pakistani Unstitched Tailoring',
                      'Private Digital Wardrobe',
                      'English & اردو RTL',
                      '22 Supabase RLS Tables',
                    ].map((pill) => (
                      <span
                        key={pill}
                        className="max-w-full break-words rounded-lg border border-[#d4ae60]/30 bg-black/35 px-2 py-0.5 text-[10.5px] font-medium text-[#f0d9a7] sm:px-2.5 sm:py-1 sm:text-[11px]"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-2.5">
                    {mirevaAi.liveDemoUrl && (
                      <a
                        id="btn-mireva-live-app"
                        href={mirevaAi.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#e2c37e] to-[#c89e4f] px-3.5 py-2 text-xs font-bold text-[#0b0b0d] shadow-lg transition hover:brightness-105 sm:px-4"
                      >
                        <Globe className="h-3.5 w-3.5 shrink-0" />
                        Visit Live App
                        <ExternalLink className="h-3 w-3 shrink-0" />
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
                        <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
                        GitHub
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(mirevaAi.id)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#d4ae60]/35 px-3 py-2 text-xs font-medium text-[#f0d9a7] transition hover:bg-[#d4ae60]/12"
                    >
                      <BookOpen className="h-3.5 w-3.5 shrink-0" />
                      Read Case Study
                    </button>
                    <button
                      type="button"
                      onClick={scrollToApks}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-white/15 px-3 py-2 text-xs text-[#c8b9a3] hover:text-white"
                    >
                      <Smartphone className="h-3.5 w-3.5 shrink-0" />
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
          <Reveal delay={0.05} className="w-full min-w-0">
            <div
              id="noor-e-tilawat-spotlight"
              className="mt-5 overflow-hidden rounded-2xl border border-amber-400/35 p-4 shadow-[0_24px_60px_-20px_rgba(4,36,29,0.75)] sm:mt-6 sm:rounded-3xl sm:p-7"
              style={{
                background:
                  'radial-gradient(ellipse 85% 75% at 15% 15%, rgba(226,194,115,0.16), transparent 65%), linear-gradient(145deg, #04241d 0%, #063128 55%, #031914 100%)',
              }}
            >
              <div className="flex min-w-0 flex-col gap-4 sm:gap-6 lg:flex-row lg:items-center">
                <div className="flex w-full min-w-0 flex-col items-stretch gap-3.5 sm:flex-row sm:items-center sm:gap-4 lg:w-[44%] lg:flex-col lg:items-start">
                  <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(noorETilawat)}
                      className="h-16 w-16 shrink-0 cursor-pointer overflow-hidden rounded-2xl border-2 border-amber-300/55 shadow-[0_14px_34px_rgba(0,0,0,0.48)] transition-transform duration-300 hover:scale-[1.03] sm:h-28 sm:w-28"
                      aria-label="Open Noor-e-Tilawat v1.2.1 details"
                    >
                      <img
                        src={resolveAssetUrl('assets/brands/noor-e-tilawat-icon.png')}
                        alt="Noor-e-Tilawat v1.2.1 3D Gold Quran Launcher Icon"
                        className="h-full w-full object-cover"
                      />
                    </button>
                    <div className="min-w-0 flex-1">
                      <span className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-full border border-amber-300/40 bg-amber-400/12 px-2.5 py-0.5 font-mono text-[9px] leading-snug font-semibold tracking-[0.1em] uppercase text-amber-200 sm:gap-1.5 sm:px-3 sm:text-[10px] sm:tracking-[0.14em]">
                        Flagship Islamic App · {noorETilawat.version}
                      </span>
                      <h3 className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 font-display text-xl font-bold text-white sm:mt-2 sm:gap-x-2.5 sm:text-3xl">
                        <span>Noor-e-Tilawat</span>
                        <span dir="rtl" className="whitespace-nowrap text-amber-300">
                          نورِ تلاوت
                        </span>
                      </h3>
                      <p className="mt-1 break-words font-mono text-[10px] leading-snug text-emerald-200/85 sm:text-[11px]">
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
                          className="group cursor-pointer overflow-hidden rounded-xl border border-amber-200/20 bg-black/30 text-left"
                          title={shot.caption}
                        >
                          <img
                            src={resolveAssetUrl(shot.src)}
                            alt={shot.caption}
                            loading="lazy"
                            className="h-16 w-full object-cover object-top transition-transform duration-300 group-hover:scale-105 sm:h-20"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="break-words text-[13px] leading-relaxed text-emerald-50/90 sm:text-sm">
                    {noorETilawat.shortDescription}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-4">
                    {[
                      '604-Page 15-Line Madinah Mushaf',
                      '7 Manzils',
                      '25 Verified Qaris',
                      'Urdu Tafseer',
                      'Adhan & Qibla',
                    ].map((pill) => (
                      <span
                        key={pill}
                        className="max-w-full break-words rounded-lg border border-amber-300/25 bg-black/25 px-2 py-0.5 text-[10.5px] font-medium text-amber-100/95 sm:px-2.5 sm:py-1 sm:text-[11px]"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-2.5">
                    {noorETilawat.liveDemoUrl && (
                      <a
                        id="btn-noor-live-app"
                        href={noorETilawat.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 px-3.5 py-2 text-xs font-bold text-emerald-950 shadow-lg transition hover:brightness-105 sm:px-4"
                      >
                        <Globe className="h-3.5 w-3.5 shrink-0" />
                        Visit Live App
                        <ExternalLink className="h-3 w-3 shrink-0" />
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
                        <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
                        GitHub
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(noorETilawat.id)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-amber-300/35 px-3 py-2 text-xs font-medium text-amber-200 transition hover:bg-amber-300/10"
                    >
                      <BookOpen className="h-3.5 w-3.5 shrink-0" />
                      Read Case Study
                    </button>
                    <button
                      type="button"
                      onClick={scrollToApks}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-white/15 px-3 py-2 text-xs text-emerald-100/80 hover:text-white"
                    >
                      <Smartphone className="h-3.5 w-3.5 shrink-0" />
                      Android APK ↓
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* All Verified Live Web Applications Grid (strictly Web Apps — no mixed APK downloads) */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {LIVE_APPLICATIONS.map((app, idx) => (
            <Reveal key={app.id} delay={(idx % 6) * 0.03} className="w-full min-w-0">
              <article
                data-project-card={app.id}
                className="surface-glass-interactive group relative flex h-full w-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl p-3.5 sm:p-4"
              >
                <div className="relative block w-full overflow-hidden rounded-xl text-left">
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
                  <span className="absolute top-2 left-2 rounded-md border border-white/15 bg-black/70 px-1.5 py-0.5 font-mono text-[9px] font-medium text-violet-200 backdrop-blur-md sm:top-2.5 sm:left-2.5 sm:px-2 sm:text-[10px]">
                    #{app.slotNumber}
                  </span>
                  <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-black/75 px-2 py-0.5 text-[9px] font-semibold text-emerald-300 backdrop-blur-md sm:top-2.5 sm:right-2.5 sm:px-2.5 sm:text-[10px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Live · 200 OK
                  </span>
                </div>

                <div className="mt-3.5 flex min-w-0 flex-1 flex-col sm:mt-4">
                  <div className="flex min-w-0 items-start gap-2.5 sm:items-center">
                    {app.brandIcon && (
                      <img
                        src={resolveAssetUrl(app.brandIcon)}
                        alt=""
                        loading="lazy"
                        className="h-8 w-8 shrink-0 rounded-lg border border-[var(--border-subtle)] bg-black/40 object-contain p-0.5"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <p
                        className="break-words font-mono text-[9.5px] leading-tight tracking-[0.1em] uppercase sm:text-[10px] sm:tracking-[0.12em]"
                        style={{ color: app.brandAccent || 'var(--accent-cyan)' }}
                      >
                        {app.category}
                      </p>
                      {app.liveDemoUrl ? (
                        <a
                          href={app.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${app.title} live website in a new tab`}
                          className="mt-0.5 block w-full break-words whitespace-normal text-left font-display text-[15px] leading-snug font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-cyan)] after:absolute after:inset-0 after:z-[1] after:content-[''] sm:mt-0 sm:truncate sm:text-[17px]"
                        >
                          {app.title}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onSelectProject(app)}
                          className="mt-0.5 block w-full cursor-pointer break-words whitespace-normal text-left font-display text-[15px] leading-snug font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-cyan)] sm:mt-0 sm:truncate sm:text-[17px]"
                        >
                          {app.title}
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="mt-2 mb-3.5 break-words text-[12.5px] leading-relaxed text-[var(--text-muted)] sm:mt-2.5 sm:mb-4 sm:line-clamp-2 sm:text-xs">
                    {app.shortDescription}
                  </p>

                  <div className="relative z-10 mt-auto flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3.5">
                    {app.liveDemoUrl && (
                      <a
                        href={app.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary !px-3 !py-1.5 !text-xs"
                      >
                        <Globe className="h-3.5 w-3.5 shrink-0" />
                        Live Demo
                        <ExternalLink className="h-3 w-3 shrink-0 opacity-80" />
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
                        <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
                        GitHub
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProject(app)}
                      className="ml-auto inline-flex cursor-pointer items-center gap-0.5 py-1 text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--accent-cyan)]"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(app.id)}
                      className="inline-flex cursor-pointer items-center gap-0.5 py-1 text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--accent-cyan)]"
                    >
                      Case Study
                      <ArrowUpRight className="h-3 w-3 shrink-0" />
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
          className="mx-auto max-w-6xl px-3.5 pb-10 sm:px-6 sm:pb-12"
        >
          <Reveal className="w-full min-w-0">
            <div className="surface-glass-interactive overflow-hidden rounded-2xl border border-orange-500/25 p-4 sm:p-7">
              <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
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
                  <p className="break-words font-mono text-[9.5px] leading-snug tracking-[0.12em] uppercase text-orange-400 sm:text-[10px] sm:tracking-[0.15em]">
                    Project #34 · Featured Game &amp; Android Release (Not a Live Web App)
                  </p>
                  <h2
                    id="featured-game-release-heading"
                    className="mt-1.5 break-words font-display text-xl font-bold text-[var(--text-primary)] sm:mt-2 sm:text-3xl"
                  >
                    {ironCrown.title}
                  </h2>
                  <p className="mt-2 break-words text-[13px] leading-relaxed text-[var(--text-muted)] sm:text-sm">
                    {ironCrown.shortDescription}
                  </p>
                  <div className="mt-3 inline-flex max-w-full flex-wrap rounded-2xl border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-[11px] leading-snug text-violet-300 sm:rounded-full sm:text-xs">
                    {ironCrown.status} · Version 1.1.0 · {ironCrown.apkSize}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
                    {ironCrown.releaseUrl && (
                      <a
                        href={ironCrown.releaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary !px-3.5 !py-2 !text-xs"
                      >
                        <Download className="h-4 w-4 shrink-0" />
                        Android Release v1.1.0
                        <ExternalLink className="h-3 w-3 shrink-0" />
                      </a>
                    )}
                    {ironCrown.githubUrl && (
                      <a
                        href={ironCrown.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary !px-3.5 !py-2 !text-xs"
                      >
                        <GitHubIcon className="h-4 w-4 shrink-0" />
                        GitHub Repository
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onOpenCaseStudy(ironCrown.id)}
                      className="btn-secondary !px-3.5 !py-2 !text-xs"
                    >
                      <BookOpen className="h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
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
