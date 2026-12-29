import { ArrowUp, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { PROFILE } from '../data/profile';

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'live-apps', label: 'Live Apps' },
  { id: 'android-apks', label: 'Android APKs' },
  { id: 'certifications', label: 'Certificates' },
  { id: 'posters', label: 'Posters' },
  { id: 'articles', label: 'Articles' },
  { id: 'cv', label: 'CV' },
  { id: 'contact', label: 'Contact' },
];

export function FooterSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 md:py-14">
        <div className="grid gap-9 md:grid-cols-[1fr_auto] md:items-center">
<div aria-hidden="true" />

          <div className="flex justify-center gap-2 md:justify-end">
            <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]">
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]">
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a href={`mailto:${PROFILE.email}`} aria-label="Send email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]">
              <Mail className="h-4 w-4" />
            </a>
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Scroll to top"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]">
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-3 border-t border-[var(--border-subtle)] pt-7 text-xs text-[var(--text-secondary)]">
          {FOOTER_LINKS.map((item) => (
            <button key={item.id} type="button" onClick={() => scrollTo(item.id)}
              className="cursor-pointer transition-colors hover:text-[var(--accent-cyan)]">
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="creator-plaque-wrap px-5 py-10 text-center">
        <p className="creator-kicker">DESIGNED &amp; CREATED BY</p>
        <p className="creator-name">SARDAR MOBEEN</p>
        <div className="creator-rule" />
        <p className="creator-company">MOBEEN DIGITAL SOLUTIONS</p>
      </div>

      <div className="border-t border-[var(--border-subtle)] px-5 py-4 text-center text-[10px] tracking-wide text-[var(--text-muted)]">
        © {CURRENT_YEAR} Sardar Mobeen · Mobeen Digital Solutions · All Rights Reserved
      </div>
    </footer>
  );
}
