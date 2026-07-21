"use client";

import { HotelCard } from "@/components/HotelCard";
import { ResultsHeader } from "@/components/ResultsHeader";
import { useFilters } from "@/context/FiltersContext";

export function HotelResults() {
  const { filteredHotels, totalHotels, isLoadingHotels } = useFilters();
  const visibleCount = filteredHotels.length;

  return (
    <section aria-busy={isLoadingHotels}>
      <ResultsHeader resultCount={totalHotels} />
      <div>
        {filteredHotels.length > 0 ? (
          filteredHotels.map((hotel) => <HotelCard key={hotel.id} hotel={hotel} />)
        ) : (
          <div className="mx-2 my-8 text-center font-[family-name:var(--font-roboto)] text-sm leading-5 tracking-[0.2px] text-[var(--gt-text-muted)]">
            No hotels match your filters. Try clearing some filters.
          </div>
        )}
      </div>

      <div className="mt-10 flex justify-center">
        <button
          type="button"
          className="relative mx-1 inline-flex h-8 min-w-[64px] cursor-default select-none items-center justify-center rounded-2xl border border-solid border-[var(--gt-pill-border)] pl-[15px] pr-[11px] font-[family-name:var(--font-google-sans)] text-sm font-medium tracking-[0.15px] text-[var(--gt-blue)] antialiased"
        >
          <span>Next</span>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            focusable="false"
            aria-hidden
            className="fill-[var(--gt-blue)]"
          >
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6-6-6z" />
          </svg>
        </button>
      </div>
      <div className="my-4 text-center font-[family-name:var(--font-roboto)] text-sm leading-5 tracking-[0.2px] text-[var(--gt-text-muted)]">
        Showing results 1 - {visibleCount} of {totalHotels}
      </div>
    </section>
  );
}
