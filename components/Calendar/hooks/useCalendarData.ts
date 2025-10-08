import { useState, useCallback } from "react";
import dayjs from "dayjs";

export function useCalendarData(
  getMonthData: (year: number, month: number) => Promise<{
    prices?: Record<string, string>;
    holidays?: { date: string; name: string }[];
  }>
) {
  const [priceCache, setPriceCache] = useState<Record<string, Record<string, string>>>({});
  const [holidayCache, setHolidayCache] = useState<Record<string, { date: string; name: string }[]>>({});
  const [loadingMonths, setLoadingMonths] = useState<Record<string, boolean>>({});

  const fetchMonth = useCallback(
    async (year: number, month: number) => {
      const key = `${year}-${month}`;
      if (priceCache[key] || loadingMonths[key]) return;
      setLoadingMonths((prev) => ({ ...prev, [key]: true }));
      try {
        const res = await getMonthData(year, month);
        setPriceCache((p) => ({ ...p, [key]: res.prices || {} }));
        setHolidayCache((h) => ({ ...h, [key]: res.holidays || [] }));
      } finally {
        setLoadingMonths((prev) => {
          const copy = { ...prev };
          delete copy[key];
          return copy;
        });
      }
    },
    [getMonthData, priceCache, loadingMonths]
  );

  const handleVisibleMonthChange = useCallback(
    (month: dayjs.Dayjs) => {
      const next = month.add(1, "month");
      const prev = month.subtract(1, "month");
      fetchMonth(month.year(), month.month() + 1);
      fetchMonth(next.year(), next.month() + 1);
      fetchMonth(prev.year(), prev.month() + 1);
    },
    [fetchMonth]
  );

  return { priceCache, holidayCache, loadingMonths, fetchMonth, handleVisibleMonthChange };
}
