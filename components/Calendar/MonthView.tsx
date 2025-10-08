import React, { memo } from "react";
import { View, Text, Pressable, ActivityIndicator, StyleSheet } from "react-native";
import dayjs from "dayjs";
import { MonthViewProps } from "./types";

export const MonthView = memo(
  ({ date, mode, selectedDate, startDate, endDate, onSelect, prices, loadingMonths, holidays }: MonthViewProps) => {
    const year = date.year();
    const month = date.format("MMMM");
    const daysInMonth = date.daysInMonth();
    const startDay = date.startOf("month").day();
    const today = dayjs();

    const key = `${year}-${date.month() + 1}`;
    const monthPrices = prices[key] || {};
    const monthHolidays = holidays[key] || [];
    const isLoading = loadingMonths[key];

    const days: (number | null)[] = [];
    for (let i = 0; i < startDay; i++) days.push(null);
    for (let d = 1; d <= daysInMonth; d++) days.push(d);

    return (
      <View style={styles.monthContainer}>
        <Text style={styles.monthTitle}>{month.charAt(0).toUpperCase() + month.slice(1)} {year}</Text>

        <View style={styles.grid}>
          {days.map((d, i) => {
            if (!d) return <View key={i} style={styles.dayBox} />;
            const dateKey = `${year}-${date.month() + 1}-${d}`;
            const isPast = dayjs(dateKey).isBefore(today.startOf("day"));
            const isSelected = selectedDate === dateKey;
            const isInRange =
              startDate && endDate && dayjs(dateKey).isAfter(startDate) && dayjs(dateKey).isBefore(endDate);
            const isStart = startDate === dateKey;
            const isEnd = endDate === dateKey;
            const price = monthPrices[d];
            const priceColor = price === "770 rb" ? "#1DA249" : price === "1.1 jt" ? "#111" : "#555";

            return (
              <Pressable
                key={i}
                onPress={() => !isPast && onSelect(dateKey)}
                style={[
                  styles.dayBox,
                  isPast && styles.pastDay,
                  isSelected && styles.selectedDayBox,
                  isInRange && styles.rangeDayBox,
                  (isStart || isEnd) && styles.rangeEdge,
                ]}
              >
                <Text style={[styles.dayText, isPast && { color: "#AAA" }]}>{d}</Text>
                <View style={styles.priceBox}>
                  {isLoading ? (
                    <View style={styles.priceSkeleton} />
                  ) : (
                    price && <Text style={[styles.priceText, { color: priceColor }]}>{price}</Text>
                  )}
                </View>
              </Pressable>
            );
          })}
        </View>

        {monthHolidays.length > 0 && (
          <View style={styles.holidayContainer}>
            {monthHolidays.map((h) => (
              <Text key={h.date} style={styles.holidayText}>🎉 {h.date}: {h.name}</Text>
            ))}
          </View>
        )}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  monthContainer: { paddingBottom: 30, borderBottomWidth: 0.6, borderColor: "#eee" },
  monthTitle: { fontSize: 18, fontWeight: "700", textAlign: "center", marginVertical: 10 },
  grid: { flexDirection: "row", flexWrap: "wrap" },
  dayBox: { width: "14.28%", height: 75, justifyContent: "center", alignItems: "center" },
  dayText: { fontSize: 16, fontWeight: "600" },
  pastDay: { opacity: 0.4 },
  selectedDayBox: { backgroundColor: "#E8F5E9", borderRadius: 10 },
  rangeDayBox: { backgroundColor: "#FFF3E0" },
  rangeEdge: { borderWidth: 1, borderColor: "#E53935", borderRadius: 10 },
  priceBox: { marginTop: 3, height: 14, justifyContent: "center" },
  priceText: { fontSize: 12, fontWeight: "500" },
  priceSkeleton: { width: 40, height: 10, backgroundColor: "#eee", borderRadius: 4 },
  holidayContainer: { marginTop: 8, paddingHorizontal: 10 },
  holidayText: { fontSize: 12, color: "#0097D0" },
});
