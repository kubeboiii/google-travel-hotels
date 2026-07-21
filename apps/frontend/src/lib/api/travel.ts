import { apiGet } from "@/lib/api/client";
import { buildHotelSearchParams } from "@/lib/api/buildHotelParams";
import type { FiltersState } from "@/lib/filters/types";
import type {
  Destination,
  HotelDetail,
  HotelListResponse,
  Location,
  PriceHistogramResponse,
} from "@/lib/types/travel";

const DEFAULT_LOCATION = "electronic-city";

export async function fetchLocation(
  slug = DEFAULT_LOCATION,
  init?: RequestInit,
): Promise<Location> {
  return apiGet<Location>(`/api/v1/locations/${slug}`, init);
}

export async function fetchDestinations(
  location = DEFAULT_LOCATION,
  init?: RequestInit,
): Promise<Destination[]> {
  return apiGet<Destination[]>(
    `/api/v1/destinations?location=${encodeURIComponent(location)}`,
    init,
  );
}

export async function fetchHotels(
  filters: FiltersState,
  locationSlug = DEFAULT_LOCATION,
  page = 1,
  limit = 50,
  init?: RequestInit,
): Promise<HotelListResponse> {
  const params = buildHotelSearchParams(filters, locationSlug, page, limit);
  return apiGet<HotelListResponse>(`/api/v1/hotels?${params.toString()}`, init);
}

export async function fetchPriceHistogram(
  location = DEFAULT_LOCATION,
  init?: RequestInit,
): Promise<PriceHistogramResponse> {
  return apiGet<PriceHistogramResponse>(
    `/api/v1/hotels/price-histogram?location=${encodeURIComponent(location)}`,
    init,
  );
}

export async function fetchHotelDetail(
  hotelId: string,
  init?: RequestInit,
): Promise<HotelDetail> {
  return apiGet<HotelDetail>(`/api/v1/hotels/${encodeURIComponent(hotelId)}`, init);
}

export { DEFAULT_LOCATION };
