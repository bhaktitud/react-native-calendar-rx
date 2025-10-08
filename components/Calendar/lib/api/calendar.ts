import dayjs from "dayjs";

const CACHE: Record<string, any> = {};

export async function getMonthData(year: number, month: number) {
  const key = `${year}-${month}`;
  if (CACHE[key]) {
    console.log("⚡ Cache hit:", key);
    return CACHE[key];
  }

  console.log("🌀 Fetching month data:", key);
  // Simulasi delay API
  await new Promise((r) => setTimeout(r, 600));

  // Mock harga random untuk tiap tanggal
  const daysInMonth = dayjs(`${year}-${month}-01`).daysInMonth();
  const prices: Record<string, string> = {};
  for (let d = 1; d <= daysInMonth; d++) {
    const rand = Math.random();
    if (rand > 0.5) prices[d] = rand > 0.8 ? "1.1 jt" : "770 rb";
  }

  // Mock hari libur (acak)
  const holidays = [];
  const randomHoliday = Math.floor(Math.random() * daysInMonth);
  if (randomHoliday) {
    holidays.push({
      date: `${year}-${month}-${randomHoliday}`,
      name: "Libur Nasional",
    });
  }

  const data = { prices, holidays };
  CACHE[key] = data;
  return data;
}
