// Simple month calendar: shows the current month with arrows to move
// between months, and highlights the selected day. Past days are disabled.
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

const WEEK_DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const pad = (n) => String(n).padStart(2, '0');
export const toDateString = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export default function Calendar({ selectedDate, onSelectDate }) {
  const { colors } = useTheme();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [visibleMonth, setVisibleMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();
  const firstWeekDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Build the grid: empty slots before day 1, then each day of the month.
  const cells = [...Array(firstWeekDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  const changeMonth = (delta) => setVisibleMonth(new Date(year, month + delta, 1));
  const monthLabel = visibleMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]} testID="calendar">
      <View style={styles.header}>
        <TouchableOpacity onPress={() => changeMonth(-1)} accessibilityLabel="Previous month" hitSlop={10}>
          <Ionicons name="chevron-back" size={22} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.month, { color: colors.text }]}>{monthLabel}</Text>
        <TouchableOpacity onPress={() => changeMonth(1)} accessibilityLabel="Next month" hitSlop={10}>
          <Ionicons name="chevron-forward" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        {WEEK_DAYS.map((d) => (
          <Text key={d} style={[styles.weekDay, { color: colors.muted }]}>
            {d}
          </Text>
        ))}
      </View>

      <View style={styles.grid}>
        {cells.map((day, index) => {
          if (!day) return <View key={`empty-${index}`} style={styles.cell} />;
          const date = new Date(year, month, day);
          const dateString = toDateString(date);
          const isPast = date < today;
          const isSelected = dateString === selectedDate;
          const isToday = date.getTime() === today.getTime();

          return (
            <TouchableOpacity
              key={dateString}
              disabled={isPast}
              onPress={() => onSelectDate(dateString)}
              style={styles.cell}
            >
              <View
                style={[
                  styles.dayCircle,
                  isSelected && { backgroundColor: colors.primary },
                  !isSelected && isToday && { borderWidth: 1.5, borderColor: colors.primary },
                ]}
              >
                <Text
                  style={{
                    color: isSelected ? colors.primaryText : isPast ? colors.border : colors.text,
                    fontWeight: isSelected || isToday ? '700' : '400',
                  }}
                >
                  {day}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { borderRadius: 16, borderWidth: 1, padding: 12 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10, paddingHorizontal: 4 },
  month: { fontSize: 16, fontWeight: '700' },
  row: { flexDirection: 'row' },
  weekDay: { width: `${100 / 7}%`, textAlign: 'center', fontSize: 12, fontWeight: '600', marginBottom: 6 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: `${100 / 7}%`, alignItems: 'center', paddingVertical: 3 },
  dayCircle: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
});
