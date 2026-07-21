import type { Hotel } from "@/lib/types/travel";

export type AmenityFilterId =
  | "wifi"
  | "breakfast"
  | "restaurant"
  | "bar"
  | "kid-friendly"
  | "pet-friendly"
  | "free-parking"
  | "parking"
  | "ev-charger"
  | "room-service"
  | "fitness"
  | "spa"
  | "pool"
  | "indoor-pool"
  | "outdoor-pool"
  | "air-conditioned"
  | "wheelchair"
  | "beach-access"
  | "all-inclusive";

export type AmenityFilterOption = {
  id: AmenityFilterId;
  label: string;
};

function amenityLabelIncludes(hotel: Hotel, pattern: RegExp) {
  return hotel.amenities.some((amenity) => pattern.test(amenity.label));
}

const MATCHERS: Record<AmenityFilterId, (hotel: Hotel) => boolean> = {
  wifi: (hotel) => amenityLabelIncludes(hotel, /wi-fi|wifi/i),
  breakfast: (hotel) => amenityLabelIncludes(hotel, /breakfast/i),
  restaurant: (hotel) => amenityLabelIncludes(hotel, /restaurant/i),
  bar: (hotel) => amenityLabelIncludes(hotel, /^bar$/i),
  "kid-friendly": (hotel) => amenityLabelIncludes(hotel, /kid-friendly/i),
  "pet-friendly": (hotel) => amenityLabelIncludes(hotel, /pet-friendly/i),
  "free-parking": (hotel) => amenityLabelIncludes(hotel, /free parking/i),
  parking: (hotel) =>
    amenityLabelIncludes(hotel, /^parking$/i) ||
    (amenityLabelIncludes(hotel, /parking/i) && !amenityLabelIncludes(hotel, /free parking/i)),
  "ev-charger": (hotel) => amenityLabelIncludes(hotel, /ev charger/i),
  "room-service": (hotel) => amenityLabelIncludes(hotel, /room service/i),
  fitness: (hotel) => amenityLabelIncludes(hotel, /fitness center/i),
  spa: (hotel) => amenityLabelIncludes(hotel, /^spa$/i),
  pool: (hotel) => amenityLabelIncludes(hotel, /^pool$|outdoor pool|indoor pool/i),
  "indoor-pool": (hotel) => amenityLabelIncludes(hotel, /indoor pool/i),
  "outdoor-pool": (hotel) => amenityLabelIncludes(hotel, /outdoor pool/i),
  "air-conditioned": (hotel) =>
    amenityLabelIncludes(hotel, /air conditioning|air-conditioned/i),
  wheelchair: (hotel) => amenityLabelIncludes(hotel, /wheelchair accessible/i),
  "beach-access": (hotel) => amenityLabelIncludes(hotel, /beach access/i),
  "all-inclusive": (hotel) => amenityLabelIncludes(hotel, /all-inclusive/i),
};

export function hotelMatchesAmenityFilters(hotel: Hotel, selected: ReadonlySet<AmenityFilterId>) {
  if (selected.size === 0) return true;
  for (const id of selected) {
    if (!MATCHERS[id](hotel)) return false;
  }
  return true;
}

export const AMENITY_FILTER_OPTIONS: AmenityFilterOption[] = [
  { id: "wifi", label: "Free Wi-Fi" },
  { id: "breakfast", label: "Free breakfast" },
  { id: "restaurant", label: "Restaurant" },
  { id: "bar", label: "Bar" },
  { id: "kid-friendly", label: "Kid-friendly" },
  { id: "pet-friendly", label: "Pet-friendly" },
  { id: "free-parking", label: "Free parking" },
  { id: "parking", label: "Parking" },
  { id: "ev-charger", label: "EV charger" },
  { id: "room-service", label: "Room service" },
  { id: "fitness", label: "Fitness center" },
  { id: "spa", label: "Spa" },
  { id: "pool", label: "Pool" },
  { id: "indoor-pool", label: "Indoor pool" },
  { id: "outdoor-pool", label: "Outdoor pool" },
  { id: "air-conditioned", label: "Air-conditioned" },
  { id: "wheelchair", label: "Wheelchair accessible" },
  { id: "beach-access", label: "Beach access" },
  { id: "all-inclusive", label: "All-inclusive available" },
];
