"use client";

import { AmenityFilterIcon } from "@/components/filters/AmenityFilterIcon";
import { AMENITY_FILTER_OPTIONS } from "@/lib/filters/amenities";
import type { AmenityFilterId } from "@/lib/filters/amenities";

type AmenitiesFilterGridProps = {
  isSelected: (id: AmenityFilterId) => boolean;
  onToggle: (id: AmenityFilterId) => void;
  className?: string;
};

export function AmenitiesFilterGrid({
  isSelected,
  onToggle,
  className = "",
}: AmenitiesFilterGridProps) {
  return (
    <div
      aria-label="Amenities"
      className={[
        "font-[family-name:var(--font-roboto)] text-sm leading-5 tracking-[0.2px] text-[var(--gt-text-muted)]",
        className,
      ].join(" ")}
    >
      <div className="overflow-hidden rounded-lg border border-solid border-[var(--gt-pill-border)]">
        <div className="flex flex-wrap">
          {AMENITY_FILTER_OPTIONS.map((option, index) => {
            const selected = isSelected(option.id);
            const column = index % 2;
            const row = Math.floor(index / 2);
            const isTallLabel =
              option.label === "Wheelchair accessible" ||
              option.label === "All-inclusive available";

            return (
              <div
                key={option.id}
                className="relative w-1/2 max-w-[50%] shrink-0 grow-0 basis-1/2"
              >
                <button
                  type="button"
                  aria-pressed={selected}
                  aria-label={`${option.label}, Amenities, ${selected ? "Selected" : "Not selected"}`}
                  className={[
                    "relative flex w-full cursor-pointer items-center justify-center text-center",
                    isTallLabel ? "min-h-[92px]" : "min-h-[72px]",
                    selected
                      ? "bg-[var(--gt-pill-active-bg)] text-[var(--gt-pill-active-text)]"
                      : "bg-[var(--gt-bg)] text-[var(--gt-text-muted)] hover:bg-black/[0.02]",
                    column === 1 ? "border-l border-solid border-[var(--gt-pill-border)]" : "",
                    row > 0 ? "border-t border-solid border-[var(--gt-pill-border)]" : "",
                  ].join(" ")}
                  onClick={() => onToggle(option.id)}
                >
                  <span className="flex w-full max-w-full flex-col items-center px-2 pb-2 pt-3">
                    <AmenityFilterIcon id={option.id} selected={selected} />
                    <span
                      className={[
                        "mt-2 font-[family-name:var(--font-google-sans)] text-sm font-medium leading-5 tracking-[0.25px]",
                        selected ? "text-[var(--gt-pill-active-text)]" : "text-[var(--gt-pill-text)]",
                        isTallLabel ? "min-h-10" : "min-h-5",
                      ].join(" ")}
                    >
                      {option.label}
                    </span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
