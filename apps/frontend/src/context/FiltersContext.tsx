"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { fetchHotels } from "@/lib/api/travel";
import { countActiveFilters } from "@/lib/filters/applyFilters";
import type { AmenityFilterId } from "@/lib/filters/amenities";
import {
  DEFAULT_FILTERS_STATE,
  PRICE_MAX,
  PRICE_MIN,
  type AccommodationType,
  type BrandId,
  type FiltersState,
  type OfferId,
  type PropertyTypeId,
  type SortOption,
} from "@/lib/filters/types";
import type { Destination, Hotel, Location } from "@/lib/types/travel";

export type FilterPanelId =
  | "all-filters"
  | "amenities"
  | "sort"
  | "price"
  | "offers"
  | "guest-rating"
  | "hotel-class"
  | "brands";

type FiltersProviderProps = {
  children: ReactNode;
  location: Location;
  destinations: Destination[];
  initialHotels: Hotel[];
  initialTotal: number;
  priceHistogram: number[];
};

type FiltersContextValue = {
  location: Location;
  destinations: Destination[];
  priceHistogram: number[];
  filters: FiltersState;
  selectedAmenities: ReadonlySet<AmenityFilterId>;
  toggleAmenity: (id: AmenityFilterId) => void;
  clearAmenities: () => void;
  isAmenitySelected: (id: AmenityFilterId) => boolean;
  setSortBy: (sortBy: SortOption) => void;
  setPriceRange: (min: number, max: number) => void;
  setAccommodationType: (type: AccommodationType) => void;
  togglePropertyType: (id: PropertyTypeId) => void;
  toggleOffer: (id: OfferId) => void;
  setGuestRatingMin: (rating: number | null) => void;
  toggleHotelClass: (stars: number) => void;
  toggleBrand: (id: BrandId) => void;
  setEcoCertified: (value: boolean) => void;
  toggleUnder1000: () => void;
  toggleRating4: () => void;
  toggleStars45: () => void;
  toggleEcoCertified: () => void;
  clearAllFilters: () => void;
  hasActiveFilters: boolean;
  openPanel: FilterPanelId | null;
  setOpenPanel: (panel: FilterPanelId | null) => void;
  filteredHotels: Hotel[];
  totalHotels: number;
  isLoadingHotels: boolean;
  activeFilterCount: number;
};

const FiltersContext = createContext<FiltersContextValue | null>(null);

function cloneFiltersState(state: FiltersState): FiltersState {
  return {
    ...state,
    propertyTypes: new Set(state.propertyTypes),
    offers: new Set(state.offers),
    hotelClasses: new Set(state.hotelClasses),
    selectedAmenities: new Set(state.selectedAmenities),
    brands: new Set(state.brands),
  };
}

export function FiltersProvider({
  children,
  location,
  destinations,
  initialHotels,
  initialTotal,
  priceHistogram,
}: FiltersProviderProps) {
  const [filters, setFilters] = useState<FiltersState>(() =>
    cloneFiltersState(DEFAULT_FILTERS_STATE),
  );
  const [openPanel, setOpenPanel] = useState<FilterPanelId | null>(null);
  const [filteredHotels, setFilteredHotels] = useState<Hotel[]>(initialHotels);
  const [totalHotels, setTotalHotels] = useState(initialTotal);
  const [isLoadingHotels, setIsLoadingHotels] = useState(false);
  const isFirstRender = useRef(true);

  const updateFilters = useCallback((updater: (previous: FiltersState) => FiltersState) => {
    setFilters((previous) => cloneFiltersState(updater(previous)));
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    let cancelled = false;
    const timeout = window.setTimeout(async () => {
      setIsLoadingHotels(true);
      try {
        const response = await fetchHotels(filters, location.slug);
        if (!cancelled) {
          setFilteredHotels(response.items);
          setTotalHotels(response.total);
        }
      } catch (error) {
        console.error("Failed to fetch hotels:", error);
      } finally {
        if (!cancelled) {
          setIsLoadingHotels(false);
        }
      }
    }, 200);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [filters, location.slug]);

  const toggleAmenity = useCallback((id: AmenityFilterId) => {
    updateFilters((previous) => {
      const selectedAmenities = new Set(previous.selectedAmenities);
      if (selectedAmenities.has(id)) selectedAmenities.delete(id);
      else selectedAmenities.add(id);
      return { ...previous, selectedAmenities };
    });
  }, [updateFilters]);

  const clearAmenities = useCallback(() => {
    updateFilters((previous) => ({
      ...previous,
      selectedAmenities: new Set(),
    }));
  }, [updateFilters]);

  const isAmenitySelected = useCallback(
    (id: AmenityFilterId) => filters.selectedAmenities.has(id),
    [filters.selectedAmenities],
  );

  const setSortBy = useCallback(
    (sortBy: SortOption) => {
      updateFilters((previous) => ({ ...previous, sortBy }));
    },
    [updateFilters],
  );

  const setPriceRange = useCallback(
    (min: number, max: number) => {
      updateFilters((previous) => ({
        ...previous,
        priceMin: Math.max(PRICE_MIN, Math.min(min, max)),
        priceMax: Math.min(PRICE_MAX, Math.max(min, max)),
      }));
    },
    [updateFilters],
  );

  const setAccommodationType = useCallback(
    (accommodationType: AccommodationType) => {
      updateFilters((previous) => ({ ...previous, accommodationType }));
    },
    [updateFilters],
  );

  const togglePropertyType = useCallback(
    (id: PropertyTypeId) => {
      updateFilters((previous) => {
        const propertyTypes = new Set(previous.propertyTypes);
        if (propertyTypes.has(id)) propertyTypes.delete(id);
        else propertyTypes.add(id);
        return { ...previous, propertyTypes };
      });
    },
    [updateFilters],
  );

  const toggleOffer = useCallback(
    (id: OfferId) => {
      updateFilters((previous) => {
        const offers = new Set(previous.offers);
        if (offers.has(id)) offers.delete(id);
        else offers.add(id);
        return { ...previous, offers };
      });
    },
    [updateFilters],
  );

  const setGuestRatingMin = useCallback(
    (guestRatingMin: number | null) => {
      updateFilters((previous) => ({ ...previous, guestRatingMin }));
    },
    [updateFilters],
  );

  const toggleHotelClass = useCallback(
    (stars: number) => {
      updateFilters((previous) => {
        const hotelClasses = new Set(previous.hotelClasses);
        if (hotelClasses.has(stars)) hotelClasses.delete(stars);
        else hotelClasses.add(stars);
        return { ...previous, hotelClasses };
      });
    },
    [updateFilters],
  );

  const toggleBrand = useCallback(
    (id: BrandId) => {
      updateFilters((previous) => {
        const brands = new Set(previous.brands);
        if (brands.has(id)) brands.delete(id);
        else brands.add(id);
        return { ...previous, brands };
      });
    },
    [updateFilters],
  );

  const setEcoCertified = useCallback(
    (ecoCertified: boolean) => {
      updateFilters((previous) => ({ ...previous, ecoCertified }));
    },
    [updateFilters],
  );

  const toggleUnder1000 = useCallback(() => {
    updateFilters((previous) => {
      const isActive = previous.priceMin === PRICE_MIN && previous.priceMax === 1000;
      return {
        ...previous,
        priceMin: PRICE_MIN,
        priceMax: isActive ? PRICE_MAX : 1000,
      };
    });
  }, [updateFilters]);

  const toggleRating4 = useCallback(() => {
    updateFilters((previous) => ({
      ...previous,
      guestRatingMin: previous.guestRatingMin === 4.0 ? null : 4.0,
    }));
  }, [updateFilters]);

  const toggleStars45 = useCallback(() => {
    updateFilters((previous) => {
      const hotelClasses = new Set(previous.hotelClasses);
      const hasBoth = hotelClasses.has(4) && hotelClasses.has(5);
      if (hasBoth) {
        hotelClasses.delete(4);
        hotelClasses.delete(5);
      } else {
        hotelClasses.add(4);
        hotelClasses.add(5);
      }
      return { ...previous, hotelClasses };
    });
  }, [updateFilters]);

  const toggleEcoCertified = useCallback(() => {
    updateFilters((previous) => ({
      ...previous,
      ecoCertified: !previous.ecoCertified,
    }));
  }, [updateFilters]);

  const clearAllFilters = useCallback(() => {
    setFilters(cloneFiltersState(DEFAULT_FILTERS_STATE));
  }, []);

  const activeFilterCount = useMemo(() => countActiveFilters(filters), [filters]);
  const hasActiveFilters = activeFilterCount > 0;

  const value = useMemo(
    () => ({
      location,
      destinations,
      priceHistogram,
      filters,
      selectedAmenities: filters.selectedAmenities,
      toggleAmenity,
      clearAmenities,
      isAmenitySelected,
      setSortBy,
      setPriceRange,
      setAccommodationType,
      togglePropertyType,
      toggleOffer,
      setGuestRatingMin,
      toggleHotelClass,
      toggleBrand,
      setEcoCertified,
      toggleUnder1000,
      toggleRating4,
      toggleStars45,
      toggleEcoCertified,
      clearAllFilters,
      hasActiveFilters,
      openPanel,
      setOpenPanel,
      filteredHotels,
      totalHotels,
      isLoadingHotels,
      activeFilterCount,
    }),
    [
      location,
      destinations,
      priceHistogram,
      filters,
      toggleAmenity,
      clearAmenities,
      isAmenitySelected,
      setSortBy,
      setPriceRange,
      setAccommodationType,
      togglePropertyType,
      toggleOffer,
      setGuestRatingMin,
      toggleHotelClass,
      toggleBrand,
      setEcoCertified,
      toggleUnder1000,
      toggleRating4,
      toggleStars45,
      toggleEcoCertified,
      clearAllFilters,
      hasActiveFilters,
      openPanel,
      filteredHotels,
      totalHotels,
      isLoadingHotels,
      activeFilterCount,
    ],
  );

  return <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>;
}

export function useFilters() {
  const context = useContext(FiltersContext);
  if (!context) {
    throw new Error("useFilters must be used within FiltersProvider");
  }
  return context;
}
