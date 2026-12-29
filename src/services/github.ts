import type { GitHubProfile, GitHubRepo } from '../types/portfolio';

export interface GitHubFetchResult {
  configured: boolean;
  live: boolean;
  profile: GitHubProfile | null;
  repos: GitHubRepo[];
  error?: string;
}

/**
 * Fetches public GitHub profile & repositories via GitHub REST API.
 * Never fabricates repository names, counts, or activity when unconfigured or offline.
 */
export async function fetchGitHubData(
  username: string,
  signal?: AbortSignal
): Promise<GitHubFetchResult> {
  const trimmed = username.trim();
  if (!trimmed) {
    return {
      configured: false,
      live: false,
      profile: null,
      repos: [],
    };
  }

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(trimmed)}`, {
        headers: { Accept: 'application/vnd.github+json' },
        signal,
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(
          trimmed
        )}/repos?sort=updated&per_page=6&type=public`,
        {
          headers: { Accept: 'application/vnd.github+json' },
          signal,
        }
      ),
    ]);

    if (!profileRes.ok) {
      throw new Error(
        profileRes.status === 404
          ? `GitHub user "${trimmed}" was not found.`
          : profileRes.status === 403
          ? 'GitHub API rate limit reached. Try again later.'
          : `GitHub API returned status ${profileRes.status}.`
      );
    }

    const profile = (await profileRes.json()) as GitHubProfile;
    const repos = reposRes.ok ? ((await reposRes.json()) as GitHubRepo[]) : [];

    return {
      configured: true,
      live: true,
      profile,
      repos: Array.isArray(repos) ? repos.slice(0, 6) : [],
    };
  } catch (err) {
    if ((err as Error)?.name === 'AbortError') {
      throw err;
    }
    return {
      configured: true,
      live: false,
      profile: null,
      repos: [],
      error:
        err instanceof Error
          ? err.message
          : 'Unable to load GitHub activity right now.',
    };
  }
}
