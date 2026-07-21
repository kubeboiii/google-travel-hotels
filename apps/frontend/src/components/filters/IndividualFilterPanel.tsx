"use client";

import { useRef } from "react";

import {
  BrandsSection,
  GuestRatingSection,
  HotelClassSection,
  OffersSection,
  PriceSection,
  SortBySection,
} from "@/components/filters/FilterSections";
import {
  FilterPanelFooter,
  FilterPanelHeader,
} from "@/components/filters/FilterPanelPrimitives";
import { useFilterPanelDismiss } from "@/components/filters/useFilterPanelDismiss";
import { useFilters, type FilterPanelId } from "@/context/FiltersContext";

const INDIVIDUAL_PANELS = new Set<FilterPanelId>([
  "sort",
  "price",
  "offers",
  "guest-rating",
  "hotel-class",
  "brands",
]);

const PANEL_TITLES: Record<Exclude<FilterPanelId, "all-filters" | "amenities">, string> = {
  sort: "Sort by",
  price: "Price",
  offers: "Offers",
  "guest-rating": "Guest rating",
  "hotel-class": "Hotel class",
  brands: "Brands",
};

export function IndividualFilterPanel() {
  const panelRef = useRef<HTMLDivElement>(null);
  const {
    openPanel,
    setOpenPanel,
    filters,
    setSortBy,
    setPriceRange,
    toggleOffer,
    setGuestRatingMin,
    toggleHotelClass,
    toggleBrand,
    clearAllFilters,
    hasActiveFilters,
    filteredHotels,
  } = useFilters();

  const isOpen = openPanel !== null && INDIVIDUAL_PANELS.has(openPanel);
  const panelId = isOpen ? openPanel : null;

  useFilterPanelDismiss(
    isOpen,
    panelRef,
    () => setOpenPanel(null),
    panelId ? [`[data-filter-trigger="${panelId}"]`] : [],
  );

  if (!isOpen || !panelId || panelId === "all-filters" || panelId === "amenities") {
    return null;
  }

  const title = PANEL_TITLES[panelId];

  return (
    <div
      ref={panelRef}
      className="absolute left-2 top-full z-50 mt-1 flex w-[360px] max-h-[min(calc(100vh-8rem),520px)] flex-col overflow-hidden rounded-lg border border-solid border-[var(--gt-pill-border)] bg-[var(--gt-bg)] shadow-[0_1px_2px_0_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)]"
      role="dialog"
      aria-label={title}
    >
      <FilterPanelHeader title={title} onClose={() => setOpenPanel(null)} />

      <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-6 pt-6">
        {panelId === "sort" ? (
          <SortBySection sortBy={filters.sortBy} onChange={setSortBy} />
        ) : null}
        {panelId === "price" ? (
          <PriceSection filters={filters} onChange={setPriceRange} />
        ) : null}
        {panelId === "offers" ? (
          <OffersSection filters={filters} onToggleOffer={toggleOffer} />
        ) : null}
        {panelId === "guest-rating" ? (
          <GuestRatingSection
            guestRatingMin={filters.guestRatingMin}
            onChange={setGuestRatingMin}
          />
        ) : null}
        {panelId === "hotel-class" ? (
          <HotelClassSection filters={filters} onToggleHotelClass={toggleHotelClass} />
        ) : null}
        {panelId === "brands" ? (
          <BrandsSection filters={filters} onToggleBrand={toggleBrand} />
        ) : null}
      </div>

      <FilterPanelFooter
        resultCount={filteredHotels.length}
        clearDisabled={!hasActiveFilters}
        onClearAll={clearAllFilters}
      />
    </div>
  );
}
