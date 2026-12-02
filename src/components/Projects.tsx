import { useMemo, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { githubConfig, socialLinks } from '../config';
import { useLanguage } from '../contexts/LanguageContext';
import { languageColor } from '../data/languages';
import { featuredTones, toneVars, type Tone } from '../data/tones';
import type { GitHubRepo } from '../hooks/useGitHub';
import type { Translation } from '../i18n/translations';
import { relativeTime } from '../utils/date';
import '../styles/Projects.css';

interface ProjectsProps {
  repos: GitHubRepo[];
  status: 'loading' | 'success' | 'error';
  isFeatured: (repo: GitHubRepo) => boolean;
}

// Valor interno do filtro "todas as linguagens"
const ALL = '__all__';

const describe = (repo: GitHubRepo, t: Translation) =>
  t.projects.descriptions[repo.name] ?? repo.description ?? t.projects.noDescription;

const FeaturedProject = ({ repo, tone, t }: { repo: GitHubRepo; tone: Tone; t: Translation }) => (
  <a
    className="project-tile fade-in"
    href={repo.html_url}
    target="_blank"
    rel="noopener noreferrer"
    style={toneVars(tone)}
    aria-label={t.projects.codeOf(repo.name)}
  >
    <span className="project-glyph" aria-hidden="true">
      {repo.name.charAt(0)}
    </span>
    <div className="project-tile-top">
      <span className="project-tile-lang">
        <i />
        {repo.language ?? '—'} · {new Date(repo.pushed_at).getFullYear()}
      </span>
      <span className="project-tile-go">
        <ArrowUpRight size={16} />
      </span>
    </div>
    <h3>{repo.name}</h3>
    <p>{describe(repo, t)}</p>
  </a>
);

const ProjectRow = ({ repo, t }: { repo: GitHubRepo; t: Translation }) => (
  <li className="fade-in">
    <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
      <span className="lang-dot" style={{ background: languageColor(repo.language) }} />
      <span className="project-row-text">
        <strong>{repo.name}</strong>
        <span>{describe(repo, t)}</span>
      </span>
      <span className="project-row-meta">
        {repo.language ?? '—'} · {relativeTime(repo.pushed_at, t.locale)}
      </span>
      <ArrowUpRight size={16} className="project-row-arrow" />
    </a>
  </li>
);

const SkeletonTiles = () => (
  <div className="projects-featured" aria-hidden="true">
    {featuredTones.slice(0, 3).map(tone => (
      <div key={tone} className="project-tile project-skeleton" style={toneVars(tone)} />
    ))}
  </div>
);

export const Projects = ({ repos, status, isFeatured }: ProjectsProps) => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState(ALL);
  const [showAll, setShowAll] = useState(false);

  // Linguagens presentes, da mais usada para a menos usada
  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    repos.forEach(repo => {
      if (repo.language) counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
    });
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [repos]);

  // Cada projeto fixado mantém a mesma cor, mesmo com filtro aplicado
  const toneOf = useMemo(() => {
    const names = repos.filter(isFeatured).map(repo => repo.name);
    return (repo: GitHubRepo) => featuredTones[names.indexOf(repo.name) % featuredTones.length];
  }, [repos, isFeatured]);

  const filtered = filter === ALL ? repos : repos.filter(repo => repo.language === filter);
  const featured = filtered.filter(isFeatured);
  const others = filtered.filter(repo => !isFeatured(repo));
  const visibleOthers = showAll ? others : others.slice(0, githubConfig.initialVisible);

  const selectFilter = (value: string) => {
    setFilter(value);
    setShowAll(false);
  };

  const filterOptions = [{ value: ALL, label: t.projects.all, count: repos.length }].concat(
    languages.map(([language, count]) => ({ value: language, label: language, count })),
  );

  return (
    <section className="section projects" id="projetos">
      <div className="container">
        <header className="section-head">
          <h2 className="section-title">{t.projects.title}</h2>
          {status === 'success' && languages.length > 1 && (
            <div className="filters" role="tablist" aria-label={t.projects.filterLabel}>
              {filterOptions.map(option => (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={filter === option.value}
                  onClick={() => selectFilter(option.value)}
                >
                  {option.label}
                  <span className="filter-count">{option.count}</span>
                </button>
              ))}
            </div>
          )}
        </header>

        {status === 'loading' && <SkeletonTiles />}

        {status === 'error' && (
          <div className="projects-error">
            <Github size={28} />
            <p>{t.projects.error}</p>
            <a href={`${socialLinks.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-external">
              {t.projects.viewOnGithub} <ArrowUpRight size={16} />
            </a>
          </div>
        )}

        {status === 'success' && (
          <>
            {featured.length > 0 && (
              <div className="projects-featured" key={`featured-${filter}`}>
                {featured.map(repo => (
                  <FeaturedProject key={repo.id} repo={repo} tone={toneOf(repo)} t={t} />
                ))}
              </div>
            )}

            {others.length > 0 && (
              <ul className="projects-list">
                {visibleOthers.map(repo => (
                  <ProjectRow key={repo.id} repo={repo} t={t} />
                ))}
              </ul>
            )}

            {filtered.length === 0 && <p className="projects-empty">{t.projects.empty}</p>}

            <div className="projects-footer">
              {others.length > githubConfig.initialVisible && (
                <button type="button" className="btn btn-ghost" onClick={() => setShowAll(value => !value)}>
                  {showAll ? t.projects.showLess : t.projects.showAll(others.length)}
                </button>
              )}
              <a href={`${socialLinks.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-external">
                {t.projects.allRepos} <ArrowUpRight size={16} />
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
