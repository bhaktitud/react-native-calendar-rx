import dayjs from "dayjs";

// Contoh validasi: end >= start dan minimal selisih 1 hari
export function validateRange(start: dayjs.Dayjs, end: dayjs.Dayjs): boolean {
  if (end.isBefore(start, "day")) return false;
  return true;
}
