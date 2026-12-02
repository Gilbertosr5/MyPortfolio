import type { YearMonth } from '../data/career';

const toDate = ({ year, month }: YearMonth) => new Date(year, month);

const today = (): YearMonth => {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() };
};

/** Meses entre `start` e `end` (ou hoje, quando `end` é null). */
export const monthsBetween = (start: YearMonth, end: YearMonth | null = null) => {
  const finish = end ?? today();
  return Math.max(1, (finish.year - start.year) * 12 + finish.month - start.month);
};

/** "mar. de 2026" / "Mar 2026" conforme o idioma. */
export const formatMonth = (value: YearMonth, locale: string) =>
  new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' }).format(toDate(value));

/** Anos de calendário cobertos por um período, ex.: [2023, 2024, 2025, 2026]. */
export const yearsSince = (start: YearMonth) => {
  const { year: last } = today();
  return Array.from({ length: last - start.year + 1 }, (_, i) => start.year + i);
};

/** Tempo relativo curto: "há 3 meses" / "3 months ago". */
export const relativeTime = (iso: string, locale: string) => {
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
  const diffDays = Math.round((new Date(iso).getTime() - Date.now()) / 86_400_000);
  if (Math.abs(diffDays) < 30) return rtf.format(diffDays, 'day');
  if (Math.abs(diffDays) < 365) return rtf.format(Math.round(diffDays / 30), 'month');
  return rtf.format(Math.round(diffDays / 365), 'year');
};
