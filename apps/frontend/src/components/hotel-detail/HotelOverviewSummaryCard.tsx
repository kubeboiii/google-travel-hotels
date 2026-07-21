"use client";

import { DealPriceBadge } from "@/components/hotel-detail/DealPriceBadge";
import { HotelDetailActionButtons } from "@/components/hotel-detail/HotelDetailActionButtons";
import { StarRatingDisplay } from "@/components/hotel-detail/StarRatingDisplay";
import { getHotelStarClass } from "@/lib/hotel-utils";
import type { HotelDetail } from "@/lib/types/travel";

type HotelOverviewSummaryCardProps = {
  hotel: HotelDetail;
};

function getStarLabel(hotel: HotelDetail): string | undefined {
  const starClass = getHotelStarClass(hotel);
  if (starClass) return `${starClass}-star hotel`;
  return hotel.amenities.find((amenity) => /\d-star/i.test(amenity.label))?.label;
}

export function HotelOverviewSummaryCard({ hotel }: HotelOverviewSummaryCardProps) {
  const starLabel = getStarLabel(hotel);

  return (
    <div className="mx-8 my-4 rounded-2xl border border-solid border-[var(--gt-pill-border)]">
      <section className="px-6 py-4 font-[family-name:var(--font-roboto)] text-sm leading-5 tracking-[0.2px] text-[var(--gt-text-muted)]">
        <div className="flex items-start justify-between gap-6">
          <div className="min-w-0 flex-1">
            <StarRatingDisplay rating={hotel.rating} reviews={hotel.reviews} label={starLabel} />

            <p className="pt-1">
              <span>{hotel.address}</span>
              <span aria-hidden className="mx-[5px]">
                •
              </span>
              <span>{hotel.phone}</span>
            </p>
          </div>

          {hotel.price && hotel.deal ? (
            <DealPriceBadge
              price={hotel.price}
              discount={hotel.deal.discount}
              ariaLabel={`${hotel.price} for ${hotel.name} DEAL ${hotel.deal.discount}`}
            />
          ) : null}
        </div>

        <HotelDetailActionButtons
          hotelName={hotel.name}
          websiteUrl={hotel.website_url ?? undefined}
          directionsUrl={hotel.directions_url ?? undefined}
        />
      </section>
    </div>
  );
}
