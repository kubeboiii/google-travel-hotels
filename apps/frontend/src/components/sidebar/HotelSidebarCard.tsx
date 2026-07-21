"use client";

import Image from "next/image";

import { AmenityIcon } from "@/components/AmenityIcon";
import { useResultsMap } from "@/context/ResultsMapContext";
import type { Amenity, Hotel } from "@/lib/types/travel";

type HotelSidebarCardProps = {
  hotel: Hotel;
  isSelected: boolean;
  onSelect: () => void;
};

function getSidebarAmenities(hotel: Hotel) {
  const starLabel = hotel.amenities.find((amenity) => /\d-star/i.test(amenity.label))?.label;
  const featureAmenities = hotel.amenities.filter((amenity) => !/\d-star/i.test(amenity.label));
  const visibleFeatures = featureAmenities.slice(0, starLabel ? 1 : 2);
  return { starLabel, visibleFeatures };
}

function SidebarAmenitiesRow({
  starLabel,
  amenities,
}: {
  starLabel?: string;
  amenities: Amenity[];
}) {
  if (!starLabel && amenities.length === 0) return null;

  return (
    <div className="mt-0.5 flex flex-nowrap items-center font-[family-name:var(--font-roboto)] text-xs leading-4 tracking-[0.3px] text-[var(--gt-text-muted)]">
      {starLabel ? <span className="shrink-0 whitespace-nowrap">{starLabel}</span> : null}
      {amenities.map((amenity, index) => (
        <span key={amenity.label} className="inline-flex shrink-0 items-center whitespace-nowrap">
          {starLabel || index > 0 ? (
            <span aria-hidden className="mx-0.5 shrink-0">
              ·
            </span>
          ) : null}
          <span className="mr-0.5 inline-flex shrink-0 [&_svg]:h-3 [&_svg]:w-3">
            <AmenityIcon name={amenity.icon} />
          </span>
          {amenity.label}
        </span>
      ))}
    </div>
  );
}

export function HotelSidebarCard({ hotel, isSelected, onSelect }: HotelSidebarCardProps) {
  const { starLabel, visibleFeatures } = getSidebarAmenities(hotel);
  const { setHoveredHotelId } = useResultsMap();

  return (
    <button
      type="button"
      id={`sidebar-hotel-${hotel.id}`}
      aria-label={hotel.name}
      aria-current={isSelected ? "true" : undefined}
      onClick={onSelect}
      onMouseEnter={() => setHoveredHotelId(hotel.id)}
      onMouseLeave={() => setHoveredHotelId(null)}
      onFocus={() => setHoveredHotelId(hotel.id)}
      onBlur={() => setHoveredHotelId(null)}
      className="flex w-full cursor-pointer flex-row-reverse items-start justify-start border-0 bg-transparent p-0 text-left outline-none"
    >
      <div className={["min-w-0 flex-1 pl-1 pr-4", isSelected ? "pt-4 pb-2" : "py-4"].join(" ")}>
        <h2
          className={[
            "font-[family-name:var(--font-roboto)] text-sm font-normal leading-5 tracking-[0.2px]",
            hotel.visited
              ? "text-[#681da8] underline decoration-[#681da8]/60 underline-offset-2"
              : "text-[var(--gt-text-secondary)]",
          ].join(" ")}
        >
          {hotel.name}
        </h2>

        <p className="mt-0.5 font-[family-name:var(--font-google-sans)] text-sm leading-5 tracking-[0.2px] text-[var(--gt-icon-muted)]">
          {hotel.price ? (
            <>
              <span
                className={[
                  "font-bold",
                  hotel.deal ? "text-[#1e8e3e]" : "text-[var(--gt-pill-text)]",
                ].join(" ")}
              >
                {hotel.price}
              </span>
              <span aria-hidden className="mx-1">
                ·
              </span>
            </>
          ) : null}
          <span aria-label={`${hotel.rating} out of 5 stars from ${hotel.reviews} reviews`}>
            <span className="mr-[5px]">{hotel.rating}</span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              focusable="false"
              aria-hidden
              className="inline-block fill-[#fbbc04] align-[-2px]"
            >
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27z" />
            </svg>
            <span className="ml-1">({hotel.reviews})</span>
          </span>
        </p>

        <SidebarAmenitiesRow starLabel={starLabel} amenities={visibleFeatures} />

        {hotel.deal ? (
          <p className="mt-0.5 font-[family-name:var(--font-google-sans)] text-sm leading-5 tracking-[0.2px]">
            <span className="mr-1 inline bg-[#e6f4ea] px-1.5 font-[family-name:var(--font-roboto)] text-xs font-medium leading-4 tracking-[0.3px] text-[#0d652d]">
              DEAL
            </span>
            <span className="text-xs leading-4 tracking-[0.3px] text-[var(--gt-icon-muted)]">
              {hotel.deal.discount}
            </span>
          </p>
        ) : null}
      </div>

      <div className="mb-4 ml-4 mr-2 mt-4 h-[60px] w-[60px] shrink-0 overflow-hidden rounded-[10px]">
        <Image
          src={hotel.image}
          alt=""
          width={90}
          height={60}
          className="h-full w-full bg-[var(--gt-divider)] object-cover object-center"
        />
      </div>
    </button>
  );
}
