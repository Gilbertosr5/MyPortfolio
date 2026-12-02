import type { CSSProperties } from 'react';

/** Cores de apoio da paleta. Os valores reais ficam em index.css (--accent, --sage, ...). */
export type Tone = 'accent' | 'sage' | 'sky' | 'sand';

/** Expõe uma cor da paleta como --tone / --tone-soft para o CSS do componente. */
export const toneVars = (tone: Tone) =>
  ({
    '--tone': `var(--${tone})`,
    '--tone-soft': `var(--${tone}-soft)`,
  }) as CSSProperties;

/** Cores usadas, em ordem, nos projetos fixados. */
export const featuredTones: Tone[] = ['accent', 'sky', 'sage', 'sand'];
