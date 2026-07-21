"use client";

import { useRef } from "react";

import {
  AmenitiesSection,
  BrandsSection,
  GuestRatingSection,
  HotelClassSection,
  OffersSection,
  PriceSection,
  PropertyTypeSection,
  SortBySection,
  SustainabilitySection,
} from "@/components/filters/FilterSections";
import {
  FilterPanelFooter,
  FilterPanelHeader,
  FilterSection,
} from "@/components/filters/FilterPanelPrimitives";
import { useFilterPanelDismiss } from "@/components/filters/useFilterPanelDismiss";
import { useFilters } from "@/context/FiltersContext";

export function AllFiltersPanel() {
  const panelRef = useRef<HTMLDivElement>(null);
  const {
    openPanel,
    setOpenPanel,
    filters,
    setSortBy,
    setPriceRange,
    setAccommodationType,
    togglePropertyType,
    toggleOffer,
    setGuestRatingMin,
    toggleHotelClass,
    toggleBrand,
    setEcoCertified,
    toggleAmenity,
    isAmenitySelected,
    clearAllFilters,
    hasActiveFilters,
    filteredHotels,
  } = useFilters();

  const isOpen = openPanel === "all-filters";

  useFilterPanelDismiss(
    isOpen,
    panelRef,
    () => setOpenPanel(null),
    ["[data-all-filters-trigger]"],
  );

  if (!isOpen) return null;

  return (
    <div
      ref={panelRef}
      className="absolute left-2 top-full z-50 mt-1 flex w-[360px] max-h-[min(calc(100vh-8rem),720px)] flex-col overflow-hidden rounded-lg border border-solid border-[var(--gt-pill-border)] bg-[var(--gt-bg)] shadow-[0_1px_2px_0_rgba(60,64,67,0.3),0_2px_6px_2px_rgba(60,64,67,0.15)]"
      role="dialog"
      aria-label="Filters"
    >
      <FilterPanelHeader title="Filters" onClose={() => setOpenPanel(null)} />

      <div className="min-h-0 flex-1 overflow-y-auto pb-2">
        <FilterSection title="Sort by" className="border-t-0">
          <SortBySection sortBy={filters.sortBy} onChange={setSortBy} />
        </FilterSection>

        <FilterSection title="Price">
          <PriceSection filters={filters} onChange={setPriceRange} />
        </FilterSection>

        <FilterSection title="Property type">
          <PropertyTypeSection
            filters={filters}
            onAccommodationChange={setAccommodationType}
            onTogglePropertyType={togglePropertyType}
          />
        </FilterSection>

        <FilterSection title="Offers">
          <OffersSection filters={filters} onToggleOffer={toggleOffer} />
        </FilterSection>

        <FilterSection title="Guest rating">
          <GuestRatingSection
            guestRatingMin={filters.guestRatingMin}
            onChange={setGuestRatingMin}
          />
        </FilterSection>

        <FilterSection title="Hotel class">
          <HotelClassSection filters={filters} onToggleHotelClass={toggleHotelClass} />
        </FilterSection>

        <FilterSection title="Amenities">
          <AmenitiesSection isSelected={isAmenitySelected} onToggle={toggleAmenity} />
        </FilterSection>

        <FilterSection title="Sustainability">
          <SustainabilitySection
            ecoCertified={filters.ecoCertified}
            onChange={setEcoCertified}
          />
        </FilterSection>

        <FilterSection title="Brands">
          <BrandsSection filters={filters} onToggleBrand={toggleBrand} />
        </FilterSection>
      </div>

      <FilterPanelFooter
        resultCount={filteredHotels.length}
        clearDisabled={!hasActiveFilters}
        onClearAll={clearAllFilters}
      />
    </div>
  );
}
