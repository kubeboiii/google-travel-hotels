"use client";

import { HotelSidebarCard } from "@/components/sidebar/HotelSidebarCard";
import { HotelSidebarHeader } from "@/components/sidebar/HotelSidebarHeader";
import { SidebarResultsHeader } from "@/components/sidebar/SidebarResultsHeader";
import { useFilters } from "@/context/FiltersContext";
import { useResultsMap } from "@/context/ResultsMapContext";
import type { Hotel } from "@/lib/types/travel";

function HotelSidebarListItem({ hotel }: { hotel: Hotel }) {
  const { selectedHotelId, setSelectedHotelId } = useResultsMap();
  const isSelected = selectedHotelId === hotel.id;

  return (
    <div
      className={[
        "border-b border-solid border-[var(--gt-divider)]",
        isSelected ? "bg-[var(--gt-pill-active-bg)]" : "bg-[var(--gt-bg)]",
      ].join(" ")}
    >
      <HotelSidebarCard
        hotel={hotel}
        isSelected={isSelected}
        onSelect={() => setSelectedHotelId(hotel.id)}
      />

      {isSelected && hotel.cta === "prices" ? (
        <div className="px-4 pb-3 pt-0">
          <a
            href="#"
            aria-label={`View prices for ${hotel.name}`}
            className="block no-underline"
            onClick={(event) => event.preventDefault()}
          >
            <span className="flex h-8 w-full cursor-default select-none items-center justify-center rounded-2xl bg-[var(--gt-blue)] font-[family-name:var(--font-google-sans)] text-sm font-medium tracking-[0.15px] text-white antialiased">
              View prices
            </span>
          </a>
        </div>
      ) : null}
    </div>
  );
}

export function HotelSidebarList() {
  const { filteredHotels, totalHotels, isLoadingHotels } = useFilters();

  return (
    <aside
      aria-label="Hotel results"
      aria-busy={isLoadingHotels}
      className="flex h-[calc(100vh-4rem)] w-[288px] min-w-[288px] shrink-0 flex-col border-r border-solid border-[var(--gt-divider)] bg-[var(--gt-bg)] font-[family-name:var(--font-roboto)] text-sm leading-5 tracking-[0.2px] text-[var(--gt-text-muted)]"
    >
      <HotelSidebarHeader />

      <div className="min-h-0 flex-1 overflow-y-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <SidebarResultsHeader resultCount={totalHotels} />

        <div>
          {filteredHotels.length > 0 ? (
            filteredHotels.map((hotel) => (
              <HotelSidebarListItem key={hotel.id} hotel={hotel} />
            ))
          ) : (
            <div className="px-4 py-8 text-center font-[family-name:var(--font-roboto)] text-sm leading-5 tracking-[0.2px] text-[var(--gt-text-muted)]">
              No hotels match your filters.
            </div>
          )}
        </div>

        <button
          type="button"
          className="relative mx-auto mb-8 mt-4 flex h-8 min-w-[137px] cursor-default select-none items-center justify-center rounded-2xl border border-solid border-[var(--gt-pill-border)] py-2 pl-[15px] pr-[11px] font-[family-name:var(--font-google-sans)] text-sm font-medium tracking-[0.15px] text-[var(--gt-blue)] antialiased"
        >
          <span>More results</span>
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
    </aside>
  );
}
