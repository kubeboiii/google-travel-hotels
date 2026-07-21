"use client";

import { Marker } from "react-map-gl/mapbox";

import { useResultsMap } from "@/context/ResultsMapContext";
import type { Hotel } from "@/lib/types/travel";

type PriceMarkerProps = {
  hotel: Hotel;
};

export function PriceMarker({ hotel }: PriceMarkerProps) {
  const { hoveredHotelId, setHoveredHotelId } = useResultsMap();
  const isHovered = hoveredHotelId === hotel.id;

  if (!hotel.price) return null;

  const scrollToHotel = () => {
    document.getElementById(`hotel-${hotel.id}`)?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <Marker longitude={hotel.lng} latitude={hotel.lat} anchor="center" style={{ zIndex: isHovered ? 10 : 1 }}>
      <div
        role="button"
        tabIndex={0}
        aria-label={`${hotel.name}, ${hotel.price}`}
        onClick={(event) => {
          event.stopPropagation();
          scrollToHotel();
        }}
        onMouseEnter={() => setHoveredHotelId(hotel.id)}
        onMouseLeave={() => setHoveredHotelId(null)}
        onFocus={() => setHoveredHotelId(hotel.id)}
        onBlur={() => setHoveredHotelId(null)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            scrollToHotel();
          }
        }}
        className={[
          "cursor-pointer whitespace-nowrap rounded-full border border-solid px-2.5 py-1 font-[family-name:var(--font-google-sans)] text-sm font-medium leading-5 tracking-[0.15px] shadow-[0_1px_4px_rgba(0,0,0,0.3)] transition-transform",
          isHovered
            ? "scale-110 border-[var(--gt-blue)] bg-[var(--gt-blue)] text-white"
            : "border-[var(--gt-pill-border)] bg-[var(--gt-bg)] text-[var(--gt-pill-text)] hover:border-[var(--gt-blue)] hover:bg-[var(--gt-blue)] hover:text-white",
        ].join(" ")}
      >
        {hotel.price}
      </div>
    </Marker>
  );
}
