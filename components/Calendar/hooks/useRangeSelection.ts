import { useState, useCallback } from "react";
import dayjs from "dayjs";

export function useRangeSelection(
  validateRange?: (start: dayjs.Dayjs, end: dayjs.Dayjs) => boolean
) {
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);

  const onSelect = useCallback(
    (dateKey: string) => {
      const date = dayjs(dateKey);

      if (!startDate) {
        setStartDate(dateKey);
        setEndDate(null);
        return;
      }

      if (!endDate) {
        if (date.isBefore(dayjs(startDate))) {
          setStartDate(dateKey);
          setEndDate(null);
          return;
        }

        if (validateRange && !validateRange(dayjs(startDate), date)) {
          setStartDate(null);
          setEndDate(null);
          return;
        }

        setEndDate(dateKey);
        return;
      }

      setStartDate(dateKey);
      setEndDate(null);
    },
    [startDate, endDate, validateRange]
  );

  const reset = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
  }, []);

  return { startDate, endDate, onSelect, reset };
}
