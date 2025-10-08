import dayjs from "dayjs";

export function generateMonths(yearsBefore: number, yearsAfter: number) {
  const now = dayjs();
  const totalMonths = (yearsBefore + yearsAfter) * 12;
  const months = [];
  for (let i = -yearsBefore * 12; i <= yearsAfter * 12; i++) {
    months.push(now.add(i, "month"));
  }
  return months;
}
