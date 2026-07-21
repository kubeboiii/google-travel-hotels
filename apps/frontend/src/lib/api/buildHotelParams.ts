import type {
  FiltersState,
} from "@/lib/filters/types";

export function buildHotelSearchParams(
  filters: FiltersState,
  locationSlug: string,
  page = 1,
  limit = 50,
): URLSearchParams {
  const params = new URLSearchParams();
  params.set("location", locationSlug);
  params.set("accommodation_type", filters.accommodationType);
  params.set("price_min", String(filters.priceMin));
  params.set("price_max", String(filters.priceMax));
  params.set("sort_by", filters.sortBy);
  params.set("page", String(page));
  params.set("limit", String(limit));

  if (filters.guestRatingMin !== null) {
    params.set("guest_rating_min", String(filters.guestRatingMin));
  }
  if (filters.ecoCertified) {
    params.set("eco_certified", "true");
  }

  for (const propertyType of filters.propertyTypes) {
    params.append("property_types", propertyType);
  }
  for (const offer of filters.offers) {
    params.append("offers", offer);
  }
  for (const star of filters.hotelClasses) {
    params.append("hotel_classes", String(star));
  }
  for (const amenity of filters.selectedAmenities) {
    params.append("amenities", amenity);
  }
  for (const brand of filters.brands) {
    params.append("brands", brand);
  }

  return params;
}
