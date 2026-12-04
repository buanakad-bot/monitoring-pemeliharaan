import { useEffect, useState } from "react";

export const ARCHIVE_BUDGET_YEAR = 2026;
export const NEXT_BUDGET_YEAR = 2027;
export const BUDGET_YEARS = [2026, 2027] as const;

let activeAnggaranYear = ARCHIVE_BUDGET_YEAR;
const yearListeners = new Set<() => void>();

export function setActiveAnggaranYear(year: number) {
  const next = Number.isFinite(year) && year >= 2020 ? Math.trunc(year) : ARCHIVE_BUDGET_YEAR;
  if (next === activeAnggaranYear) return;
  activeAnggaranYear = next;
  yearListeners.forEach((fn) => fn());
}

export function subscribeAnggaranYear(fn: () => void): () => void {
  yearListeners.add(fn);
  return () => {
    yearListeners.delete(fn);
  };
}

/** Tahun anggaran sesi aktif (default 2026, bisa diganti ke sesi 2027). */
export function getAnggaranYear(now?: Date): number {
  if (now) return now.getFullYear();
  return activeAnggaranYear;
}

export function useAnggaranYear(): number {
  const [year, setYear] = useState<number>(() => activeAnggaranYear);
  useEffect(() => {
    setYear(activeAnggaranYear);
    return subscribeAnggaranYear(() => setYear(activeAnggaranYear));
  }, []);
  return year;
}

export function anggaranYearLabel(yearOrDate?: number | Date): string {
  const y =
    typeof yearOrDate === "number"
      ? yearOrDate
      : yearOrDate instanceof Date
        ? yearOrDate.getFullYear()
        : getAnggaranYear();
  return `Tahun Anggaran ${y}`;
}

export function anggaranYearShort(yearOrDate?: number | Date): string {
  const y =
    typeof yearOrDate === "number"
      ? yearOrDate
      : yearOrDate instanceof Date
        ? yearOrDate.getFullYear()
        : getAnggaranYear();
  return `TA ${y}`;
}

export function defaultDateForYear(year = getAnggaranYear()): string {
  const now = new Date();
  if (now.getFullYear() === year) return now.toISOString().slice(0, 10);
  return `${year}-01-02`;
}

export function usageDateYear(tanggal?: string | null): number {
  const parsed = Number(String(tanggal ?? "").slice(0, 4));
  if (Number.isFinite(parsed) && parsed >= 2000 && parsed <= 2100) return parsed;
  return ARCHIVE_BUDGET_YEAR;
}

