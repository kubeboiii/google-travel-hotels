"use client";

import Image from "next/image";

import { useFilters } from "@/context/FiltersContext";

function HistoryIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" focusable="false" aria-hidden className="fill-[var(--gt-icon-muted)]">
      <path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z" />
    </svg>
  );
}

export function MapSidebar() {
  const { filteredHotels } = useFilters();
  const recentPlaces = filteredHotels.slice(0, 2);

  return (
    <nav
      aria-label="Map shortcuts"
      className="flex w-14 shrink-0 flex-col items-center border-l border-solid border-[var(--gt-divider)] bg-[var(--gt-bg)]"
    >
      <button
        type="button"
        aria-label="Show recent places on map"
        className="flex size-14 cursor-pointer items-center justify-center border-b border-solid border-[var(--gt-divider)] hover:bg-black/[0.04]"
      >
        <HistoryIcon />
      </button>

      <div className="flex flex-col items-center gap-3 py-3">
        {recentPlaces.map((place) => (
          <button
            key={place.id}
            type="button"
            aria-label={`Show ${place.name} on map`}
            onClick={() => {
              document.getElementById(`hotel-${place.id}`)?.scrollIntoView({
                behavior: "smooth",
                block: "center",
              });
            }}
            className="size-10 cursor-pointer overflow-hidden rounded-full border border-solid border-[var(--gt-pill-border)] hover:ring-2 hover:ring-[var(--gt-blue)]"
          >
            <Image
              src={place.image}
              alt=""
              width={40}
              height={40}
              className="size-full object-cover"
            />
          </button>
        ))}
      </div>
    </nav>
  );
}
