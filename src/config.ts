// Configurações centrais do portfólio.
// Textos traduzíveis ficam em src/i18n/translations.ts; dados de carreira e tecnologias em src/data.

import type { Language } from './i18n/translations';

export const GITHUB_USERNAME = 'Gilbertosr5';

export const siteConfig = {
  // Idioma usado na primeira visita (depois vale a escolha salva do visitante).
  // O tema padrão (escuro) é definido no script do index.html, para aplicar antes da renderização.
  defaultLanguage: 'en' as Language,
};

export const profile = {
  name: 'Gilberto Ribeiro',
  // Início na área (mês começa em 0: 5 = junho)
  careerStart: { year: 2023, month: 5 },
};

export const githubConfig = {
  // Repositórios que nunca devem aparecer na seção de projetos
  // (o repositório de README do perfil já é ocultado automaticamente)
  hiddenRepos: [] as string[],

  // Os projetos em destaque seguem os repositórios fixados no seu perfil do GitHub,
  // lidos a cada `npm run dev` / `npm run build` (scripts/fetch-pinned.mjs → src/data/pinned.json).
  // Esta lista só é usada se a leitura dos fixados nunca tiver funcionado.
  // Também é possível destacar um repo adicionando o tópico "portfolio" a ele no GitHub.
  fallbackFeaturedRepos: ['MyPortfolio', 'ChatApp-frontend'],

  // Exibir forks?
  showForks: false,

  // Quantos projetos não fixados aparecem antes do botão "Ver todos"
  initialVisible: 6,

  // Tempo de cache da resposta da API (a API pública permite 60 requisições/hora por IP)
  cacheTtlMs: 1000 * 60 * 60,
};

export const socialLinks = {
  github: `https://github.com/${GITHUB_USERNAME}`,
  linkedin: 'https://www.linkedin.com/in/gilbertosr5/',
  linkedinHandle: '/in/gilbertosr5',
  email: 'gillbertosr5@gmail.com',
};
