import { Activity, ExternalLink, GitBranch, RefreshCw, Star } from 'lucide-react';
import { useMemo } from 'react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { Reveal } from '../components/Reveal';
import { PROFILE } from '../data/profile';
import type { GitHubRepo, GitHubUser } from '../data/githubFallback';

interface GitHubLinkedInSectionProps {
  user: GitHubUser;
  repos: GitHubRepo[];
  loading: boolean;
  source: 'live' | 'fallback';
  error: string | null;
}

function formatShortDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return iso.slice(0, 10);
  }
}

export function GitHubLinkedInSection({
  user,
  repos,
  loading,
  source,
  error,
}: GitHubLinkedInSectionProps) {
  const latestRepos = useMemo(
    () =>
      [...repos]
        .sort((a, b) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime())
        .slice(0, 6),
    [repos]
  );

  // Real repository push timeline grouped by day (strictly derived from GitHub API timestamps)
  const activityBars = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of repos) {
      const key = repo.pushed_at.slice(0, 10);
      counts.set(key, (counts.get(key) || 0) + 1);
    }
    const entries = Array.from(counts.entries()).sort((a, b) => a[0].localeCompare(b[0]));
    const max = Math.max(1, ...entries.map(([, c]) => c));
    return entries.map(([date, count]) => ({ date, count, pct: (count / max) * 100 }));
  }, [repos]);

  const joinedYear = user.created_at ? new Date(user.created_at).getFullYear() : 2023;

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6 md:py-24"
    >
      <Reveal>
        <span className="section-label">07 · Open Source &amp; Network</span>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="github-heading"
            className="font-display text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            GitHub &amp; LinkedIn
          </h2>
          <div className="inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
            {loading ? (
              <>
                <RefreshCw className="h-3.5 w-3.5 animate-spin text-[var(--accent-cyan)]" />
                <span>Syncing public GitHub API…</span>
              </>
            ) : source === 'live' ? (
              <>
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>Live GitHub API connected</span>
              </>
            ) : (
              <>
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <span>Verified snapshot loaded</span>
              </>
            )}
          </div>
        </div>
        {error && (
          <p className="mt-2 text-xs text-[var(--text-muted)]">{error}</p>
        )}
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* GitHub profile + activity column */}
        <Reveal className="lg:col-span-5">
          <div className="surface-glass flex h-full flex-col rounded-3xl p-6 sm:p-7">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/10 text-[var(--text-primary)]">
                <GitHubIcon className="h-7 w-7" />
              </div>
              <div className="min-w-0">
                <h3 className="truncate font-display text-xl font-semibold text-[var(--text-primary)]">
                  {user.name || PROFILE.fullName}
                </h3>
                <p className="font-mono text-xs text-[var(--accent-cyan)]">@{user.login}</p>
              </div>
            </div>

            {user.bio && (
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {user.bio}
              </p>
            )}

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
                <p className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  {user.public_repos}
                </p>
                <p className="text-xs text-[var(--text-muted)]">Public Repositories</p>
              </div>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
                <p className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                  {joinedYear}
                </p>
                <p className="text-xs text-[var(--text-muted)]">GitHub Member Since</p>
              </div>
            </div>

            {/* Real repository push distribution chart */}
            {activityBars.length > 0 && (
              <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
                    <Activity className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
                    Recent Repo Push Activity
                  </span>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">
                    real timestamps
                  </span>
                </div>
                <div className="mt-4 flex items-end gap-3 h-20">
                  {activityBars.map((bar) => (
                    <div key={bar.date} className="flex flex-1 flex-col items-center gap-1.5">
                      <span className="font-mono text-[10px] text-[var(--accent-cyan)]">
                        {bar.count}
                      </span>
                      <div className="flex h-12 w-full items-end">
                        <div
                          className="w-full rounded-t-md bg-gradient-to-t from-blue-600 to-sky-400 transition-all duration-500"
                          style={{ height: `${Math.max(16, bar.pct)}%` }}
                          title={`${bar.count} repositories pushed on ${bar.date}`}
                        />
                      </div>
                      <span className="font-mono text-[9px] text-[var(--text-muted)]">
                        {bar.date.slice(5)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6 w-full"
            >
              <GitHubIcon className="h-4 w-4" />
              Visit GitHub Profile
              <ExternalLink className="h-3.5 w-3.5 opacity-80" />
            </a>
          </div>
        </Reveal>

        {/* Latest public repositories list */}
        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="surface-glass flex h-full flex-col rounded-3xl p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-[var(--text-primary)]">
                <GitBranch className="h-5 w-5 text-[var(--accent-cyan)]" />
                Latest Public Repositories
              </h3>
              <a
                href={`${PROFILE.githubUrl}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-cyan)] hover:underline"
              >
                View all {user.public_repos}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {latestRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 transition-all hover:border-[var(--border-strong)] hover:bg-sky-500/5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="truncate font-mono text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)]">
                      {repo.name}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-cyan)]" />
                  </div>
                  <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {repo.description || 'Public repository on GitHub.'}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-sky-400" />
                      {repo.language || 'Archive / PDF'}
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono text-[10px]">
                      {repo.stargazers_count > 0 && (
                        <span className="inline-flex items-center gap-0.5">
                          <Star className="h-3 w-3" />
                          {repo.stargazers_count}
                        </span>
                      )}
                      {formatShortDate(repo.pushed_at)}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Dedicated LinkedIn profile card */}
      <Reveal delay={0.12} className="mt-6">
        <div className="surface-glass-interactive flex flex-col gap-5 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/12 text-sky-400">
              <LinkedInIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--accent-cyan)]">
                Professional Network
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-[var(--text-primary)]">
                Connect with {PROFILE.fullName} on LinkedIn
              </h3>
              <p className="mt-1 max-w-xl text-sm text-[var(--text-muted)]">
                Open my official LinkedIn profile to view academic updates, credentials, and
                connect for software engineering, data science, or machine learning opportunities.
              </p>
            </div>
          </div>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary shrink-0"
          >
            <LinkedInIcon className="h-4 w-4" />
            Connect on LinkedIn
            <ExternalLink className="h-3.5 w-3.5 opacity-80" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
