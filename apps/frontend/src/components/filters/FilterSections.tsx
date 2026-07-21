"use client";

import { AmenitiesFilterGrid } from "@/components/filters/AmenitiesFilterGrid";
import {
  FilterCheckbox,
  FilterRadioGroup,
  SegmentedControl,
} from "@/components/filters/FilterPanelPrimitives";
import { PriceRangeFilter } from "@/components/filters/PriceRangeFilter";
import type { AmenityFilterId } from "@/lib/filters/amenities";
import {
  BRAND_OPTIONS,
  GUEST_RATING_OPTIONS,
  HOTEL_CLASS_OPTIONS,
  OFFER_OPTIONS,
  PROPERTY_TYPE_OPTIONS,
  SORT_OPTIONS,
  type AccommodationType,
  type BrandId,
  type FiltersState,
  type OfferId,
  type PropertyTypeId,
  type SortOption,
} from "@/lib/filters/types";

type SectionProps = {
  filters: FiltersState;
};

type AmenitySectionProps = {
  isSelected: (id: AmenityFilterId) => boolean;
  onToggle: (id: AmenityFilterId) => void;
};

export function SortBySection({
  sortBy,
  onChange,
}: {
  sortBy: SortOption;
  onChange: (value: SortOption) => void;
}) {
  return (
    <FilterRadioGroup
      name="sort-by"
      value={sortBy}
      options={SORT_OPTIONS}
      ariaLabel="Sort results"
      onChange={onChange}
    />
  );
}

export function PriceSection({
  filters,
  onChange,
}: SectionProps & { onChange: (min: number, max: number) => void }) {
  return (
    <PriceRangeFilter min={filters.priceMin} max={filters.priceMax} onChange={onChange} />
  );
}

export function PropertyTypeSection({
  filters,
  onAccommodationChange,
  onTogglePropertyType,
}: SectionProps & {
  onAccommodationChange: (type: AccommodationType) => void;
  onTogglePropertyType: (id: PropertyTypeId) => void;
}) {
  return (
    <>
      <SegmentedControl
        value={filters.accommodationType}
        options={[
          { id: "hotels" as const, label: "Hotels" },
          { id: "vacation-rentals" as const, label: "Vacation rentals" },
        ]}
        ariaLabel="Accommodation type"
        onChange={onAccommodationChange}
      />
      <div className="pt-4">
        {PROPERTY_TYPE_OPTIONS.map((option) => (
          <FilterCheckbox
            key={option.id}
            id={`property-${option.id}`}
            label={option.label}
            checked={filters.propertyTypes.has(option.id)}
            onChange={() => onTogglePropertyType(option.id)}
          />
        ))}
      </div>
    </>
  );
}

export function OffersSection({
  filters,
  onToggleOffer,
}: SectionProps & { onToggleOffer: (id: OfferId) => void }) {
  return (
    <>
      {OFFER_OPTIONS.map((option) => (
        <FilterCheckbox
          key={option.id}
          id={`offer-${option.id}`}
          label={option.label}
          checked={filters.offers.has(option.id)}
          onChange={() => onToggleOffer(option.id)}
        />
      ))}
    </>
  );
}

export function GuestRatingSection({
  guestRatingMin,
  onChange,
}: {
  guestRatingMin: number | null;
  onChange: (rating: number | null) => void;
}) {
  return (
    <SegmentedControl
      value={guestRatingMin}
      options={GUEST_RATING_OPTIONS.map((option) => ({
        id: option.id,
        label: option.label,
        star: option.id !== null,
      }))}
      ariaLabel="Guest rating"
      onChange={onChange}
    />
  );
}

export function HotelClassSection({
  filters,
  onToggleHotelClass,
}: SectionProps & { onToggleHotelClass: (stars: number) => void }) {
  return (
    <div
      role="group"
      aria-label="Hotel class"
      className="grid grid-cols-2 overflow-hidden rounded-lg border border-solid border-[var(--gt-pill-border)]"
    >
      {HOTEL_CLASS_OPTIONS.map((option, index) => {
        const selected = filters.hotelClasses.has(option.stars);
        return (
          <button
            key={option.stars}
            type="button"
            aria-pressed={selected}
            className={[
              "flex min-h-[60px] cursor-pointer flex-col items-center justify-center px-2 py-2.5 text-center",
              selected
                ? "bg-[var(--gt-pill-active-bg)] text-[var(--gt-pill-active-text)]"
                : "bg-[var(--gt-bg)] text-[var(--gt-text-muted)] hover:bg-black/[0.02]",
              index % 2 === 1 ? "border-l border-solid border-[var(--gt-pill-border)]" : "",
              index >= 2 ? "border-t border-solid border-[var(--gt-pill-border)]" : "",
            ].join(" ")}
            onClick={() => onToggleHotelClass(option.stars)}
          >
            <span className="font-[family-name:var(--font-google-sans)] text-sm font-medium leading-5 tracking-[0.25px] text-[var(--gt-pill-text)]">
              {option.title}
            </span>
            <span className="text-xs leading-4 tracking-[0.3px] text-[var(--gt-text-muted)]">
              {option.subtitle}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function AmenitiesSection({ isSelected, onToggle }: AmenitySectionProps) {
  return <AmenitiesFilterGrid isSelected={isSelected} onToggle={onToggle} />;
}

export function SustainabilitySection({
  ecoCertified,
  onChange,
}: {
  ecoCertified: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <FilterCheckbox
      id="eco-certified"
      label="Eco-certified"
      checked={ecoCertified}
      onChange={onChange}
    />
  );
}

export function BrandsSection({
  filters,
  onToggleBrand,
}: SectionProps & { onToggleBrand: (id: BrandId) => void }) {
  return (
    <>
      {BRAND_OPTIONS.map((option) => (
        <FilterCheckbox
          key={option.id}
          id={`brand-${option.id}`}
          label={option.label}
          checked={filters.brands.has(option.id)}
          expandable={option.expandable}
          onChange={() => onToggleBrand(option.id)}
        />
      ))}
    </>
  );
}
