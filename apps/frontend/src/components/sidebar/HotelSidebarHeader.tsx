"use client";

import { useState } from "react";

import { useFilters } from "@/context/FiltersContext";

export function HotelSidebarHeader() {
  const { activeFilterCount, openPanel, setOpenPanel } = useFilters();
  const [query, setQuery] = useState("");

  return (
    <div className="sticky top-0 z-50 shrink-0 border-b border-r border-solid border-[var(--gt-divider)] bg-[var(--gt-bg)]">
      <div className="p-4 pb-3">
        <div className="relative">
          <div className="rounded-lg border border-solid border-[var(--gt-pill-border)]">
            <div className="flex h-12 items-center">
              <div className="flex shrink-0 items-center py-3 pl-4 pr-3">
                <SearchIcon />
              </div>
              <div className="relative min-w-0 flex-1">
                <input
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search for places, hotels and more"
                  aria-label="Search for places, hotels and more"
                  className="h-12 w-full truncate bg-transparent font-[family-name:var(--font-roboto)] text-sm leading-5 tracking-[0.2px] text-[var(--gt-text-secondary)] outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between px-4 pb-1">
        <button
          type="button"
          aria-label={
            activeFilterCount > 0 ? `All filters (${activeFilterCount})` : "All filters"
          }
          aria-expanded={openPanel === "all-filters"}
          onClick={() =>
            setOpenPanel(openPanel === "all-filters" ? null : "all-filters")
          }
          className="inline-flex h-8 shrink-0 cursor-default select-none items-center justify-center gap-1.5 rounded-2xl border border-solid border-[var(--gt-pill-border)] py-2 pl-[11px] pr-[15px] font-[family-name:var(--font-google-sans)] text-sm font-medium tracking-[0.15px] text-[var(--gt-blue)] antialiased"
        >
          <FiltersIcon />
          <span>All filters</span>
        </button>

        <button
          type="button"
          aria-label="Expand"
          className="inline-flex h-8 shrink-0 cursor-default select-none items-center gap-0.5 rounded-2xl px-2 py-2 font-[family-name:var(--font-google-sans)] text-sm font-medium tracking-[0.15px] text-[var(--gt-blue)] antialiased"
        >
          <span>Expand</span>
          <ExpandChevronIcon />
        </button>
      </div>

      <SidebarTrackHotels />
    </div>
  );
}

function SidebarTrackHotels() {
  const [tracking, setTracking] = useState(false);

  return (
    <div className="border-t border-solid border-[var(--gt-pill-border)] px-4 py-2">
      <div className="flex items-center gap-1.5">
        <div className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[var(--gt-blue-dark)]">
          <TrendIcon />
        </div>

        <a
          href="https://www.google.com/travel/subscriptions/list/hotels"
          aria-label="Track all hotels"
          className="shrink-0 cursor-pointer font-[family-name:var(--font-google-sans)] text-sm font-medium leading-5 tracking-[0.25px] text-[var(--gt-blue-dark)] no-underline hover:underline"
        >
          Track all hotels
        </a>

        <button
          type="button"
          aria-label="More info"
          className="inline-flex size-[18px] shrink-0 cursor-default select-none items-center justify-center p-0 text-[var(--gt-icon-muted)]"
        >
          <InfoIcon />
        </button>

        <button
          type="button"
          role="switch"
          aria-checked={tracking}
          aria-label="Toggle tracking"
          onClick={() => setTracking((value) => !value)}
          className="relative ml-auto inline-flex h-8 w-9 shrink-0 cursor-pointer items-center"
        >
          <span
            className={[
              "absolute top-1/2 left-0 h-3.5 w-9 -translate-y-1/2 rounded-[7px] transition-colors",
              tracking ? "bg-[var(--gt-blue)]" : "bg-[#bdc1c6]",
            ].join(" ")}
          />
          <span
            className={[
              "absolute top-1/2 z-[1] flex size-5 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_1px_2px_0_rgba(60,64,67,0.3),0_1px_3px_1px_rgba(60,64,67,0.15)] transition-transform",
              tracking ? "translate-x-[16px]" : "translate-x-0",
            ].join(" ")}
          >
            {!tracking ? <ToggleOffIcon /> : null}
          </span>
        </button>
      </div>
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
      className="fill-[var(--gt-text-muted)]"
    >
      <path d="M20.49 19l-5.73-5.73C15.53 12.2 16 10.91 16 9.5A6.5 6.5 0 1 0 9.5 16c1.41 0 2.7-.47 3.77-1.24L19 20.49 20.49 19zM5 9.5C5 7.01 7.01 5 9.5 5S14 7.01 14 9.5 11.99 14 9.5 14 5 11.99 5 9.5z" />
    </svg>
  );
}

function FiltersIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden
      className="fill-[var(--gt-blue)]"
    >
      <path d="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z" />
    </svg>
  );
}

function ExpandChevronIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden
      className="fill-[var(--gt-blue)]"
    >
      <path d="M10 17l5-5-5-5v10z" />
    </svg>
  );
}

function TrendIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-white">
      <path d="M23 8c0 1.1-.9 2-2 2a1.7 1.7 0 0 1-.51-.07l-3.56 3.55c.05.16.07.34.07.52 0 1.1-.9 2-2 2s-2-.9-2-2c0-.18.02-.36.07-.52l-2.55-2.55c-.16.05-.34.07-.52.07s-.36-.02-.52-.07l-4.55 4.56c.05.16.07.33.07.51 0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2c.18 0 .35.02.51.07l4.56-4.55C8.02 9.36 8 9.18 8 9c0-1.1.9-2 2-2s2 .9 2 2c0 .18-.02.36-.07.52l2.55 2.55c.16-.05.34-.07.52-.07s.36.02.52.07l3.55-3.56A1.7 1.7 0 0 1 19 8c0-1.1.9-2 2-2s2 .9 2 2z" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden
      className="fill-[var(--gt-icon-muted)]"
    >
      <path d="M11 17h2v-6h-2v6zm1-15C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zM11 9h2V7h-2v2z" />
    </svg>
  );
}

function ToggleOffIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden
      className="fill-[#5f6368]"
    >
      <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
    </svg>
  );
}
