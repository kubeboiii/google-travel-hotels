import type { AmenityFilterId } from "@/lib/filters/amenities";

export type SortOption = "relevance" | "lowest-price" | "highest-rating" | "most-reviewed";

export type AccommodationType = "hotels" | "vacation-rentals";

export type PropertyTypeId =
  | "spa-hotels"
  | "bed-and-breakfasts"
  | "resorts"
  | "beach-hotels"
  | "other";

export type OfferId = "free-cancellation" | "special-offers";

export type BrandId = "fabhotels" | "lemon-tree" | "oyo" | "park-hotels" | "treebo";

export type FiltersState = {
  sortBy: SortOption;
  priceMin: number;
  priceMax: number;
  accommodationType: AccommodationType;
  propertyTypes: Set<PropertyTypeId>;
  offers: Set<OfferId>;
  guestRatingMin: number | null;
  hotelClasses: Set<number>;
  selectedAmenities: Set<AmenityFilterId>;
  ecoCertified: boolean;
  brands: Set<BrandId>;
};

export const PRICE_MIN = 0;
export const PRICE_MAX = 10_000;

export const DEFAULT_FILTERS_STATE: FiltersState = {
  sortBy: "relevance",
  priceMin: PRICE_MIN,
  priceMax: PRICE_MAX,
  accommodationType: "hotels",
  propertyTypes: new Set(),
  offers: new Set(),
  guestRatingMin: null,
  hotelClasses: new Set(),
  selectedAmenities: new Set(),
  ecoCertified: false,
  brands: new Set(),
};

export const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: "relevance", label: "Relevance" },
  { id: "lowest-price", label: "Lowest price" },
  { id: "highest-rating", label: "Highest rating" },
  { id: "most-reviewed", label: "Most reviewed" },
];

export const PROPERTY_TYPE_OPTIONS: { id: PropertyTypeId; label: string }[] = [
  { id: "spa-hotels", label: "Spa hotels" },
  { id: "bed-and-breakfasts", label: "Bed and breakfasts" },
  { id: "resorts", label: "Resorts" },
  { id: "beach-hotels", label: "Beach hotels" },
  { id: "other", label: "Other" },
];

export const OFFER_OPTIONS: { id: OfferId; label: string }[] = [
  { id: "free-cancellation", label: "Free cancellation" },
  { id: "special-offers", label: "Special offers" },
];

export const GUEST_RATING_OPTIONS: { id: number | null; label: string }[] = [
  { id: null, label: "Any" },
  { id: 3.5, label: "3.5+" },
  { id: 4.0, label: "4.0+" },
  { id: 4.5, label: "4.5+" },
];

export const HOTEL_CLASS_OPTIONS: {
  stars: number;
  title: string;
  subtitle: string;
}[] = [
  { stars: 2, title: "2-star", subtitle: "Just the basics" },
  { stars: 3, title: "3-star", subtitle: "Quality comfort" },
  { stars: 4, title: "4-star", subtitle: "Lots of extras" },
  { stars: 5, title: "5-star", subtitle: "Top service" },
];

export const BRAND_OPTIONS: { id: BrandId; label: string; expandable?: boolean }[] = [
  { id: "fabhotels", label: "FabHotels" },
  { id: "lemon-tree", label: "Lemon Tree Hotel Group", expandable: true },
  { id: "oyo", label: "OYO", expandable: true },
  { id: "park-hotels", label: "The Park Hotels", expandable: true },
  { id: "treebo", label: "Treebo Club", expandable: true },
];
