"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { DateRangePickerPanel } from "@/components/calendar/DateRangePickerPanel";
import { TravelersPickerPanel } from "@/components/travelers/TravelersPickerPanel";
import { addDays, formatShortDate } from "@/lib/dates";

const DEFAULT_QUERY =
  "near Electronic City Phase I, Electronic City, Bengaluru, Karnataka";

const fieldShell =
  "flex h-12 items-center rounded-lg border border-solid border-[var(--gt-pill-border)] bg-[var(--gt-bg)]";

export function SearchBar() {
  const [query, setQuery] = useState(DEFAULT_QUERY);
  const [checkIn, setCheckIn] = useState(() => new Date(2026, 6, 25));
  const [checkOut, setCheckOut] = useState(() => new Date(2026, 6, 26));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isTravelersOpen, setIsTravelersOpen] = useState(false);
  const [dateAnchorRect, setDateAnchorRect] = useState<DOMRect | null>(null);
  const [travelersAnchorRect, setTravelersAnchorRect] = useState<DOMRect | null>(
    null,
  );

  const dateTriggerRef = useRef<HTMLDivElement>(null);
  const travelersTriggerRef = useRef<HTMLButtonElement>(null);

  const totalTravelers = adults + children;

  const updateDateAnchorRect = useCallback(() => {
    if (dateTriggerRef.current) {
      setDateAnchorRect(dateTriggerRef.current.getBoundingClientRect());
    }
  }, []);

  const updateTravelersAnchorRect = useCallback(() => {
    if (travelersTriggerRef.current) {
      setTravelersAnchorRect(travelersTriggerRef.current.getBoundingClientRect());
    }
  }, []);

  const openDatePicker = useCallback(() => {
    setIsTravelersOpen(false);
    updateDateAnchorRect();
    setIsDatePickerOpen(true);
  }, [updateDateAnchorRect]);

  const openTravelersPicker = useCallback(() => {
    setIsDatePickerOpen(false);
    updateTravelersAnchorRect();
    setIsTravelersOpen(true);
  }, [updateTravelersAnchorRect]);

  useEffect(() => {
    if (!isDatePickerOpen) return;

    updateDateAnchorRect();

    window.addEventListener("resize", updateDateAnchorRect);
    window.addEventListener("scroll", updateDateAnchorRect, true);
    return () => {
      window.removeEventListener("resize", updateDateAnchorRect);
      window.removeEventListener("scroll", updateDateAnchorRect, true);
    };
  }, [isDatePickerOpen, updateDateAnchorRect]);

  useEffect(() => {
    if (!isTravelersOpen) return;

    updateTravelersAnchorRect();

    window.addEventListener("resize", updateTravelersAnchorRect);
    window.addEventListener("scroll", updateTravelersAnchorRect, true);
    return () => {
      window.removeEventListener("resize", updateTravelersAnchorRect);
      window.removeEventListener("scroll", updateTravelersAnchorRect, true);
    };
  }, [isTravelersOpen, updateTravelersAnchorRect]);

  return (
    <div className="flex items-center gap-2 px-2 pt-3.5 pb-1 font-[family-name:var(--font-roboto)] text-sm leading-5 tracking-[0.2px] text-[var(--gt-text-muted)]">
      {/* Location */}
      <div className={`${fieldShell} min-w-0 flex-1 basis-[40%]`}>
        <div className="flex shrink-0 items-center pl-4 pr-3 text-[var(--gt-blue)]">
          <SearchIcon />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for places, hotels and more"
          aria-label="Search for places, hotels and more"
          className="h-full min-w-0 flex-1 truncate bg-transparent text-sm leading-5 tracking-[0.2px] text-[var(--gt-text-secondary)] outline-none"
        />
        {query ? (
          <button
            type="button"
            aria-label="Clear"
            onClick={() => setQuery("")}
            className="flex size-12 shrink-0 cursor-pointer items-center justify-center text-[var(--gt-text-muted)] hover:rounded-full hover:bg-black/[0.06]"
          >
            <ClearIcon />
          </button>
        ) : (
          <span className="w-3 shrink-0" />
        )}
      </div>

      {/* Dates */}
      <div
        ref={dateTriggerRef}
        data-date-picker-trigger
        className={`${fieldShell} relative min-w-0 flex-[1.05] basis-[45%] ${
          isDatePickerOpen ? "border-[var(--gt-blue)]" : ""
        }`}
      >
        <div className="flex h-full min-w-0 flex-1 items-center">
          {/* Check-in */}
          <button
            type="button"
            aria-expanded={isDatePickerOpen}
            aria-haspopup="dialog"
            onClick={openDatePicker}
            className="flex h-full min-w-0 flex-1 cursor-pointer items-center bg-transparent p-0 text-left outline-none"
          >
            <span className="mr-2 shrink-0 pl-3.5 text-[var(--gt-blue)]" aria-hidden>
              <CalendarIcon />
            </span>
            <span
              aria-label={`Check-in ${formatShortDate(checkIn)}`}
              className="min-w-0 flex-1 truncate py-3.5 text-sm leading-5 tracking-[0.2px] text-[var(--gt-text-secondary)]"
            >
              {formatShortDate(checkIn)}
            </span>
          </button>
          <DateStepper
            onPrev={() => setCheckIn((d) => addDays(d, -1))}
            onNext={() => {
              setCheckIn((d) => {
                const next = addDays(d, 1);
                if (next >= checkOut) setCheckOut(addDays(next, 1));
                return next;
              });
            }}
          />

          <div
            className="w-px shrink-0 self-stretch bg-[var(--gt-pill-border)]"
            aria-hidden
          />

          {/* Check-out */}
          <button
            type="button"
            aria-expanded={isDatePickerOpen}
            aria-haspopup="dialog"
            onClick={openDatePicker}
            className="flex h-full min-w-0 flex-1 cursor-pointer items-center bg-transparent p-0 pl-4 text-left outline-none"
          >
            <span
              aria-label={`Check-out ${formatShortDate(checkOut)}`}
              className="min-w-0 flex-1 truncate py-3.5 text-sm leading-5 tracking-[0.2px] text-[var(--gt-text-secondary)]"
            >
              {formatShortDate(checkOut)}
            </span>
          </button>
          <DateStepper
            onPrev={() => {
              setCheckOut((d) => {
                const next = addDays(d, -1);
                return next > checkIn ? next : d;
              });
            }}
            onNext={() => setCheckOut((d) => addDays(d, 1))}
          />
        </div>
      </div>

      {isDatePickerOpen && dateAnchorRect ? (
        <DateRangePickerPanel
          checkIn={checkIn}
          checkOut={checkOut}
          anchorRect={dateAnchorRect}
          onApply={(nextCheckIn, nextCheckOut) => {
            setCheckIn(nextCheckIn);
            setCheckOut(nextCheckOut);
          }}
          onClose={() => setIsDatePickerOpen(false)}
        />
      ) : null}

      {/* Guests */}
      <button
        ref={travelersTriggerRef}
        type="button"
        data-travelers-trigger
        aria-expanded={isTravelersOpen}
        aria-haspopup="dialog"
        aria-label={`Number of travelers. Current number of travelers is ${totalTravelers}.`}
        onClick={openTravelersPicker}
        className={`${fieldShell} shrink-0 cursor-pointer gap-1.5 px-3 hover:bg-black/[0.02] ${
          isTravelersOpen ? "border-[var(--gt-blue)]" : ""
        }`}
      >
        <PersonIcon />
        <span className="text-sm leading-5 text-[var(--gt-text-secondary)]">
          {totalTravelers}
        </span>
        <ChevronDownIcon />
      </button>

      {isTravelersOpen && travelersAnchorRect ? (
        <TravelersPickerPanel
          adults={adults}
          children={children}
          anchorRect={travelersAnchorRect}
          onApply={({ adults: nextAdults, children: nextChildren }) => {
            setAdults(nextAdults);
            setChildren(nextChildren);
          }}
          onClose={() => setIsTravelersOpen(false)}
        />
      ) : null}
    </div>
  );
}

type DateStepperProps = {
  onPrev: () => void;
  onNext: () => void;
};

function DateStepper({ onPrev, onNext }: DateStepperProps) {
  return (
    <div className="mr-1.5 flex shrink-0 items-center">
      <button
        type="button"
        aria-label="Previous day"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="flex size-7 cursor-pointer items-center justify-center rounded text-[var(--gt-icon-muted)] hover:bg-black/[0.06]"
      >
        <ChevronLeftIcon />
      </button>
      <button
        type="button"
        aria-label="Next day"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="flex size-7 cursor-pointer items-center justify-center rounded text-[var(--gt-icon-muted)] hover:bg-black/[0.06]"
      >
        <ChevronRightIcon />
      </button>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden
      className="fill-[var(--gt-blue)]"
    >
      <path d="M20.49 19l-5.73-5.73C15.53 12.2 16 10.91 16 9.5A6.5 6.5 0 1 0 9.5 16c1.41 0 2.7-.47 3.77-1.24L19 20.49 20.49 19zM5 9.5C5 7.01 7.01 5 9.5 5S14 7.01 14 9.5 11.99 14 9.5 14 5 11.99 5 9.5z" />
    </svg>
  );
}

function ClearIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden
      className="fill-[var(--gt-text-muted)]"
    >
      <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden
      className="fill-[var(--gt-blue)]"
    >
      <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z" />
      <path d="M8 11c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1zm4 0c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1zm4 0c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1z" />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden
      className="fill-[var(--gt-blue)]"
    >
      <path d="M12 6c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2m0 9c2.7 0 5.8 1.29 6 2v1H6v-.99c.2-.72 3.3-2.01 6-2.01m0-11C9.79 4 8 5.79 8 8s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 9c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4z" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden
      className="fill-[var(--gt-icon-muted)]"
    >
      <path d="M7 10l5 5 5-5H7z" />
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden
      className="fill-[var(--gt-icon-muted)]"
    >
      <path d="M16.41 5.41L15 4l-8 8 8 8 1.41-1.41L9.83 12" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden
      className="fill-[var(--gt-icon-muted)]"
    >
      <path d="M7.59 18.59L9 20l8-8-8-8-1.41 1.41L14.17 12" />
    </svg>
  );
}
