import type { ReactElement } from 'react';
import type { TechId } from '../data/tech';

// Ícones simplificados das tecnologias. Para exibir uma nova tecnologia na apresentação,
// adicione o ícone aqui e o id em dailyTechs / studyingTechs (src/data/tech.ts).

const ReactLogo = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#149eca" strokeWidth="1.3">
    <ellipse cx="12" cy="12" rx="10" ry="4" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    <circle cx="12" cy="12" r="1.8" fill="#149eca" stroke="none" />
  </svg>
);

const BadgeLogo = ({ label, bg, fg }: { label: string; bg: string; fg: string }) => (
  <svg viewBox="0 0 24 24">
    <rect width="24" height="24" rx="4" fill={bg} />
    <text x="20" y="19" textAnchor="end" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="11" fill={fg}>
      {label}
    </text>
  </svg>
);

const NodeLogo = () => (
  <svg viewBox="0 0 24 24">
    <path d="M12 1.5 21.5 7v10L12 22.5 2.5 17V7z" fill="#5fa04e" />
    <text x="12" y="16" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="10" fill="#fff">
      N
    </text>
  </svg>
);

const GitLogo = () => (
  <svg viewBox="0 0 24 24">
    <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#f05133" />
    <path d="M9.5 8.5v7M9.5 11c0 1.5 1 2 2.5 2h2" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    <circle cx="9.5" cy="15.5" r="1.3" fill="#fff" />
    <circle cx="14.5" cy="13" r="1.3" fill="#fff" />
  </svg>
);

const JavaLogo = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round">
    <path d="M9 2.5c-1.2 1.6 1.2 2.6 0 4.5M12.5 2c-1.2 1.8 1.2 2.8 0 5" stroke="#5382a1" strokeWidth="1.4" />
    <path d="M4.5 10h12v4.5a5.5 5.5 0 0 1-5.5 5.5h-1a5.5 5.5 0 0 1-5.5-5.5z" fill="#e76f00" />
    <path d="M16.5 11.5h1.3a2.6 2.6 0 0 1 0 5.2h-1.6" stroke="#e76f00" strokeWidth="1.6" />
    <path d="M3.5 22h15" stroke="#5382a1" strokeWidth="1.4" />
  </svg>
);

const SpringLogo = () => (
  <svg viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="11" fill="#6db33f" />
    <path
      d="M17.6 6.2c-6.2 0-10.3 3.2-10.3 8.2 0 1 .2 1.9.6 2.6.8-3.8 3.9-5.9 6.9-7-3.1 1.6-5.6 3.7-6.6 7.6 5.1.5 9.8-3.1 9.4-11.4z"
      fill="#fff"
    />
  </svg>
);

const icons: Partial<Record<TechId, () => ReactElement>> = {
  react: ReactLogo,
  reactNative: ReactLogo,
  typescript: () => <BadgeLogo label="TS" bg="#3178c6" fg="#fff" />,
  javascript: () => <BadgeLogo label="JS" bg="#f0d34a" fg="#1f1e1d" />,
  node: NodeLogo,
  git: GitLogo,
  java: JavaLogo,
  spring: SpringLogo,
};

export const TechIcon = ({ id }: { id: TechId }) => {
  const Icon = icons[id];
  return Icon ? (
    <span className="tech-icon" aria-hidden="true">
      <Icon />
    </span>
  ) : null;
};
