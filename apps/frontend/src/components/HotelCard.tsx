"use client";

import Image from "next/image";

import { AmenityIcon } from "@/components/AmenityIcon";
import { useResultsMap } from "@/context/ResultsMapContext";
import type { Hotel } from "@/lib/types/travel";

export function HotelCard({ hotel }: { hotel: Hotel }) {
  const amenities = hotel.amenities.slice(0, 9);
  const { hoveredHotelId, setHoveredHotelId, setSelectedHotelId } = useResultsMap();
  const isHovered = hoveredHotelId === hotel.id;

  return (
    <a
      id={`hotel-${hotel.id}`}
      href={`/?hotel=${encodeURIComponent(hotel.id)}`}
      aria-label={hotel.name}
      onClick={(event) => {
        event.preventDefault();
        setSelectedHotelId(hotel.id);
      }}
      onMouseEnter={() => setHoveredHotelId(hotel.id)}
      onMouseLeave={() => setHoveredHotelId(null)}
      onFocus={() => setHoveredHotelId(hotel.id)}
      onBlur={() => setHoveredHotelId(null)}
      className={[
        "relative mx-2 my-2 block min-h-[200px] overflow-hidden rounded-2xl border border-solid bg-[var(--gt-bg)] no-underline transition-shadow",
        isHovered
          ? "border-[var(--gt-blue)] shadow-[0_1px_6px_rgba(26,115,232,0.35)]"
          : "border-[var(--gt-pill-border)]",
      ].join(" ")}
    >
      {/* TOON s5: flex-direction row-reverse — image left, content right */}
      <div className="flex h-[200px] flex-row-reverse items-stretch">
        {/* Content (DOM first → renders right) */}
        <div className="flex min-w-0 flex-1 flex-col p-4">
          {/* Title + price row */}
          <div className="flex items-start">
            <div className="min-w-0 flex-1 overflow-hidden">
              <h2
                className={[
                  "truncate font-[family-name:var(--font-google-sans)] text-xl font-normal leading-6",
                  hotel.visited ? "text-[#681da8]" : "text-[var(--gt-pill-text)]",
                ].join(" ")}
              >
                {hotel.name}
              </h2>
            </div>
            {hotel.price ? (
              <div className="ml-6 shrink-0 text-right">
                {hotel.deal ? (
                  <div className="flex items-center justify-end gap-2 whitespace-nowrap">
                    <span className="rounded border border-solid border-white bg-[#e6f4ea] px-1.5 py-px font-[family-name:var(--font-roboto)] text-[11px] font-bold uppercase leading-5 tracking-[0.3px] text-[#0d652d]">
                      Deal
                    </span>
                    <span className="font-[family-name:var(--font-roboto)] text-xl font-medium leading-6 text-[#1e8e3e]">
                      {hotel.price}
                    </span>
                  </div>
                ) : (
                  <span className="font-[family-name:var(--font-google-sans)] text-xl font-medium leading-6 text-[var(--gt-pill-text)]">
                    {hotel.price}
                  </span>
                )}
                {hotel.deal ? (
                  <div className="whitespace-nowrap font-[family-name:var(--font-roboto)] text-xs leading-4 tracking-[0.3px] text-[var(--gt-pill-text)]">
                    {hotel.deal.discount}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>

          {/* Rating */}
          <div className="mt-1">
            <span
              aria-label={`${hotel.rating} out of 5 stars from ${hotel.reviews} reviews, ${hotel.name}`}
              className="inline-flex items-center font-[family-name:var(--font-roboto)] text-xs leading-[15px] tracking-[0.3px]"
            >
              <span className="mr-[3px] text-[var(--gt-icon-muted)]">{hotel.rating}</span>
              <svg width="12" height="12" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-[#fbbc04]">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27z" />
              </svg>
              <span className="ml-1 text-[var(--gt-blue)]">{hotel.reviews}</span>
            </span>
          </div>

          {/* Amenities */}
          {amenities.length > 0 ? (
            <ul className="mt-3 grid max-w-[426px] flex-1 grid-cols-3 gap-x-0 gap-y-1">
              {amenities.map((amenity) => (
                <li
                  key={amenity.label}
                  className="flex items-center font-[family-name:var(--font-roboto)] text-xs leading-4 tracking-[0.3px] text-[var(--gt-text-muted)]"
                >
                  <span className="mr-2 mt-1 shrink-0">
                    <AmenityIcon name={amenity.icon} />
                  </span>
                  <span className="truncate">{amenity.label}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex-1" />
          )}

          {/* CTA — bottom-right per TOON s44 justify-end */}
          <div className="flex items-center justify-end">
            <span
              aria-hidden
              className={[
                "inline-flex h-8 min-w-[160px] items-center justify-center rounded-2xl px-2 font-[family-name:var(--font-google-sans)] text-sm font-medium tracking-[0.15px] antialiased",
                hotel.cta === "prices"
                  ? "bg-[var(--gt-blue)] text-white"
                  : "border border-solid border-[var(--gt-pill-border)] bg-[var(--gt-bg)] text-[var(--gt-blue)]",
              ].join(" ")}
            >
              {hotel.cta === "prices" ? "View prices" : "View details"}
            </span>
          </div>
        </div>

        {/* Photo (DOM second → renders left) */}
        <div className="relative h-[200px] w-[256px] shrink-0 overflow-hidden rounded-l-[7px]">
          <Image
            src={hotel.image}
            alt={hotel.name}
            width={256}
            height={200}
            className="size-full bg-[var(--gt-divider)] object-cover"
          />

          {hotel.deal ? (
            <span className="absolute left-2.5 top-2.5 rounded-full bg-[#e6f4ea] px-2.5 py-[5px] font-[family-name:var(--font-roboto)] text-xs font-bold leading-4 text-[#0d652d]">
              DEAL
            </span>
          ) : null}

          <button
            type="button"
            aria-label={`Save ${hotel.name} to collection`}
            onClick={(event) => event.preventDefault()}
            className="absolute right-2 top-2 flex size-8 cursor-pointer items-center justify-center rounded-full bg-[rgba(32,33,36,0.6)] text-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-white">
              <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15l-5-2.18L7 18V5h10v13z" />
            </svg>
          </button>

          {/* Photo dots — TOON s63 rounded-bl-[14px] gradient */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center gap-0.5 rounded-bl-[14px] pb-3 pt-[30px]"
            style={{
              backgroundImage: "linear-gradient(rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.32))",
            }}
          >
            {Array.from({ length: 6 }).map((_, index) => (
              <span
                key={index}
                className={[
                  "mx-0.5 size-1.5 rounded-[3px] bg-white",
                  index === 0 ? "" : "opacity-50",
                ].join(" ")}
              />
            ))}
          </div>
        </div>
      </div>
    </a>
  );
}
