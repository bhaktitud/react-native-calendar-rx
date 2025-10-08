import type { Dayjs } from "dayjs";

export type CalendarMode = "single" | "range";

export interface PriceData {
  [dateKey: string]: string; // "2025-10-14": "770 rb"
}

export interface PricesMap {
  [monthKey: string]: PriceData; // "2025-10": { ... }
}

export interface LoadingMap {
  [monthKey: string]: boolean;
}

export interface HolidayData {
  name: string;
  date: string; // "YYYY-MM-DD"
}

export interface CalendarProps {
  mode?: CalendarMode;
  initialMode?: CalendarMode;
  initialDate?: Dayjs | null;
  yearsBefore?: number;
  yearsAfter?: number;
  onDateChange?: (start: string | null, end?: string | null) => void;
  /**
   * getMonthData should return prices and/or holidays for given month.
   * If not provided, component will simulate (dev).
   */
  getMonthData?: (year: number, month: number) => Promise<{
    prices?: PriceData;
    holidays?: HolidayData[];
  }>;
    validateRange?: (start: Dayjs, end: Dayjs) => boolean; // 🆕 Tambahan

}

export interface DayCellProps {
  day: number | null;
  index: number;
  year: number;
  month: number;
  today: Dayjs;
  startDate: string | null;
  endDate: string | null;
  mode: CalendarMode;
  onSelect: (dateKey: string) => void;
  price?: string;
  isHoliday?: boolean;
  loading?: boolean;
}

export interface MonthViewProps {
  date: Dayjs;
  mode: CalendarMode;
  startDate: string | null;
  endDate: string | null;
  selectedDate: string | null;
  onSelect: (dateKey: string) => void;
  prices: PricesMap;
  loadingMonths: LoadingMap;
  holidays?: Record<string, HolidayData[]>; // optional cache (monthKey -> holidays)
}
