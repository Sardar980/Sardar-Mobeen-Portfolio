import { ArrowLeft, Compass } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface NotFoundViewProps {
  onReturnHome: () => void;
}

export function NotFoundView({ onReturnHome }: NotFoundViewProps) {
  return (
    <main className="flex min-h-[82vh] items-center justify-center px-5 pt-24 pb-16">
      <div className="surface-glass max-w-lg rounded-3xl p-8 text-center sm:p-10">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/10 text-[var(--accent-cyan)]">
          <Compass className="h-7 w-7" />
        </div>
        <p className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--accent-cyan)]">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
          The requested route does not exist on {PROFILE.fullName}&apos;s portfolio. Let&apos;s
          return to the main showcase.
        </p>
        <button
          type="button"
          onClick={onReturnHome}
          className="btn-primary mt-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </button>
      </div>
    </main>
  );
}
