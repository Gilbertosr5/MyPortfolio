import type { ExperienceId } from '../data/career';
import type { StackGroupId } from '../data/tech';

export type Language = 'pt' | 'en';

interface Role {
  position: string;
  description: string;
  tags: string[];
}

// Trechos entre **asteriscos** aparecem em destaque (ver components/Emphasis.tsx).

const pt = {
  locale: 'pt-BR',
  meta: {
    title: 'Gilberto Ribeiro · Desenvolvedor Front-end',
  },
  header: {
    nav: {
      experiencia: 'Experiência',
      projetos: 'Projetos',
      stack: 'Stack',
      contato: 'Contato',
    },
    navLabel: 'Navegação principal',
    themeToDark: 'Ativar tema escuro',
    themeToLight: 'Ativar tema claro',
    languageLabel: 'Idioma',
    languages: { pt: 'Português', en: 'English' } as Record<Language, string>,
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
  },
  hero: {
    greeting: 'Olá, eu sou o Gilberto Ribeiro',
    role: { before: 'Desenvolvedor ', highlight: 'Front-end', after: '' },
    summary:
      'Trabalho na **IACIT** com **React e TypeScript**, desenvolvendo funcionalidades novas e corrigindo bugs do produto da equipe. Estou na área desde **2023**: comecei no suporte, fui para o desenvolvimento mobile com **React Native** e hoje foco em front-end web.',
    photoAlt: 'Foto de Gilberto Ribeiro',
    location: 'São Paulo, SP',
    facts: {
      currentRole: 'Cargo atual',
      currentRoleValue: 'Front-end Jr',
      experience: 'Experiência',
      since: (date: string) => `desde ${date}`,
      focus: 'Foco',
      focusValue: 'React',
      focusDetail: 'web e mobile',
      location: 'Local',
      city: 'São Paulo',
      country: 'Brasil',
    },
    dailyLabel: 'Tecnologias que uso no dia a dia',
    studyingLabel: 'Estudando no momento',
    ctaProjects: 'Ver projetos',
    ctaContact: 'Falar comigo',
  },
  career: {
    title: 'Experiência',
    subtitle: 'Cada bloco tem o tamanho do tempo que passei no cargo. Clique para ver os detalhes.',
    timelineLabel: 'Linha do tempo da carreira',
    current: 'atual',
    present: 'hoje',
    period: 'Período',
    duration: 'Duração',
    tools: 'Ferramentas',
    formatDuration: (months: number) => {
      const years = Math.floor(months / 12);
      const rest = months % 12;
      const parts = [];
      if (years) parts.push(`${years} ${years === 1 ? 'ano' : 'anos'}`);
      if (rest) parts.push(`${rest} ${rest === 1 ? 'mês' : 'meses'}`);
      return parts.join(' e ');
    },
    roles: {
      support: {
        position: 'Analista de Suporte',
        description:
          'Atendimento aos clientes dos produtos da empresa. Foi onde aprendi como as pessoas usam (e quebram) um software de verdade.',
        tags: ['Atendimento', 'Resolução de problemas'],
      },
      mobile: {
        position: 'Desenvolvedor Mobile',
        description:
          'Responsável pela área mobile da empresa: criação de novos apps e manutenção dos que já estavam publicados.',
        tags: ['React Native', 'TypeScript'],
      },
      frontend: {
        position: 'Desenvolvedor Front-end Jr',
        description: 'Desenvolvo novas funcionalidades para o produto da equipe e corrijo bugs reportados em produção.',
        tags: ['React', 'TypeScript'],
      },
    } as Record<ExperienceId, Role>,
  },
  projects: {
    title: 'Projetos',
    filterLabel: 'Filtrar por linguagem',
    all: 'Todos',
    noDescription: 'Sem descrição disponível.',
    empty: 'Nenhum projeto com essa linguagem por enquanto.',
    error: 'Não foi possível carregar os projetos do GitHub agora.',
    viewOnGithub: 'Ver repositórios no GitHub',
    allRepos: 'Todos os repositórios',
    showLess: 'Mostrar menos',
    showAll: (count: number) => `Ver todos (${count})`,
    codeOf: (name: string) => `Código de ${name} no GitHub`,
    // Descrições próprias por repositório. Sem entrada aqui, vale a descrição do GitHub.
    descriptions: {
      MyPortfolio: 'Este site. React, TypeScript e a API do GitHub para listar os projetos.',
      'biometry-camera': 'App de reconhecimento facial por biometria, feito para a faculdade.',
      'ChatApp-frontend': 'Front-end de um chat, projeto da UNIP. O back-end está em ChatApp-Backend.',
      FinCore: 'Controle financeiro pessoal, em andamento.',
      'FinCore-Backend': 'API do FinCore.',
      SondaTest: 'Teste técnico para a Sonda.',
      'ChatApp-Backend': 'Back-end do ChatApp.',
      MusicPlayer: 'Player de música feito para praticar JavaScript.',
    } as Record<string, string>,
  },
  skills: {
    title: 'Stack',
    subtitle: 'Escolha uma tecnologia para ver onde eu usei.',
    groups: {
      daily: 'Uso todo dia',
      strong: 'Domino e uso com frequência',
      projects: 'Já usei em projetos',
      studying: 'Estudando agora',
    } as Record<StackGroupId, string>,
    usedIn: 'onde usei',
    job: 'trabalho',
    repo: 'projeto',
    count: (n: number) => (n === 1 ? 'Aparece em 1 lugar.' : `Aparece em ${n} lugares.`),
    noUsage: 'Usei em estudos e projetos que ainda não estão públicos.',
  },
  contact: {
    title: 'Tem uma vaga ou um projeto? Vamos conversar.',
    subtitle: 'E-mail é o jeito mais rápido de falar comigo. Telefone eu passo por lá ou pelo LinkedIn.',
    copy: 'Copiar',
    copied: 'E-mail copiado',
  },
  footer: {
    madeWith: 'Feito com React e TypeScript',
    backToTop: 'Voltar ao topo',
  },
};

export type Translation = typeof pt;

const en: Translation = {
  locale: 'en-US',
  meta: {
    title: 'Gilberto Ribeiro · Front-end Developer',
  },
  header: {
    nav: {
      experiencia: 'Experience',
      projetos: 'Projects',
      stack: 'Stack',
      contato: 'Contact',
    },
    navLabel: 'Main navigation',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    languageLabel: 'Language',
    languages: { pt: 'Português', en: 'English' },
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  hero: {
    greeting: 'Hi, I’m Gilberto Ribeiro',
    role: { before: '', highlight: 'Front-end', after: ' Developer' },
    summary:
      'I work at **IACIT** with **React and TypeScript**, building new features and fixing bugs in the team’s product. I’ve been in tech since **2023**: I started in customer support, moved to mobile development with **React Native**, and now focus on web front-end.',
    photoAlt: 'Photo of Gilberto Ribeiro',
    location: 'São Paulo, Brazil',
    facts: {
      currentRole: 'Current role',
      currentRoleValue: 'Junior Front-end',
      experience: 'Experience',
      since: (date: string) => `since ${date}`,
      focus: 'Focus',
      focusValue: 'React',
      focusDetail: 'web and mobile',
      location: 'Location',
      city: 'São Paulo',
      country: 'Brazil',
    },
    dailyLabel: 'Technologies I use every day',
    studyingLabel: 'Currently studying',
    ctaProjects: 'See projects',
    ctaContact: 'Get in touch',
  },
  career: {
    title: 'Experience',
    subtitle: 'Each block is sized by how long I held the role. Click one for details.',
    timelineLabel: 'Career timeline',
    current: 'current',
    present: 'now',
    period: 'Period',
    duration: 'Duration',
    tools: 'Tools',
    formatDuration: (months: number) => {
      const years = Math.floor(months / 12);
      const rest = months % 12;
      const parts = [];
      if (years) parts.push(`${years} ${years === 1 ? 'year' : 'years'}`);
      if (rest) parts.push(`${rest} ${rest === 1 ? 'month' : 'months'}`);
      return parts.join(' and ');
    },
    roles: {
      support: {
        position: 'Support Analyst',
        description:
          'Helped customers of the company’s products. That is where I learned how people really use (and break) software.',
        tags: ['Customer support', 'Troubleshooting'],
      },
      mobile: {
        position: 'Mobile Developer',
        description: 'Owned the company’s mobile work: building new apps and maintaining the ones already published.',
        tags: ['React Native', 'TypeScript'],
      },
      frontend: {
        position: 'Junior Front-end Developer',
        description: 'I build new features for the team’s product and fix bugs reported in production.',
        tags: ['React', 'TypeScript'],
      },
    },
  },
  projects: {
    title: 'Projects',
    filterLabel: 'Filter by language',
    all: 'All',
    noDescription: 'No description available.',
    empty: 'No projects in this language yet.',
    error: "Couldn't load projects from GitHub right now.",
    viewOnGithub: 'See repositories on GitHub',
    allRepos: 'All repositories',
    showLess: 'Show less',
    showAll: (count: number) => `Show all (${count})`,
    codeOf: (name: string) => `${name} source code on GitHub`,
    descriptions: {
      MyPortfolio: 'This site. React, TypeScript and the GitHub API to list projects.',
      'biometry-camera': 'Face biometry recognition app built for university.',
      'ChatApp-frontend': 'Front-end for a chat app, a UNIP project. The back-end lives in ChatApp-Backend.',
      FinCore: 'Personal finance tracker, in progress.',
      'FinCore-Backend': 'API for FinCore.',
      SondaTest: 'Take-home test for Sonda.',
      'ChatApp-Backend': 'Back-end for ChatApp.',
      MusicPlayer: 'Music player built to practice JavaScript.',
    },
  },
  skills: {
    title: 'Stack',
    subtitle: 'Pick a technology to see where I used it.',
    groups: {
      daily: 'Every day',
      strong: 'Strong and used often',
      projects: 'Used in projects',
      studying: 'Studying now',
    },
    usedIn: 'where I used it',
    job: 'job',
    repo: 'project',
    count: (n: number) => (n === 1 ? 'Shows up in 1 place.' : `Shows up in ${n} places.`),
    noUsage: 'Used in study projects that are not public yet.',
  },
  contact: {
    title: 'Have a role or a project in mind? Let’s talk.',
    subtitle: 'Email is the fastest way to reach me. I share my phone number there or on LinkedIn.',
    copy: 'Copy',
    copied: 'Email copied',
  },
  footer: {
    madeWith: 'Built with React and TypeScript',
    backToTop: 'Back to top',
  },
};

export const translations: Record<Language, Translation> = { pt, en };
