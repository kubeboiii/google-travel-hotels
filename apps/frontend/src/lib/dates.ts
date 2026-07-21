export const WEEKDAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"] as const;

export const WEEKDAYS = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
] as const;

export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export const MONTHS_FULL = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function compareDays(a: Date, b: Date): number {
  const dayA = startOfDay(a).getTime();
  const dayB = startOfDay(b).getTime();
  if (dayA < dayB) return -1;
  if (dayA > dayB) return 1;
  return 0;
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function addMonths(date: Date, months: number): Date {
  const next = new Date(date);
  next.setMonth(next.getMonth() + months);
  return next;
}

export function formatShortDate(date: Date): string {
  return `${WEEKDAYS[date.getDay()]}, ${MONTHS[date.getMonth()]} ${date.getDate()}`;
}

export function formatMonthTitle(year: number, month: number): string {
  const now = new Date();
  if (year === now.getFullYear()) {
    return MONTHS_FULL[month];
  }
  return `${MONTHS_FULL[month]} ${year}`;
}

export function formatDayAriaLabel(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/** Sunday-start weeks; null pads leading/trailing cells. */
export function getMonthWeeks(year: number, month: number): (Date | null)[][] {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const weeks: (Date | null)[][] = [];
  let week: (Date | null)[] = [];

  for (let i = 0; i < first.getDay(); i += 1) {
    week.push(null);
  }

  for (let day = 1; day <= last.getDate(); day += 1) {
    week.push(new Date(year, month, day));
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }

  if (week.length > 0) {
    while (week.length < 7) week.push(null);
    weeks.push(week);
  }

  return weeks;
}

export function isBetweenDays(
  date: Date,
  start: Date,
  end: Date,
): boolean {
  return compareDays(date, start) > 0 && compareDays(date, end) < 0;
}

export type MonthDescriptor = {
  year: number;
  month: number;
  key: string;
};

export function buildMonthRange(
  startYear: number,
  startMonth: number,
  count: number,
): MonthDescriptor[] {
  const months: MonthDescriptor[] = [];
  let cursor = new Date(startYear, startMonth, 1);

  for (let i = 0; i < count; i += 1) {
    months.push({
      year: cursor.getFullYear(),
      month: cursor.getMonth(),
      key: `${cursor.getFullYear()}-${cursor.getMonth()}`,
    });
    cursor = addMonths(cursor, 1);
  }

  return months;
}
