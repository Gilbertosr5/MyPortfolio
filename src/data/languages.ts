// Cores oficiais usadas pelo GitHub para cada linguagem
export const languageColors: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  Java: '#b07219',
  HTML: '#e34c26',
  CSS: '#563d7c',
  SCSS: '#c6538c',
  Kotlin: '#A97BFF',
  Swift: '#F05138',
  Dart: '#00B4AB',
  'C#': '#178600',
  Shell: '#89e051',
};

export const languageColor = (language: string | null) =>
  (language && languageColors[language]) || 'var(--ink-3)';
