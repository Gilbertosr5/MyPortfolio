import { githubConfig } from '../config';
import pinned from './pinned.json';

/**
 * Repositórios em destaque, na ordem em que aparecem fixados no perfil do GitHub.
 * pinned.json é gerado por scripts/fetch-pinned.mjs; sem ele, vale a lista reserva do config.
 */
export const featuredRepoNames: string[] =
  pinned.repos.length > 0 ? pinned.repos : githubConfig.fallbackFeaturedRepos;
