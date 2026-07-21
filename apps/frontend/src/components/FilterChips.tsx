"use client";

import { useRef, type ReactNode } from "react";

import { useFilters, type FilterPanelId } from "@/context/FiltersContext";
import type { AmenityFilterId } from "@/lib/filters/amenities";
import { PRICE_MAX, PRICE_MIN } from "@/lib/filters/types";

type FilterChip = {
  id: string;
  label: string;
  ariaLabel: string;
  icon: ReactNode;
  hasDropdown?: boolean;
};

const FILTER_CHIPS: FilterChip[] = [
  {
    id: "pool",
    label: "Pool",
    ariaLabel: "Pool, Amenities, Not selected",
    icon: <PoolIcon />,
  },
  {
    id: "under-1000",
    label: "Under ₹1,000",
    ariaLabel: "Under ₹1,000, Price, Not selected",
    icon: <MoneyIcon />,
  },
  {
    id: "spa",
    label: "Spa",
    ariaLabel: "Spa, Amenities, Not selected",
    icon: <SpaIcon />,
  },
  {
    id: "rating-4",
    label: "4+ rating",
    ariaLabel: "4+ rating, Guest rating, Not selected",
    icon: <StarIcon />,
  },
  {
    id: "stars-4-5",
    label: "4- or 5-star",
    ariaLabel: "4- or 5-star, Hotel class, Not selected",
    icon: <HotelClassIcon />,
  },
  {
    id: "price",
    label: "Price",
    ariaLabel: "Price, Not selected",
    icon: <MoneyIcon />,
    hasDropdown: true,
  },
  {
    id: "offers",
    label: "Offers",
    ariaLabel: "Offers, Not selected",
    icon: <TagIcon />,
    hasDropdown: true,
  },
  {
    id: "guest-rating",
    label: "Guest rating",
    ariaLabel: "Guest rating, Not selected",
    icon: <StarIcon />,
    hasDropdown: true,
  },
  {
    id: "hotel-class",
    label: "Hotel class",
    ariaLabel: "Hotel class, Not selected",
    icon: <HotelClassIcon />,
    hasDropdown: true,
  },
  {
    id: "amenities",
    label: "Amenities",
    ariaLabel: "Amenities, Not selected",
    icon: <AmenitiesIcon />,
    hasDropdown: true,
  },
  {
    id: "brands",
    label: "Brands",
    ariaLabel: "Brands, Not selected",
    icon: <BrandsIcon />,
    hasDropdown: true,
  },
  {
    id: "eco",
    label: "Eco-certified",
    ariaLabel: "Eco-certified, Not selected",
    icon: <EcoIcon />,
  },
  {
    id: "sort",
    label: "Sort by",
    ariaLabel: "Sort by, Not selected",
    icon: <SortIcon />,
    hasDropdown: true,
  },
];

type ChipAction =
  | { type: "panel"; panel: FilterPanelId }
  | { type: "toggle-amenity"; amenity: AmenityFilterId }
  | { type: "toggle-under-1000" }
  | { type: "toggle-rating-4" }
  | { type: "toggle-stars-45" }
  | { type: "toggle-eco" };

const CHIP_ACTIONS: Record<string, ChipAction> = {
  pool: { type: "toggle-amenity", amenity: "pool" },
  "under-1000": { type: "toggle-under-1000" },
  spa: { type: "toggle-amenity", amenity: "spa" },
  "rating-4": { type: "toggle-rating-4" },
  "stars-4-5": { type: "toggle-stars-45" },
  price: { type: "panel", panel: "price" },
  offers: { type: "panel", panel: "offers" },
  "guest-rating": { type: "panel", panel: "guest-rating" },
  "hotel-class": { type: "panel", panel: "hotel-class" },
  amenities: { type: "panel", panel: "amenities" },
  brands: { type: "panel", panel: "brands" },
  eco: { type: "toggle-eco" },
  sort: { type: "panel", panel: "sort" },
};

const PANEL_CHIP_IDS = new Set(
  Object.entries(CHIP_ACTIONS)
    .filter(([, action]) => action.type === "panel")
    .map(([chipId]) => chipId),
);

export function FilterChips() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const {
    filters,
    activeFilterCount,
    isAmenitySelected,
    openPanel,
    setOpenPanel,
    toggleAmenity,
    toggleUnder1000,
    toggleRating4,
    toggleStars45,
    toggleEcoCertified,
    selectedAmenities,
  } = useFilters();

  function handleChipClick(chipId: string) {
    const action = CHIP_ACTIONS[chipId];
    if (!action) return;

    switch (action.type) {
      case "panel":
        setOpenPanel(openPanel === action.panel ? null : action.panel);
        break;
      case "toggle-amenity":
        toggleAmenity(action.amenity);
        break;
      case "toggle-under-1000":
        toggleUnder1000();
        break;
      case "toggle-rating-4":
        toggleRating4();
        break;
      case "toggle-stars-45":
        toggleStars45();
        break;
      case "toggle-eco":
        toggleEcoCertified();
        break;
    }
  }

  function isChipActive(chipId: string) {
    switch (chipId) {
      case "pool":
        return isAmenitySelected("pool");
      case "under-1000":
        return filters.priceMin === PRICE_MIN && filters.priceMax === 1000;
      case "spa":
        return isAmenitySelected("spa");
      case "rating-4":
        return filters.guestRatingMin === 4.0;
      case "stars-4-5":
        return filters.hotelClasses.has(4) && filters.hotelClasses.has(5);
      case "price":
        return filters.priceMin > PRICE_MIN || filters.priceMax < PRICE_MAX;
      case "offers":
        return filters.offers.size > 0;
      case "guest-rating":
        return filters.guestRatingMin !== null;
      case "hotel-class":
        return filters.hotelClasses.size > 0;
      case "amenities":
        return openPanel === "amenities" || selectedAmenities.size > 0;
      case "brands":
        return filters.brands.size > 0;
      case "eco":
        return filters.ecoCertified;
      case "sort":
        return filters.sortBy !== "relevance";
      default:
        return false;
    }
  }

  function isChipExpanded(chipId: string) {
    const action = CHIP_ACTIONS[chipId];
    return action?.type === "panel" && openPanel === action.panel;
  }

  return (
    <div className="flex h-12 items-center gap-2 overflow-hidden px-2 font-[family-name:var(--font-roboto)] text-sm leading-5 tracking-[0.2px] text-[var(--gt-text-muted)]">
      {/* All filters */}
      <div className="relative shrink-0">
        <button
          type="button"
          data-all-filters-trigger
          aria-label={activeFilterCount > 0 ? `All filters (${activeFilterCount})` : "All filters"}
          aria-expanded={openPanel === "all-filters"}
          className={[
            "relative inline-flex h-8 min-w-16 cursor-pointer items-center justify-center gap-1.5 rounded-2xl px-3 font-[family-name:var(--font-google-sans)] text-sm font-medium tracking-[0.15px] antialiased",
            openPanel === "all-filters"
              ? "bg-[var(--gt-pill-active-bg)] text-[var(--gt-pill-active-text)]"
              : "text-[var(--gt-blue)] hover:bg-[var(--gt-pill-active-bg)]",
          ].join(" ")}
          onClick={() => setOpenPanel(openPanel === "all-filters" ? null : "all-filters")}
        >
          <FiltersIcon />
          <span>
            All filters
            {activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
          </span>
        </button>
      </div>

      {/* Scrollable chips */}
      <div className="relative min-w-0 flex-1">
        <div className="overflow-hidden">
          <div
            ref={scrollRef}
            className="flex max-w-full items-center gap-2 overflow-x-auto py-2 pr-10 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {FILTER_CHIPS.map((chip) => {
              const active = isChipActive(chip.id);
              const expanded = isChipExpanded(chip.id);
              const opensPanel = PANEL_CHIP_IDS.has(chip.id);

              return (
                <button
                  key={chip.id}
                  type="button"
                  data-filter-trigger={opensPanel ? chip.id : undefined}
                  aria-label={
                    active
                      ? chip.ariaLabel.replace("Not selected", "Selected")
                      : chip.ariaLabel
                  }
                  aria-pressed={!opensPanel ? active : undefined}
                  aria-expanded={opensPanel ? expanded : undefined}
                  className={[
                    "inline-flex h-8 shrink-0 cursor-pointer items-center justify-center gap-2 border border-solid font-[family-name:var(--font-google-sans)] text-sm font-medium tracking-[0.15px] antialiased",
                    active || expanded
                      ? "border-[#d2e3fc] bg-[var(--gt-pill-active-bg)] text-[var(--gt-pill-active-text)]"
                      : "border-[var(--gt-pill-border)] bg-[var(--gt-bg)] text-[var(--gt-text-secondary)] hover:bg-black/[0.02]",
                    chip.hasDropdown ? "rounded-lg pl-[11px] pr-1.5" : "rounded-lg px-[11px]",
                  ].join(" ")}
                  onClick={() => handleChipClick(chip.id)}
                >
                  <span aria-hidden>{chip.icon}</span>
                  <span className="flex items-center truncate">
                    {chip.label}
                    {chip.hasDropdown ? <DropdownIcon active={active || expanded} /> : null}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Next scroll affordance */}
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center">
          <button
            type="button"
            aria-label="Next"
            className="pointer-events-auto relative z-[1] mr-1 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-[var(--gt-bg)] text-[var(--gt-icon-muted)] shadow-[0_1px_2px_0_rgba(60,64,67,0.3),0_1px_3px_1px_rgba(60,64,67,0.15)] hover:bg-gray-50"
            onClick={() => {
              scrollRef.current?.scrollBy({ left: 200, behavior: "smooth" });
            }}
          >
            <ChevronRightSmallIcon />
          </button>
        </div>
      </div>
    </div>
  );
}

function FiltersIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-[var(--gt-blue)]">
      <path d="M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z" />
    </svg>
  );
}

function PoolIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-[var(--gt-text-secondary)]">
      <path d="M10 8l-3.25 3.25c.31.12.56.27.77.39.37.23.59.36 1.15.36s.78-.13 1.15-.36c.46-.27 1.08-.64 2.19-.64s1.73.37 2.18.64c.37.22.6.36 1.15.36.55 0 .78-.13 1.15-.36.12-.07.26-.15.41-.23L10.48 5C8.93 3.45 7.5 2.99 5 3v2.5c1.82-.01 2.89.39 4 1.5l1 1zm12 8.5h-.02.02zm-16.65-1c.55 0 .78.14 1.15.36.45.27 1.07.64 2.18.64s1.73-.37 2.18-.64c.37-.23.59-.36 1.15-.36.55 0 .78.14 1.15.36.45.27 1.07.64 2.18.64s1.73-.37 2.18-.64c.37-.23.59-.36 1.15-.36.55 0 .78.14 1.15.36.45.27 1.06.63 2.16.64v-2c-.55 0-.78-.14-1.15-.36-.45-.27-1.07-.64-2.18-.64s-1.73.37-2.18.64c-.37.23-.6.36-1.15.36s-.78-.14-1.15-.36c-.45-.27-1.07-.64-2.18-.64s-1.73.37-2.18.64c-.37.23-.59.36-1.15.36-.55 0-.78-.14-1.15-.36-.45-.27-1.07-.64-2.18-.64s-1.73.37-2.18.64c-.37.23-.59.36-1.15.36v2c1.11 0 1.73-.37 2.2-.64.37-.23.6-.36 1.15-.36zM18.67 18c-1.11 0-1.73.37-2.18.64-.37.23-.6.36-1.15.36-.55 0-.78-.14-1.15-.36-.45-.27-1.07-.64-2.18-.64s-1.73.37-2.19.64c-.37.23-.59.36-1.15.36s-.78-.13-1.15-.36c-.45-.27-1.07-.64-2.18-.64s-1.73.37-2.19.64c-.37.23-.59.36-1.15.36v2c1.11 0 1.73-.37 2.19-.64.37-.23.6-.36 1.15-.36.55 0 .78.13 1.15.36.45.27 1.07.64 2.18.64s1.73-.37 2.19-.64c.37-.23.59-.36 1.15-.36.55 0 .78.14 1.15.36.45.27 1.07.64 2.18.64s1.72-.37 2.18-.64c.37-.23.59-.36 1.15-.36.55 0 .78.14 1.15.36.45.27 1.07.64 2.18.64v-2c-.56 0-.78-.13-1.15-.36-.45-.27-1.07-.64-2.18-.64z" />
      <circle cx="16.5" cy="5.5" r="2.5" />
    </svg>
  );
}

function MoneyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden className="fill-[var(--gt-text-secondary)]">
      <circle cx="12" cy="12" r="3" />
      <polygon points="6.5,9.5 9,9.5 9,8 5,8 5,12 6.5,12" />
      <polygon points="15,16 19,16 19,12 17.5,12 17.5,14.5 15,14.5" />
      <path d="M20,5H4C2.9,5,2,5.9,2,7v10c0,1.1,0.9,2,2,2h16c1.1,0,2-0.9,2-2V7C22,5.9,21.1,5,20,5z M20,17H4V7h16V17z" />
    </svg>
  );
}

function SpaIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-[var(--gt-text-secondary)]">
      <path d="M11.48 14c.18.22.36.46.52.7.17-.24.34-.47.52-.7.7-.85 1.53-1.59 2.46-2.19C14.87 9.33 13.89 6.89 12 5c-1.89 1.89-2.87 4.33-2.98 6.81.92.6 1.75 1.34 2.46 2.19zM12 8.31c.43.79.72 1.65.87 2.55-.3.24-.59.5-.87.76-.28-.27-.57-.52-.87-.76.15-.89.44-1.76.87-2.55zM12 20a9 9 0 0 0 9-9 9 9 0 0 0-9 9zm2.44-2.44c.71-1.9 2.22-3.42 4.12-4.12a7.04 7.04 0 0 1-4.12 4.12zM3 11a9 9 0 0 0 9 9 9 9 0 0 0-9-9zm2.44 2.44c1.9.71 3.42 2.22 4.12 4.12a7.04 7.04 0 0 1-4.12-4.12z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-[var(--gt-text-secondary)]">
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27z" />
    </svg>
  );
}

function HotelClassIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-[var(--gt-text-secondary)]">
      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm0 18C7.58 20 4 16.41 4 12s3.58-8 7.99-8C16.41 4 20 7.59 20 12s-3.59 8-8.01 8z" />
      <path d="M13.68 9.77L12 5.8l-1.68 3.98-4.32.37 3.27 2.83-.98 4.22L12 14.96l3.71 2.24-.98-4.23L18 10.14z" />
    </svg>
  );
}

function TagIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-[var(--gt-text-secondary)]">
      <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58s1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41s-.23-1.06-.59-1.42zM13 20.01L4 11V4h7v-.01l9 9-7 7.02z" />
      <circle cx="6.5" cy="6.5" r="1.5" />
    </svg>
  );
}

function AmenitiesIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-[var(--gt-text-secondary)]">
      <path d="M11 16.5h2c0 .55-.45 1-1 1s-1-.45-1-1zm4-1.5v-2.34c0-1.54-.81-2.82-2.25-3.16v-.25c0-.41-.34-.75-.75-.75s-.75.34-.75.75v.25C9.82 9.84 9 11.12 9 12.66V15H8v1h8v-1h-1zm-3-9.5L6 10v9h12v-9l-6-4.5M12 3l8 6v12H4V9l8-6z" />
    </svg>
  );
}

function BrandsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-[var(--gt-text-secondary)]">
      <path d="M12 2l-5.5 9h11L12 2zm0 3.84L13.93 9h-3.87L12 5.84zM17.5 13c-2.49 0-4.5 2.01-4.5 4.5s2.01 4.5 4.5 4.5 4.5-2.01 4.5-4.5-2.01-4.5-4.5-4.5zm0 7a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5zM3 21.5h8v-8H3v8zm2-6h4v4H5v-4z" />
    </svg>
  );
}

function EcoIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-[var(--gt-text-secondary)]">
      <path d="M19.9,20.38l-1.76-2.21c0.65-1.73,1.36-5.53-2.2-10C11.03,2.03,4,2,4,2S2.44,8.86,7.32,15.01c2.96,3.73,6.13,4.47,8.17,4.47 c0.41,0,0.77-0.03,1.08-0.07l1.76,2.21c0.34,0.43,0.97,0.5,1.41,0.16C20.17,21.44,20.24,20.81,19.9,20.38z M16.28,17.43L5.76,4.22 c2.13,0.42,5.76,1.63,8.6,5.19C17.33,13.12,16.75,16.16,16.28,17.43z" />
    </svg>
  );
}

function SortIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-[var(--gt-text-secondary)]">
      <path d="M8.92 9.91L12 6.83l3.08 3.08L16.5 8.5 12 4 7.5 8.5zm6.16 4.18L12 17.17l-3.08-3.08L7.5 15.5 12 20l4.5-4.5z" />
    </svg>
  );
}

function DropdownIcon({ active = false }: { active?: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      focusable="false"
      aria-hidden
      className={active ? "fill-[var(--gt-pill-active-text)]" : "fill-[var(--gt-text-secondary)]"}
    >
      <path d="M7 10l5 5 5-5H7z" />
    </svg>
  );
}

function ChevronRightSmallIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-[var(--gt-icon-muted)]">
      <path d="M7.59 18.59L9 20l8-8-8-8-1.41 1.41L14.17 12" />
    </svg>
  );
}
