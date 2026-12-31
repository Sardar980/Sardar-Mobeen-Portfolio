import { ArrowUp, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { PROFILE } from '../data/profile';

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_LINKS = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'live-apps', label: 'Live Apps' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'android-apks', label: 'Android APKs' },
  { id: 'certifications', label: 'Certificates' },
  { id: 'posters', label: 'Creative Works' },
  { id: 'articles', label: 'Articles' },
  { id: 'cv', label: 'CV' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
];

export function FooterSection() {
  const scrollTo = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '#top');
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 md:py-14">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div className="text-center md:text-left">
            <p className="font-mono text-[10px] font-semibold tracking-[0.2em] uppercase text-[var(--accent-cyan)]">
              Mobeen Digital Solutions
            </p>
            <p className="mt-1.5 font-display text-xl font-semibold text-[var(--text-primary)]">
              {PROFILE.fullName}
            </p>
            <p className="mt-1 max-w-lg text-xs leading-relaxed text-[var(--text-muted)]">
              Full-stack web applications, 3D WebGL &amp; Android experiences, AI platforms, and
              data science solutions crafted with engineering rigor.
            </p>
          </div>

          <div className="flex justify-center gap-2 md:justify-end">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => scrollTo('top')}
              aria-label="Scroll to top"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="mt-9 flex flex-wrap justify-center gap-x-5 gap-y-2.5 border-t border-[var(--border-subtle)] pt-7 text-xs text-[var(--text-secondary)]"
        >
          {FOOTER_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className="cursor-pointer transition-colors hover:text-[var(--accent-cyan)]"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="creator-plaque-wrap px-5 py-10 text-center">
        <p className="creator-kicker">CREATED BY</p>
        <p className="creator-name">SARDAR MOBEEN</p>
        <div className="creator-rule" />
        <p className="creator-company">MOBEEN DIGITAL SOLUTIONS</p>
        <p className="mt-3 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--text-muted)]">
          CREATED BY SARDAR MOBEEN • MOBEEN DIGITAL SOLUTIONS
        </p>
      </div>

      <div className="border-t border-[var(--border-subtle)] px-5 py-4 text-center text-[10px] tracking-wide text-[var(--text-muted)]">
        © {CURRENT_YEAR} Sardar Mobeen · Mobeen Digital Solutions · All Rights Reserved
      </div>
    </footer>
  );
}
