// utils/period.ts

export type Quarter = 1 | 2 | 3 | 4;

export const quarterOf = (date: Date = new Date()): Quarter => {
  return (Math.floor(date.getMonth() / 3) + 1) as Quarter;
};

export const previousQuarter = (q: Quarter = quarterOf(), year = new Date().getFullYear()) => {
  if (q === 1) return { q: 4 as Quarter, year: year - 1 };
  return { q: (q - 1) as Quarter, year };
};

export const ymdInQuarter = (ymd: string, q: Quarter, year: number): boolean => {
  if (!ymd || ymd.length !== 8) return false;
  const y = parseInt(ymd.substring(0, 4), 10);
  const m = parseInt(ymd.substring(4, 6), 10);
  if (y !== year) return false;
  const targetQ = Math.floor((m - 1) / 3) + 1;
  return targetQ === q;
};

export const hasVisitInQuarter = (visits: { ymd: string }[], q: Quarter = quarterOf(), year: number = new Date().getFullYear()) => {
  return visits.some(v => ymdInQuarter(v.ymd, q, year));
};

export const getQuarterStr = (date: Date = new Date()) => {
  return `${date.getFullYear()}-Q${quarterOf(date)}`;
};

export const getQuarterFromYYYYMMDD = (ymd: string) => {
  if (!ymd || ymd.length !== 8) return '';
  const y = ymd.substring(0, 4);
  const m = parseInt(ymd.substring(4, 6), 10);
  const q = Math.floor((m - 1) / 3) + 1;
  return `${y}-Q${q}`;
};

export type TrimesterFilter = 'ALL' | 'Q1' | 'Q2' | 'Q3' | 'Q4';

export const TRIMESTER_OPTIONS: { key: TrimesterFilter; label: string }[] = [
  { key: 'Q1', label: 'Q1 (Jan-Mar)' },
  { key: 'Q2', label: 'Q2 (Apr-Jun)' },
  { key: 'Q3', label: 'Q3 (Jul-Sep)' },
  { key: 'Q4', label: 'Q4 (Oct-Dec)' },
  { key: 'ALL', label: 'All (Jan-Dec)' },
];

export const getCurrentTrimesterFilter = (date: Date = new Date()): TrimesterFilter => {
  return `Q${quarterOf(date)}` as TrimesterFilter;
};

export const getTrimesterLabel = (filter: TrimesterFilter): string => {
  return TRIMESTER_OPTIONS.find(o => o.key === filter)?.label || filter;
};

export const QUARTER_OPTIONS: { key: Quarter; label: string }[] = [
  { key: 1, label: 'Q1 (Jan-Mar)' },
  { key: 2, label: 'Q2 (Apr-Jun)' },
  { key: 3, label: 'Q3 (Jul-Sep)' },
  { key: 4, label: 'Q4 (Oct-Dec)' },
];

export const getQuarterLabel = (q: Quarter): string => {
  return QUARTER_OPTIONS.find(o => o.key === q)?.label || `Q${q}`;
};

export const formatSelectedQuartersLabel = (selected: Set<Quarter>): string => {
  if (selected.size === 4) return 'All (Jan-Dec)';
  if (selected.size === 1) {
    const [only] = Array.from(selected);
    return getQuarterLabel(only);
  }
  return Array.from(selected)
    .sort((a, b) => a - b)
    .map(q => `Q${q}`)
    .join(', ');
};

export const isIsoDateInQuarters = (
  isoDate: string,
  selected: Set<Quarter>,
  year: number = new Date().getFullYear()
): boolean => {
  if (selected.size === 4) return true;
  if (!isoDate || isoDate === 'Unknown') return false;
  const parts = isoDate.split('-');
  if (parts.length !== 3) return false;
  const y = parseInt(parts[0], 10);
  const m = parseInt(parts[1], 10);
  if (isNaN(y) || isNaN(m) || y !== year) return false;
  const q = (Math.floor((m - 1) / 3) + 1) as Quarter;
  return selected.has(q);
};
