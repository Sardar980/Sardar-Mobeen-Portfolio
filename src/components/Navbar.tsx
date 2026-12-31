import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/profile';
import type { ThemeMode } from '../hooks/useTheme';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  activeSection: string;
}

const PRIMARY_NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'live-apps', label: 'Live Apps' },
  { id: 'case-studies', label: 'Case Studies' },
  { id: 'android-apks', label: 'Android APKs' },
  { id: 'contact', label: 'Contact' },
];

const MORE_NAV_ITEMS = [
  { id: 'certifications', label: 'Certificates' },
  { id: 'posters', label: 'Creative Works' },
  { id: 'articles', label: 'Articles' },
  { id: 'cv', label: 'CV / Resume' },
  { id: 'github', label: 'GitHub' },
];

const ALL_NAV_ITEMS = [
  { id: 'top', label: 'Home' },
  ...PRIMARY_NAV_ITEMS.slice(0, 8),
  ...MORE_NAV_ITEMS,
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme, activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLLIElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setMoreOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setMoreOpen(false);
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

  const isMoreActive = MORE_NAV_ITEMS.some((item) => item.id === activeSection);

  return (
    <header className="fixed top-0 right-0 left-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'border border-[var(--border-subtle)] bg-[var(--nav-bg)] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.75)] backdrop-blur-xl'
            : 'border border-transparent bg-transparent'
        }`}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('top');
          }}
          className="group flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--text-primary)]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-400/35 bg-gradient-to-br from-violet-500/20 to-indigo-500/25 font-display text-sm font-bold text-[var(--accent-cyan)] transition-transform duration-200 group-hover:scale-105">
            M
          </span>
          <div className="leading-tight">
            <span className="block font-display text-[14px]">{PROFILE.fullName}</span>
            <span className="hidden font-mono text-[9px] tracking-[0.12em] uppercase text-[var(--accent-cyan)] sm:block">
              Mobeen Digital Solutions
            </span>
          </div>
        </a>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative whitespace-nowrap rounded-lg px-2 py-1.5 text-[12px] font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--accent-cyan)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 -z-10 rounded-lg border border-[var(--border-strong)] bg-[rgba(139,92,246,0.12)]"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}

          {/* More dropdown for Certificates, Creative Works, Articles, CV, GitHub */}
          <li ref={moreRef} className="relative">
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              className={`inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg px-2 py-1.5 text-[12px] font-medium transition-colors ${
                isMoreActive || moreOpen
                  ? 'text-[var(--accent-cyan)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              More
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="surface-glass absolute right-0 mt-2 w-48 rounded-xl p-1.5 shadow-xl"
                >
                  {MORE_NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id);
                        }}
                        className={`block rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                          isActive
                            ? 'bg-violet-500/15 text-[var(--accent-cyan)]'
                            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--accent-cyan)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="#cv"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('cv');
            }}
            className="hidden rounded-xl border border-violet-400/35 bg-violet-500/12 px-3 py-2 text-xs font-semibold text-[var(--accent-cyan)] transition-colors hover:bg-violet-500/22 sm:inline-flex"
          >
            CV
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)] xl:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="surface-glass mx-auto mt-2 max-w-6xl rounded-2xl p-3 xl:hidden"
          >
            <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {ALL_NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`block rounded-xl px-3 py-2 text-center text-xs font-medium transition-colors ${
                        isActive
                          ? 'border border-[var(--border-strong)] bg-violet-500/14 text-[var(--accent-cyan)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href="#cv"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('cv');
              }}
              className="btn-primary mt-2.5 w-full text-center"
            >
              View Europass CV
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
