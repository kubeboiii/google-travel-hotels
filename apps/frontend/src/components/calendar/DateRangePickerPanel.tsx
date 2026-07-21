"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { CalendarMonth } from "@/components/calendar/CalendarMonth";
import { useFilterPanelDismiss } from "@/components/filters/useFilterPanelDismiss";
import {
  addDays,
  buildMonthRange,
  compareDays,
  isSameDay,
  startOfDay,
} from "@/lib/dates";

const PANEL_WIDTH = 700;
const MONTH_WIDTH = 336;
const MONTH_GAP = 12;
const MONTH_SCROLL_STEP = MONTH_WIDTH + MONTH_GAP;
const VIEWPORT_WIDTH = MONTH_WIDTH * 2 + MONTH_GAP;
const MONTH_COUNT = 13;

type DateRangePickerPanelProps = {
  checkIn: Date;
  checkOut: Date;
  anchorRect: DOMRect;
  onApply: (checkIn: Date, checkOut: Date) => void;
  onClose: () => void;
};

export function DateRangePickerPanel({
  checkIn,
  checkOut,
  anchorRect,
  onApply,
  onClose,
}: DateRangePickerPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const today = useMemo(() => startOfDay(new Date()), []);

  const [draftCheckIn, setDraftCheckIn] = useState(() => startOfDay(checkIn));
  const [draftCheckOut, setDraftCheckOut] = useState(() => startOfDay(checkOut));
  const [selectingEnd, setSelectingEnd] = useState(false);

  const initialCheckIn = useRef(startOfDay(checkIn));
  const initialCheckOut = useRef(startOfDay(checkOut));

  const months = useMemo(
    () => buildMonthRange(today.getFullYear(), today.getMonth(), MONTH_COUNT),
    [today],
  );

  const rangeEnd =
    selectingEnd && isSameDay(draftCheckIn, draftCheckOut)
      ? null
      : draftCheckOut;

  useFilterPanelDismiss(true, panelRef, onClose, ["[data-date-picker-trigger]"]);

  const handleSelectDate = useCallback(
    (date: Date) => {
      const picked = startOfDay(date);
      if (compareDays(picked, today) < 0) return;

      if (selectingEnd) {
        if (compareDays(picked, draftCheckIn) <= 0) {
          setDraftCheckIn(picked);
          setDraftCheckOut(picked);
          return;
        }
        setDraftCheckOut(picked);
        setSelectingEnd(false);
        return;
      }

      setDraftCheckIn(picked);
      setDraftCheckOut(picked);
      setSelectingEnd(true);
    },
    [draftCheckIn, selectingEnd, today],
  );

  const handleReset = () => {
    setDraftCheckIn(initialCheckIn.current);
    setDraftCheckOut(initialCheckOut.current);
    setSelectingEnd(false);
  };

  const handleDone = () => {
    let nextCheckIn = draftCheckIn;
    let nextCheckOut = draftCheckOut;
    if (compareDays(nextCheckOut, nextCheckIn) <= 0) {
      nextCheckOut = addDays(nextCheckIn, 1);
    }
    onApply(nextCheckIn, nextCheckOut);
    onClose();
  };

  useEffect(() => {
    const initial = startOfDay(checkIn);
    const monthIndex = months.findIndex(
      (m) =>
        m.year === initial.getFullYear() && m.month === initial.getMonth(),
    );
    if (scrollRef.current && monthIndex > 0) {
      scrollRef.current.scrollLeft = monthIndex * MONTH_SCROLL_STEP;
    }
    // Scroll only on first open
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const panelLeft = Math.min(
    anchorRect.left,
    window.innerWidth - PANEL_WIDTH - 8,
  );
  const panelTop = anchorRect.bottom + 4;

  const panel = (
    <div
      ref={panelRef}
      className="fixed z-[100] overflow-hidden rounded-lg border border-solid border-[var(--gt-pill-border)] bg-[var(--gt-bg)] shadow-[0_1px_2px_0_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)]"
      style={{
        top: panelTop,
        left: Math.max(8, panelLeft),
        width: PANEL_WIDTH,
      }}
      role="dialog"
      aria-label="Choose dates"
    >
      <div className="flex justify-center px-2 pt-6 pb-5">
        <div className="overflow-hidden" style={{ width: VIEWPORT_WIDTH }}>
          <div
            ref={scrollRef}
            className="flex overflow-x-auto overflow-y-hidden scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {months.map((descriptor, index) => (
              <div
                key={descriptor.key}
                style={{ marginRight: index < months.length - 1 ? MONTH_GAP : 0 }}
              >
                <CalendarMonth
                  descriptor={descriptor}
                  rangeStart={draftCheckIn}
                  rangeEnd={rangeEnd}
                  minDate={today}
                  onSelectDate={handleSelectDate}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-2 border-t border-solid border-[var(--gt-divider)] px-6 py-3">
        <button
          type="button"
          onClick={handleReset}
          className="min-h-9 cursor-pointer rounded-2xl px-6 font-[family-name:var(--font-google-sans)] text-sm font-medium tracking-[0.15px] text-[var(--gt-blue)] hover:bg-[var(--gt-pill-active-bg)]"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={handleDone}
          className="min-h-9 cursor-pointer rounded-2xl bg-[var(--gt-blue)] px-6 font-[family-name:var(--font-google-sans)] text-sm font-medium tracking-[0.15px] text-white hover:bg-[var(--gt-blue-dark)]"
        >
          Done
        </button>
      </div>
    </div>
  );

  return createPortal(panel, document.body);
}
