import { useEffect, useState } from 'react';
import {
  GITHUB_REPOS_FALLBACK,
  GITHUB_USER_FALLBACK,
  type GitHubRepo,
  type GitHubUser,
} from '../data/githubFallback';
import { PROFILE } from '../data/profile';

interface GitHubState {
  user: GitHubUser;
  repos: GitHubRepo[];
  loading: boolean;
  source: 'live' | 'fallback';
  error: string | null;
}

export function useGitHubData(): GitHubState {
  const [state, setState] = useState<GitHubState>({
    user: GITHUB_USER_FALLBACK,
    repos: GITHUB_REPOS_FALLBACK,
    loading: true,
    source: 'fallback',
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGitHub() {
      try {
        const headers = { Accept: 'application/vnd.github+json' };
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}`, {
            headers,
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100&sort=pushed`,
            {
              headers,
              signal: controller.signal,
            }
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error(
            userRes.status === 403 || reposRes.status === 403
              ? 'GitHub API rate limit reached — showing verified cached snapshot.'
              : 'Unable to reach GitHub API — showing verified cached snapshot.'
          );
        }

        const userData = (await userRes.json()) as GitHubUser;
        const reposData = (await reposRes.json()) as GitHubRepo[];

        setState({
          user: userData,
          repos: Array.isArray(reposData) ? reposData.filter((r) => !r.fork) : GITHUB_REPOS_FALLBACK,
          loading: false,
          source: 'live',
          error: null,
        });
      } catch (err) {
        if (controller.signal.aborted) return;
        const message =
          err instanceof Error
            ? err.message
            : 'Unable to refresh live GitHub data — showing verified cached snapshot.';
        setState({
          user: GITHUB_USER_FALLBACK,
          repos: GITHUB_REPOS_FALLBACK,
          loading: false,
          source: 'fallback',
          error: message,
        });
      }
    }

    fetchGitHub();
    return () => controller.abort();
  }, []);

  return state;
}
