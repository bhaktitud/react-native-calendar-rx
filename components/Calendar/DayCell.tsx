import React from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";
import dayjs from "dayjs";
import type { DayCellProps } from "./types";
import { Skeleton } from "./Skeleton";

export const DayCell: React.FC<DayCellProps> = ({
  day,
  index,
  year,
  month,
  today,
  startDate,
  endDate,
  mode,
  onSelect,
  price,
  isHoliday,
  loading,
}) => {
  if (!day) return <View key={index} style={styles.dayBox} />;

  const current = dayjs(`${year}-${month}-${day}`);
  const isWeekend = index % 7 === 0 || index % 7 === 6;
  const isToday = today.isSame(current, "day");
  const isPast = current.isBefore(today, "day");

  const isSelected =
    mode === "single" && startDate === current.format("YYYY-MM-DD");

  const isInRange =
    mode === "range" &&
    startDate &&
    endDate &&
    current.isAfter(dayjs(startDate), "day") &&
    current.isBefore(dayjs(endDate), "day");

  const isRangeBoundary =
    mode === "range" &&
    (current.format("YYYY-MM-DD") === startDate ||
      current.format("YYYY-MM-DD") === endDate);

  return (
    <Pressable
      key={index}
      onPress={() => !isPast && onSelect(current.format("YYYY-MM-DD"))}
      disabled={isPast}
      style={[
        styles.dayBox,
        isSelected && styles.selectedDayBox,
        isRangeBoundary && styles.rangeBoundary,
        isInRange && styles.rangeBetween,
        isToday && styles.todayBox,
      ]}
    >
      <Text
        style={[
          styles.dayText,
          isPast && { color: "#BDBDBD" },
          (isWeekend || isHoliday) && !isPast && { color: "#E53935" },
        ]}
      >
        {day}
      </Text>

      {price ? (
        <Text style={[styles.priceText, isPast && { color: "#BDBDBD" }]}>
          {price}
        </Text>
      ) : loading ? (
        <Skeleton />
      ) : null}

      {isToday && <Text style={styles.todayLabel}>Hari ini</Text>}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  dayBox: {
    width: "14.28%",
    height: 75,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  selectedDayBox: { backgroundColor: "#F4F4F4", borderRadius: 20 },
  rangeBoundary: { backgroundColor: "#E53935", borderRadius: 20 },
  rangeBetween: { backgroundColor: "#FFEBEE" },
  todayBox: { borderWidth: 1.3, borderColor: "#E53935", borderRadius: 8 },
  dayText: { fontSize: 16, fontWeight: "600", color: "#222" },
  priceText: { fontSize: 10, fontWeight: "500", marginTop: 3, color: "#1DA249" },
  todayLabel: {
    position: "absolute",
    bottom: 4,
    fontSize: 10,
    color: "#0097D0",
    fontWeight: "500",
  },
});
