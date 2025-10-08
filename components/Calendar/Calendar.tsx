import React, { useMemo, useRef, useState, useCallback, useEffect } from "react";
import { SafeAreaView, View, Text, Pressable, FlatList, StyleSheet, Platform } from "react-native";
import dayjs from "dayjs";

import { CalendarProps } from "./types";
import { MonthView } from "./MonthView";
import { generateMonths } from "./utils/dateHelpers";
import { useCalendarData } from "./hooks/useCalendarData";
import { useRangeSelection } from "./hooks/useRangeSelection";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Calendar({
  mode: propMode,
  initialMode = "single",
  yearsBefore = 5,
  yearsAfter = 15,
  onDateChange,
  getMonthData,
  validateRange,
}: CalendarProps) {
  const [mode, setMode] = useState(propMode ?? initialMode);

  const { startDate, endDate, onSelect: onSelectRange, reset } = useRangeSelection(validateRange);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const { priceCache, holidayCache, loadingMonths, fetchMonth, handleVisibleMonthChange } = useCalendarData(getMonthData);

  const months = useMemo(() => generateMonths(yearsBefore, yearsAfter), [yearsBefore, yearsAfter]);
  const currentMonthIndex = months.findIndex((m) => m.isSame(dayjs(), "month"));
  const flatRef = useRef<FlatList<any> | null>(null);

  const onSelect = useCallback(
    (dateKey: string) => {
      if (mode === "single") {
        setSelectedDate(dateKey);
      } else {
        onSelectRange(dateKey);
      }
    },
    [mode, onSelectRange]
  );

  useEffect(() => {
    if (mode === "single") onDateChange?.(selectedDate, null);
    else onDateChange?.(startDate, endDate ?? null);
  }, [mode, selectedDate, startDate, endDate, onDateChange]);

  useEffect(() => {
    const now = dayjs();
    fetchMonth(now.year(), now.month() + 1);
  }, [fetchMonth]);

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (!viewableItems?.length) return;
    const visibleMonth = viewableItems[0].item;
    handleVisibleMonthChange(visibleMonth);
  }).current;

  const viewabilityConfig = { itemVisiblePercentThreshold: 50 };

  return (
    <SafeAreaView style={styles.container}>
      {!propMode && (
        <View style={styles.modeToggle}>
          {(["single", "range"] as const).map((m) => (
            <Pressable key={m} onPress={() => setMode(m)} style={[styles.modeBtn, mode === m && styles.modeActive]}>
              <Text style={[styles.modeText, mode === m && { color: "#fff" }]}>{m.toUpperCase()}</Text>
            </Pressable>
          ))}
        </View>
      )}

      <View style={styles.header}>
        {DAYS.map((d) => (
          <Text key={d} style={[styles.headerDay, (d === "Sun" || d === "Sat") && { color: "#E53935" }]}>
            {d}
          </Text>
        ))}
      </View>

      <FlatList
        ref={flatRef}
        data={months}
        keyExtractor={(item) => item.format("YYYY-MM")}
        renderItem={({ item }) => (
          <MonthView
            date={item}
            mode={mode}
            selectedDate={selectedDate}
            startDate={startDate}
            endDate={endDate}
            onSelect={onSelect}
            prices={priceCache}
            loadingMonths={loadingMonths}
            holidays={holidayCache}
          />
        )}
        showsVerticalScrollIndicator={false}
        getItemLayout={(_, index) => ({ length: 380, offset: 380 * index, index })}
        windowSize={10}
        maxToRenderPerBatch={4}
        removeClippedSubviews
        initialScrollIndex={currentMonthIndex}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        decelerationRate={Platform.OS === "ios" ? "fast" : 0.98}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingBottom: 80 }}
      />

      {(selectedDate || startDate || endDate) && (
        <View style={styles.bottomBar}>
          {mode === "single" ? (
            <Text style={styles.bottomText}>
              Tanggal dipilih: <Text style={styles.bottomHighlight}>{dayjs(selectedDate).format("D MMM YYYY")}</Text>
            </Text>
          ) : (
            <Text style={styles.bottomText}>
              {startDate && (
                <>
                  Dari: <Text style={styles.bottomHighlight}>{dayjs(startDate).format("D MMM YYYY")}</Text>{" "}
                </>
              )}
              {endDate ? (
                <>
                  s/d <Text style={styles.bottomHighlight}>{dayjs(endDate).format("D MMM YYYY")}</Text>
                </>
              ) : (
                <Text style={{ color: "#aaa" }}>Pilih tanggal akhir...</Text>
              )}
            </Text>
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  modeToggle: { flexDirection: "row", justifyContent: "center", marginVertical: 10, gap: 10 as any },
  modeBtn: {
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E53935",
  },
  modeActive: { backgroundColor: "#E53935" },
  modeText: { fontWeight: "600", color: "#E53935" },
  header: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: "#E0E0E0",
    backgroundColor: "#FFF",
  },
  headerDay: { width: "14.28%", textAlign: "center", fontWeight: "600", color: "#555" },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    alignItems: "center",
  },
  bottomText: { fontSize: 14, color: "#333" },
  bottomHighlight: { fontWeight: "700", color: "#E53935" },
});
