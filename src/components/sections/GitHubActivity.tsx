import { useEffect, useState } from 'react';
import {
  ExternalLink,
  GitFork,
  Github,
  RefreshCw,
  Star,
  AlertCircle,
} from 'lucide-react';
import { profile } from '../../data';
import { fetchGitHubData, type GitHubFetchResult } from '../../services/github';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { Badge } from '../ui/Badge';

export function GitHubActivity() {
  const [state, setState] = useState<GitHubFetchResult>({
    configured: Boolean(profile.githubUsername),
    live: false,
    profile: null,
    repos: [],
  });
  const [loading, setLoading] = useState(Boolean(profile.githubUsername));

  const loadData = (signal?: AbortSignal) => {
    if (!profile.githubUsername) {
      setLoading(false);
      setState({
        configured: false,
        live: false,
        profile: null,
        repos: [],
      });
      return;
    }

    setLoading(true);
    fetchGitHubData(profile.githubUsername, signal)
      .then((result) => {
        setState(result);
        setLoading(false);
      })
      .catch((err) => {
        if ((err as Error)?.name !== 'AbortError') {
          setLoading(false);
        }
      });
  };

  useEffect(() => {
    const controller = new AbortController();
    loadData(controller.signal);
    return () => controller.abort();
  }, []);

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="border-b border-[#E2E8F0]/80 bg-[#FFFBF0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div id="github-heading">
            <SectionHeader
              eyebrow="GitHub Activity"
              title="Open-source repositories and live coding profile."
              description="Connected directly to the GitHub REST API. When no username is configured, this section shows setup instructions rather than fabricated stats."
            />
          </div>

          {profile.githubUrl ? (
            <div className="mb-12 flex items-center gap-3 lg:mb-16">
              <button
                type="button"
                onClick={() => loadData()}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-1.5 text-xs font-medium text-[#5E6472] transition-colors hover:border-[#FFC107] hover:text-[#00171F]"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
                <span>Refresh</span>
              </button>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#FFC107] px-4 py-1.5 text-xs font-medium text-[#00171F] transition-colors hover:bg-[#E5AD06]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Profile</span>
              </a>
            </div>
          ) : null}
        </div>

        <Reveal>
          {!state.configured ? (
            <div className="card-surface rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-8">
              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] text-[#B45309]">
                    <Github className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#00171F]">
                      GitHub Username Not Yet Configured
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-sm text-[#5E6472] leading-relaxed">
                      Set <code className="rounded bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-xs text-[#B45309]">VITE_GITHUB_USERNAME</code> in <code className="font-mono text-xs text-[#00171F]">.env.local</code> (or update <code className="font-mono text-xs text-[#00171F]">src/data/profile.ts</code>) to automatically display public repositories, languages, stars, and recent updates.
                    </p>
                  </div>
                </div>
                <Badge variant="subtle">Curated Fallback Active</Badge>
              </div>
            </div>
          ) : loading ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading GitHub repositories">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="h-40 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5"
                >
                  <div className="h-4 w-1/2 rounded bg-[#E2E8F0]/60" />
                  <div className="mt-3 h-3 w-full rounded bg-[#E2E8F0]/40" />
                  <div className="mt-2 h-3 w-3/4 rounded bg-[#E2E8F0]/40" />
                </div>
              ))}
            </div>
          ) : state.error ? (
            <div className="card-surface flex items-start gap-3 rounded-2xl border border-[#F59E0B]/60 bg-[#FEF3C7]/25 p-6 text-sm text-[#92400E]">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-medium">Unable to load live GitHub data</p>
                <p className="mt-1 text-xs text-[#92400E]/90">{state.error}</p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {state.profile ? (
                <div className="card-surface flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5">
                  <div className="flex items-center gap-4">
                    <img
                      src={state.profile.avatar_url}
                      alt={`${state.profile.login} GitHub avatar`}
                      className="h-12 w-12 rounded-full border border-[#E2E8F0]"
                      loading="lazy"
                    />
                    <div>
                      <p className="text-base font-semibold text-[#00171F]">
                        {state.profile.name || state.profile.login}
                      </p>
                      <p className="font-mono text-xs text-[#B45309]">@{state.profile.login}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-6 text-center">
                    <div>
                      <p className="font-mono text-lg font-semibold text-[#00171F]">
                        {state.profile.public_repos}
                      </p>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#5E6472]">
                        Public Repos
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-lg font-semibold text-[#00171F]">
                        {state.profile.followers}
                      </p>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#5E6472]">
                        Followers
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}

              {state.repos.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {state.repos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="card-surface group flex flex-col rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 transition-colors hover:border-[#FFC107]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-mono text-sm font-semibold text-[#00171F] group-hover:text-[#B45309]">
                          {repo.name}
                        </h3>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#5E6472]" aria-hidden="true" />
                      </div>
                      <p className="mt-2 flex-1 text-xs text-[#5E6472] leading-relaxed">
                        {repo.description || 'No description provided on GitHub.'}
                      </p>
                      <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-xs text-[#5E6472]">
                        <span>{repo.language || 'Repository'}</span>
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3 text-[#B45309]" aria-hidden="true" />
                            {repo.stargazers_count}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="h-3 w-3 text-[#B45309]" aria-hidden="true" />
                            {repo.forks_count}
                          </span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#5E6472]">No public repositories found yet.</p>
              )}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
