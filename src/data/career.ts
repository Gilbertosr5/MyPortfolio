import type { Tone } from './tones';

export type ExperienceId = 'support' | 'mobile' | 'frontend';

export interface YearMonth {
  year: number;
  /** 0 = janeiro */
  month: number;
}

export interface Experience {
  id: ExperienceId;
  company: string;
  start: YearMonth;
  /** null = cargo atual */
  end: YearMonth | null;
  tone: Tone;
}

// Em ordem cronológica. Cargo, descrição e ferramentas de cada item ficam em translations.ts (career.roles).
export const experiences: Experience[] = [
  {
    id: 'support',
    company: 'ConnectCorp.IT',
    start: { year: 2023, month: 5 },
    end: { year: 2024, month: 4 },
    tone: 'sand',
  },
  {
    id: 'mobile',
    company: 'ConnectCorp.IT',
    start: { year: 2024, month: 4 },
    end: { year: 2026, month: 2 },
    tone: 'sage',
  },
  {
    id: 'frontend',
    company: 'IACIT',
    start: { year: 2026, month: 2 },
    end: null,
    tone: 'accent',
  },
];

export const currentExperience = experiences.find(exp => exp.end === null) ?? experiences[experiences.length - 1];
