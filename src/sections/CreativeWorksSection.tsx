import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Maximize2, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Reveal } from '../components/Reveal';
import {
  CREATIVE_WORKS,
  POSTER_CATEGORIES,
  type CreativeWorkItem,
  type PosterCategory,
} from '../data/creativeWorks';
import { resolveAssetUrl } from '../utils/assets';

export function CreativeWorksSection() {
  const [category, setCategory] = useState<PosterCategory>('All');
  const [selected, setSelected] = useState<CreativeWorkItem | null>(null);

  const items = useMemo(
    () =>
      category === 'All'
        ? CREATIVE_WORKS
        : CREATIVE_WORKS.filter((item) => item.category === category),
    [category]
  );

  useEffect(() => {
    if (!selected) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  return (
    <section
      id="posters"
      aria-labelledby="posters-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 md:py-24"
    >
      <Reveal>
        <span className="section-label">Design &amp; Creative Works</span>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="posters-heading"
              className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Brand Showcase &amp; Game Posters
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
              Original banners, app icons, product illustrations, and tactical environment artwork
              from across my verified projects.
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter creative works"
          className="mt-7 flex flex-wrap gap-2"
        >
          {POSTER_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'border-violet-400/45 bg-violet-500/16 text-[var(--accent-cyan)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </Reveal>

      <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <motion.article
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28 }}
              className="surface-glass-interactive group overflow-hidden rounded-2xl p-3"
            >
              <button
                type="button"
                onClick={() => setSelected(item)}
                aria-label={`Open full-size view for ${item.title}`}
                className="relative block aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-xl bg-[#090910]"
              >
                <img
                  src={resolveAssetUrl(item.imagePath)}
                  alt={`${item.title} — ${item.project}`}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.04] ${
                    item.fit === 'contain' ? 'object-contain p-3' : 'object-cover'
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/35">
                  <span className="inline-flex translate-y-1.5 items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1.5 text-xs font-semibold text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5 text-violet-300" />
                    Full Size
                  </span>
                </div>
              </button>
              <div className="px-1.5 pt-3 pb-1">
                <p className="font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--accent-cyan)]">
                  {item.category} · {item.project}
                </p>
                <h3 className="mt-1 font-display text-base font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="poster-lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="surface-glass relative w-full max-w-5xl overflow-hidden rounded-3xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-black/75 text-white hover:border-violet-400/50"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="bg-black">
                <img
                  src={resolveAssetUrl(selected.imagePath)}
                  alt={selected.title}
                  className="max-h-[72vh] w-full object-contain"
                />
              </div>
              <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--accent-cyan)]">
                    {selected.category} · {selected.project}
                  </p>
                  <h3
                    id="poster-lightbox-title"
                    className="mt-1 font-display text-xl font-semibold text-[var(--text-primary)]"
                  >
                    {selected.title}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{selected.description}</p>
                </div>
                <a
                  href={selected.sourceRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary shrink-0 whitespace-nowrap"
                >
                  Source Repository
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
