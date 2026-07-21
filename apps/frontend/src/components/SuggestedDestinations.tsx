"use client";

import Image from "next/image";

import { useFilters } from "@/context/FiltersContext";

export function SuggestedDestinations() {
  const { destinations } = useFilters();

  return (
    <section className="mx-2 mt-2 mb-[25px]">
      <h1 className="mt-[22px] mb-[5px] font-[family-name:var(--font-google-sans)] text-xl font-normal leading-6 text-[var(--gt-pill-text)]">
        Suggested destinations
      </h1>
      <div className="mb-[13px] font-[family-name:var(--font-roboto)] text-xs leading-4 tracking-[0.3px] text-[var(--gt-text-muted)]">
        Based on your location
      </div>
      <div className="overflow-hidden">
        <div className="-mb-5 flex gap-0 overflow-x-auto pb-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {destinations.map((destination) => (
            <a
              key={destination.name}
              href="#"
              aria-label={`See results in ${destination.name}`}
              className="group relative mr-[13px] block size-[114px] shrink-0 overflow-hidden rounded-lg last:mr-0"
            >
              <Image
                src={destination.image}
                alt={destination.name}
                width={114}
                height={114}
                className="size-full object-cover transition-transform duration-200 group-hover:scale-105"
                unoptimized
                referrerPolicy="no-referrer"
              />
              <span
                aria-hidden
                className="absolute inset-0 rounded-lg"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(0, 0, 0, 0) 22.84%, rgba(0, 0, 0, 0.4) 80.41%, rgba(0, 0, 0, 0.6) 97.18%)",
                }}
              />
              <span className="absolute inset-x-0 bottom-0 flex items-end pb-2 pl-3 pr-2 font-[family-name:var(--font-google-sans)] text-base font-bold leading-5 tracking-[0.1px] text-white">
                {destination.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
