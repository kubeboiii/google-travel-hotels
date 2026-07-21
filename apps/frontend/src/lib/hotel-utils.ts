import type { Hotel } from "@/lib/types/travel";

/** Fallback map viewport when location API is unavailable. */
export const MAP_CENTER = { lat: 12.8462, lng: 77.6685 } as const;
export const MAP_DEFAULT_ZOOM = 14;

export function parseHotelPrice(price?: string): number | null {
  if (!price) return null;
  const numeric = Number(price.replace(/[₹,]/g, ""));
  return Number.isFinite(numeric) ? numeric : null;
}

export function getHotelStarClass(hotel: Hotel): number | null {
  const starAmenity = hotel.amenities.find((amenity) => /\d-star/i.test(amenity.label));
  if (!starAmenity) return null;
  const match = starAmenity.label.match(/(\d)-star/i);
  return match ? Number(match[1]) : null;
}

export function parseReviewCount(reviews: string): number {
  const cleaned = reviews.replace(/[()]/g, "").trim();
  if (cleaned.includes("K")) {
    return Math.round(parseFloat(cleaned.replace("K", "")) * 1000);
  }
  return Number(cleaned.replace(/,/g, "")) || 0;
}
