import dayjs from "dayjs";

export const generateMonths = () => {
  const now = dayjs();
  const months: dayjs.Dayjs[] = [];
  for (let i = -5 * 12; i <= 15 * 12; i++) {
    months.push(now.add(i, "month"));
  }
  return months;
};
