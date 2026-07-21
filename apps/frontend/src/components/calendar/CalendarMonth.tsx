"use client";

import {
  compareDays,
  formatDayAriaLabel,
  formatMonthTitle,
  getMonthWeeks,
  isBetweenDays,
  isSameDay,
  startOfDay,
  WEEKDAY_LABELS,
  type MonthDescriptor,
} from "@/lib/dates";

type CalendarMonthProps = {
  descriptor: MonthDescriptor;
  rangeStart: Date | null;
  rangeEnd: Date | null;
  minDate: Date;
  onSelectDate: (date: Date) => void;
};

type DayState =
  | "disabled"
  | "default"
  | "in-range"
  | "range-start"
  | "range-end";

function getDayState(
  date: Date,
  minDate: Date,
  rangeStart: Date | null,
  rangeEnd: Date | null,
): DayState {
  if (compareDays(date, minDate) < 0) return "disabled";

  if (rangeStart && isSameDay(date, rangeStart)) return "range-start";
  if (rangeEnd && isSameDay(date, rangeEnd)) return "range-end";
  if (rangeStart && rangeEnd && isBetweenDays(date, rangeStart, rangeEnd)) {
    return "in-range";
  }

  return "default";
}

export function CalendarMonth({
  descriptor,
  rangeStart,
  rangeEnd,
  minDate,
  onSelectDate,
}: CalendarMonthProps) {
  const weeks = getMonthWeeks(descriptor.year, descriptor.month);
  const min = startOfDay(minDate);
  const hasRangeEnd = rangeEnd !== null && rangeStart !== null;

  return (
    <div className="w-[336px] shrink-0">
      <div className="pb-4 text-center font-[family-name:var(--font-google-sans)] text-xl font-normal leading-6 text-[var(--gt-text)]">
        {formatMonthTitle(descriptor.year, descriptor.month)}
      </div>

      <div className="grid grid-cols-7 pb-2">
        {WEEKDAY_LABELS.map((label, index) => (
          <div
            key={`${descriptor.key}-${label}-${index}`}
            className="flex h-5 w-12 items-center justify-center text-sm leading-5 text-[var(--gt-icon-muted)]"
          >
            {label}
          </div>
        ))}
      </div>

      <div>
        {weeks.map((week, weekIndex) => (
          <div key={`${descriptor.key}-week-${weekIndex}`} className="grid grid-cols-7">
            {week.map((date, dayIndex) => {
              if (!date) {
                return (
                  <div
                    key={`${descriptor.key}-empty-${weekIndex}-${dayIndex}`}
                    className="h-12 w-12"
                    aria-hidden
                  />
                );
              }

              const state = getDayState(date, min, rangeStart, rangeEnd);
              const isDisabled = state === "disabled";
              const ariaSuffix =
                rangeStart && isSameDay(date, rangeStart)
                  ? ", departure date."
                  : rangeEnd && isSameDay(date, rangeEnd)
                    ? ", return date."
                    : "";

              const showFullRangeBg = state === "in-range";
              const showStartHalf = state === "range-start" && hasRangeEnd;
              const showEndHalf = state === "range-end";

              return (
                <button
                  key={date.toISOString()}
                  type="button"
                  disabled={isDisabled}
                  aria-label={`${formatDayAriaLabel(date)}${ariaSuffix}`}
                  onClick={() => onSelectDate(date)}
                  className={[
                    "relative flex h-12 w-12 cursor-pointer items-center justify-center disabled:cursor-default",
                    showFullRangeBg ? "bg-[var(--gt-pill-active-bg)]" : "",
                    showStartHalf
                      ? "after:absolute after:inset-y-[5px] after:right-0 after:w-1/2 after:bg-[var(--gt-pill-active-bg)]"
                      : "",
                    showEndHalf
                      ? "after:absolute after:inset-y-[5px] after:left-0 after:w-1/2 after:bg-[var(--gt-pill-active-bg)]"
                      : "",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "relative z-[1] flex size-9 items-center justify-center rounded-full text-sm leading-5",
                      state === "disabled"
                        ? "text-[#9aa0a6]"
                        : "text-[var(--gt-text)]",
                      state === "range-start"
                        ? "bg-[var(--gt-blue)] text-white"
                        : "",
                      state === "range-end"
                        ? "border-2 border-solid border-[var(--gt-blue)] bg-[var(--gt-bg)] text-[var(--gt-text)]"
                        : "",
                    ].join(" ")}
                  >
                    {date.getDate()}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
