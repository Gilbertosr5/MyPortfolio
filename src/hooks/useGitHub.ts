import { useEffect, useState } from 'react';
import { GITHUB_USERNAME, githubConfig } from '../config';
import { featuredRepoNames } from '../data/featured';

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  pushed_at: string;
}

type Status = 'loading' | 'success' | 'error';

const CACHE_KEY = `github-repos:${GITHUB_USERNAME}`;
const REPOS_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`;

const readCache = (): GitHubRepo[] | null => {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { timestamp, repos } = JSON.parse(raw) as { timestamp: number; repos: GitHubRepo[] };
    return Date.now() - timestamp < githubConfig.cacheTtlMs ? repos : null;
  } catch {
    return null;
  }
};

const writeCache = (repos: GitHubRepo[]) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), repos }));
  } catch {
    // armazenamento indisponível
  }
};

const isFeatured = (repo: GitHubRepo) =>
  featuredRepoNames.includes(repo.name) || (repo.topics ?? []).includes('portfolio');

// Fixados primeiro (na ordem do GitHub), depois os mais recentes
const sortRepos = (repos: GitHubRepo[]) => {
  const order = featuredRepoNames;
  const rank = (repo: GitHubRepo) => {
    const index = order.indexOf(repo.name);
    if (index !== -1) return index;
    return isFeatured(repo) ? order.length : Infinity;
  };
  return [...repos].sort(
    (a, b) => rank(a) - rank(b) || new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime(),
  );
};

const filterRepos = (repos: GitHubRepo[]) =>
  repos.filter(
    repo =>
      repo.name.toLowerCase() !== GITHUB_USERNAME.toLowerCase() &&
      !githubConfig.hiddenRepos.includes(repo.name) &&
      (githubConfig.showForks || !repo.fork),
  );

export const useGitHub = () => {
  const [repos, setRepos] = useState<GitHubRepo[]>(() => readCache() ?? []);
  const [status, setStatus] = useState<Status>(() => (readCache() ? 'success' : 'loading'));

  useEffect(() => {
    if (readCache()) return;

    const controller = new AbortController();

    fetch(REPOS_URL, { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } })
      .then(res => {
        if (!res.ok) throw new Error(`GitHub API ${res.status}`);
        return res.json() as Promise<GitHubRepo[]>;
      })
      .then(data => {
        writeCache(data);
        setRepos(data);
        setStatus('success');
      })
      .catch(err => {
        if (controller.signal.aborted) return;
        console.error('Falha ao carregar dados do GitHub:', err);
        setStatus('error');
      });

    return () => controller.abort();
  }, []);

  return {
    repos: sortRepos(filterRepos(repos)),
    status,
    isFeatured,
  };
};
