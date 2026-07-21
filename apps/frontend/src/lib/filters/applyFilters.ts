import {
  DEFAULT_FILTERS_STATE,
  PRICE_MAX,
  PRICE_MIN,
  type FiltersState,
} from "@/lib/filters/types";

export function countActiveFilters(filters: FiltersState): number {
  let count = 0;
  if (filters.sortBy !== DEFAULT_FILTERS_STATE.sortBy) count += 1;
  if (filters.priceMin > PRICE_MIN || filters.priceMax < PRICE_MAX) count += 1;
  if (filters.accommodationType !== DEFAULT_FILTERS_STATE.accommodationType) count += 1;
  count += filters.propertyTypes.size;
  count += filters.offers.size;
  if (filters.guestRatingMin !== null) count += 1;
  count += filters.hotelClasses.size;
  count += filters.selectedAmenities.size;
  if (filters.ecoCertified) count += 1;
  count += filters.brands.size;
  return count;
}
