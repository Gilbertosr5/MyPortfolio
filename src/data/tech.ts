import type { ExperienceId } from './career';
import type { Tone } from './tones';

export type TechId =
  | 'react'
  | 'typescript'
  | 'javascript'
  | 'reactNative'
  | 'expo'
  | 'node'
  | 'express'
  | 'git'
  | 'vite'
  | 'java'
  | 'spring'
  | 'python'
  | 'sql'
  | 'mysql'
  | 'firebase'
  | 'sass';

export const techLabels: Record<TechId, string> = {
  react: 'React',
  typescript: 'TypeScript',
  javascript: 'JavaScript',
  reactNative: 'React Native',
  expo: 'Expo',
  node: 'Node.js',
  express: 'Express',
  git: 'Git',
  vite: 'Vite',
  java: 'Java',
  spring: 'Spring',
  python: 'Python',
  sql: 'SQL',
  mysql: 'MySQL',
  firebase: 'Firebase',
  sass: 'Sass',
};

/** Apresentação inicial: tecnologias do dia a dia (precisam ter ícone em TechIcon.tsx). */
export const dailyTechs: TechId[] = ['react', 'typescript', 'node', 'git', 'java'];

/** Apresentação inicial: o que estou estudando agora. */
export const studyingTechs: TechId[] = ['java', 'spring'];

export type StackGroupId = 'daily' | 'strong' | 'projects' | 'studying';

export interface StackGroup {
  id: StackGroupId;
  tone: Tone;
  techs: TechId[];
}

/** Seção Stack: grupos por frequência de uso. Os títulos ficam em translations.ts (skills.groups). */
export const stackGroups: StackGroup[] = [
  { id: 'daily', tone: 'accent', techs: ['react', 'typescript', 'node', 'git'] },
  { id: 'strong', tone: 'sky', techs: ['reactNative', 'javascript', 'expo', 'vite'] },
  { id: 'projects', tone: 'sage', techs: ['express', 'python', 'sql', 'mysql', 'firebase', 'sass'] },
  { id: 'studying', tone: 'sand', techs: ['java', 'spring'] },
];

export type TechUsage = { type: 'job'; id: ExperienceId } | { type: 'repo'; name: string };

/** Onde cada tecnologia foi usada. Tecnologias sem entrada mostram um texto genérico. */
export const techUsage: Partial<Record<TechId, TechUsage[]>> = {
  react: [
    { type: 'job', id: 'frontend' },
    { type: 'repo', name: 'MyPortfolio' },
  ],
  typescript: [
    { type: 'job', id: 'frontend' },
    { type: 'job', id: 'mobile' },
    { type: 'repo', name: 'MyPortfolio' },
    { type: 'repo', name: 'biometry-camera' },
    { type: 'repo', name: 'FinCore' },
    { type: 'repo', name: 'SondaTest' },
  ],
  reactNative: [{ type: 'job', id: 'mobile' }],
  javascript: [
    { type: 'repo', name: 'ChatApp-frontend' },
    { type: 'repo', name: 'MusicPlayer' },
  ],
  git: [
    { type: 'job', id: 'frontend' },
    { type: 'job', id: 'mobile' },
  ],
  vite: [{ type: 'repo', name: 'MyPortfolio' }],
  python: [
    { type: 'repo', name: 'ChatApp-Backend' },
    { type: 'repo', name: 'DataStructure' },
  ],
};
